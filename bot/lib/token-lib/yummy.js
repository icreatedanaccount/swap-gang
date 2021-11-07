const ADDRESS_COIN = '0xB003C68917BaB76812797d1b8056822f48E2e4fe';
const abi = require('../../abis/Yummy.json');
const TOKEN = require('./base-token/token.js')

class YummyPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.YummyPrice = YummyPrice;