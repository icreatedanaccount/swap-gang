'use strict'

// Web Sockets
const BITGETWS = require('../lib/bitget/websocket-client')
const BITMARTWS = require('../lib/bitmart/ws/websocket-client')
const BKEXWS = require('../lib/bkex/websocket-client')
const COINEXWS = require ('../lib/coinex/websocket-client')
const CRYPTOCOMWS = require('../lib/cryptocom/websocket-client')
const DIGIFINEXWS = require('../lib/digifinex/websocket-client')
const HITBTCWS = require('../lib/hitbtc/websocket-client')
const KRAKENWS = require('../lib/kraken/websocket-client')
const KUCOINWS = require('../lib/kucoin/websocket-client')
const LBANKTWS = require('../lib/lbank/websocket-client')
const MANDALAWS = require('../lib/mandala/mandala-websocket-client')
const MEXCWS = require('../lib/mexc/websocket-client')
const XTWS = require('../lib/xt/websocket-client')
const ZBWS = require('../lib/zb/websocket-client')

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

const showExchangeErrorsEnabled = process.env.SHOW_EXCHANGE_ERRORS === 'true'
const showExchangeErrorsStacktraceEnabled = process.env.SHOW_EXCHANGE_ERRORS_STACKTRACE === 'true'

// BITGET
const bitGetWebSocket = new BITGETWS.BitGetWebSocketClient()
const bitGetOrdersService = new BitmartOrdersService.BitmartOrdersService()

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

// HITBTC
const hitBtcWebSocket = new HITBTCWS.HitBtcWebSocketClient()
const hitBtcOrdersService = new BaseOrderService.BaseOrdersService()

// KRAKEN
const krakenWebSocket = new KRAKENWS.KrakenWebSocketClient()
const krakenOrdersService = new BaseOrderService.BaseOrdersService()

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

// XT
const zbWebSocket = new ZBWS.ZbWebSocketClient()
const zbOrdersService = new BaseOrderService.BaseOrdersService()


/**
 * Generic initializer for web socket streams to fetch order books.
 */
function initWebSocketStream(tokenConfigurations, exchange, webSocket, ordersService) {
  webSocket.subscribeOrders(
    tokenConfigurations
      .filter(token => token.exchanges.includes(exchange))
      .map(token => token.symbol),
    (orders) => ordersService.setOrders(orders.symbol, TokenOrdersFactory.TokenOrdersFactory.fromAsksBidsTokenOrders(orders)),
    (symbol) => discordBotEnabled ?
      discordBot.sendUnlistedNotification(symbol, exchange) : null
  )
}

/**
 * Initializes the BitGet web socket stream to fetch order books
 */
function initBitGetWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.BITGET, bitGetWebSocket, bitGetOrdersService)
}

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
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.BKEX, bkexWebSocket, bkexOrdersService)
}

/**
 * Initializes the CoinEX web socket stream to fetch order books
 */
function initCoinexWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.COINEX, coinexWebSocket, coinexOrdersService)
}

/**
 * Initializes the CryptoCom web socket stream to fetch order books
 */
function initCryptoComWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.CRYPTOCOM, cryptocomWebSocket, cryptocomOrdersService)
}

/**
 * Initializes the Digifinex web socket stream to fetch order books.
 */
function initDigifinexWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.DIGIFINEX, digifinexWebSocket, digifinexOrdersService)
}

/**
 * Initializes the HitBTC web socket stream to fetch order books.
 */
function initHitBTCWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.HITBTC, hitBtcWebSocket, hitBtcOrdersService)
}

/**
 * Initializes the Kraken web socket stream to fetch order books.
 */
function initKrakenWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.KRAKEN, krakenWebSocket, krakenOrdersService)
}

/**
 * Initializes the KuCoin web socket stream to fetch order books
 */
function initKucoinWebSocketStream (tokenConfigurations) {
  kucoinWebSocket.initWebSocketData().then(() => {
    initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.KUCOIN, kucoinWebSocket, kucoinOrdersService)
  })
}

/**
 * Initializes the LBank web socket stream to fetch order books.
 */
function initLBankWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.LBANK, lbankWebSocket, lbankOrdersService)
}

/**
 * Initializes the Mandala web socket stream to fetch order books.
 */
function initMandalaWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.MANDALA, mandalaWebSocket, mandalaOrdersService)
}

/**
 * Initializes the MEXC web socket stream to fetch order books.
 */
function initMexcWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.MEXC, mexcWebSocket, mexcOrdersService)
}

/**
 * Initializes the XT web socket stream to fetch order books.
 */
function initXtWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.XT, xtWebSocket, xtOrdersService)
}

/**
 * Initializes the ZB web socket stream to fetch order books.
 */
function initZbWebSocketStream (tokenConfigurations) {
  initWebSocketStream(tokenConfigurations, EXCHANGES.Exchanges.ZB, zbWebSocket, zbOrdersService)
}


/**
 * Create and return a {EXCHANGES.Exchange.BITGET} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getBitgetUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.BITGET
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  // exchange data is mapped as `${SYMBOL}${SUFFIX}-${BLOCKCHAIN}
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol+'-'+tokenConfig.blockchain.replace('-', ''))
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      bitGetOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled:
          tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState['withdrawable'] === true : null,
        deposit_enabled:
          currencyState != null ? currencyState['rechargeable'] === true : null
      },
      exchange,
      null,
      currencyState != null && currencyState['withdrawFee'] != null ? Number(currencyState['withdrawFee']) : 0)
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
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
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      bitmartOrdersService.getOrders(exchangeSpecificSymbol),
      currencyState,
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
 * Create and return a {EXCHANGES.Exchange.HITBTC} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getHitBTCUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.HITBTC
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  const currencyState = exchangeService.getExchangeCurrencyState(exchange, exchangeSpecificSymbol+'-'+tokenConfig.blockchain.replace('-', ''))
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      hitBtcOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled:
          tokenConfig.disabledReverseExchanges.includes(exchange) ? false : currencyState != null ? currencyState.withdrawEnabled === 1 : null,
        deposit_enabled: currencyState != null ? currencyState.depositEnabled === 1 : null
      },
      exchange,
      currencyState == null ? null : currencyState.withdrawFee
    )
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
 * Create and return a {EXCHANGES.Exchange.KRAKEN} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getKrakenUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.KRAKEN
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      krakenOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled: null,
        deposit_enabled: null
      },
      exchange)
  }
  catch (e) {
    handleExchangeError(exchange, tokenConfig, exchangeSpecificSymbol, e)
  }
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
 * Create and return a {EXCHANGES.Exchange.ZB} UniSwapSwap
 * @param pancakePrice
 * @param pancakeBnbLiquidity
 * @param tokenConfig {TokenConfiguration}
 * @return {Promise<UniSwapSwap>}
 */
function getZBUniSwapSwap (pancakePrice, pancakeBnbLiquidity, tokenConfig) {
  const exchange = EXCHANGES.Exchanges.ZB
  const exchangeSpecificSymbol = ExchangesService.ExchangesService.getExchangeSpecificSymbol(tokenConfig.symbol, exchange)
  try {
    return new UniSwapSwap.UniSwapSwap(
      tokenConfig.symbol,
      tokenConfig.blockchain,
      pancakePrice,
      pancakeBnbLiquidity,
      tokenConfig.tax,
      zbOrdersService.getOrders(exchangeSpecificSymbol),
      {
        withdraw_enabled: null,
        deposit_enabled: null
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
  initBitGetWebSocketStream,
  initBitmartWebSocketStream,
  initBkexWebSocketStream,
  initCoinexWebSocketStream,
  initCryptoComWebSocketStream,
  initDigifinexWebSocketStream,
  initHitBTCWebSocketStream,
  initKrakenWebSocketStream,
  initKucoinWebSocketStream,
  initLBankWebSocketStream,
  initMandalaWebSocketStream,
  initMexcWebSocketStream,
  initXtWebSocketStream,
  initZbWebSocketStream,
  getBitgetUniSwapSwap,
  getBitmartUniSwapSwap,
  getBitrueUniSwapSwap,
  getBkexUniSwapSwap,
  getCoinexUniSwapSwap,
  getCryptoComUniSwapSwap,
  getDigifinexUniSwapSwap,
  getGateIOUniSwapSwap,
  getHitBTCUniSwapSwap,
  getHotbitUniSwapSwap,
  getKrakenUniSwapSwap,
  getKucoinUniSwapSwap,
  getLaTokenUniSwapSwap,
  getLbankUniSwapSwap,
  getMEXCUniSwapSwap,
  getMandalaUniSwapSwap,
  getWhiteBitUniSwapSwap,
  getXTUniSwapSwap,
  getZBUniSwapSwap,
  handleExchangeError,
}