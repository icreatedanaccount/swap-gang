const ADDRESS_COIN = '0x80dba9c32b7ab5445e482387a5522e24c0ba4c24'

const abi = require('../../abis/xdna.json');
const TOKEN = require('./base-token/token.js')

class XdnaPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.XdnaPrice = XdnaPrice;