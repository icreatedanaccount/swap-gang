const ADDRESS_COIN = '0x799e1cf88a236e42b4a87c544a22a94ae95a6910'
const abi = require('../../abis/Mcontent.json')
const TOKEN = require('./base-token/token.js')

class McontentPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi, 12)
  }
}

module.exports.McontentPrice = McontentPrice
