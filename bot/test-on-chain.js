const RISKMOONLIB = require('./lib/token-lib/riskmoonlib.js');
const PORNROCKETLIB = require('./lib/token-lib/pornrocketlib.js');

(async function () {
  const rmPrice = new RISKMOONLIB.RiskmoonPrice();  
  const rmStats = new RISKMOONLIB.RiskmoonStats();
  const prPrice = new PORNROCKETLIB.PornRocketPrice();
  const prStats = new PORNROCKETLIB.PornRocketStats();


  // Get price every second
  setInterval(async function() {
    coinPrint(rmPrice, rmStats, 'RISKMOON');
    coinPrint(prPrice, prStats, 'PORNROCKET');
  }, 1000);

  async function coinPrint(priceLib, priceStats, title) {
    const price = await priceLib.getLatestPrice();
    const pricePer1M = price.multipliedBy(Math.pow(10, 6));
    const burnedTokens = await priceStats.getBurnedTokens();
    const totalSupply = await priceStats.getTotalSupply();
    const totalSupplyInT = (totalSupply/Math.pow(10,12));
    const totalCirculation = totalSupply-burnedTokens;
    const burnedTokensInT = (burnedTokens/Math.pow(10,12)).toFixed(1);
    const priceBurnedTokens = priceStats.getDollarFormatted(price * burnedTokens);
    const totalCirculationInT = (totalCirculation / Math.pow(10,12)).toFixed(1);
    const marketCap =  priceStats.getDollarFormatted((price * totalCirculation));
    console.log('====== '+ title + ' ======');
    console.log(`1M tokens = \$${pricePer1M.toFixed(6)}`);
    console.log(`Market Cap: ${marketCap}`);
    console.log(`Total Supply: ${totalCirculationInT}T / ${totalSupplyInT}T`);
    console.log(`Total Burned: ${burnedTokensInT}T / ${priceBurnedTokens}`);
  }

})();
