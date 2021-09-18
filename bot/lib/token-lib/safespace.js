const ADDRESS_COIN = '0xe1db3d1ee5cfe5c6333be96e6421f9bd5b85c987'

const abi = require('../../abis/safespace.json');
const TOKEN = require('./base-token/token.js')

class SafeSpacePrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.SafeSpacePrice = SafeSpacePrice;