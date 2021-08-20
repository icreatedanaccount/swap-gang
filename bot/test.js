const PORNROCKETLIB = require('./pornrocketlib.js');
const BITMARTLIB = require('./bitmartlib');
const BigNumber = require('bignumber.js');

(async function () {
  const WALLET_AMOUNT = new BigNumber(250);
  const TIMES_MOVED = 3;
  const prPrice = new PORNROCKETLIB.PornRocketPrice();
  const bitmartPriceApi = new BITMARTLIB.BitMartPrice();


  // Get price every second
  setInterval(async function() {
    coinPrint(prPrice, 'PORNROCKET_USDT', 0.1, 0.5);
  }, 1000);

  async function coinPrint(onChainPriceLib, symbol, tax, additionalFees = 0) {

    // Price summary
    const pancakePrice = await onChainPriceLib.getLatestPrice();
    const pancakePricePer1M = pancakePrice.multipliedBy(Math.pow(10, 6));
    const bitmartPrice = (await bitmartPriceApi.getLatestPrice(symbol))['current_price'];
    const bitmartPricePer1M = bitmartPrice * (Math.pow(10, 6));
    console.log('====== '+ symbol + ' ======');
    console.log(`PANCAKE - 1M tokens = \$${pancakePricePer1M.toFixed(6)}`);
    console.log(`BITMART - 1M tokens = \$${bitmartPricePer1M.toFixed(6)}`);

    // Calculations
    const afterTaxRate = 1 - tax;
    const tokensBoughtOnPancakeSwap = WALLET_AMOUNT.dividedBy(pancakePrice);
    const amountPaid = tokensBoughtOnPancakeSwap.multipliedBy(pancakePrice);
    const tokensSoldOnBitMart = tokensBoughtOnPancakeSwap.multipliedBy(
      Math.pow(afterTaxRate, TIMES_MOVED)
    );
    const cashSoldOnBitMart = tokensSoldOnBitMart.multipliedBy(bitmartPrice);
    const profit = cashSoldOnBitMart.minus(additionalFees).minus(amountPaid);
    console.log(`PROFIT = \$${profit.toFixed(6)}`);
  }

})();
