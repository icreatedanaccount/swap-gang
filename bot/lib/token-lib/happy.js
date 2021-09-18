const ADDRESS_COIN = '0xb0b924c4a31b7d4581a7f78f57cee1e65736be1d'

const abi = require('../../abis/happy.json');
const TOKEN = require('./base-token/token.js')

class HappyPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.HappyPrice = HappyPrice;