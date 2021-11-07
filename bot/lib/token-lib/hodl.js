const ADDRESS_COIN = '0x5788105375ecF7F675C29e822FD85fCd84d4cd86'
const abi = require('../../abis/Hodl.json')
const TOKEN = require('./base-token/token.js')

class HodlPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.HodlPrice = HodlPrice