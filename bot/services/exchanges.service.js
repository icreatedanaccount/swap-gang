const COLUMNS = require('../models/data-columns')
const DigifinexApi = require('../lib/digifinex/digifinex')
const BitMartApi = require('../lib/bitmart/bitmartlib')
const LBankApi = require('../lib/lbank/lbank')
const MexcApi = require('../lib/mexc/mexc')
const GateIOApi = require('../lib/gateio/gateio')
const EXCHANGES = require('../models/exchanges')

class ExchangesService {

  static symbolExchangesSymbols = new Map()
  exchangeCurrencyStateMap = new Map()
  bitMartApi = new BitMartApi.BitMartApi()

  /**
   * Populates currencies state for each exchange.
   */
  populateExchangeCurrenciesState () {

    // BITMART
    this.bitMartApi.getCurrencies().then(currencies => {
      const symbolToStateMap = new Map(currencies.map(currency => [currency?.id + '_USDT', currency]))
      this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.BITMART, symbolToStateMap)
    })

    // DIGIFINEX
    DigifinexApi.DigifinexApi.getCurrencies().then(currencies => {
      const symbolToStateMap = new Map(currencies.map(currency => [currency?.currency + '_USDT', currency]))
      this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.DIGIFINEX, symbolToStateMap)
    })

    // LBANK
    LBankApi.LBankApi.getCurrencies().then(currencies => {
      const bscCurrencies = currencies.filter(currency => currency.chain === 'bep20(bsc)')
      const symbolToStateMap = new Map(bscCurrencies.map(currency => [currency?.assetCode?.toUpperCase() + '_USDT', currency]))
      this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.LBANK, symbolToStateMap)
    })

    // MEXC
    MexcApi.MexcApi.getCurrencies().then(currencies => {
      const bscCurrencies = currencies.filter(
        currency => currency != null && currency.coins.filter(coin => coin.chain === 'BEP20(BSC)').length === 1
      ).map(currency => ({...currency, ...currency.coins.find(coin => coin.chain === 'BEP20(BSC)')}))
      const symbolToStateMap = new Map(bscCurrencies.map(currency => [currency?.currency + '_USDT', currency]))
      this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.MEXC, symbolToStateMap)
    })

    // GATEIO
    GateIOApi.GateIOApi.getCurrencies().then(currencies => {
      const bscCurrencies = currencies.filter(currency => currency != null && currency.currency != null && currency.chain === 'BSC')
      const symbolToStateMap = new Map(bscCurrencies.map(currency =>
        // Some currencies include '_BSC', strip and replace with '_USDT'
        [(currency.currency.includes('_') ? currency.currency.split('_')[0] : currency.currency) + '_USDT', currency]))
      this.exchangeCurrencyStateMap.set(EXCHANGES.Exchanges.GATEIO, symbolToStateMap)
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

  static init (coins) {
    for (const coin of coins) {
      const symbol = coin[COLUMNS.SYMBOL_COLUMN]
      for (const exchangeSymbol of COLUMNS.EXCHANGES_SYMBOLS) {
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
    return ExchangesService.symbolExchangesSymbols.has(universalSymbol + exchange) ?
      ExchangesService.symbolExchangesSymbols.get(universalSymbol + exchange) : universalSymbol
  }

}

module.exports.ExchangesService = ExchangesService
