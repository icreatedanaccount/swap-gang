const WS = require('./lib/lbank/websocket-client');

(async function () {
  const webSocket = new WS.LBankWebSocketClient()

  webSocket.subscribeOrders(['EH'], (orders) => {
      orders.forEach(o => {
        console.log(o)
        }
      )
    }
  )
})()
