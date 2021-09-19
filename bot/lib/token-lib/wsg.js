const ADDRESS_COIN = '0xa58950f05fea2277d2608748412bf9f802ea4901'

const abi = require('../../abis/wsg.json');
const TOKEN = require('./base-token/token.js')

class WsgPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.WsgPrice = WsgPrice;