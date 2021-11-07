const ADDRESS_COIN = '0x8850D2c68c632E3B258e612abAA8FadA7E6958E5'
const abi = require('../../abis/Pig.json')
const TOKEN = require('./base-token/token.js')

class PigPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.PigPrice = PigPrice