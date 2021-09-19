const ADDRESS_COIN = '0x12e34cdf6a031a10fe241864c32fb03a4fdad739'

const abi = require('../../abis/free.json');
const TOKEN = require('./base-token/token.js')

class FreePrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.FreePrice = FreePrice;