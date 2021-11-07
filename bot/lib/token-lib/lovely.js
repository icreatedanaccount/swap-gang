const ADDRESS_COIN = '0x9E24415d1e549EBc626a13a482Bb117a2B43e9CF'
const abi = require('../../abis/Lovely.json')
const TOKEN = require('./base-token/token.js')

class LovelyPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi, 10)
  }
}

module.exports.LovelyPrice = LovelyPrice