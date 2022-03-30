const mandalaApi = require('./lib/mandala/mandala');

(async function () {
  const mandala = new mandalaApi.MandalaApi()
  const orders = await await mandala.getOrderBook('AVA_USDT')
  console.log(orders)
})()
