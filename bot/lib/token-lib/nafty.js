const ADDRESS_COIN = '0x2eed4682197834708c0ea8d11d683440bbe104d1'
const abi = require('../../abis/Nafty.json')
const TOKEN = require('./base-token/token.js')

class NaftyPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.NaftyPrice = NaftyPrice
