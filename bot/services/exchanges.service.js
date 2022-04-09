const COLUMNS = require('../models/data-columns')

class ExchangesService {

  static symbolExchangesSymbols = new Map()

  static init (coins) {
    for (const coin of coins) {
      const symbol = coin[COLUMNS.SYMBOL_COLUMN]
      for (const exchangeSymbol of COLUMNS.EXCHANGES_SYMBOLS) {
        const key = symbol  + exchangeSymbol.split(' ')[0]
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
  static getExchangeSpecificSymbol(universalSymbol, exchange) {
    return ExchangesService.symbolExchangesSymbols.has(universalSymbol + exchange) ?
      ExchangesService.symbolExchangesSymbols.get(universalSymbol + exchange) : universalSymbol
  }

}

module.exports.ExchangesService = ExchangesService
