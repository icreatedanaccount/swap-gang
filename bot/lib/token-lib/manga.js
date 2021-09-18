const ADDRESS_COIN = '0xc2cb89bbb5bba6e21db1dfe13493dfd7dcbabd68'

const abi = require('../../abis/manga.json');
const TOKEN = require('./base-token/token.js')

class MangaPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.MangaPrice = MangaPrice;