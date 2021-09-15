const ADDRESS_COIN = '0x016C285d5b918B92aa85EF1e147498BADfe30d69'

const abi = require('../../abis/100x.json');
const TOKEN = require('./base-token/token.js')

class X100xPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.X100xPrice = X100xPrice;