// TOKENS LIB IMPORTS
const PORNROCKETLIB = require('./token-lib/pornrocketlib.js')
const BABYBNBLIB = require('./token-lib/babybnb.js')
const ELONGATELIB = require('./token-lib/elongate.js')
const ENERGYXLIB = require('./token-lib/energyx.js')
const FULLSENDLIB = require('./token-lib/fullsend.js')
const KARENLIB = require('./token-lib/karen.js')
const MCONTENTLIB = require('./token-lib/mcontent.js')
const MOONSHOTLIB = require('./token-lib/moonshot.js')
const NAFTYLIB = require('./token-lib/nafty.js')
const REALTRUMPTOKENLIB = require('./token-lib/realtrumptoken.js')
const SAFEMARSLIB = require('./token-lib/safemars.js')

const BITMARTLIB = require('./bitmartlib')
const BigNumber = require('bignumber.js')
const Table = require('cli-table')
const TOKENINFO = require('./models/token-info')
const HEADERS = ['Token', 'Pancake Price', 'Bitmart Price', 'Profit'];

(async function () {
  const WALLET_AMOUNT = new BigNumber(250)
  const TIMES_MOVED = 3

  // TOKENS LIBRARIES
  const prPrice = new PORNROCKETLIB.PornRocketPrice()
  const babybnbPrice = new BABYBNBLIB.BabybnbPrice()
  const elongatePrice = new ELONGATELIB.ElongatePrice()
  const energyxPrice = new ENERGYXLIB.EnergyxPrice()
  const fullsendPrice = new FULLSENDLIB.FullsendPrice()
  const karenPrice = new KARENLIB.KarenPrice()
  const mcontentPrice = new MCONTENTLIB.McontentPrice()
  const moonshotPrice = new MOONSHOTLIB.MoonshotPrice()
  const naftyPrice = new NAFTYLIB.NaftyPrice()
  const realTrumpTokenPrice = new REALTRUMPTOKENLIB.RealTrumpTokenPrice()
  const safeMarsPrice = new SAFEMARSLIB.SafeMarsPrice()

  // BITMART PRICE API
  const bitmartPriceApi = new BITMARTLIB.BitMartPrice()

  // Get token information every second
  setInterval(async function () {
    const pornRocketToken = await getTokenInfo(prPrice, 'PORNROCKET_USDT', 0.1, 0.5)
    const babybnbToken = await getTokenInfo(babybnbPrice, 'BABYBNB_USDT', 0.1, 0)
    const elongateToken = await getTokenInfo(elongatePrice, 'ELONGATE_USDT', 0.1, 0)
    const energyxToken = await getTokenInfo(energyxPrice, 'ENERGYX_USDT', 0.1, 2.5)
    const fullsendToken = await getTokenInfo(fullsendPrice, 'FULLSEND_USDT', 0.1, 4.5)
    const karenToken = await getTokenInfo(karenPrice, 'KAREN_USDT', 0.08, 3.5)
    const mcontentToken = await getTokenInfo(mcontentPrice, 'MCONTENT_USDT', 0.1, 5.5)
    const moonshotToken = await getTokenInfo(moonshotPrice, 'MOONSHOT_USDT', 0.1, 0)
    const naftyToken = await getTokenInfo(naftyPrice, 'NAFTY_USDT', 0.1, 0)
    const realTrumpToken = await getTokenInfo(realTrumpTokenPrice, 'RTT_USDT', 0.1, 0)
    const safeMarsToken = await getTokenInfo(safeMarsPrice, 'SAFEMARS_USDT', 0.04, 1.5)
    printTokensTable([
      pornRocketToken,
      babybnbToken,
      elongateToken,
      energyxToken,
      fullsendToken,
      karenToken,
      mcontentToken,
      moonshotToken,
      naftyToken,
      realTrumpToken,
      safeMarsToken])
  }, 1000)

  async function printTokensTable (tokens) {
    const table = new Table({head: HEADERS, colWidths: [20, 30, 30, 20]})
    tokens.sort((a, b) => (a.swapProfit.toNumber() < b.swapProfit.toNumber()) ? 1 : -1)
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
