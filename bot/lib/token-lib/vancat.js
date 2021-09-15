const ADDRESS_COIN = '0x8597ba143AC509189E89aaB3BA28d661A5dD9830';
const abi = require('../../abis/Vancat.json');
const TOKEN = require('./base-token/token.js')

class VancatPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 18)
  }
}

module.exports.VancatPrice = VancatPrice;