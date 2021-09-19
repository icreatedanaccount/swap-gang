const ADDRESS_COIN = '0x41a95f152e50fffd7184d9388956a2d0b8756ba9'

const abi = require('../../abis/lexi.json');
const TOKEN = require('./base-token/token.js')

class LexiPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.LexiPrice = LexiPrice;