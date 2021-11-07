const ADDRESS_COIN = '0xf5015995376a35b10dcbd96ba6b6e9de1c9f87c5'
const abi = require('../../abis/Mil.json')
const TOKEN = require('./base-token/token.js')

class MilPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.MilPrice = MilPrice