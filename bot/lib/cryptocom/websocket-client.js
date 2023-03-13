'use strict'

const BaseWebSocketClient = require('../base-websocket-client')

class CryptoComWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'Crypto.com'
  webSocketUri = 'wss://stream.crypto.com/v2/market'
  static DEPTH = 10
  static SUFFIX = '_USDT'

  subscribe (subscription, callback) {
    this.createSocket()
    let pingInterval

    this.socket.onopen = () => {
      console.log(`${this.exchange} web socket connection open`)
        setTimeout(() => {
          if (this.socket && this.socket.readyState === this.socket.OPEN) {
            this.socket.send(JSON.stringify(subscription[0]))
          }
        }, 1000)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg.method === 'public/heartbeat' && this.socket && this.socket.readyState === this.socket.OPEN) {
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
        result, code, channel
      } = msg
      if (code === 0 && result != null) {
        callback(Object.assign(result.data[0], {symbol: result.instrument_name.toUpperCase()}))
        return
      }
      if (code !== 0 && channel != null) {
        const symbolSubstring = channel.substring(channel.indexOf('.') + 1, channel.lastIndexOf('.'))
        console.log(`${this.exchange} web socket subscription error for ${symbolSubstring}: ${msg.message}`)
        errorCallback(symbolSubstring)
      }
      else {
        console.log(`${this.exchange} web socket subscription error for: ${msg.message}`)
      }
    })
  }

  static batchTopicsIntoSingleSub (args) {
    const subscriptions = []
    let symbolsToSub = []
    for (let i = 0; i < args.length; i++) {
      symbolsToSub.push(`book.${args[i]+CryptoComWebSocketClient.SUFFIX}.${CryptoComWebSocketClient.DEPTH}`)
    }
    subscriptions.push({
      id: 5,
      method: 'subscribe',
      params: {
        'channels': symbolsToSub
      },
      nonce: Date.now()
    })
    return subscriptions
  }
}


module.exports.CryptoComWebSocketClient = CryptoComWebSocketClient
