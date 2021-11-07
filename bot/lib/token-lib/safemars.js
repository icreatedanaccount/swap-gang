const ADDRESS_COIN = '0x3ad9594151886ce8538c1ff615efa2385a8c3a88'
const abi = require('../../abis/Safemars.json')
const TOKEN = require('./base-token/token.js')

class SafeMarsPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.SafeMarsPrice = SafeMarsPrice
