const CHAIN = require('./lib/token-lib/chain.service.js');

(async function () {
  const chainService = new CHAIN.ChainService()
  chainService.init(() => {
    setInterval(async function () {
      coinPrint('PORNROCKET')
    }, 5000)
  })

  async function coinPrint (symbol) {
    console.log(`====== ON CHAIN SERVICE DATA FOR : ${symbol} ======`)
    const price = await chainService.getLatestPrice(symbol)
    const bnbReserve = await chainService.getReserveBNB(symbol)
    const bnbPrice = await chainService.getLatestBNBPrice(symbol)
    const liquidity = await chainService.getPancakeBNBLiquidity(symbol)
    console.log(`Contract decimals = ${chainService.symbolContractDecimalsMap.get(symbol)}`)
    console.log(`Set decimals = ${chainService.getDecimals(symbol)}`)
    console.log(`BNB Reserve = ${bnbReserve}`)
    console.log(`Price = \$${price.toExponential(6)}`)
    console.log(`BNB Price = \$${bnbPrice.toExponential(6)}`)
    console.log(`BNB Liquidity = \$${liquidity.toFixed(2)}`)
    // const burnedTokens = await priceStats.getBurnedTokens()
    // const totalSupply = await priceStats.getTotalSupply()
    // const totalSupplyInT = (totalSupply / Math.pow(10, 12))
    // const totalCirculation = totalSupply - burnedTokens
    // const burnedTokensInT = (burnedTokens / Math.pow(10, 12)).toFixed(1)
    // const priceBurnedTokens = priceStats.getDollarFormatted(price * burnedTokens)
    // const totalCirculationInT = (totalCirculation / Math.pow(10, 12)).toFixed(1)
    // const marketCap = priceStats.getDollarFormatted((price * totalCirculation))
    // console.log(`Market Cap: ${marketCap}`)
    // console.log(`Total Supply: ${totalCirculationInT}T / ${totalSupplyInT}T`)
    // console.log(`Total Burned: ${burnedTokensInT}T / ${priceBurnedTokens}`)
  }

})()
