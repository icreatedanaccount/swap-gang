const ADDRESS_COIN = '0xCF9f991b14620f5ad144Eec11f9bc7Bf08987622'
const abi = require('../../abis/PornRocket.json')
const TOKEN = require('./base-token/token.js')

class PornRocketPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.PornRocketPrice = PornRocketPrice
