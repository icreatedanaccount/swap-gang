class TokenConfiguration {

  constructor (symbol,
               tax,
               decimals,
               address,
               abi,
               contracts,
               exchanges,
               disabledReverseExchanges = []) {
    this.symbol = symbol
    this.tax = tax
    this.decimals = decimals
    this.address = address
    this.abi = abi
    this.contracts = contracts
    this.exchanges = exchanges
    this.disabledReverseExchanges = disabledReverseExchanges
  }
}

module.exports.TokenConfiguration = TokenConfiguration
