const ADDRESS_COIN = '0xd8c202fc83792D98FB94c1FA2FdaC5702A75dF1C'
const abi = require('../../abis/Fullsend.json')
const TOKEN = require('./base-token/token.js')

class FullsendPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.FullsendPrice = FullsendPrice
