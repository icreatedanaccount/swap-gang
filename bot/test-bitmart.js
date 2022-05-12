const Api = require('./lib/bitmart/bitmartlib');

(async function () {
  const api = new Api.BitMartApi()
  const orders = await api.getCurrencies()
  console.log(orders)
})()
