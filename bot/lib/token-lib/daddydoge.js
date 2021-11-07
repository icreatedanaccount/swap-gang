const ADDRESS_COIN = '0x7ccE94C0B2C8aE7661f02544E62178377Fe8cF92'
const abi = require('../../abis/Daddydoge.json')
const TOKEN = require('./base-token/token.js')

class DaddyDogePrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.DaddyDogePrice = DaddyDogePrice