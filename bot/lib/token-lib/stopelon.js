const ADDRESS_COIN = '0xd83cec69ed9d8044597a793445c86a5e763b0e3d'

const abi = require('../../abis/stopelon.json');
const TOKEN = require('./base-token/token.js')

class StopelonPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.StopelonPrice = StopelonPrice;