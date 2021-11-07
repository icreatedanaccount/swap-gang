const ADDRESS_COIN = '0xFAd8E46123D7b4e77496491769C167FF894d2ACB';
const abi = require('../../abis/Fox.json');
const TOKEN = require('./base-token/token.js')

class FoxPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.FoxPrice = FoxPrice;