const ADDRESS_COIN = '0x1b41821625d8cfad21cd56491dacd57ecacc83de';
const abi = require('../../abis/Ndc.json');
const TOKEN = require('./base-token/token.js')

class NdcPrice extends TOKEN.TokenPrice {

  constructor () {
    super(ADDRESS_COIN, abi, 9)
  }
}

module.exports.NdcPrice = NdcPrice;