'use strict'

const BITRUELIB = require('./lib/bittrue/bittrue')
const GATEIOLIB = require('./lib/gateio/gateio')
const HOTBITLIB = require('./lib/hotbit/hotbit')
const LATOKENLIB = require('./lib/latoken/latoken')
const WHITEBITLIB = require('./lib/whitebit/whitebit')

// OTHER LIBRARIES AND MODELS
const UTILS = require('./utils/stream-utils')
const EXCHANGES = require('./models/exchanges')
const DISCORDBOTLIB = require('./discord/discord-bot')
const NodeCache = require('node-cache')
const Image = require('ascii-art-image')
const Table = require('cli-table')
const UniSwapSwap = require('./models/uniswap-swap')
const Swap = require('./models/swap')
const TokenService = require('./services/token.service')
const COLUMNS = require('./models/columns')
const allSettled = require('promise.allsettled')
const ExchangesService = require('./services/exchanges.service')
const ExchangeToExchangeService = require('./services/exchange-to-exchange.service')
const cron = require('node-cron')

let isInitialized = false
let isMainLoopActive = false

const debugEnabled = process.env.DEBUG === 'true'
global.exchangeService = new ExchangesService.ExchangesService()

// MISC EXCHANGES API
const gateIOApi = new GATEIOLIB.GateIOApi()
const hotbitApi = new HOTBITLIB.HotBitApi()
const latokenApi = new LATOKENLIB.LaTokenApi()
const whiteBitApi = new WHITEBITLIB.WhiteBitApi()

// CHAIN
let chainService = new TokenService.BscService(process.env.SHEET_ID)
let tokenConfigurations = []

// DISCORD
global.discordBotEnabled = process.env.BOT_TOKEN != null
global.discordBot = null

// CACHES
let profitNotificationCache = null
let reverseProfitNotificationCache = null
let liquidityNotificationCache = null

// EX-TO-EX
let isExToExDisabled = process.env.ENABLE_EX_TO_EX === 'false'

// IMAGE
const image = new Image({filepath: './images/logo.png'})

const rejectAfterDelay = ms => new Promise((_, reject) => {
  setTimeout(reject, ms, new Error('timeout'))
})

main()

/**
 * Main function.
 */
function main () {
  image.write(function (err, rendered) {
    printBannerAndWelcomeMessage(rendered)
    chainService.init(() => {
      if (discordBotEnabled) {
        discordBot = new DISCORDBOTLIB.DiscordBot()
        initNotificationCaches()
      }
      tokenConfigurations = chainService.getTokenConfigurations()
      UTILS.initBitGetWebSocketStream(tokenConfigurations)
      UTILS.initBitmartWebSocketStream(tokenConfigurations)
      UTILS.initBkexWebSocketStream(tokenConfigurations)
      UTILS.initCoinexWebSocketStream(tokenConfigurations)
      UTILS.initCryptoComWebSocketStream(tokenConfigurations)
      UTILS.initDigifinexWebSocketStream(tokenConfigurations)
      UTILS.initHitBTCWebSocketStream(tokenConfigurations)
      UTILS.initKrakenWebSocketStream(tokenConfigurations)
      UTILS.initKucoinWebSocketStream(tokenConfigurations)
      UTILS.initLBankWebSocketStream(tokenConfigurations)
      UTILS.initMandalaWebSocketStream(tokenConfigurations)
      UTILS.initMexcWebSocketStream(tokenConfigurations)
      // UTILS.initXtWebSocketStream(tokenConfigurations)
      UTILS.initZbWebSocketStream(tokenConfigurations)
      initServices(() => isInitialized = true)
    })
  })
  mainLoop()
}

/**
 * Prints the SG logo and a welcome message.
 * @param rendered
 */
function printBannerAndWelcomeMessage (rendered) {
  console.log(rendered)
  console.log('TIME TO GET A JOB!')
  console.log('--------------------')
  console.log('')
}

/**
 * Handles service initialization.
 * @param callback
 */
function initServices (callback) {
  latokenApi.populateCurrencyIds().then(() => callback())
}

/**
 * Handles notifications dispatching to the discord bot.
 * @param tokenValues {Swap[]}
 */
function handleNotifications (tokenValues) {
  const forwardProfitableTokens = getForwardProfitableMovableTokens(tokenValues)
  const reverseProfitableTokens = getReverseProfitableMovableTokens(tokenValues)
  sendProfitNotifications(forwardProfitableTokens, profitNotificationCache)
  sendProfitNotifications(reverseProfitableTokens, reverseProfitNotificationCache)
}

/**
 * Main loop. Will call getTokenInfo for all tokens and wait for all Promises
 * to settle to then print and send discord notifications (if enabled).
 */
function mainLoop () {
  cron.schedule('*/10 * * * * *', async () => {
    if (!isInitialized || isMainLoopActive) {
      return
    }
    try {
      isMainLoopActive = true
      exchangeService.populateExchangeCurrenciesState()

      let tokenPromises = tokenConfigurations
        .filter(tokenConfig => tokenConfig != null)
        .map(tokenConfig => getTokenInfo(tokenConfig))

      allSettled(tokenPromises.map(promise => Promise.race([promise, rejectAfterDelay(5000)]))).then(results => {
        const allTokenValues = results.map(r => r.value).flat().filter(token => token != null)
        const bscTokenValues = allTokenValues.filter(token => token.pricesSet())
        let tokenValues = []
        if (isExToExDisabled === false) {
          let exchangeToExchangeSwaps = ExchangeToExchangeService.ExchangeToExchangeService.getExchangeToExchangeSwaps(allTokenValues)
          tokenValues = [...bscTokenValues, ...exchangeToExchangeSwaps]
        }
        printTokensTable(tokenValues)
        if (discordBotEnabled) {
          handleNotifications(tokenValues)
        }
        isMainLoopActive = false
      })
    }
    catch (e) {
      console.error(e)
      isMainLoopActive = false
    }
  })
}

/**
 * Prints the token table to console.
 * @param tokens {Swap}
 * @param maxTokens
 */
function printTokensTable (tokens, maxTokens = 20) {
  const table = new Table({head: COLUMNS.COLUMN_NAMES, colWidths: COLUMNS.COLUMN_SIZES})
  let tokensToPrint = tokens

  // Filter out non-profitable tokens
  if (!debugEnabled) {
    tokensToPrint = getProfitableTokens(tokens)
  }
  tokensToPrint.sort((a, b) => {
    if (isFinite(b.getProfit() - a.getProfit())) {
      return b.getProfit() - a.getProfit()
    } else {
      return isFinite(a.getProfit()) ? -1 : 1
    }
  })
  tokensToPrint = tokensToPrint.slice(0, !debugEnabled ? maxTokens : Number.MAX_VALUE)
  tokensToPrint.filter(token => !!token).forEach(token => table.push(token.toArray()))
  console.log(table.toString())
}

/**
 * Gets profitable tokens.
 * @param tokens
 * @param threshold
 * @return {Swap[]}
 */
function getProfitableTokens (tokens, threshold = Number(process.env.PROFIT_THRESHOLD)) {
  return tokens.filter(token => !!token && token.isProfitableAndRatioProfitable(threshold))
}

/**
 * Gets forward profitable tokens using a profit threshold and token ratios.
 * @param tokens
 * @param threshold
 * @return {Swap[]}
 */
function getForwardProfitableMovableTokens (tokens, threshold = Number(process.env.PROFIT_THRESHOLD)) {
  return tokens.filter(token => !!token &&
    token.isForwardProfitable(threshold) &&
    token.isForwardRatioProfitable() &&
    token.isMovable(true))
}

/**
 * Gets reverse profitable tokens using a profit threshold and token ratios.
 * @param tokens
 * @param threshold
 * @return {Swap[]}
 */
function getReverseProfitableMovableTokens (tokens, threshold = Number(process.env.PROFIT_THRESHOLD)) {
  return tokens.filter(token => !!token &&
    token.isReverseProfitable(threshold) &&
    token.isReverseRatioProfitable() &&
    token.isMovable(false))
}

/**
 * Returns true if the liquidity of a token is lower than a threshold.
 * @param token
 * @param liquidityThreshold
 * @return {boolean}
 */
function isLowLiquidity (token, liquidityThreshold = Number(process.env.TOKEN_LIQUIDITY_THRESHOLD)) {
  return !!token && token.isLowLiquidity(liquidityThreshold)
}

/**
 * Sends discord notifications for profitable tokens with good liquidity.
 * Also sends warning notifications for low liquidity tokens.
 * @param tokens {Swap[]}
 * @param cache
 * @param threshold
 */
function sendProfitNotifications (tokens, cache, threshold = Number(process.env.PROFIT_THRESHOLD)) {
  tokens.filter(token => !cache.get(token.getSwapId()) && !isLowLiquidity(token))
    .forEach(token => {
      cache.set(token.getSwapId(), token)
      discordBot.sendTokenProfitNotification(token, threshold)
    })

  tokens.filter(token => !liquidityNotificationCache.get(token.getSwapId()) && isLowLiquidity(token))
    .forEach(token => {
      liquidityNotificationCache.set(token.getSwapId(), token)
      discordBot.sendLiquidityNotification(token)
    })
}

/**
 * Initializes caches.
 */
function initNotificationCaches () {
  const notifCooldown = parseInt(process.env.TOKEN_NOTIFICATION_COOLDOWN)
  profitNotificationCache = new NodeCache({stdTTL: notifCooldown, checkperiod: notifCooldown})
  reverseProfitNotificationCache = new NodeCache({stdTTL: notifCooldown, checkperiod: notifCooldown})
  liquidityNotificationCache = new NodeCache({stdTTL: notifCooldown, checkperiod: notifCooldown})
}

/**
 * Gets token information using a {TokenConfiguration} object.
 * @param tokenConfig {TokenConfiguration}
 * @param symbolSuffix
 * @return {Promise<Array<UniSwapSwap>>}
 */
async function getTokenInfo (tokenConfig, symbolSuffix = 'USDT') {
  let pancakePrice = NaN
  let pancakeBnbLiquidity = NaN
  const tokenInformation = []
  if (tokenConfig.blockchain === TokenService.BEP20) {
    try {
      pancakePrice = await chainService.getLatestPrice(tokenConfig.symbol)
      pancakeBnbLiquidity = await chainService.getPancakeLiquidity(tokenConfig.symbol)
    }
    catch (e) {
      console.error('Error fetching prices on chain for: ' + tokenConfig.symbol)
      if (debugEnabled) {
        console.error(e)
      }
    }
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.BITGET)) {
    tokenInformation.push(UTILS.getBitgetUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.BITMART)) {
    tokenInformation.push(UTILS.getBitmartUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.BITRUE)) {
    const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, EXCHANGES.Exchanges.BITRUE)
    tokenInformation.push(UTILS.getBitrueUniSwapSwap(EXCHANGES.Exchanges.BITRUE,
      pancakePrice,
      await getAsyncTokenOrders(BITRUELIB.BitTrueApi, tokenConfig, EXCHANGES.Exchanges.BITRUE, exchangeSpecificSymbol),
      pancakeBnbLiquidity,
      tokenConfig,
      symbolSuffix,
      exchangeSpecificSymbol)
    )
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.BKEX)) {
    tokenInformation.push(UTILS.getBkexUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.COINEX)) {
    tokenInformation.push(UTILS.getCoinexUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.CRYPTOCOM)) {
    tokenInformation.push(UTILS.getCryptoComUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.DIGIFINEX)) {
    tokenInformation.push(UTILS.getDigifinexUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.GATEIO)) {
    const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, EXCHANGES.Exchanges.GATEIO)
    const gateOrders = await getAsyncTokenOrders(gateIOApi, tokenConfig, EXCHANGES.Exchanges.GATEIO, exchangeSpecificSymbol)
    tokenInformation.push(UTILS.getGateIOUniSwapSwap(EXCHANGES.Exchanges.GATEIO, pancakePrice, gateOrders, pancakeBnbLiquidity, tokenConfig, symbolSuffix, exchangeSpecificSymbol))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.HITBTC)) {
    tokenInformation.push(UTILS.getHitBTCUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.HOTBIT)) {
    tokenInformation.push(UTILS.getHotbitUniSwapSwap(
      EXCHANGES.Exchanges.HOTBIT,
      pancakePrice,
      await getAsyncTokenOrders(
        hotbitApi,
        tokenConfig,
        EXCHANGES.Exchanges.HOTBIT,
        ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, EXCHANGES.Exchanges.HOTBIT)
      ),
      pancakeBnbLiquidity,
      tokenConfig,
      symbolSuffix))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.KRAKEN)) {
    tokenInformation.push(UTILS.getKrakenUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.KUCOIN)) {
    tokenInformation.push(UTILS.getKucoinUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.LATOKEN)) {
    tokenInformation.push(UTILS.getLaTokenUniSwapSwap(
      EXCHANGES.Exchanges.LATOKEN,
      pancakePrice,
      await getAsyncTokenOrders(
        latokenApi,
        tokenConfig,
        EXCHANGES.Exchanges.LATOKEN,
        ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, EXCHANGES.Exchanges.LATOKEN)
      ),
      pancakeBnbLiquidity,
      tokenConfig,
      symbolSuffix)
    )
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.LBANK)) {
    tokenInformation.push(UTILS.getLbankUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.MANDALA)) {
    tokenInformation.push(UTILS.getMandalaUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.MEXC)) {
    tokenInformation.push(UTILS.getMEXCUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.WHITEBIT)) {
    const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, EXCHANGES.Exchanges.WHITEBIT)
    tokenInformation.push(UTILS.getWhiteBitUniSwapSwap(
      EXCHANGES.Exchanges.WHITEBIT,
      pancakePrice,
      await getAsyncTokenOrders(whiteBitApi, tokenConfig, EXCHANGES.Exchanges.WHITEBIT, exchangeSpecificSymbol),
      pancakeBnbLiquidity,
      tokenConfig,
      symbolSuffix,
      exchangeSpecificSymbol)
    )
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.XT)) {
    tokenInformation.push(UTILS.getXTUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.ZB)) {
    tokenInformation.push(UTILS.getZBUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  return tokenInformation
}

/**
 * Gets token orders using an exchange's API.
 * @param exchangeApi The Exchange API object
 * @param tokenConfig The token configuration
 * @param exchange The exchange (i.e. HOTBIT)
 * @param exchangeSpecificSymbol The exchange specific symbol (can vary between each)
 * @return {Promise<TokenOrders>}
 */
async function getAsyncTokenOrders (exchangeApi, tokenConfig, exchange, exchangeSpecificSymbol) {
  let orders
  try {
    orders = await exchangeApi.getOrderBook(exchangeSpecificSymbol)
  }
  catch (e) {
    UTILS.handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
  return orders
}
