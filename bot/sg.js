// TOKENS LIB IMPORTS
const PORNROCKETLIB = require('./lib/token-lib/pornrocketlib.js')
const ELONGATELIB = require('./lib/token-lib/elongate.js')
const ENERGYXLIB = require('./lib/token-lib/energyx.js')
const FULLSENDLIB = require('./lib/token-lib/fullsend.js')
const KARENLIB = require('./lib/token-lib/karen.js')
const MCONTENTLIB = require('./lib/token-lib/mcontent.js')
const MOONSHOTLIB = require('./lib/token-lib/moonshot.js')
const NAFTYLIB = require('./lib/token-lib/nafty.js')
const REALTRUMPTOKENLIB = require('./lib/token-lib/realtrumptoken.js')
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
const X100XLIB = require('./lib/token-lib/100x.js')
const FOXLIB = require('./lib/token-lib/fox.js')
const HODLLIB = require('./lib/token-lib/hodl.js')
const PAPELLIB = require('./lib/token-lib/papel.js')
const SGOLIB = require('./lib/token-lib/sgo.js')
const MOONSTAR = require('./lib/token-lib/moonstar.js')
const CLULIB = require('./lib/token-lib/clu.js')
const NDCLIB = require('./lib/token-lib/ndc.js')
const HOGLLIB = require('./lib/token-lib/hogl.js')

const BITMARTLIB = require('./lib/bitmart/bitmartlib')

// OTHER LIBRARIES AND MODELS
const DISCORDBOTLIB = require('./discord/discord-bot')
const NodeCache = require('node-cache')
const Image = require('ascii-art-image')
const BigNumber = require('./lib/bignumber')
const Table = require('cli-table')
const TOKENINFO = require('./models/token-info')
const HEADERS = ['Token', 'Pancake Price', 'Bitmart Price (bid)', 'Bitmart Price (ask)', 'Profit', 'Reverse Profit'];
const COLUMN_SIZES = [20, 20, 22, 22, 20, 30];

(async function () {
  const discordBotEnabled = process.env.BOTTOKEN != null
  let discordBot = null
  let profitNotificationCache = null
  let reverseProfitNotificationCache = null
  if (discordBotEnabled) {
    discordBot = new DISCORDBOTLIB.DiscordBot();
    profitNotificationCache = new NodeCache({stdTTL: parseInt(process.env.TOKENNOTIFCOOLDOWN)})
    reverseProfitNotificationCache = new NodeCache({stdTTL: parseInt(process.env.TOKENNOTIFCOOLDOWN)})
  }
  const WALLET_AMOUNT = new BigNumber(250)
  const TIMES_MOVED = 3
  const image = new Image({filepath: './images/swapgang.png'})
  image.write(function (err, rendered) {console.log(rendered)})

  // TOKENS LIBRARIES
  const prPrice = new PORNROCKETLIB.PornRocketPrice()
  const elongatePrice = new ELONGATELIB.ElongatePrice()
  const energyxPrice = new ENERGYXLIB.EnergyxPrice()
  const fullsendPrice = new FULLSENDLIB.FullsendPrice()
  const karenPrice = new KARENLIB.KarenPrice()
  const mcontentPrice = new MCONTENTLIB.McontentPrice()
  const moonshotPrice = new MOONSHOTLIB.MoonshotPrice()
  const naftyPrice = new NAFTYLIB.NaftyPrice()
  const realTrumpTokenPrice = new REALTRUMPTOKENLIB.RealTrumpTokenPrice()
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
  const x100xPrice = new X100XLIB.X100xPrice()
  const foxPrice = new FOXLIB.FoxPrice()
  const hodlPrice = new HODLLIB.HodlPrice()
  const papelPrice = new PAPELLIB.PapelPrice()
  const sgoPrice = new SGOLIB.SgoPrice()
  const moonstarPrice = new MOONSTAR.MoonstarPrice()
  const cluPrice = new CLULIB.CluPrice()
  // const ndcPrice = new NDCLIB.NdcPrice()
  const hoglPrice = new HOGLLIB.HoglPrice()

  // BITMART PRICE API
  const bitmartPriceApi = new BITMARTLIB.BitMartPrice()

  // Get token information every 2 seconds
  setInterval(async function () {
    try {
      const pornRocketToken = await getTokenInfo(prPrice, 'PORNROCKET_USDT', 0.1, 0.5)
      const elongateToken = await getTokenInfo(elongatePrice, 'ELONGATE_USDT', 0.1, 0)
      const energyxToken = await getTokenInfo(energyxPrice, 'ENERGYX_USDT', 0.1, 2.5)
      const fullsendToken = await getTokenInfo(fullsendPrice, 'FULLSEND_USDT', 0.1, 4.5)
      const karenToken = await getTokenInfo(karenPrice, 'KAREN_USDT', 0.08, 3.5)
      const mcontentToken = await getTokenInfo(mcontentPrice, 'MCONTENT_USDT', 0.1, 5.5)
      const moonshotToken = await getTokenInfo(moonshotPrice, 'MOONSHOT_USDT', 0.1, 0)
      const naftyToken = await getTokenInfo(naftyPrice, 'NAFTY_USDT', 0.1, 0)
      const realTrumpToken = await getTokenInfo(realTrumpTokenPrice, 'RTT_USDT', 0.1, 0)
      const safeMarsToken = await getTokenInfo(safeMarsPrice, 'SAFEMARS_USDT', 0.04, 1.5)
      const safeMoonToken = await getTokenInfo(safeMoonPrice, 'SAFEMOON_USDT', 0.12, 0.5)
      const safeStarToken = await getTokenInfo(safeStarPrice, 'SAFESTAR_USDT', 0.1, 0)
      const wenMoonToken = await getTokenInfo(wenMoonPrice, 'WENMOON_USDT', 0.15, 0)
      const yummyToken = await getTokenInfo(yummyPrice, 'YUMMY_USDT', 0.09, 0)
      const zepToken = await getTokenInfo(zepPrice, 'ZEP_USDT', 0.1, 0)
      const vancatToken = await getTokenInfo(vancatPrice, 'VANCAT_USDT', 0.1, 0)
      const gmrToken = await getTokenInfo(gmrPrice, 'GMR_USDT', 0.1, 0)
      const milToken = await getTokenInfo(milPrice, 'MIL_USDT', 0.08, 0)
      const assToken = await getTokenInfo(assPrice, 'ASS_USDT', 0.1, 0)
      const daddydogeToken = await getTokenInfo(daddydogePrice, 'DADDYDOGE_USDT', 0.09, 0)
      const pigToken = await getTokenInfo(pigPrice, 'PIG_USDT', 0.05, 0)
      const lovelyToken = await getTokenInfo(lovelyPrice, 'LOVELY_USDT', 0, 0)
      const x100xToken = await getTokenInfo(x100xPrice, '100X_USDT', 0.1, 0)
      const foxToken = await getTokenInfo(foxPrice, 'FOX_USDT', 0.12, 0)
      const hodlToken = await getTokenInfo(hodlPrice, 'HODL_USDT', 0.1, 0)
      const papelToken = await getTokenInfo(papelPrice, 'PAPEL_USDT', 0.1, 0)
      const sgoToken = await getTokenInfo(sgoPrice, 'SGO_USDT', 0.12, 0)
      const moonstarToken = await getTokenInfo(moonstarPrice, 'MOONSTAR_USDT', 0.1, 0)
      const cluToken = await getTokenInfo(cluPrice, 'CLU_USDT', 0.1, 0)
      // const ndcToken = await getTokenInfo(ndcPrice, 'NDC_USDT', 0.28, 0)
      const hoglToken = await getTokenInfo(hoglPrice, 'HOGL_USDT', 0.06, 0)

      const tokens = [
        pornRocketToken,
        elongateToken,
        energyxToken,
        fullsendToken,
        karenToken,
        mcontentToken,
        moonshotToken,
        naftyToken,
        realTrumpToken,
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
        x100xToken,
        foxToken,
        hodlToken,
        papelToken,
        sgoToken,
        moonstarToken,
        cluToken,
        // ndcToken,
        hoglToken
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
  }, 2000)

  function printTokensTable (tokens) {
    const table = new Table({head: HEADERS, colWidths: COLUMN_SIZES})
    tokens.sort((a, b) => {
      if(isFinite(b.swapProfit-a.swapProfit)) {
        return b.swapProfit-a.swapProfit;
      } else {
        return isFinite(a.swapProfit) ? -1 : 1;
      }
    })
    tokens.forEach(token => table.push(token.toArray()))
    console.log(table.toString())
  }

  function getProfitableTokens (tokens, threshold = Number(process.env.PROFITTHRESHOLD)) {
    return tokens.filter(token => token.isProfitable(threshold))
  }

  function getReverseProfitableTokens (tokens, threshold = Number(process.env.PROFITTHRESHOLD)) {
    return tokens.filter(token => token.isReverseProfitable(threshold))
  }

  function sendNotifications (tokens, cache, threshold = Number(process.env.PROFITTHRESHOLD)) {
    tokens.filter(token => !cache.get(token.symbol)).forEach(token => {
      cache.set(token.symbol, token)
      discordBot.sendTokenNotification(token, threshold)
    })
  }

  async function getTokenInfo (onChainPriceLib, symbol, tax, additionalFees = 0) {
    let pancakePrice = NaN
    let bitmartBidPrice = NaN
    let bitmartAskPrice = NaN
    try {
      pancakePrice = await onChainPriceLib.getLatestPrice()
    }
    catch (e) {
      // console.error(e)
    }
    try {
      const bitMartTicker = await bitmartPriceApi.getTicker(symbol)
      bitmartBidPrice = new BigNumber(bitMartTicker['bid_1'])
      bitmartAskPrice = new BigNumber(bitMartTicker['ask_1'])
    }
    catch (e) {
      // console.error(e)
    }
    return new TOKENINFO.TokenInfo(
      symbol,
      pancakePrice,
      bitmartBidPrice,
      bitmartAskPrice,
      tax,
      additionalFees,
      WALLET_AMOUNT,
      TIMES_MOVED)
  }

})()
