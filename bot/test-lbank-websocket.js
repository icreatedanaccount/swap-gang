const WS = require('./lib/lbank/websocket-client');

(async function () {
  const webSocket = new WS.LBankWebSocketClient()

  webSocket.subscribeOrders(['ETERNAL'], (orders) => {
      orders.forEach(o => {
        console.log(o)
        }
      )
    }
  )
})()
