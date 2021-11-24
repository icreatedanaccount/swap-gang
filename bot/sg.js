// TOKENS LIB IMPORTS
const PORNROCKETLIB = require('./lib/token-lib/pornrocketlib.js')
const ELONGATELIB = require('./lib/token-lib/elongate.js')
const ENERGYXLIB = require('./lib/token-lib/energyx.js')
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
const BSFMLIB = require('./lib/token-lib/bsfm.js')
const LEOSLIB = require('./lib/token-lib/leos.js')
const WSGLIB = require('./lib/token-lib/wsg.js')
const GDTLIB = require('./lib/token-lib/gdt.js')
const HAPPYLIB = require('./lib/token-lib/happy.js')
const BLPLIB = require('./lib/token-lib/blp')
const TCTLIB = require('./lib/token-lib/tct')
const LORDZLIB = require('./lib/token-lib/lordz')
const STOPELONLIB = require('./lib/token-lib/stopelon')
const LEXILIB = require('./lib/token-lib/lexi')
const FREELIB = require('./lib/token-lib/free')
const TASTELIB = require('./lib/token-lib/taste')
const HEROLIB = require('./lib/token-lib/hero')
const PROPELLIB = require('./lib/token-lib/propel')
const BABYLIB = require('./lib/token-lib/baby')
const BETULIB = require('./lib/token-lib/betu')
const CRDBLIB = require('./lib/token-lib/crdn')
const AFENLIB = require('./lib/token-lib/afen')
const ALICELIB = require('./lib/token-lib/alice')
const ALLEYLIB = require('./lib/token-lib/alley')
const ALTRUCOINLIB = require('./lib/token-lib/altrucoin')
const AMCLIB = require('./lib/token-lib/amc')
const ANYLIB = require('./lib/token-lib/any')
const BBTLIB = require('./lib/token-lib/bbt')
const BREWLIB = require('./lib/token-lib/brew')
const BUGGLIB = require('./lib/token-lib/bugg')
const WSBLIB = require('./lib/token-lib/wsb')
const VCSPERMLIB = require('./lib/token-lib/vcsperm')
const DBZLIB = require('./lib/token-lib/dbz')
const MRCRLIB = require('./lib/token-lib/mrcr')
const FTSLIB = require('./lib/token-lib/fts')
const ETERNALLIB = require('./lib/token-lib/eternal')
const GOALLIB = require('./lib/token-lib/goal')
const DFCLIB = require('./lib/token-lib/dfc')
const XWGLIB = require('./lib/token-lib/xwg')
const CTTLIB = require('./lib/token-lib/ctt')
const BMELIB = require('./lib/token-lib/bme')
const BONDLYLIB = require('./lib/token-lib/bondly')
const BPAYLIB = require('./lib/token-lib/bpay')
const BUSTLIB = require('./lib/token-lib/bust')
const CDTCLIB = require('./lib/token-lib/cdtc')
const DESLIB = require('./lib/token-lib/des')
const DVDXLIB = require('./lib/token-lib/dvdx')
const EGRLIB = require('./lib/token-lib/egr')
const STACKLIB = require('./lib/token-lib/stack')
const USELESSLIB = require('./lib/token-lib/useless')
const FINELIB = require('./lib/token-lib/fine')
const FUELLIB = require('./lib/token-lib/fuel')
const FUKULIB = require('./lib/token-lib/fuku')
const GHCLIB = require('./lib/token-lib/ghc')
const GHDLIB = require('./lib/token-lib/ghd')
const HODLIB = require('./lib/token-lib/hod')
const HUGOLIB = require('./lib/token-lib/hugo')
const JADELIB = require('./lib/token-lib/jade')
const JULDLIB = require('./lib/token-lib/juld')
const KINGSHIBLIB = require('./lib/token-lib/kingshib')
const LANCLIB = require('./lib/token-lib/lanc')
const MOKLIB = require('./lib/token-lib/mok')
const MONILIB = require('./lib/token-lib/moni')
const NABOXLIB = require('./lib/token-lib/nabox')
const NAOSLIB = require('./lib/token-lib/naos')
const PIZALIB = require('./lib/token-lib/piza')
const PKRLIB = require('./lib/token-lib/pkr')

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
const debugEnabled = process.env.DEBUG === 'true'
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
  console.log('I got blue, I got green, what you want?')
})

// TOKENS LIBRARIES
const prPrice = new PORNROCKETLIB.PornRocketPrice()
const elongatePrice = new ELONGATELIB.ElongatePrice()
const energyxPrice = new ENERGYXLIB.EnergyxPrice()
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
const bsfmPrice = new BSFMLIB.BsfmPrice()
const leosPrice = new LEOSLIB.LeosPrice()
const wsgPrice = new WSGLIB.WsgPrice()
const gdtPrice = new GDTLIB.GdtPrice()
const happyPrice = new HAPPYLIB.HappyPrice()
const blpPrice = new BLPLIB.BlpPrice()
const tctPrice = new TCTLIB.TctPrice()
const lordzPrice = new LORDZLIB.LordzPrice()
const stopelonPrice = new STOPELONLIB.StopelonPrice()
const lexiPrice = new LEXILIB.LexiPrice()
const freePrice = new FREELIB.FreePrice()
const tastePrice = new TASTELIB.TastePrice()
const heroPrice = new HEROLIB.HeroPrice()
const propelPrice = new PROPELLIB.PropelPrice()
const babyPrice = new BABYLIB.BabyPrice()
const betuPrice = new BETULIB.BetuPrice()
const crdnPrice = new CRDBLIB.CrdnPrice()
const afenPrice = new AFENLIB.AfenPrice()
const alicePrice = new ALICELIB.AlicePrice()
const alleyPrice = new ALLEYLIB.AlleyPrice()
const altrucoinPrice = new ALTRUCOINLIB.AltrucoinPrice()
const amcPrice = new AMCLIB.AmcPrice()
const anyPrice = new ANYLIB.AnyPrice()
const bbtPrice = new BBTLIB.BbtPrice()
const brewPrice = new BREWLIB.BrewPrice()
const buggPrice = new BUGGLIB.BuggPrice()
const wsbPrice = new WSBLIB.WsbPrice()
const vcspermPrice = new VCSPERMLIB.VcspermPrice()
const dbzPrice = new DBZLIB.DbzPrice()
const mrcrPrice = new MRCRLIB.MrcrPrice()
const ftsPrice = new FTSLIB.FtsPrice()
const eternalPrice = new ETERNALLIB.EternalPrice()
const goalPrice = new GOALLIB.GoalPrice()
const dfcPrice = new DFCLIB.DfcPrice()
const xwgPrice = new XWGLIB.XwgPrice
const cttPrice = new CTTLIB.CttPrice()
const bmePrice = new BMELIB.BmePrice()
const bondlyPrice = new BONDLYLIB.BondlyPrice()
const bpayPrice = new BPAYLIB.BpayPrice()
const bustPrice = new BUSTLIB.BustPrice()
const cdtcPrice = new CDTCLIB.CdtcPrice()
const desPrice = new DESLIB.DesPrice()
const dvdxPrice = new DVDXLIB.DvdxPrice()
const egrPrice = new EGRLIB.EgrPrice()
const stackPrice = new STACKLIB.StackPrice()
const uselessPrice = new USELESSLIB.UselessPrice()
const finePrice = new FINELIB.FinePrice()
const fuelPrice = new FUELLIB.FuelPrice()
const fukuPrice = new FUKULIB.FukuPrice()
const ghcPrice = new GHCLIB.GhcPrice()
const ghdPrice = new GHDLIB.GhdPrice()
const hodPrice = new HODLIB.HodPrice()
const hugoPrice = new HUGOLIB.HugoPrice()
const jadePrice = new JADELIB.JadePrice()
const juldPrice = new JULDLIB.JuldPrice()
const kingshibPrice = new KINGSHIBLIB.KingshibPrice()
const lancPrice = new LANCLIB.LancPrice()
const mokPrice = new MOKLIB.MokPrice()
const moniPrice = new MONILIB.MoniPrice()
const naboxPrice = new NABOXLIB.NaboxPrice()
const naosPrice = new NAOSLIB.NaosPrice()
const pizaPrice = new PIZALIB.PizaPrice()
const pkrPrice = new PKRLIB.PkrPrice()

// BITMART API
const bitmartApi = new BITMARTLIB.BitMartApi()

function infiniteLoop () {
  setTimeout(async () => {
    try {
      // Get currencies list
      const bitmartCurrencyList = await bitmartApi.getCurrencies()

      const tokens = [
        await getTokenInfo(prPrice, 'PORNROCKET', bitmartCurrencyList, 0.1),
        await getTokenInfo(elongatePrice, 'ELONGATE', bitmartCurrencyList, 0.1),
        await getTokenInfo(energyxPrice, 'ENERGYX', bitmartCurrencyList, 0.1),
        await getTokenInfo(karenPrice, 'KAREN', bitmartCurrencyList, 0.08),
        await getTokenInfo(mcontentPrice, 'MCONTENT', bitmartCurrencyList, 0.1),
        await getTokenInfo(moonshotPrice, 'MOONSHOT', bitmartCurrencyList, 0.1),
        await getTokenInfo(naftyPrice, 'NAFTY', bitmartCurrencyList, 0.1),
        await getTokenInfo(safeMarsPrice, 'SAFEMARS', bitmartCurrencyList, 0.04),
        await getTokenInfo(safeMoonPrice, 'SAFEMOON', bitmartCurrencyList, 0.12),
        await getTokenInfo(safeStarPrice, 'SAFESTAR', bitmartCurrencyList, 0.1),
        await getTokenInfo(wenMoonPrice, 'WENMOON', bitmartCurrencyList, 0.15),
        await getTokenInfo(yummyPrice, 'YUMMY', bitmartCurrencyList, 0.09),
        await getTokenInfo(zepPrice, 'ZEP', bitmartCurrencyList, 0.1),
        await getTokenInfo(vancatPrice, 'VANCAT', bitmartCurrencyList, 0.1),
        await getTokenInfo(gmrPrice, 'GMR', bitmartCurrencyList, 0.1),
        await getTokenInfo(milPrice, 'MIL', bitmartCurrencyList, 0.08),
        await getTokenInfo(assPrice, 'ASS', bitmartCurrencyList, 0.1),
        await getTokenInfo(daddydogePrice, 'DADDYDOGE', bitmartCurrencyList, 0.09),
        await getTokenInfo(pigPrice, 'PIG', bitmartCurrencyList, 0.05),
        await getTokenInfo(lovelyPrice, 'LOVELY', bitmartCurrencyList, 0),
        await getTokenInfo(foxPrice, 'FOX', bitmartCurrencyList, 0.12),
        await getTokenInfo(papelPrice, 'PAPEL', bitmartCurrencyList, 0.1),
        await getTokenInfo(sgoPrice, 'SGO', bitmartCurrencyList, 0.12),
        await getTokenInfo(moonstarPrice, 'MOONSTAR', bitmartCurrencyList, 0.1),
        await getTokenInfo(cluPrice, 'CLU', bitmartCurrencyList, 0.1),
        await getTokenInfo(hoglPrice, 'HOGL', bitmartCurrencyList, 0.06),
        await getTokenInfo(whirlPrice, 'WHIRL', bitmartCurrencyList, 0.02),
        await getTokenInfo(safesunPrice, 'SAFESUN', bitmartCurrencyList, 0.04),
        await getTokenInfo(earnxPrice, 'EARNX', bitmartCurrencyList, 0.1),
        await getTokenInfo(gfcePrice, 'GFCE', bitmartCurrencyList, 0.02),
        await getTokenInfo(bsfmPrice, 'BSFM', bitmartCurrencyList, 0.15),
        await getTokenInfo(leosPrice, 'LEOS', bitmartCurrencyList, 0.02),
        await getTokenInfo(wsgPrice, 'WSG', bitmartCurrencyList, 0),
        await getTokenInfo(gdtPrice, 'GDT', bitmartCurrencyList, 0.11),
        await getTokenInfo(happyPrice, 'HAPPY', bitmartCurrencyList, 0.10),
        await getTokenInfo(blpPrice, 'BLP', bitmartCurrencyList, 0),
        await getTokenInfo(tctPrice, 'TCT', bitmartCurrencyList, 0.09),
        await getTokenInfo(lordzPrice, '$LORDZ', bitmartCurrencyList, 0),
        await getTokenInfo(stopelonPrice, 'STOPELON', bitmartCurrencyList, 0.1),
        await getTokenInfo(lexiPrice, 'LEXI', bitmartCurrencyList, 0),
        await getTokenInfo(freePrice, 'FREE', bitmartCurrencyList, 0),
        await getTokenInfo(tastePrice, 'TASTE', bitmartCurrencyList, 0.1),
        await getTokenInfo(heroPrice, '$HERO', bitmartCurrencyList, 0),
        await getTokenInfo(propelPrice, 'PROPEL', bitmartCurrencyList, 0),
        await getTokenInfo(babyPrice, 'BABY', bitmartCurrencyList, 0),
        await getTokenInfo(betuPrice, 'BETU', bitmartCurrencyList, 0),
        await getTokenInfo(crdnPrice, '$CRDN', bitmartCurrencyList, 0),
        await getTokenInfo(afenPrice, 'AFEN', bitmartCurrencyList, 0),
        await getTokenInfo(alicePrice, 'ALICE', bitmartCurrencyList, 0),
        await getTokenInfo(alleyPrice, 'ALLEY', bitmartCurrencyList, 0),
        await getTokenInfo(altrucoinPrice, 'ALTRUCOIN', bitmartCurrencyList, 0.1),
        await getTokenInfo(amcPrice, 'AMC', bitmartCurrencyList, 0),
        await getTokenInfo(anyPrice, 'ANY', bitmartCurrencyList, 0),
        await getTokenInfo(bbtPrice, 'BBT', bitmartCurrencyList, 0),
        await getTokenInfo(brewPrice, 'BREW', bitmartCurrencyList, 0),
        await getTokenInfo(buggPrice, 'BUGG', bitmartCurrencyList, 0.1),
        await getTokenInfo(wsbPrice, 'WSB', bitmartCurrencyList, 0),
        await getTokenInfo(vcspermPrice, 'VCSPERM', bitmartCurrencyList, .1),
        await getTokenInfo(dbzPrice, 'DBZ', bitmartCurrencyList, 0.04),
        await getTokenInfo(mrcrPrice, 'MRCR', bitmartCurrencyList, 0),
        await getTokenInfo(ftsPrice, '$FTS', bitmartCurrencyList, 0.06),
        await getTokenInfo(eternalPrice, 'ETERNAL', bitmartCurrencyList, 0),
        await getTokenInfo(goalPrice, 'GOAL', bitmartCurrencyList, 0),
        await getTokenInfo(dfcPrice, 'DFC', bitmartCurrencyList, 0),
        await getTokenInfo(xwgPrice, 'XWG', bitmartCurrencyList, 0),
        await getTokenInfo(cttPrice, 'CTT', bitmartCurrencyList, 0.05),
        await getTokenInfo(bmePrice, 'BME', bitmartCurrencyList, 0),
        await getTokenInfo(bondlyPrice, 'BONDLY', bitmartCurrencyList, 0),
        await getTokenInfo(bpayPrice, 'BPAY', bitmartCurrencyList, 0.1),
        await getTokenInfo(bustPrice, 'BUST', bitmartCurrencyList, 0),
        await getTokenInfo(cdtcPrice, 'CDTC', bitmartCurrencyList, 0),
        await getTokenInfo(desPrice, 'DES', bitmartCurrencyList, 0),
        await getTokenInfo(dvdxPrice, 'DVDX', bitmartCurrencyList, 0),
        await getTokenInfo(egrPrice, 'EGR', bitmartCurrencyList, 0),
        await getTokenInfo(stackPrice, 'STACK', bitmartCurrencyList, 0),
        await getTokenInfo(uselessPrice, 'USELESS', bitmartCurrencyList, 0.08),
        await getTokenInfo(finePrice, 'FINE', bitmartCurrencyList, 0),
        await getTokenInfo(fuelPrice, 'FUEL', bitmartCurrencyList, 0.02),
        await getTokenInfo(fukuPrice, 'FUKU', bitmartCurrencyList, 0),
        await getTokenInfo(ghcPrice, 'GHC', bitmartCurrencyList, 0.1),
        await getTokenInfo(ghdPrice, 'GHD', bitmartCurrencyList, 0),
        await getTokenInfo(hodPrice, 'HOD', bitmartCurrencyList, 0),
        await getTokenInfo(hugoPrice, 'HUGO', bitmartCurrencyList, 0.02),
        await getTokenInfo(jadePrice, 'JADE', bitmartCurrencyList, 0),
        await getTokenInfo(juldPrice, 'JULD', bitmartCurrencyList, 0),
        await getTokenInfo(kingshibPrice, 'KINGSHIB', bitmartCurrencyList, 0.12),
        await getTokenInfo(lancPrice, 'LANC', bitmartCurrencyList, 0),
        await getTokenInfo(mokPrice, 'MOK', bitmartCurrencyList, 0),
        await getTokenInfo(moniPrice, 'MONI', bitmartCurrencyList, 0),
        await getTokenInfo(naboxPrice, 'NABOX', bitmartCurrencyList, 0),
        await getTokenInfo(naosPrice, 'NAOS', bitmartCurrencyList, 0),
        await getTokenInfo(pizaPrice, 'PIZA', bitmartCurrencyList, 0),
        await getTokenInfo(pkrPrice, 'PKR', bitmartCurrencyList, 0)
      ]
      printTokensTable(tokens)
      if (discordBotEnabled) {
        const forwardProfitableTokens = getForwardProfitableTokens(tokens)
        const reverseProfitableTokens = getReverseProfitableTokens(tokens)
        sendNotifications(forwardProfitableTokens, profitNotificationCache)
        sendNotifications(reverseProfitableTokens, reverseProfitNotificationCache)
      }
    }
    catch (e) {
      console.error(e)
    }
    infiniteLoop()
  }, 500)
}

infiniteLoop()

function printTokensTable (tokens, maxTokens = 20) {
  const table = new Table({head: HEADERS, colWidths: COLUMN_SIZES})

  // Filter out non-profitable tokens
  if (!debugEnabled) {
    tokens = getProfitableTokens(tokens)
  }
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
  return tokens.filter(token => token.isProfitableAndRatioProfitable(threshold))
}

function getForwardProfitableTokens (tokens, threshold = Number(process.env.PROFITTHRESHOLD)) {
  return tokens.filter(token => token.isForwardProfitable(threshold) && token.isForwardRatioProfitable())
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

async function getTokenInfo (onChainPriceLib, symbol, currencyList, tax, symbolSuffix = '_USDT') {
  const usdtPairSymbol = symbol + symbolSuffix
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
    if (debugEnabled) {
      console.error(e)
    }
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

