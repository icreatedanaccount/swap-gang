const ADDRESS_COIN = '0xdb238123939637d65a03e4b2b485650b4f9d91cb'

const abi = require('../../abis/taste.json');
const TOKEN = require('./base-token/token.js')

class TastePrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.TastePrice = TastePrice;