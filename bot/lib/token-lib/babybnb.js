const ADDRESS_COIN = '0xc1168B7B85B2BBc8a5C73c007B74E7523B2DA209'
const abi = require('../../abis/Babybnb.json')
const TOKEN = require('./base-token/token.js')

class BabybnbPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.BabybnbPrice = BabybnbPrice
