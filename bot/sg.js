'use strict'

const BITMARTWS = require('./lib/bitmart/ws/websocket-client')
const LBANKTWS = require('./lib/lbank/websocket-client')
const HOTBITLIB = require('./lib/hotbit/hotbit')
const GATEIOLIB = require('./lib/gateio/gateio')
const LATOKENLIB = require('./lib/latoken/latoken')
const WHITEBITLIB = require('./lib/whitebit/whitebit')
const BITRUELIB = require('./lib/bittrue/bittrue')
const MEXCWS = require('./lib/mexc/websocket-client')
const XTWS = require('./lib/xt/websocket-client')
const DIGIFINEXWS = require('./lib/digifinex/websocket-client')
const MANDALAWS = require('./lib/mandala/mandala-websocket-client')
const KUCOINWS = require('./lib/kucoin/websocket-client')
const CRYPTOCOMWS = require('./lib/cryptocom/websocket-client')
const COINEXWS = require ('./lib/coinex/websocket-client')
const BKEXWS = require('./lib/bkex/websocket-client')

// OTHER LIBRARIES AND MODELS
const EXCHANGES = require('./models/exchanges')
const DISCORDBOTLIB = require('./discord/discord-bot')
const NodeCache = require('node-cache')
const Image = require('ascii-art-image')
const Table = require('cli-table')
const UniSwapSwap = require('./models/uniswap-swap')
const Swap = require('./models/swap')
const TokenOrdersFactory = require('./models/token-orders.factory')
const BitmartOrdersService = require('./lib/bitmart/bitmart-orders.service')
const LBankOrdersService = require('./lib/lbank/lbank-orders.service')
const PartialOrdersService = require('./lib/partial-orders.service')
const ChainService = require('./services/bsc.service')
const COLUMNS = require('./models/columns')
const allSettled = require('promise.allsettled')
const ExchangesService = require('./services/exchanges.service')
const ExchangeToExchangeService = require('./services/exchange-to-exchange.service')
const cron = require('node-cron')
const BaseOrderService = require('./lib/base-orders.service')
const MandalaOrderService = require('./lib/mandala/mandala-orders.service')

let isInitialized = false
let isMainLoopActive = false

const debugEnabled = process.env.DEBUG === 'true'
const showExchangeErrorsEnabled = process.env.SHOW_EXCHANGE_ERRORS === 'true'
const showExchangeErrorsStacktraceEnabled = process.env.SHOW_EXCHANGE_ERRORS_STACKTRACE === 'true'
const exchangeService = new ExchangesService.ExchangesService()

// MISC EXCHANGES API
const hotbitApi = new HOTBITLIB.HotBitApi()
const gateIOApi = new GATEIOLIB.GateIOApi()
const latokenApi = new LATOKENLIB.LaTokenApi()
const whiteBitApi = new WHITEBITLIB.WhiteBitApi()

// BITMART
const bitmartWebSocket = new BITMARTWS.BitmartWebSocketClient()
const bitmartOrdersService = new BitmartOrdersService.BitmartOrdersService()

// LBANK
const lbankWebSocket = new LBANKTWS.LBankWebSocketClient()
const lbankOrdersService = new LBankOrdersService.LBankOrdersService()

// MEXC
const mexcWebSocket = new MEXCWS.MexcWebSocketClient()
const mexcOrdersService = new BaseOrderService.BaseOrdersService()

// XT
const xtWebSocket = new XTWS.XtWebSocketClient()
const xtOrdersService = new PartialOrdersService.PartialOrdersService()

// MANDALA
const mandalaWebSocket = new MANDALAWS.MandalaWebSocketClient()
const mandalaOrdersService = new MandalaOrderService.MandalaOrdersService()

// DIGIFINEX
const digifinexWebSocket = new DIGIFINEXWS.DigifinexWebSocketClient()
const digifinexOrdersService = new PartialOrdersService.PartialOrdersService()

// KUCOIN
const kucoinWebSocket = new KUCOINWS.KucoinWebSocketClient()
const kucoinOrdersService = new BaseOrderService.BaseOrdersService()

// CRYPTO.COM
const cryptocomWebSocket = new CRYPTOCOMWS.CryptoComWebSocketClient()
const cryptocomOrdersService = new BaseOrderService.BaseOrdersService()

// COINEX
const coinexWebSocket = new COINEXWS.CoinexWebSocketClient()
const coinexOrdersService = new BaseOrderService.BaseOrdersService()

// BKEX
const bkexWebSocket = new BKEXWS.BkexWebSocketClient()
const bkexOrdersService = new BaseOrderService.BaseOrdersService()

// CHAIN
let chainService = new ChainService.BscService(process.env.SHEET_ID)
let tokenConfigurations = []

// DISCORD
const discordBotEnabled = process.env.BOT_TOKEN != null
let discordBot = null

// CACHES
let profitNotificationCache = null
let reverseProfitNotificationCache = null
let liquidityNotificationCache = null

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
      initBitmartWebSocketStream()
      initLBankWebSocketStream()
      initMexcWebSocketStream()
      initXtWebSocketStream()
      initDigifinexWebSocketStream()
      initMandalaWebSocketStream()
      kucoinWebSocket.initWebSocketData().then(() => {initKucoinWebSocketStream()})
      initCryptoComWebSocketStream()
      initCoinexWebSocketStream()
      initBkexWebSocketStream()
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
  console.log('WELCOME JEFF')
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
        let tokenValues = results.map(r => r.value).flat().filter(token => token != null)
        tokenValues = [...tokenValues, ...ExchangeToExchangeService.ExchangeToExchangeService.getExchangeToExchangeSwaps(tokenValues)]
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
 * Initializes the Bitmart web socket stream to fetch order books.
 */
function initBitmartWebSocketStream () {
  bitmartWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(EXCHANGES.Exchanges.BITMART))
      .map(token => token.symbol), (orders) => {
      orders.forEach(o =>
        bitmartOrdersService.setOrders(
          o.symbol,
          TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(o)
        )
      )
    },
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, EXCHANGES.Exchanges.BITMART) : null
  )
}

/**
 * Initializes the LBank web socket stream to fetch order books.
 */
function initLBankWebSocketStream () {
  lbankWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(EXCHANGES.Exchanges.LBANK))
      .map(token => token.symbol),
    (orders) => lbankOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders)),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, EXCHANGES.Exchanges.LBANK) : null
  )
}

/**
 * Initializes the MEXC web socket stream to fetch order books.
 */
function initMexcWebSocketStream () {
  mexcWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(EXCHANGES.Exchanges.MEXC))
      .map(token => token.symbol),
    (orders) => mexcOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders)),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, EXCHANGES.Exchanges.MEXC) : null
  )
}

/**
 * Initializes the XT web socket stream to fetch order books.
 */
function initXtWebSocketStream () {
  const exchange = EXCHANGES.Exchanges.XT
  xtWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(exchange))
      .map(token => token.symbol),
    (orders) => xtOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders), orders.isFull),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, exchange) : null
  )
}

/**
 * Initializes the Digifinex web socket stream to fetch order books.
 */
function initDigifinexWebSocketStream () {
  const exchange = EXCHANGES.Exchanges.DIGIFINEX
  digifinexWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(exchange))
      .map(token => token.symbol),
    (orders) => digifinexOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders), orders.isFull),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, exchange) : null
  )
}

/**
 * Initializes the Mandala web socket stream to fetch order books.
 */
function initMandalaWebSocketStream () {
  const exchange = EXCHANGES.Exchanges.MANDALA
  mandalaWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(exchange))
      .map(token => token.symbol),
    (orders) => mandalaOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders)),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, exchange) : null
  )
}

/**
 * Initializes the KuCoin web socket stream to fetch order books
 */
function initKucoinWebSocketStream () {
  kucoinWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(EXCHANGES.Exchanges.KUCOIN))
      .map(token => token.symbol),
    (orders) => kucoinOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders)),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, EXCHANGES.Exchanges.KUCOIN) : null
  )
}

/**
 * Initializes the CryptoCom web socket stream to fetch order books
 */
function initCryptoComWebSocketStream () {
  cryptocomWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(EXCHANGES.Exchanges.CRYPTOCOM))
      .map(token => token.symbol),
    (orders) => cryptocomOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders)),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, EXCHANGES.Exchanges.CRYPTOCOM) : null
  )
}

/**
 * Initializes the CoinEX web socket stream to fetch order books
 */
function initCoinexWebSocketStream () {
  coinexWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(EXCHANGES.Exchanges.COINEX))
      .map(token => token.symbol),
    (orders) => coinexOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders)),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, EXCHANGES.Exchanges.COINEX) : null
  )
}

/**
 * Initializes the BKEX web socket stream to fetch order books
 */
function initBkexWebSocketStream () {
  bkexWebSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(EXCHANGES.Exchanges.BKEX))
      .map(token => token.symbol),
    (orders) => bkexOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders)),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, EXCHANGES.Exchanges.BKEX) : null
  )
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
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.BITMART)) {
    tokenInformation.push(getBitmartTokenInfo(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.HOTBIT)) {
    tokenInformation.push(getHotbitUniSwapSwap(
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
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.LBANK)) {
    tokenInformation.push(getLbankUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.GATEIO)) {
    const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, EXCHANGES.Exchanges.GATEIO)
    const gateOrders = await getAsyncTokenOrders(gateIOApi, tokenConfig, EXCHANGES.Exchanges.GATEIO, exchangeSpecificSymbol)
    tokenInformation.push(getGateIOUniSwapSwap(EXCHANGES.Exchanges.GATEIO, pancakePrice, gateOrders, pancakeBnbLiquidity, tokenConfig, symbolSuffix, exchangeSpecificSymbol))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.LATOKEN)) {
    tokenInformation.push(getLaTokenUniSwapSwap(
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
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.MANDALA)) {
    tokenInformation.push(getMandalaUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.WHITEBIT)) {
    const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, EXCHANGES.Exchanges.WHITEBIT)
    tokenInformation.push(getWhiteBitUniSwapSwap(
      EXCHANGES.Exchanges.WHITEBIT,
      pancakePrice,
      await getAsyncTokenOrders(whiteBitApi, tokenConfig, EXCHANGES.Exchanges.WHITEBIT, exchangeSpecificSymbol),
      pancakeBnbLiquidity,
      tokenConfig,
      symbolSuffix,
      exchangeSpecificSymbol)
    )
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.MEXC)) {
    tokenInformation.push(getMEXCUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.XT)) {
    tokenInformation.push(getXTUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.DIGIFINEX)) {
    tokenInformation.push(getDigifinexUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.BITRUE)) {
    const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, EXCHANGES.Exchanges.BITRUE)
    tokenInformation.push(getBitrueTokenInfo(EXCHANGES.Exchanges.BITRUE,
      pancakePrice,
      await getAsyncTokenOrders(BITRUELIB.BitTrueApi, tokenConfig, EXCHANGES.Exchanges.BITRUE, exchangeSpecificSymbol),
      pancakeBnbLiquidity,
      tokenConfig,
      symbolSuffix,
      exchangeSpecificSymbol)
    )
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.KUCOIN)) {
    tokenInformation.push(getKucoinUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.CRYPTOCOM)) {
    tokenInformation.push(getCryptoComUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.COINEX)) {
    tokenInformation.push(getCoinexUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  if (tokenConfig.exchanges.includes(EXCHANGES.Exchanges.BKEX)) {
    tokenInformation.push(getBkexUniSwapSwap(pancakePrice, pancakeBnbLiquidity, tokenConfig))
  }
  return tokenInformation
}

/**
 * Create and return a {EXCHANGES.Exchange.BITMART} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getBitmartTokenInfo (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.BITMART
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, EXCHANGES.Exchanges.BITMART)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      bitmartOrdersService.getOrders(exchangeSpecificSymbol),
      exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol),
      exchange)
  }
  catch (e) {
    printExchangeErrorMessage(exchange, tokenConfig, exchangeSpecificSymbol)
    if (debugEnabled) {
      console.error(e)
    }
  }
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
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
  return orders
}

/**
 * Create and return a {EXCHANGES.Exchange.HOTBIT} UniSwapSwap
 * @param exchange The exchange (i.e. HOTBIT)
 * @param pancakePrice
 * @param orders The orders
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @param symbolSuffix
 * @return {Promise<UniSwapSwap>}
 */
function getHotbitUniSwapSwap (exchange, pancakePrice, orders, pancakeBnbLiquidity, tokenConfig, symbolSuffix) {
  return new UniSwapSwap.UniSwapSwap(
    tokenConfig.symbol,
    tokenConfig.blockchain,
    pancakePrice,
    pancakeBnbLiquidity,
    tokenConfig.tax,
    TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders),
    {
      withdraw_enabled: tokenConfig.disabledReverseExchanges.includes(exchange) ? false : null,
    },
    exchange)
}

/**
 * Create and return a {EXCHANGES.Exchange.LBANK} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getLbankUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.LBANK
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      lbankOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled:
          tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['canWithDraw'] === true : null,
        deposit_enabled: null
      },
      exchange)
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
}

/**
 * Create and return a {EXCHANGES.Exchange.GATEIO} UniSwapSwap
 * @param exchange The exchange (i.e. HOTBIT)
 * @param pancakePrice
 * @param orders The orders
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @param symbolSuffix
 * @param exchangeSpecificSymbol
 * @return {Promise<UniSwapSwap>}
 */
function getGateIOUniSwapSwap (exchange, pancakePrice, orders, pancakeBnbLiquidity, tokenConfig, symbolSuffix, exchangeSpecificSymbol) {
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  return new UniSwapSwap.UniSwapSwap(
    tokenConfig.symbol,
    tokenConfig.blockchain,
    pancakePrice,
    pancakeBnbLiquidity,
    tokenConfig.tax,
    TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders),
    {
      withdraw_enabled:
        tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['withdraw_disabled'] === false : null,
      deposit_enabled: currencyState != null ? currencyState['deposit_disabled'] === false : null
    },
    exchange)
}

/**
 * Create and return a {EXCHANGES.Exchange.LATOKEN} UniSwapSwap
 * @param exchange
 * @param pancakePrice
 * @param orders
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getLaTokenUniSwapSwap (exchange, pancakePrice, orders, pancakeBnbLiquidity, tokenConfig) {
  return new UniSwapSwap.UniSwapSwap(
    tokenConfig.symbol,
    tokenConfig.blockchain,
    pancakePrice,
    pancakeBnbLiquidity,
    tokenConfig.tax,
    TokenOrdersFactory.TokenOrdersFactory.fromAskBidTokenOrders(orders),
    {
      withdraw_enabled: tokenConfig.disabledReverseExchanges.includes(exchange) ? false : null,
    },
    exchange)
}

/**
 * Create and return a {EXCHANGES.Exchange.MANDALA} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getMandalaUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.MANDALA
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      mandalaOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled: tokenConfig.disabledReverseExchanges.includes(exchange) ? false : null,
      },
      exchange
    )
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
}

/**
 * Create and return a {EXCHANGES.Exchange.WHITEBIT} UniSwapSwap
 * @param exchange
 * @param pancakePrice
 * @param orders
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @param symbolSuffix
 * @param exchangeSpecificSymbol
 * @return {Promise<UniSwapSwap>}
 */
function getWhiteBitUniSwapSwap (exchange, pancakePrice, orders, pancakeBnbLiquidity, tokenConfig, symbolSuffix, exchangeSpecificSymbol) {
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  return new UniSwapSwap.UniSwapSwap(
    tokenConfig.symbol,
    tokenConfig.blockchain,
    pancakePrice,
    pancakeBnbLiquidity,
    tokenConfig.tax,
    TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders),
    {
      withdraw_enabled:
        tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['can_withdraw'] === true : null,
      deposit_enabled: currencyState != null ? currencyState['can_deposit'] === true : null
    },
    exchange)
}

/**
 * Create and return a {EXCHANGES.Exchange.MEXC} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getMEXCUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.MEXC
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      mexcOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled:
          tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['is_withdraw_enabled'] === true : null,
        deposit_enabled: currencyState != null ? currencyState['is_deposit_enabled'] === true : null
      },
      exchange,
      currencyState['fee'])
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
}

/**
 * Create and return a {EXCHANGES.Exchange.XT} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getXTUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.XT
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      xtOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled:
          tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['can_withdraw'] === 'true' : null,
        deposit_enabled: currencyState != null ? currencyState['can_deposit'] === 'true' : null
      },
      exchange)
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
}

/**
 * Create and return a {EXCHANGES.Exchange.DIGIFINEX} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getDigifinexUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.DIGIFINEX
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      digifinexOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled:
          tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['withdraw_status'] === 1 : null,
        deposit_enabled: currencyState != null ? currencyState['deposit_status'] === 1 : null
      },
      exchange,
      null,
      currencyState['withdraw_fee_rate'])
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
}

/**
 * Create and return a {EXCHANGES.Exchange.BITRUE} UniSwapSwap
 * @param exchange
 * @param pancakePrice
 * @param orders
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @param symbolSuffix
 * @param exchangeSpecificSymbol
 * @return {Promise<UniSwapSwap>}
 */
function getBitrueTokenInfo (exchange, pancakePrice, orders, pancakeBnbLiquidity, tokenConfig, symbolSuffix, exchangeSpecificSymbol) {
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  const bep20ChainDetails = currencyState != null && currencyState.chainDetail != null ? currencyState.chainDetail.find(chainDetail => chainDetail != null && chainDetail.chain === 'BEP20') : null
  return new UniSwapSwap.UniSwapSwap(
    tokenConfig.symbol,
    tokenConfig.blockchain,
    pancakePrice,
    pancakeBnbLiquidity,
    tokenConfig.tax,
    TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders),
    {
      withdraw_enabled:
        tokenConfig.disabledReverseExchanges.includes(exchange) ? false : bep20ChainDetails != null ? bep20ChainDetails['enableWithdraw'] === true : null,
      deposit_enabled: bep20ChainDetails != null ? bep20ChainDetails['enableDeposit'] === true : null
    },
    exchange,
    bep20ChainDetails != null ? Number(bep20ChainDetails['withdrawFee']) : 0)
}

/**
 * Create and return a {EXCHANGES.Exchange.KUCOIN} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getKucoinUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.KUCOIN
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      kucoinOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled:
          tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['isWithdrawEnabled'] === true : null,
        deposit_enabled:
          currencyState != null ? currencyState['isDepositEnabled'] === true : null
      },
      exchange,
      currencyState != null ? Number(currencyState['withdrawalMinFee']) : 0)
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
}

/**
 * Create and return a {EXCHANGES.Exchange.CRYPTOCOM} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getCryptoComUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.CRYPTOCOM
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      cryptocomOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled: null,
        deposit_enabled: null
      },
      exchange,
    )
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
}

/**
 * Create and return a {EXCHANGES.Exchange.COINEX} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getCoinexUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.COINEX
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      coinexOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled:
          tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['can_withdraw'] === true : null,
        deposit_enabled:
          currencyState != null ? currencyState['can_deposit'] === true : null
      },
      exchange,
      currencyState != null ? Number(currencyState['withdraw_tx_fee']) : 0)
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
}


/**
 * Create and return a {EXCHANGES.Exchange.BKEX} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getBkexUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.BKEX
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      bkexOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled:
          tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['supportWithdraw'] === true : null,
        deposit_enabled:
          currencyState != null ? currencyState['supportDeposit'] === true : null
      },
      exchange,
      currencyState != null ? Number(currencyState['withdrawFee']) : 0)
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
}

/**
 * Handles exchange interaction errors in a generic manner.
 * @param exchange
 * @param tokenConfig
 * @param exchangeSpecificSymbol
 * @param exception The exception
 */
function handleExchangeError (exchange, tokenConfig, exchangeSpecificSymbol, exception) {
  if (showExchangeErrorsEnabled) {
    printExchangeErrorMessage(exchange, tokenConfig, exchangeSpecificSymbol)
  }
  if (showExchangeErrorsStacktraceEnabled) {
    console.error(exception)
  }
}

/**
 * Prints exchange error messages in a standard format.
 * @param exchange
 * @param tokenConfig
 * @param exchangeSpecificSymbol
 */
function printExchangeErrorMessage (exchange, tokenConfig, exchangeSpecificSymbol) {
  console.error('Error fetching ' + exchange + ' prices for: ' + tokenConfig.symbol + '(' + exchangeSpecificSymbol + ')')
}

