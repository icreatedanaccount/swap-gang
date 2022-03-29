const latokenApi = require('./lib/latoken/latoken');

(async function () {
  const latoken = new latokenApi.LaTokenApi()
  await latoken.populateCurrencyIds()
  const orders = await latoken.getOrderBook('AVA_USDT')
  console.log(orders)
})()
