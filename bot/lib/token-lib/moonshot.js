const ADDRESS_COIN = '0xd27d3f7f329d93d897612e413f207a4dbe8bf799'
const abi = require('../../abis/Moonshot.json')
const TOKEN = require('./base-token/token.js')

class MoonshotPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.MoonshotPrice = MoonshotPrice
