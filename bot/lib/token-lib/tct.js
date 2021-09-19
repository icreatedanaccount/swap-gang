const ADDRESS_COIN = '0xb036f689bd98b4bd3bd648fa09a23e54d839a859'

const abi = require('../../abis/tct.json');
const TOKEN = require('./base-token/token.js')

class TctPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.TctPrice = TctPrice;