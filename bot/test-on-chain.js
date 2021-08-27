const RISKMOONLIB = require('./lib/token-lib/riskmoonlib.js')
const PORNROCKETLIB = require('./lib/token-lib/pornrocketlib.js')
const HOGLLIB = require('./lib/token-lib/hogl.js');

(async function () {
  const rmPrice = new RISKMOONLIB.RiskmoonPrice()
  const rmStats = new RISKMOONLIB.RiskmoonStats()
  const prPrice = new PORNROCKETLIB.PornRocketPrice()
  const hoglPrice = new HOGLLIB.HoglPrice()
  const prStats = new PORNROCKETLIB.PornRocketStats()

  // Get price every second
  setInterval(async function () {
    coinPrint(rmPrice, rmStats, 'RISKMOON')
    coinPrint(prPrice, prStats, 'PORNROCKET')
    coinPrint(hoglPrice, null, 'HODL')
  }, 1000)

  async function coinPrint (priceLib, priceStats, title) {
    console.log('====== ' + title + ' ======')
    try {
      const price = await priceLib.getLatestPrice()
      const pricePer1M = price.multipliedBy(Math.pow(10, 6))
      console.log(`1M tokens = \$${pricePer1M.toFixed(6)}`)
    } catch (e) {
      console.error(e)
    }

    if (priceStats) {
      const burnedTokens = await priceStats.getBurnedTokens()
      const totalSupply = await priceStats.getTotalSupply()
      const totalSupplyInT = (totalSupply / Math.pow(10, 12))
      const totalCirculation = totalSupply - burnedTokens
      const burnedTokensInT = (burnedTokens / Math.pow(10, 12)).toFixed(1)
      const priceBurnedTokens = priceStats.getDollarFormatted(price * burnedTokens)
      const totalCirculationInT = (totalCirculation / Math.pow(10, 12)).toFixed(1)
      const marketCap = priceStats.getDollarFormatted((price * totalCirculation))
      console.log(`Market Cap: ${marketCap}`)
      console.log(`Total Supply: ${totalCirculationInT}T / ${totalSupplyInT}T`)
      console.log(`Total Burned: ${burnedTokensInT}T / ${priceBurnedTokens}`)
    }
  }

})()
