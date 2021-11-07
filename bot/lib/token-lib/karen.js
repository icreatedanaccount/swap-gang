const ADDRESS_COIN = '0xFD42728b76772A82cCaD527E298Dd15A55F4DdD6'
const abi = require('../../abis/Karen.json')
const TOKEN = require('./base-token/token.js')

class KarenPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.KarenPrice = KarenPrice
