const ADDRESS_COIN = '0xe5d46cc0fd592804b36f9dc6d2ed7d4d149ebd6f';
const abi = require('../../abis/Sgo.json');
const TOKEN = require('./base-token/token.js')

class SgoPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.SgoPrice = SgoPrice;