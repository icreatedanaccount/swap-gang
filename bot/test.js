const PORNROCKETLIB = require('./pornrocketlib.js');
const BITMARTLIB = require('./bitmartlib');

(async function () {
  const prPrice = new PORNROCKETLIB.PornRocketPrice();
  const bitmartPriceApi = new BITMARTLIB.BitMartPrice();


  // Get price every second
  setInterval(async function() {
    coinPrint(prPrice, 'PORNROCKET_USDT');
  }, 1000);

  async function coinPrint(onChainPriceLib, symbol) {
    const pancakePrice = await onChainPriceLib.getLatestPrice();
    const pancakePricePer1M = pancakePrice.multipliedBy(Math.pow(10, 6));
    const bitmartPrice = (await bitmartPriceApi.getLatestPrice(symbol))['current_price'];
    const bitmartPricePer1M = bitmartPrice * (Math.pow(10, 6));
    console.log('====== '+ symbol + ' ======');
    console.log(`PANCAKE - 1M tokens = \$${pancakePricePer1M.toFixed(6)}`);
    console.log(`BITMART - 1M tokens = \$${bitmartPricePer1M.toFixed(6)}`);
  }

})();
