class TokenConfiguration {

  constructor (chainLib,
               symbol,
               tax,
               exchanges) {
    this.chainLib = chainLib
    this.symbol = symbol
    this.tax = tax
    this.exchanges = exchanges
  }
}

module.exports.TokenConfiguration = TokenConfiguration
