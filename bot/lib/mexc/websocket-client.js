'use strict';

const BaseWebSocketClient = require('../base-websocket-client')
const pako = require('pako')

class MexcWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'MEXC'
  webSocketUri = 'wss://wbs.mexc.com/raw/ws'

  // 5 Minutes
  static RESTART_INTERVAL_MS = 300000

  subscribe (subscription, callback) {
    this.createSocket()
    let pingInterval

    this.socket.onopen = () => {
      console.log(`${this.exchange} web socket connection open`)
      if (this.socket && this.socket.readyState === this.socket.OPEN) {
        subscription.forEach((sub) => {
          this.socket.send(JSON.stringify(sub))
        })
      }

      pingInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send('ping')
        }
      }, 5000)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg.action === 'ping' && this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send('pong')
        }
        else if (msg && msg.action !== 'pong') {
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
      setTimeout(() => this.subscribe(subscription, callback), MexcWebSocketClient.RESTART_INTERVAL_MS)
    }

    this.socket.onerror = (error) => {
      console.log(`web socket error with ${this.exchange} connection because`, error)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (pairs, callback, errorCallback) {
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }

    const subscription = pairs.map(pair => ({
      op: 'sub.limit.depth',
      depth: 20,
      symbol: `${pair}_USDT`
    }))

    this.subscribe(subscription, (msg) => {
      const {
        symbol, data, message
      } = msg
      if (data != null) {
        callback(Object.assign(data, {symbol: symbol}))
        return
      }
      console.log(`${this.exchange} web socket subscription error: ${message}`)
      errorCallback(message)
    })
  }
}

module.exports.MexcWebSocketClient = MexcWebSocketClient