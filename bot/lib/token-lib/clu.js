const ADDRESS_COIN = '0x1162e2efce13f99ed259ffc24d99108aaa0ce935'
const abi = require('../../abis/Clu.json')
const TOKEN = require('./base-token/token.js')

class CluPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.CluPrice = CluPrice