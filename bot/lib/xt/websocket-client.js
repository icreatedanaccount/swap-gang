'use strict'

const BaseWebSocketClient = require('../base-websocket-client')

class XtWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'XT'
  webSocketUri = 'wss://xtsocket.xt.com/websocket'
  isReconnecting = false

  // 3 Seconds
  static SEND_SUB_INTERVAL_MS = 3000
  // 5 Minutes
  static RESTART_INTERVAL_MS = 300000

  subscribe (subscription, callback) {
    this.createSocket()
    let restartInterval
    let subscriptionMessageTimeout

    this.socket.onopen = () => {
      console.log(`${this.exchange} web socket connection open`)
      this.isReconnecting = false
      subscription.forEach((sub, idx) => {
        // Exchange forces to wait for one subscription to go get data before starting another one.
        subscriptionMessageTimeout = setTimeout(() => {
          if (this.socket && this.socket.readyState === this.socket.OPEN) {
            this.socket.send(JSON.stringify(sub))
          }
        }, idx * XtWebSocketClient.SEND_SUB_INTERVAL_MS)
      })

      restartInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.close()
        }
      }, XtWebSocketClient.RESTART_INTERVAL_MS)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg.ping != null && this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send(JSON.stringify({pong: msg.ping}))
        }
        else {
          callback(msg)
        }
      }
    }

    this.socket.onclose = () => {
      console.log(`${this.exchange} web socket connection closed`)
      this.isReconnecting = true
      clearInterval(restartInterval)
      clearTimeout(subscriptionMessageTimeout)
      // reconnect
      setTimeout(() => this.subscribe(subscription, callback), XtWebSocketClient.RESTART_INTERVAL_MS)
    }

    this.socket.onerror = (error) => {
      console.log(`web socket error with ${this.exchange} connection: ${error.message}`)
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
          {symbol: data.market.toUpperCase(), isFull: data.isFull === true},
        ))
        return
      }
      console.log(`${this.exchange} web socket subscription error: ${info}`)
      errorCallback(info)
    })
  }
}

module.exports.XtWebSocketClient = XtWebSocketClient