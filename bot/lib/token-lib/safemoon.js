const ADDRESS_COIN = '0x8076C74C5e3F5852037F31Ff0093Eeb8c8ADd8D3'
const abi = require('../../abis/Safemoon.json')
const TOKEN = require('./base-token/token.js')

class SafeMoonPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.SafeMoonPrice = SafeMoonPrice
