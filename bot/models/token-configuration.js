'use strict';

class TokenConfiguration {

  constructor (symbol,
               blockchain,
               tax,
               decimals,
               address,
               abi,
               contracts,
               exchanges,
               disabledReverseExchanges = []) {
    this.symbol = symbol
    this.blockchain = blockchain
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
