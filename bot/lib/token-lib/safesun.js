const ADDRESS_COIN = '0xA03C3a233940485D46eE77407343DA3221198427'

const abi = require('../../abis/safesun.json');
const TOKEN = require('./base-token/token.js')

class SafeSunPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.SafeSunPrice = SafeSunPrice;