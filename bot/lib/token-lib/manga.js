const ADDRESS_COIN = '0xc2CB89bBB5BBA6E21db1dFe13493Dfd7dCBabD68'

const abi = require('../../abis/manga.json');
const TOKEN = require('./base-token/token.js')

class MangaPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.MangaPrice = MangaPrice;