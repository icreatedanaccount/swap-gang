const APPROVED_TOKENS_COLUMNS = require('../models/approved-tokens-data-columns')
const MATRIX_COLUMNS = require('../models/matrix-and-fees-data-columns')
const BitGetApi = require('../lib/bitget/bitget')
const BitMartApi = require('../lib/bitmart/bitmartlib')
const BitrueApi = require('../lib/bittrue/bittrue')
const BkexApi = require('../lib/bkex/bkex')
const CoinexApi = require('../lib/coinex/coinex')
const DigifinexApi = require('../lib/digifinex/digifinex')
const GateIOApi = require('../lib/gateio/gateio')
const HitBtcApi = require('../lib/hitbtc/hitbtc')
const KucoinApi = require('../lib/kucoin/kucoin')
const LBankApi = require('../lib/lbank/lbank')
const MexcApi = require('../lib/mexc/mexc')
const XtApi = require('../lib/xt/xt')
const WhitebitApi = require('../lib/whitebit/whitebit')
const EXCHANGES = require('../models/exchanges')

class ExchangesService {

  static EXCHANGES = Object.keys(EXCHANGES.Exchanges)
  static symbolExchangesSymbols = new Map()
  static exchangeMoveTimesMap = new Map()
  static exchangeTakerFeesMap = new Map()
  static exchangeCanRouterMap = new Map()
  exchangeCurrencyStateMap = new Map()
  bitMartApi = new BitMartApi.BitMartApi()
  static SYMBOL_SUFFIX = 'USDT'
  static SYMBOL_SUFFIX_FORWARD_SLASH = `/${ExchangesService.SYMBOL_SUFFIX}`
  static SYMBOL_SUFFIX_HYPHEN = `-${ExchangesService.SYMBOL_SUFFIX}`
  static SYMBOL_SUFFIX_UNDERSCORE = `_${ExchangesService.SYMBOL_SUFFIX}`

  /**
   * Populates currencies state for each exchange.
   */
  populateExchangeCurrenciesState () {

    // BitGet
    BitGetApi.BitGetApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const symbolToStateMap = new Map()
        currencies.forEach(currency => {
          // Potentially includes multiple chains per coin, map per chain instead.
          currency.chains.forEach(chain => {
            symbolToStateMap.set(currency.coinName.toUpperCase() + ExchangesService.SYMBOL_SUFFIX + '-' + chain.chain, currency)
          })
        })
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.BITGET, symbolToStateMap)
      }
    })

    // BITMART
    this.bitMartApi.getCurrencies().then(currencies => {
      const symbolToStateMap = new Map(currencies.map(currency => [currency?.id + ExchangesService.SYMBOL_SUFFIX_UNDERSCORE, currency]))
      this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.BITMART, symbolToStateMap)
    })

    // Bitrue
    BitrueApi.BitTrueApi.getCurrencies().then(currencies => {
      if (currencies != null && currencies.coins != null) {
        const symbolToStateMap = new Map()
        currencies.coins.forEach(coin => {
          symbolToStateMap.set(coin.coin.toUpperCase() + ExchangesService.SYMBOL_SUFFIX, coin)
        })
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.BITRUE, symbolToStateMap)
      }
    })


    // BKEX
    BkexApi.BkexApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const symbolToStateMap = new Map()
        currencies.forEach(currency => {
          symbolToStateMap.set(currency.currency.toUpperCase() + ExchangesService.SYMBOL_SUFFIX_UNDERSCORE, currency)
        })
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.BKEX, symbolToStateMap)
      }
    })

    
    // Coinex
    CoinexApi.CoinexApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const symbolToStateMap = new Map()
        for (var currency in currencies) {
          symbolToStateMap.set(currencies[currency].asset.toUpperCase() + ExchangesService.SYMBOL_SUFFIX, currencies[currency])
        }
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.COINEX, symbolToStateMap)
      }
    })

    // DIGIFINEX
    DigifinexApi.DigifinexApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const symbolToStateMap = new Map(currencies.map(currency => [currency?.currency + ExchangesService.SYMBOL_SUFFIX_UNDERSCORE, currency]))
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.DIGIFINEX, symbolToStateMap)
      }
    })

    // HitBTC
    HitBtcApi.HitBtcApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const symbolToStateMap = new Map()
        Object.keys(currencies).forEach(symbol => {
          // Potentially includes multiple chains per coin, map per chain instead.
          currencies[symbol].networks.forEach(network => {
            let currency = {
              symbol: symbol.toUpperCase() + ExchangesService.SYMBOL_SUFFIX + '-' + network.network.replace('-', ''),
              symbolNoChain: symbol.toUpperCase() + ExchangesService.SYMBOL_SUFFIX,
              withdrawEnabled: currencies[symbol].payout_enabled && network.payout_enabled,
              depositEnabled: currencies[symbol].payin_enabled && network.payin_enabled,
              withdrawFee: network.payout_fee,
            }
          symbolToStateMap.set(currency.symbol, currency)
          })
        })
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.HITBTC, symbolToStateMap)
      }
    })

    // Kucoin
    KucoinApi.KucoinApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const symbolToStateMap = new Map()
        currencies.forEach(currency => {
          symbolToStateMap.set(currency.currency.toUpperCase() + ExchangesService.SYMBOL_SUFFIX_HYPHEN, currency)
        })
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.KUCOIN, symbolToStateMap)
      }
    })

    // LBANK
    LBankApi.LBankApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const bscCurrencies = currencies.filter(currency => currency.chain === 'bep20(bsc)')
        const symbolToStateMap = new Map(bscCurrencies.map(currency => [currency?.assetCode?.toUpperCase() + ExchangesService.SYMBOL_SUFFIX_UNDERSCORE, currency]))
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.LBANK, symbolToStateMap)
      }
    })

    // MEXC
    MexcApi.MexcApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const bscCurrencies = currencies.filter(
          currency => currency != null && currency.coins.filter(coin => coin.chain === 'BEP20(BSC)').length === 1
        ).map(currency => ({...currency, ...currency.coins.find(coin => coin.chain === 'BEP20(BSC)')}))
        const symbolToStateMap = new Map(bscCurrencies.map(currency => [currency?.currency + ExchangesService.SYMBOL_SUFFIX_UNDERSCORE, currency]))
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.MEXC, symbolToStateMap)
      }
    })

    // GATEIO
    GateIOApi.GateIOApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const bscCurrencies = currencies.filter(currency => currency != null && currency.currency != null && currency.chain === 'BSC')
        const symbolToStateMap = new Map(bscCurrencies.map(currency =>
          // Some currencies include '_BSC', strip and replace with '_USDT'
          [(currency.currency.includes('_') ? currency.currency.split('_')[0] : currency.currency) + ExchangesService.SYMBOL_SUFFIX_UNDERSCORE, currency]))
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.GATEIO, symbolToStateMap)
      }
    })

    // XT
    XtApi.XtApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        // First iterate thru non-chain specific currencies
        const symbolToStateMap = new Map(
          currencies.filter(
            currency => currency != null && !Object.keys(currency)?.[0]?.includes('-')
          ).map(currency => [Object.keys(currency)[0] + ExchangesService.SYMBOL_SUFFIX_UNDERSCORE, currency[Object.keys(currency)[0]]]))
        // Set BEP20-specific tokens and overwrite from symbolToStateMap
        currencies.filter(currency => Object.keys(currency)?.[0]?.includes('-BEP20')).forEach(currency => {
          const symbolWithSuffix = Object.keys(currency)[0].replace('-BEP20', ExchangesService.SYMBOL_SUFFIX_UNDERSCORE)
          symbolToStateMap.set(symbolWithSuffix, currency[Object.keys(currency)[0]])
        })
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.XT, symbolToStateMap)
      }
    })

    // Whitebit
    WhitebitApi.WhiteBitApi.getCurrencies().then(currencies => {
      if (currencies != null) {
        const symbolToStateMap = new Map()
        for (const [key, value] of Object.entries(currencies)) {
          symbolToStateMap.set(key + ExchangesService.SYMBOL_SUFFIX_UNDERSCORE, value)
        }
        this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.WHITEBIT, symbolToStateMap)
      }
    })
  }

  /**
   * Gets a currency state using the state map populated by 'populateExchangeCurrenciesState'.
   * @param exchange
   * @param symbol
   * @return unknown
   */
  getExchangeCurrencyState (exchange, symbol) {
    if (this.exchangeCurrencyStateMap.has(exchange)) {
      return this.exchangeCurrencyStateMap.get(exchange).get(symbol)
    }
  }

  /**
   * Sets move times for an exchange using raw data from a sheets row.
   * @param data
   */
  static setMoveTimesTakerFeesAndRouter (data) {
    const rowExchangeName = data[MATRIX_COLUMNS.EXCHANGE_COLUMN]
    const takerFees = data[MATRIX_COLUMNS.TAKER_FEES_COLUMN]
    if (rowExchangeName != null) {
      const toExchangeMoveTimesMap = new Map()
      ExchangesService.EXCHANGES.filter(exchange => exchange !== rowExchangeName && data[exchange] !== '')
        .forEach(exchange => toExchangeMoveTimesMap.set(exchange, Number(data[exchange]))
        )
      ExchangesService.exchangeMoveTimesMap.set(rowExchangeName, toExchangeMoveTimesMap)
      if (takerFees != null && takerFees !== '') {
        ExchangesService.exchangeTakerFeesMap.set(rowExchangeName, takerFees)
      }
      ExchangesService.exchangeCanRouterMap.set(rowExchangeName, data[MATRIX_COLUMNS.CAN_ROUTER_COLUMN])
    }
  }

  /**
   * Initializes service with using an array of coins.
   * @param coins
   */
  static init (coins) {
    for (const coin of coins) {
      const symbol = coin[APPROVED_TOKENS_COLUMNS.SYMBOL_COLUMN]
      for (const exchangeSymbol of APPROVED_TOKENS_COLUMNS.EXCHANGES_SYMBOLS) {
        const key = symbol + exchangeSymbol.split(' ')[0]
        if (!!coin[exchangeSymbol]) {
          ExchangesService.symbolExchangesSymbols.set(key, coin[exchangeSymbol])
        }
      }
    }
  }

  /**
   * Gets an exchange specific symbol.
   * @param universalSymbol
   * @param exchange
   * @return string
   */
  static getExchangeSpecificSymbol (universalSymbol, exchange) {
    const exchangeSymbol = ExchangesService.symbolExchangesSymbols.has(universalSymbol + exchange) ?
      ExchangesService.symbolExchangesSymbols.get(universalSymbol + exchange) : universalSymbol
    switch (exchange) {
      case EXCHANGES.Exchanges.KRAKEN:
      case EXCHANGES.Exchanges.HOTBIT:
        return exchangeSymbol + ExchangesService.SYMBOL_SUFFIX_FORWARD_SLASH
      case EXCHANGES.Exchanges.BITGET:
      case EXCHANGES.Exchanges.BITRUE:
      case EXCHANGES.Exchanges.COINEX:
      case EXCHANGES.Exchanges.HITBTC:
      case EXCHANGES.Exchanges.ZB:
        return exchangeSymbol + ExchangesService.SYMBOL_SUFFIX
      case EXCHANGES.Exchanges.KUCOIN:
        return exchangeSymbol + ExchangesService.SYMBOL_SUFFIX_HYPHEN
      default:
        return exchangeSymbol + ExchangesService.SYMBOL_SUFFIX_UNDERSCORE
    }
  }

  /**
   * Gets times taxed/moved.
   * @param fromExchange
   * @param toExchange
   * @return number
   */
  static getTimesTaxed (fromExchange, toExchange) {
    if (this.exchangeMoveTimesMap.has(fromExchange))
      return this.exchangeMoveTimesMap.get(fromExchange).get(toExchange)
  }

}

module.exports.ExchangesService = ExchangesService
