const csv = require('csv-parser')
const fs = require('fs')
const path = require('path')

class CoinService {

  constructor () {
    this.coins = []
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
      .on('end', () => console.log(`Successfully loaded data from ${this.coins.length} coins`))
  }
}

module.exports.CoinService = CoinService
