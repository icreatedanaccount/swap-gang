const ADDRESS_COIN = '0x2090c8295769791ab7a3cf1cc6e0aa19f35e441a'

const abi = require('../../abis/gfce.json');
const TOKEN = require('./base-token/token.js')

class GfcePrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.GfcePrice = GfcePrice;