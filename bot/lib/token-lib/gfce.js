const ADDRESS_COIN = '0x5f136383E230F972739FaE2E81E7E774AfE64c66'

const abi = require('../../abis/gfce.json');
const TOKEN = require('./base-token/token.js')

class GfcePrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.GfcePrice = GfcePrice;