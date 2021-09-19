const ADDRESS_COIN = '0xe8176d414560cfe1bf82fd73b986823b89e4f545'

const abi = require('../../abis/hero.json');
const TOKEN = require('./base-token/token.js')

class HeroPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi, 0)
  }
}

module.exports.HeroPrice = HeroPrice;