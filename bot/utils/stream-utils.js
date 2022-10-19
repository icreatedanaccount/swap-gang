'use strict'

// Web Sockets
const BITMARTWS = require('../lib/bitmart/ws/websocket-client')
const BITRUELIB = require('../lib/bittrue/bittrue')
const BKEXWS = require('../lib/bkex/websocket-client')
const COINEXWS = require ('../lib/coinex/websocket-client')
const CRYPTOCOMWS = require('../lib/cryptocom/websocket-client')
const DIGIFINEXWS = require('../lib/digifinex/websocket-client')
const GATEIOLIB = require('../lib/gateio/gateio')
const HOTBITLIB = require('../lib/hotbit/hotbit')
const KUCOINWS = require('../lib/kucoin/websocket-client')
const LATOKENLIB = require('../lib/latoken/latoken')
const LBANKTWS = require('../lib/lbank/websocket-client')
const MANDALAWS = require('../lib/mandala/mandala-websocket-client')
const MEXCWS = require('../lib/mexc/websocket-client')
const WHITEBITLIB = require('../lib/whitebit/whitebit')
const XTWS = require('../lib/xt/websocket-client')

// Other libs
const EXCHANGES = require('../models/exchanges')
const ExchangesService = require('../services/exchanges.service')
const TokenOrdersFactory = require('../models/token-orders.factory')
const UniSwapSwap = require('../models/uniswap-swap')
const BitmartOrdersService = require('../lib/bitmart/bitmart-orders.service')
const LBankOrdersService = require('../lib/lbank/lbank-orders.service')
const PartialOrdersService = require('../lib/partial-orders.service')
const BaseOrderService = require('../lib/base-orders.service')
const MandalaOrderService = require('../lib/mandala/mandala-orders.service')

const exchangeService = new ExchangesService.ExchangesService()
const showExchangeErrorsEnabled = process.env.SHOW_EXCHANGE_ERRORS === 'true'
const showExchangeErrorsStacktraceEnabled = process.env.SHOW_EXCHANGE_ERRORS_STACKTRACE === 'true'

// MISC EXCHANGES API
const gateIOApi = new GATEIOLIB.GateIOApi()
const hotbitApi = new HOTBITLIB.HotBitApi()
const latokenApi = new LATOKENLIB.LaTokenApi()
const whiteBitApi = new WHITEBITLIB.WhiteBitApi()

// BITMART
const bitmartWebSocket = new BITMARTWS.BitmartWebSocketClient()
const bitmartOrdersService = new BitmartOrdersService.BitmartOrdersService()

// BKEX
const bkexWebSocket = new BKEXWS.BkexWebSocketClient()
const bkexOrdersService = new BaseOrderService.BaseOrdersService()

// COINEX
const coinexWebSocket = new COINEXWS.CoinexWebSocketClient()
const coinexOrdersService = new BaseOrderService.BaseOrdersService()

// CRYPTO.COM
const cryptocomWebSocket = new CRYPTOCOMWS.CryptoComWebSocketClient()
const cryptocomOrdersService = new BaseOrderService.BaseOrdersService()

// DIGIFINEX
const digifinexWebSocket = new DIGIFINEXWS.DigifinexWebSocketClient()
const digifinexOrdersService = new PartialOrdersService.PartialOrdersService()

// KUCOIN
const kucoinWebSocket = new KUCOINWS.KucoinWebSocketClient()
const kucoinOrdersService = new BaseOrderService.BaseOrdersService()

// LBANK
const lbankWebSocket = new LBANKTWS.LBankWebSocketClient()
const lbankOrdersService = new LBankOrdersService.LBankOrdersService()

// MANDALA
const mandalaWebSocket = new MANDALAWS.MandalaWebSocketClient()
const mandalaOrdersService = new MandalaOrderService.MandalaOrdersService()

// MEXC
const mexcWebSocket = new MEXCWS.MexcWebSocketClient()
const mexcOrdersService = new BaseOrderService.BaseOrdersService()

// XT
const xtWebSocket = new XTWS.XtWebSocketClient()
const xtOrdersService = new PartialOrdersService.PartialOrdersService()

/**
 * Initializes the Bitmart web socket stream to fetch order books.
 */
function initBitmartWebSocketStream (tokenConfigurations) {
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
 * Initializes the BKEX web socket stream to fetch order books
 */
function initBkexWebSocketStream (tokenConfigurations) {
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
 * Initializes the CoinEX web socket stream to fetch order books
 */
function initCoinexWebSocketStream (tokenConfigurations) {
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
 * Initializes the CryptoCom web socket stream to fetch order books
 */
function initCryptoComWebSocketStream (tokenConfigurations) {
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
 * Initializes the Digifinex web socket stream to fetch order books.
 */
function initDigifinexWebSocketStream (tokenConfigurations) {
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
 * Initializes the KuCoin web socket stream to fetch order books
 */
function initKucoinWebSocketStream (tokenConfigurations) {
  kucoinWebSocket.initWebSocketData().then(() => {
    kucoinWebSocket.subscribeOrders(
      tokenConfigurations
        .filter(token => token.exchanges.includes(EXCHANGES.Exchanges.KUCOIN))
        .map(token => token.symbol),
      (orders) => kucoinOrdersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders)),
      (symbol) => discordBotEnabled ?
        discordBot.sendUnlistedNotification(symbol, EXCHANGES.Exchanges.KUCOIN) : null
    )
  })
}

/**
 * Initializes the LBank web socket stream to fetch order books.
 */
function initLBankWebSocketStream (tokenConfigurations) {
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
 * Initializes the Mandala web socket stream to fetch order books.
 */
function initMandalaWebSocketStream (tokenConfigurations) {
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
 * Initializes the MEXC web socket stream to fetch order books.
 */
function initMexcWebSocketStream (tokenConfigurations) {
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
function initXtWebSocketStream (tokenConfigurations) {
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
 * Create and return a {EXCHANGES.Exchange.BITMART} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getBitmartUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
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
function getBitrueUniSwapSwap (exchange, pancakePrice, orders, pancakeBnbLiquidity, tokenConfig, symbolSuffix, exchangeSpecificSymbol) {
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

module.exports = {
  initBitmartWebSocketStream,
  initBkexWebSocketStream,
  initCoinexWebSocketStream,
  initCryptoComWebSocketStream,
  initDigifinexWebSocketStream,
  initKucoinWebSocketStream,
  initLBankWebSocketStream,
  initMandalaWebSocketStream,
  initMexcWebSocketStream,
  initXtWebSocketStream,
  getBitmartUniSwapSwap,
  getBitrueUniSwapSwap,
  getBkexUniSwapSwap,
  getCoinexUniSwapSwap,
  getCryptoComUniSwapSwap,
  getDigifinexUniSwapSwap,
  getGateIOUniSwapSwap,
  getHotbitUniSwapSwap,
  getKucoinUniSwapSwap,
  getLaTokenUniSwapSwap,
  getLbankUniSwapSwap,
  getMEXCUniSwapSwap,
  getMandalaUniSwapSwap,
  getWhiteBitUniSwapSwap,
  getXTUniSwapSwap,
  handleExchangeError,
}