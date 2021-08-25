const PORNROCKETLIB = require('./pornrocketlib.js')
const BITMARTLIB = require('./bitmartlib')
const BigNumber = require('bignumber.js')
const Table = require('cli-table')
const TOKENINFO = require('./models/token-info');
const HEADERS = ['Token', 'Pancake Price', 'Bitmart Price', 'Profit'];

(async function () {
  const WALLET_AMOUNT = new BigNumber(250)
  const TIMES_MOVED = 3
  const prPrice = new PORNROCKETLIB.PornRocketPrice()
  const bitmartPriceApi = new BITMARTLIB.BitMartPrice()

  // Get price every second
  setInterval(async function () {
    coinPrint(prPrice, 'PORNROCKET_USDT', 0.1, 0.5)
  }, 1000)

  async function coinPrint (onChainPriceLib, symbol, tax, additionalFees = 0) {
    const table = new Table({head: HEADERS, colWidths: [20, 30, 30, 35]})
    const pancakePrice = await onChainPriceLib.getLatestPrice()
    const bitmartPrice = new BigNumber((await bitmartPriceApi.getLatestPrice(symbol))['current_price'])
    const tokenInfo = new TOKENINFO.TokenInfo(
      symbol,
      pancakePrice,
      bitmartPrice,
      tax,
      additionalFees,
      WALLET_AMOUNT,
      TIMES_MOVED)

    table.push(tokenInfo.toArray())
    console.log(table.toString())
  }

})()
