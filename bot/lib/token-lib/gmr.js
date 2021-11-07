const ADDRESS_COIN = '0x0523215DCafbF4E4aA92117d13C6985a3BeF27D7'
const abi = require('../../abis/Gmr.json')
const TOKEN = require('./base-token/token.js')

class GmrPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.GmrPrice = GmrPrice