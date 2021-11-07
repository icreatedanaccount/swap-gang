const ADDRESS_COIN = '0xCe5814eFfF15D53EFd8025B9F2006D4d7D640b9B'
const abi = require('../../abis/Moonstar.json')
const TOKEN = require('./base-token/token.js')

class MoonstarPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.MoonstarPrice = MoonstarPrice
