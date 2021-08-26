const BITMARTLIB = require('./lib/bitmart/bitmartlib.js');

(async function () {
  const bitmartPrice = new BITMARTLIB.BitMartPrice();


  // Get price every second
  setInterval(async function() {
    coinPrint('BABYBNB_USDT');
  }, 1000);

  async function coinPrint(symbol) {
    try {
      const price = (await bitmartPrice.getLatestPrice(symbol))['current_price'];
      const pricePer1M = price * (Math.pow(10, 6));
      console.log('====== '+ symbol + ' ======');
      console.log(`1 token = \$${price}`);
      console.log(`1M tokens = \$${pricePer1M.toFixed(6)}`);
    }
    catch(e) {
      console.error(e);
    }
  }

})()
