const PORNROCKETLIB = require('./pornrocketlib.js')
const BABYBNBLIB = require('./babybnb.js')
const ELONGATELIB = require('./elongate.js')
const ENERGYXLIB = require('./energyx.js')
const BITMARTLIB = require('./bitmartlib')
const BigNumber = require('bignumber.js')
const Table = require('cli-table')
const TOKENINFO = require('./models/token-info');
const HEADERS = ['Token', 'Pancake Price', 'Bitmart Price', 'Profit'];

(async function () {
  const WALLET_AMOUNT = new BigNumber(250)
  const TIMES_MOVED = 3

  // TOKENS LIBRARIES
  const prPrice = new PORNROCKETLIB.PornRocketPrice()
  const babybnbPrice = new BABYBNBLIB.BabybnbPrice()
  const elongatePrice = new ELONGATELIB.ElongatePrice()
  const energyxPrice = new ENERGYXLIB.EnergyxPrice()

  // BITMART PRICE API
  const bitmartPriceApi = new BITMARTLIB.BitMartPrice()

  // Get price every second
  setInterval(async function () {
    const pornRocketToken = await getTokenInfo(prPrice, 'PORNROCKET_USDT', 0.1, 0.5)
    const babybnbToken = await getTokenInfo(babybnbPrice, 'BABYBNB_USDT', 0.1, 0)
    const elongateToken = await getTokenInfo(elongatePrice, 'ELONGATE_USDT', 0.1, 0)
    const energyxToken = await getTokenInfo(energyxPrice, 'ENERGYX_USDT', 0.1, 2.5)
    coinPrint([pornRocketToken, babybnbToken, elongateToken, energyxToken])
  }, 1000)

  async function coinPrint (tokens) {
    const table = new Table({head: HEADERS, colWidths: [20, 30, 30, 20]})
    tokens.forEach(token => table.push(token.toArray()))
    console.log(table.toString())
  }

  async function getTokenInfo (onChainPriceLib, symbol, tax, additionalFees = 0) {
    const pancakePrice = await onChainPriceLib.getLatestPrice()
    const bitmartPrice = new BigNumber((await bitmartPriceApi.getLatestPrice(symbol))['current_price'])
    return new TOKENINFO.TokenInfo(
      symbol,
      pancakePrice,
      bitmartPrice,
      tax,
      additionalFees,
      WALLET_AMOUNT,
      TIMES_MOVED)
  }

})()
