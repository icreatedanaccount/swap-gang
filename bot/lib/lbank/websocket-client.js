const BaseWebSocketClient = require('../base-websocket-client')
const pako = require('pako')

class LBankWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'LBANK'
  webSocketUri = 'wss://www.lbkex.net/ws/V2/'

  subscribe (subscription, callback) {
    this.createSocket()
    let pingInterval

    this.socket.onopen = () => {
      console.log(`${this.exchange} web socket connection open`)
      subscription.forEach((sub) => {
        this.socket.send(JSON.stringify(sub))
      })

      // pingInterval = setInterval(() => {
      //   if (this.socket && this.socket.readyState === this.socket.OPEN) {
      //     this.socket.send('ping')
      //   }
      // }, 5000)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg.action === 'ping' && !!msg.ping) {
          this.socket.send(JSON.stringify({action: 'pong', pong: msg.ping}))
        }
        else {
          callback(msg)
        }
      }
      else {
        try {
          msg = pako.inflateRaw(message.data, {to: 'string'})
          if (msg) {
            callback(JSON.parse(msg))
          }
        }
        catch (err) {
          console.log(err)
        }
      }
    }

    this.socket.onclose = () => {
      console.log(`${this.exchange} web socket connection closed`)
      clearInterval(pingInterval)
      // reconnect
      this.subscribe(subscription, callback)
    }

    this.socket.onerror = (error) => {
      console.log(`web socket error with ${this.exchange} connection because`, error)

      // reconnect if error
      this.subscribe(subscription, callback)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (pairs, callback) {
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }

    const subscription = pairs.map(pair => ({
      action: 'subscribe',
      subscribe: 'depth',
      depth: '100',
      pair: `${pair}_usdt`
    }))

    this.subscribe(subscription, (msg) => {
      console.log(msg)
      // TODO: Implement callback and data parsing
      // TODO: Handle errors
      // console.log(`${this.exchange} web socket subscription error: ${errorMessage} (${event})`)
    })
  }
}

module.exports.LBankWebSocketClient = LBankWebSocketClient