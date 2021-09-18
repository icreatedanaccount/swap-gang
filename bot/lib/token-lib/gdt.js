const ADDRESS_COIN = '0xb7f2bca9b034f8cc143339dd12bb31d3d50cf27a'

const abi = require('../../abis/gdt.json');
const TOKEN = require('./base-token/token.js')

class GdtPrice extends TOKEN.TokenPrice {
  constructor() {
    super(ADDRESS_COIN, abi)
  }
}

module.exports.GdtPrice = GdtPrice;