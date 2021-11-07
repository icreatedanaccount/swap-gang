const ADDRESS_COIN = '0x2E291e1c9f85a86d0C58Ae15621aaC005a8b2EAD';
const abi = require('../../abis/Zep.json');
const TOKEN = require('./base-token/token.js')

class ZepPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.ZepPrice = ZepPrice;