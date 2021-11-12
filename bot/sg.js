// TOKENS LIB IMPORTS
const PORNROCKETLIB = require('./lib/token-lib/pornrocketlib.js')
const ELONGATELIB = require('./lib/token-lib/elongate.js')
const ENERGYXLIB = require('./lib/token-lib/energyx.js')
const FULLSENDLIB = require('./lib/token-lib/fullsend.js')
const KARENLIB = require('./lib/token-lib/karen.js')
const MCONTENTLIB = require('./lib/token-lib/mcontent.js')
const MOONSHOTLIB = require('./lib/token-lib/moonshot.js')
const NAFTYLIB = require('./lib/token-lib/nafty.js')
const SAFEMARSLIB = require('./lib/token-lib/safemars.js')
const SAFEMOONLIB = require('./lib/token-lib/safemoon.js')
const SAFESTARLIB = require('./lib/token-lib/safestar.js')
const WENMOONLIB = require('./lib/token-lib/wenmoon.js')
const YUMMYLIB = require('./lib/token-lib/yummy.js')
const ZEPLIB = require('./lib/token-lib/zep.js')
const VANCATLIB = require('./lib/token-lib/vancat.js')
const GMRLIB = require('./lib/token-lib/gmr.js')
const MILLIB = require('./lib/token-lib/mil.js')
const ASSLIB = require('./lib/token-lib/ass.js')
const DADDYDOGELIB = require('./lib/token-lib/daddydoge.js')
const PIGLIB = require('./lib/token-lib/pig.js')
const LOVELYLIB = require('./lib/token-lib/lovely.js')
const FOXLIB = require('./lib/token-lib/fox.js')
const PAPELLIB = require('./lib/token-lib/papel.js')
const SGOLIB = require('./lib/token-lib/sgo.js')
const MOONSTAR = require('./lib/token-lib/moonstar.js')
const CLULIB = require('./lib/token-lib/clu.js')
const HOGLLIB = require('./lib/token-lib/hogl.js')
const WHIRLLIB = require('./lib/token-lib/whirl.js')
const SAFESUNLIB = require('./lib/token-lib/safesun.js')
const EARNXLIB = require('./lib/token-lib/earnx.js')
const GFCELIB = require('./lib/token-lib/gfce.js')
const SAFESPACEIB = require('./lib/token-lib/safespace.js')
const BSFMLIB = require('./lib/token-lib/bsfm.js')
const LEOSLIB = require('./lib/token-lib/leos.js')
const WSGLIB = require('./lib/token-lib/wsg.js')
const GDTLIB = require('./lib/token-lib/gdt.js')
const HAPPYLIB = require('./lib/token-lib/happy.js')
const BLPLIB = require('./lib/token-lib/blp')
const TCTLIB = require('./lib/token-lib/tct')
const LORDZLIB = require('./lib/token-lib/lordz')
const STOPELONLIB = require('./lib/token-lib/stopelon')
const ALPACALIB = require('./lib/token-lib/alpaca')
const LEXILIB = require('./lib/token-lib/lexi')
const FREELIB = require('./lib/token-lib/free')
const TASTELIB = require('./lib/token-lib/taste')
const HEROLIB = require('./lib/token-lib/hero')
const PROPELLIB = require('./lib/token-lib/propel')
const BABYLIB = require('./lib/token-lib/baby')

const BITMARTLIB = require('./lib/bitmart/bitmartlib')

// OTHER LIBRARIES AND MODELS
const DISCORDBOTLIB = require('./discord/discord-bot')
const NodeCache = require('node-cache')
const Image = require('ascii-art-image')
const BigNumber = require('./lib/bignumber')
const Table = require('cli-table')
const TOKENINFO = require('./models/token-info')
const TOKENORDERS = require('./models/token-orders')
const HEADERS = [
  'Token',
  `Pancake 
Price`,
  `Bitmart 
Min Price`,
  `Bitmart
Max Price`,
  `Bitmart 
Bid Volume`,
  `Forward Bitmart 
USD Volume`,
  `Tokens Bought 
On Pancake`,
  `For. Pancake 
USD Value`,
  `Forward 
Fees`,
  `Forward 
Profit`,
  `Forward 
P.R.`,
  `Reverse 
Profit`,
  `Reverse 
P.R.`,
]
const COLUMN_SIZES = [20, 15, 15, 15, 18, 18, 18, 15, 15, 15, 10, 12, 10]

const discordBotEnabled = process.env.BOTTOKEN != null
let discordBot = null
let profitNotificationCache = null
let reverseProfitNotificationCache = null
if (discordBotEnabled) {
  discordBot = new DISCORDBOTLIB.DiscordBot()
  profitNotificationCache = new NodeCache({stdTTL: parseInt(process.env.TOKENNOTIFCOOLDOWN)})
  reverseProfitNotificationCache = new NodeCache({stdTTL: parseInt(process.env.TOKENNOTIFCOOLDOWN)})
}
const TIMES_MOVED = 2
const image = new Image({filepath: './images/swapgang.png'})
image.write(function (err, rendered) {
  console.log(rendered)
  console.log('Volumetric!')
  console.log('Refresh interval: 10s')

})

// TOKENS LIBRARIES
const prPrice = new PORNROCKETLIB.PornRocketPrice()
const elongatePrice = new ELONGATELIB.ElongatePrice()
const energyxPrice = new ENERGYXLIB.EnergyxPrice()
const fullsendPrice = new FULLSENDLIB.FullsendPrice()
const karenPrice = new KARENLIB.KarenPrice()
const mcontentPrice = new MCONTENTLIB.McontentPrice()
const moonshotPrice = new MOONSHOTLIB.MoonshotPrice()
const naftyPrice = new NAFTYLIB.NaftyPrice()
const safeMarsPrice = new SAFEMARSLIB.SafeMarsPrice()
const safeMoonPrice = new SAFEMOONLIB.SafeMoonPrice()
const safeStarPrice = new SAFESTARLIB.SafeStarPrice()
const wenMoonPrice = new WENMOONLIB.WenoonPrice()
const yummyPrice = new YUMMYLIB.YummyPrice()
const zepPrice = new ZEPLIB.ZepPrice()
const vancatPrice = new VANCATLIB.VancatPrice()
const gmrPrice = new GMRLIB.GmrPrice()
const milPrice = new MILLIB.MilPrice()
const assPrice = new ASSLIB.AssPrice()
const daddydogePrice = new DADDYDOGELIB.DaddyDogePrice()
const pigPrice = new PIGLIB.PigPrice()
const lovelyPrice = new LOVELYLIB.LovelyPrice()
const foxPrice = new FOXLIB.FoxPrice()
const papelPrice = new PAPELLIB.PapelPrice()
const sgoPrice = new SGOLIB.SgoPrice()
const moonstarPrice = new MOONSTAR.MoonstarPrice()
const cluPrice = new CLULIB.CluPrice()
const hoglPrice = new HOGLLIB.HoglPrice()
const whirlPrice = new WHIRLLIB.WhirlPrice()
const safesunPrice = new SAFESUNLIB.SafeSunPrice()
const earnxPrice = new EARNXLIB.EarnxPrice()
const gfcePrice = new GFCELIB.GfcePrice()
const safespacePrice = new SAFESPACEIB.SafeSpacePrice()
const bsfmPrice = new BSFMLIB.BsfmPrice()
const leosPrice = new LEOSLIB.LeosPrice()
const wsgPrice = new WSGLIB.WsgPrice()
const gdtPrice = new GDTLIB.GdtPrice()
const happyPrice = new HAPPYLIB.HappyPrice()
const blpPrice = new BLPLIB.BlpPrice()
const tctPrice = new TCTLIB.TctPrice()
const lordzPrice = new LORDZLIB.LordzPrice()
const stopelonPrice = new STOPELONLIB.StopelonPrice()
const alpacaPrice = new ALPACALIB.AlpacaPrice()
const lexiPrice = new LEXILIB.LexiPrice()
const freePrice = new FREELIB.FreePrice()
const tastePrice = new TASTELIB.TastePrice()
const heroPrice = new HEROLIB.HeroPrice()
const propelPrice = new PROPELLIB.PropelPrice()
const babyPrice = new BABYLIB.BabyPrice()

// BITMART API
const bitmartApi = new BITMARTLIB.BitMartApi()

function infiniteLoop () {
  setTimeout(async () => {
    try {
      // Get currencies list
      const bitmartCurrencyList = await bitmartApi.getCurrencies()

      // Get tokens info
      const pornRocketToken = await getTokenInfo(prPrice, 'PORNROCKET', bitmartCurrencyList, 0.1)
      const elongateToken = await getTokenInfo(elongatePrice, 'ELONGATE', bitmartCurrencyList, 0.1)
      const energyxToken = await getTokenInfo(energyxPrice, 'ENERGYX', bitmartCurrencyList, 0.1)
      const fullsendToken = await getTokenInfo(fullsendPrice, 'FULLSEND', bitmartCurrencyList, 0.1)
      const karenToken = await getTokenInfo(karenPrice, 'KAREN', bitmartCurrencyList, 0.08)
      const mcontentToken = await getTokenInfo(mcontentPrice, 'MCONTENT', bitmartCurrencyList, 0.1)
      const moonshotToken = await getTokenInfo(moonshotPrice, 'MOONSHOT', bitmartCurrencyList, 0.1)
      const naftyToken = await getTokenInfo(naftyPrice, 'NAFTY', bitmartCurrencyList, 0.1)
      const safeMarsToken = await getTokenInfo(safeMarsPrice, 'SAFEMARS', bitmartCurrencyList, 0.04)
      const safeMoonToken = await getTokenInfo(safeMoonPrice, 'SAFEMOON', bitmartCurrencyList, 0.12)
      const safeStarToken = await getTokenInfo(safeStarPrice, 'SAFESTAR', bitmartCurrencyList, 0.1)
      const wenMoonToken = await getTokenInfo(wenMoonPrice, 'WENMOON', bitmartCurrencyList, 0.15)
      const yummyToken = await getTokenInfo(yummyPrice, 'YUMMY', bitmartCurrencyList, 0.09)
      const zepToken = await getTokenInfo(zepPrice, 'ZEP', bitmartCurrencyList, 0.1)
      const vancatToken = await getTokenInfo(vancatPrice, 'VANCAT', bitmartCurrencyList, 0.1)
      const gmrToken = await getTokenInfo(gmrPrice, 'GMR', bitmartCurrencyList, 0.1)
      const milToken = await getTokenInfo(milPrice, 'MIL', bitmartCurrencyList, 0.08)
      const assToken = await getTokenInfo(assPrice, 'ASS', bitmartCurrencyList, 0.1)
      const daddydogeToken = await getTokenInfo(daddydogePrice, 'DADDYDOGE', bitmartCurrencyList, 0.09)
      const pigToken = await getTokenInfo(pigPrice, 'PIG', bitmartCurrencyList, 0.05)
      const lovelyToken = await getTokenInfo(lovelyPrice, 'LOVELY', bitmartCurrencyList, 0)
      const foxToken = await getTokenInfo(foxPrice, 'FOX', bitmartCurrencyList, 0.12)
      const papelToken = await getTokenInfo(papelPrice, 'PAPEL', bitmartCurrencyList, 0.1)
      const sgoToken = await getTokenInfo(sgoPrice, 'SGO', bitmartCurrencyList, 0.12)
      const moonstarToken = await getTokenInfo(moonstarPrice, 'MOONSTAR', bitmartCurrencyList, 0.1)
      const cluToken = await getTokenInfo(cluPrice, 'CLU', bitmartCurrencyList, 0.1)
      const hoglToken = await getTokenInfo(hoglPrice, 'HOGL', bitmartCurrencyList, 0.06)
      const whirlToken = await getTokenInfo(whirlPrice, 'WHIRL', bitmartCurrencyList, 0.02)
      const safesunToken = await getTokenInfo(safesunPrice, 'SAFESUN', bitmartCurrencyList, 0.04)
      const earnxToken = await getTokenInfo(earnxPrice, 'EARNX', bitmartCurrencyList, 0.1)
      const gfceToken = await getTokenInfo(gfcePrice, 'GFCE', bitmartCurrencyList, 0.02)
      const safespaceToken = await getTokenInfo(safespacePrice, 'SAFESPACE', bitmartCurrencyList, 0.1)
      const bsfmToken = await getTokenInfo(bsfmPrice, 'BSFM', bitmartCurrencyList, 0.15)
      const leosToken = await getTokenInfo(leosPrice, 'LEOS', bitmartCurrencyList, 0.02)
      const wsgToken = await getTokenInfo(wsgPrice, 'WSG', bitmartCurrencyList, 0)
      const gdtToken = await getTokenInfo(gdtPrice, 'GDT', bitmartCurrencyList, 0.11)
      const happyToken = await getTokenInfo(happyPrice, 'HAPPY', bitmartCurrencyList, 0.10)
      const blpToken = await getTokenInfo(blpPrice, 'BLP', bitmartCurrencyList, 0)
      const tctToken = await getTokenInfo(tctPrice, 'TCT', bitmartCurrencyList, 0.09)
      const lordzToken = await getTokenInfo(lordzPrice, '$LORDZ', bitmartCurrencyList, 0)
      const stopelonToken = await getTokenInfo(stopelonPrice, 'STOPELON', bitmartCurrencyList, 0.1)
      const alpacaToken = await getTokenInfo(alpacaPrice, 'ALPACA', bitmartCurrencyList, 0)
      const lexiToken = await getTokenInfo(lexiPrice, 'LEXI', bitmartCurrencyList, 0)
      const freeToken = await getTokenInfo(freePrice, 'FREE', bitmartCurrencyList, 0)
      const tasteToken = await getTokenInfo(tastePrice, 'TASTE', bitmartCurrencyList, 0.1)
      const heroToken = await getTokenInfo(heroPrice, '$HERO', bitmartCurrencyList, 0)
      const propelToken = await getTokenInfo(propelPrice, 'PROPEL', bitmartCurrencyList, 0)
      const babyToken = await getTokenInfo(babyPrice, 'BABY', bitmartCurrencyList, 0)

      const tokens = [
        pornRocketToken,
        elongateToken,
        energyxToken,
        fullsendToken,
        karenToken,
        mcontentToken,
        moonshotToken,
        naftyToken,
        safeMarsToken,
        safeMoonToken,
        safeStarToken,
        wenMoonToken,
        yummyToken,
        zepToken,
        vancatToken,
        gmrToken,
        milToken,
        assToken,
        daddydogeToken,
        pigToken,
        lovelyToken,
        foxToken,
        papelToken,
        sgoToken,
        moonstarToken,
        cluToken,
        hoglToken,
        whirlToken,
        safesunToken,
        earnxToken,
        gfceToken,
        safespaceToken,
        bsfmToken,
        leosToken,
        wsgToken,
        gdtToken,
        happyToken,
        blpToken,
        tctToken,
        lordzToken,
        stopelonToken,
        alpacaToken,
        lexiToken,
        freeToken,
        tasteToken,
        heroToken,
        propelToken,
        babyToken
      ]
      printTokensTable(tokens)
      if (discordBotEnabled) {
        const profitableTokens = getProfitableTokens(tokens)
        const reverseProfitableTokens = getReverseProfitableTokens(tokens)
        sendNotifications(profitableTokens, profitNotificationCache)
        sendNotifications(reverseProfitableTokens, reverseProfitNotificationCache)
      }
    }
    catch (e) {
      console.error(e)
    }
    infiniteLoop()
  }, 10000)
}

infiniteLoop()

function printTokensTable (tokens, maxTokens = 20) {
  const table = new Table({head: HEADERS, colWidths: COLUMN_SIZES})
  tokens.sort((a, b) => {
    if (isFinite(b.getMaxProfit() - a.getMaxProfit())) {
      return b.getMaxProfit() - a.getMaxProfit()
    } else {
      return isFinite(a.getMaxProfit()) ? -1 : 1
    }
  })
  tokens = tokens.slice(0, maxTokens)
  tokens.forEach(token => table.push(token.toArray()))
  console.log(table.toString())
}

function getProfitableTokens (tokens, threshold = Number(process.env.PROFITTHRESHOLD)) {
  return tokens.filter(token => token.isProfitable(threshold) && token.isForwardRatioProfitable())
}

function getReverseProfitableTokens (tokens, threshold = Number(process.env.PROFITTHRESHOLD)) {
  return tokens.filter(token => token.isReverseProfitable(threshold) && token.isReverseRatioProfitable())
}

function sendNotifications (tokens, cache, threshold = Number(process.env.PROFITTHRESHOLD)) {
  tokens.filter(token => !cache.get(token.symbol)).forEach(token => {
    cache.set(token.symbol, token)
    discordBot.sendTokenNotification(token, threshold)
  })
}

async function getTokenInfo (onChainPriceLib, symbol, currencyList, tax) {
  const usdtPairSymbol = symbol + '_USDT'
  let pancakePrice = NaN
  let bitmartBidPrice = NaN
  let bitmartAskPrice = NaN
  let bitmartOrders = null
  try {
    pancakePrice = await onChainPriceLib.getLatestPrice()
    const bitMartTicker = await bitmartApi.getTicker(usdtPairSymbol)
    bitmartOrders = await bitmartApi.getOrderBook(usdtPairSymbol)
    bitmartBidPrice = new BigNumber(bitMartTicker['bid_1'])
    bitmartAskPrice = new BigNumber(bitMartTicker['ask_1'])
  }
  catch (e) {
    console.error('Error fetching prices for: ' + symbol)
    // console.error(e)
  }
  return new TOKENINFO.TokenInfo(
    symbol,
    pancakePrice,
    bitmartBidPrice,
    bitmartAskPrice,
    tax,
    TIMES_MOVED,
    new TOKENORDERS.TokenOrders(bitmartOrders),
    getCurrencyInfo(symbol, currencyList))
}

/**
 * Parses a currency list to get a currency information
 * @param symbol
 * @param currencyList
 */
function getCurrencyInfo (symbol, currencyList) {
  return currencyList.find(currency => currency['id'] === symbol)
}

