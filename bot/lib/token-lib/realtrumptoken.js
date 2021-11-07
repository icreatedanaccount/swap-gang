const ADDRESS_COIN = '0xf41082c4cb71fb4628a9b17214b2624e0e2048a9'
const abi = require('../../abis/RealTrumpToken.json')
const TOKEN = require('./base-token/token.js')

class RealTrumpTokenPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.RealTrumpTokenPrice = RealTrumpTokenPrice
