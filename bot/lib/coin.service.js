const csv = require('csv-parser')
const fs = require('fs')
const path = require('path')

// CSV COLUMNS
const TOKEN_NAME_COLUMN = 'Token Name'
const TAX_COLUMN = 'Tax %'
const CONTRACT_ADDRESS_COLUMN = 'Contract Address'
const DECIMALS_COLUMN = 'Decimals'
const ABI_COLUMN = 'contract ABIS'

class CoinService {

  constructor () {
    this.coins = []
    this.symbolAddressMap = new Map()
    this.symbolTaxMap = new Map()
    this.symbolDecimalsMap = new Map()
    this.symbolABIMap = new Map()
    this.loadCoinData()
  }

  /**
   * Load data from "../data/4.CoinABIS.xlsx - BSC Coin ABIs.csv".
   */
  loadCoinData () {
    const dataPath = path.join(__dirname, '..', 'data', '4.CoinABIS.xlsx - BSC Coin ABIs.csv')
    console.log('Loading coin data from: ' + dataPath)
    fs.createReadStream(dataPath)
      .pipe(csv())
      .on('data', (data) => this.coins.push(data))
      .on('end', () => this.populateMappings(this.coins))
  }

  /**
   * Populates mappings from a coins array.
   * @param coins {object[]}
   */
  populateMappings (coins) {
    coins.forEach(coin => {
      this.symbolAddressMap.set(coin[TOKEN_NAME_COLUMN], coin[CONTRACT_ADDRESS_COLUMN])
      this.symbolTaxMap.set(coin[TOKEN_NAME_COLUMN], coin[TAX_COLUMN])
      this.symbolDecimalsMap.set(coin[TOKEN_NAME_COLUMN], coin[DECIMALS_COLUMN])
      this.symbolABIMap.set(coin[TOKEN_NAME_COLUMN], coin[ABI_COLUMN])
    })
    console.log(`Successfully loaded data from ${coins.length} coins`)
  }

  /**
   * Gets a coin address using its symbol.
   * @param symbol
   * @return {string}
   */
  getAddress (symbol) {
    return this.symbolAddressMap.get(symbol)
  }

  /**
   * Gets a coin decimals using its symbol.
   * @param symbol
   * @return {number}
   */
  getDecimals (symbol) {
    return this.symbolDecimalsMap.has(symbol) ? this.symbolDecimalsMap.get(symbol) : 0
  }

  /**
   * Gets a coin ABI using its symbol.
   * @param symbol
   * @return {number | undefined}
   */
  getABI (symbol) {
    return this.symbolABIMap.get(symbol)
  }

  /**
   * Returns all symbols.
   * @return {string[]}
   */
  getSymbols () {
    return Array.from(this.symbolAddressMap.keys())
  }
}

module.exports.CoinService = CoinService
