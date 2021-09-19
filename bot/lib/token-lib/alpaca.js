const ADDRESS_COIN = '0x8f0528ce5ef7b51152a59745befdd91d97091d2f'

const abi = require('../../abis/alpaca.json');
const TOKEN = require('./base-token/token.js')

class AlpacaPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.AlpacaPrice = AlpacaPrice;