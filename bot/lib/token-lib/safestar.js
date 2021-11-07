const ADDRESS_COIN = '0x3c00f8fcc8791fa78daa4a480095ec7d475781e2';
const abi = require('../../abis/Safestar.json');
const TOKEN = require('./base-token/token.js')

class SafeStarPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.SafeStarPrice = SafeStarPrice;