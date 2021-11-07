const ADDRESS_COIN = '0x557dd6700e66818af340cce17fd4508ced81fbc1'
const abi = require('../../abis/Papel.json')
const TOKEN = require('./base-token/token.js')

class PapelPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.PapelPrice = PapelPrice