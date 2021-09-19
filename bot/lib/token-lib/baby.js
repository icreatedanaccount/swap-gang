const ADDRESS_COIN = '0x53E562b9B7E5E94b81f10e96Ee70Ad06df3D2657'

const abi = require('../../abis/baby.json');
const TOKEN = require('./base-token/token.js')

class BabyPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.BabyPrice = BabyPrice;