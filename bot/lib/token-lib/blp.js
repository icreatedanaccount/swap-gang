const ADDRESS_COIN = '0xfe1d7f7a8f0bda6e415593a2e4f82c64b446d404'

const abi = require('../../abis/blp.json');
const TOKEN = require('./base-token/token.js')

class BlpPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.BlpPrice = BlpPrice;