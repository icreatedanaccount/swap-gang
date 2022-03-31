const Api = require('./lib/whitebit/whitebit');

(async function () {
  const api = new Api.WhiteBitApi()
  const orders = await api.getOrderBook('SPE_USDT')
  console.log(orders)
})()
