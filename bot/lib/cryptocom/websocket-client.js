'use strict'

const BaseWebSocketClient = require('../base-websocket-client')

class CryptoComWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'Crypto.com'
  webSocketUri = 'wss://stream.crypto.com/v2/market'
  static DEPTH = 150 // Options are only 10 or 150.
  static SUFFIX = '_USDT'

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
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg.method === 'public/heartbeat') {
          this.socket.send(JSON.stringify({method: 'public/respond-heartbeat', id: msg.id}))
        }
        else if (msg && msg.mthod !== 'subscribe') {
          callback(msg)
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
      console.log(`web socket error with ${this.exchange} connection because`, error.message)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (pairs, callback, errorCallback) {
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }

    const subscription = CryptoComWebSocketClient.batchTopicsIntoSingleSub(pairs)

    this.subscribe(subscription, (msg) => {
      const {
        result, code
      } = msg
      if (code == 0 && result != null) {
        callback(Object.assign(result.data[0], {symbol: result.instrument_name.toUpperCase()}))
        return
      }
      if (code != 0) {
        console.log(`${this.exchange} web socket subscription error: ${message}`)
        const symbolSubstring = message.substring(message.indexOf('[') + 1, message.lastIndexOf(']')).toUpperCase()
        if (symbolSubstring.indexOf('_USDT') !== -1) {
          errorCallback(symbolSubstring)
        }
      }
    })
  }

  static batchTopicsIntoSingleSub (args) {
    const subscriptions = []
    let symbolsToSub = []
    for (let i = 0; i < args.length; i++) {
      symbolsToSub.push(`book.${args[i]+CryptoComWebSocketClient.SUFFIX}.${CryptoComWebSocketClient.DEPTH}`)
    }
    // Create a sub request with all symbols
    subscriptions.push({
      id: 5,
      method: 'subscribe',
      params: {
        'channels': symbolsToSub
      },
    })
    return subscriptions
  }
}


module.exports.CryptoComWebSocketClient = CryptoComWebSocketClient
