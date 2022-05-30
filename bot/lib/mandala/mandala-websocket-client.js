'use strict'

const BaseWebSocketClient = require('../base-websocket-client')

class MandalaWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'Mandala'
  webSocketUri = 'wss://stream-cloud.binanceru.net/ws/'
  static RESTART_INTERVAL_MS = 300000
  static URI_MAX_LENGTH = 1500

  subscribe (subscription, callback) {
    this.webSocketUri = this.webSocketUri + subscription.join('/')
    this.createSocket()
    let restartInterval

    this.socket.onopen = () => {
      console.log(`${this.exchange} web socket connection open`)

      restartInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.close()
        }
      }, MandalaWebSocketClient.RESTART_INTERVAL_MS)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg === 'ping') {
          this.socket.send('pong')
        }
        else {
          callback(msg)
        }
      }
    }

    this.socket.onclose = () => {
      console.log(`${this.exchange} web socket connection closed`)
      clearInterval(restartInterval)
      // reconnect
      this.subscribe(subscription, callback)
    }

    this.socket.onerror = (error) => {
      console.error(`web socket error with ${this.exchange} connection: ${error.message}`)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (pairs, callback, errorCallback) {
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }
    this.subscribe(
      this.truncatePairsLength(pairs.map(pair => pair.toLowerCase() + 'usdt@depth')),
      (msg) => {
        const {
          a, b, s
        } = msg
        if (a != null && b != null && s != null) {
          callback(Object.assign(
            {asks: a, bids: b},
            {symbol: s.split('USDT')[0] + '_USDT'},
          ))
          return
        }
        console.log(`${this.exchange} web socket subscription error: ${msg}`)
        errorCallback(msg)
      })
  }

  truncatePairsLength(pairs, maxURILength = MandalaWebSocketClient.URI_MAX_LENGTH) {
    const truncatedPairs = []
    let characterSize = 0
    pairs.forEach(pair => {
      if (characterSize < maxURILength) {
        truncatedPairs.push(pair)
        characterSize += pair.length
      }
    })
    return truncatedPairs
  }
}

module.exports.MandalaWebSocketClient = MandalaWebSocketClient