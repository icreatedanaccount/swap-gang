const ADDRESS_COIN = '0x7c63f96feafacd84e75a594c00fac3693386fbf0'
const abi = require('../../abis/Ass.json')
const TOKEN = require('./base-token/token.js')

class AssPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.AssPrice = AssPrice