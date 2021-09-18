const ADDRESS_COIN = '0x7f479d78380ad00341fdd7322fe8aef766e29e5a'

const abi = require('../../abis/whirl.json');
const TOKEN = require('./base-token/token.js')

class WhirlPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.WhirlPrice = WhirlPrice;