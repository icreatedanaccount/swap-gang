const ADDRESS_COIN = '0x2541be91fe0d220ffcbe65f11d88217a87a43bda'

const abi = require('../../abis/lordz.json');
const TOKEN = require('./base-token/token.js')

class LordzPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.LordzPrice = LordzPrice;