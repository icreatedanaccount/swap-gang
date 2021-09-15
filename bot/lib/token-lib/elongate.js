const ADDRESS_COIN = '0x2a9718deff471f3bb91fa0eceab14154f150a385'
const abi = require('../../abis/Elongate.json')
const TOKEN = require('./base-token/token.js')

class ElongatePrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.ElongatePrice = ElongatePrice
