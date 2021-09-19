const ADDRESS_COIN = '0x2c8368f8f474ed9af49b87eac77061beb986c2f1'

const abi = require('../../abis/leos.json');
const TOKEN = require('./base-token/token.js')

class LeosPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 10)
  }
}

module.exports.LeosPrice = LeosPrice;