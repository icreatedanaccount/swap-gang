class TokenConfiguration {

  constructor (chainLib,
               symbol,
               tax,
               exchanges,
               disabledReverseExchanges = []) {
    this.chainLib = chainLib
    this.symbol = symbol
    this.tax = tax
    this.exchanges = exchanges
    this.disabledReverseExchanges = disabledReverseExchanges
  }
}

module.exports.TokenConfiguration = TokenConfiguration
