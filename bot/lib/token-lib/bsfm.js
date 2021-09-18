const ADDRESS_COIN = '0x7807c55aa1736db8441b95c8c7da060e32abf7ae'

const abi = require('../../abis/bsfm.json');
const TOKEN = require('./base-token/token.js')

class BsfmPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.BsfmPrice = BsfmPrice;