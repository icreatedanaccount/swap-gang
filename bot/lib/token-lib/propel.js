const ADDRESS_COIN = '0x9b44df3318972be845d83f961735609137c4c23c'

const abi = require('../../abis/propel.json');
const TOKEN = require('./base-token/token.js')

class PropelPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.PropelPrice = PropelPrice;