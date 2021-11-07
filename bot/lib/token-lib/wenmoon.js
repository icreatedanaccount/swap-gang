const ADDRESS_COIN = '0xb93ba7DC61ECFced69067151FC00C41cA369A797';
const abi = require('../../abis/Wenmoon');
const TOKEN = require('./base-token/token.js')

class WenoonPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi, 11)
  }
}

module.exports.WenoonPrice = WenoonPrice;