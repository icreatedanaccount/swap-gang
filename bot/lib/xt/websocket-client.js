'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const pako = require('pako')

class XtWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'XT'
  webSocketUri = 'wss://xtsocket.xt.com/websocket'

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
      //     this.socket.send(JSON.stringify({action: 'ping', ping: uuid.v4()}))
      //   }
      // }, 5000)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg.ping != null) {
          this.socket.send(JSON.stringify({pong: msg.ping}))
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

  subscribeOrders (pairs, callback, errorCallback) {
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }

    const subscription = pairs.map(pair => ({
      channel: 'ex_depth_data',
      event: 'addChannel',
      market: `${pair}_USDT`
    }))

    this.subscribe(subscription, (msg) => {
      const {
        code, data, info
      } = msg
      if (data != null && code === 200 && data.market != null) {
        callback(Object.assign(
          {asks: data.asks, bids: data.bids},
          {symbol: data.market.toUpperCase()}
        ))
        return
      }
      console.log(`${this.exchange} web socket subscription error: ${info}`)
      errorCallback(info)
    })
  }
}

module.exports.XtWebSocketClient = XtWebSocketClient