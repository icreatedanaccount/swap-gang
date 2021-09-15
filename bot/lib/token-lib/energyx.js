const ADDRESS_COIN = '0xBBe899c61198D1826a43e20ea19efC46E50c2B00'
const abi = require('../../abis/Energyx.json')
const TOKEN = require('./base-token/token.js')

class EnergyxPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi, 10)
  }
}

module.exports.EnergyxPrice = EnergyxPrice
