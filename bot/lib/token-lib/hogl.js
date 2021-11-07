const ADDRESS_COIN = '0x04901E72e3BB95400d1D3f8be49c670ec7174EbA'
const abi = require('../../abis/Hogl.json')
const TOKEN = require('./base-token/token.js')

class HoglPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.HoglPrice = HoglPrice