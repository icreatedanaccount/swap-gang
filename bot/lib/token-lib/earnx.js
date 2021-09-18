const ADDRESS_COIN = '0x9c28e48ea9170d9a9cb76d338655b8bd4124bc7a'

const abi = require('../../abis/earnx.json');
const TOKEN = require('./base-token/token.js')

class EarnxPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.EarnxPrice = EarnxPrice;