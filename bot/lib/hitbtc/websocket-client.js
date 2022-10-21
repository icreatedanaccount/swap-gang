'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const WebSocket = require('ws')

/**
 * - Supports a maximum of 240 subscriptions per hour
 * - Supports a maximum of 1,000 topics for a single connection
 * - Supports a maximum of 1 connection per second, to a maximum of 100 connections per IP.
 * **Note: If we start to use more than 1 connection, we will need a 1s sleep between each connection.**
*/
class HitBtcWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {
  exchange = 'HitBTC'
  webSocketUri = 'wss://api.hitbtc.com/api/3/ws/public'

  static SUFFIX = 'USDT'
  static DEPTH = 'D20' // Options: D5, D10, D20
  static REFRESH_SPEED = '1000ms' // Options: 100ms, 500ms, 1,000ms

  constructor() {
    super()
    this.sockets = []
    this.pingIntervals = []
  }

  subscribe (socketIndex, subscription, callback) {
    const socket = this.createSocket(socketIndex)
    const fallbackPingInterval = 25 * 1000

    socket.onopen = () => {
      console.log(`${this.exchange}:${socketIndex + 1} web socket connection open`)
      if (socket && socket.readyState === socket.OPEN) {
        socket.send(JSON.stringify(subscription))
      }

      this.pingIntervals[socketIndex] = setInterval(() => {
        if (socket && socket.readyState === socket.OPEN) {
          socket.send('ping')
        }
      }, fallbackPingInterval)
    }

    socket.onmessage = (message) => {
      let msg
      if (typeof(message.data) === 'string' && message.data === "pong") {
        return
      }

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        if (msg) {
          callback(msg)
        }
      }
    }

    socket.onclose = () => {
      console.log(`${this.exchange} web socket ${socketIndex + 1} connection closed`)
      clearInterval(this.pingIntervals[socketIndex])
      // reconnect
      this.subscribe(socketIndex, subscription, callback)
    }

    socket.onerror = (error) => {
      console.log(`web socket ${socketIndex + 1} error with ${this.exchange} connection because`, error.message)
    }
    return () => { socket.close() }
  }


  createSocket (index) {
    this.sockets[index] = new WebSocket(this.webSocketUri)
    return this.sockets[index]
  }


  subscribeOrders (pairs, callback, errorCallback) {
    if (!pairs) {
      throw new Error('must provide pairs for the websocket to subscribe to')
    }

    const subscriptions = HitBtcWebSocketClient.batchTopicsIntoSubs(pairs)

    let i, j
    for (i = 0, j = subscriptions.length; i < j; i++) {
      this.subscribe(i, subscriptions[i], (message) => {
        const {
          data: orders
        } = message
        if (orders != null) {
          Object.keys(orders).forEach(symbol => {
            callback(Object.assign({asks: orders[symbol].a, bids: orders[symbol].b}, {symbol: symbol.toUpperCase()}))
          })
        }
        // Can't log error, they don't provide symbol data with errors.
        // Symbol data only provided in the success message body :(
      })
    }
  }

  static batchTopicsIntoSubs(args) {
    const subscriptions = []
    let argsToSubBuffer = []
    for (let i = 0; i < args.length; i++) {
      argsToSubBuffer.push(args[i]+HitBtcWebSocketClient.SUFFIX)
    }
    // Single sub event with all topics.
    if (argsToSubBuffer.length > 0) {
      subscriptions.push({
        method: 'subscribe',
        ch: `orderbook/${HitBtcWebSocketClient.DEPTH}/${HitBtcWebSocketClient.REFRESH_SPEED}`,
        params: {
          symbols: argsToSubBuffer
        },
        id: 1942
      })
    }
    return subscriptions
  }
}

module.exports.HitBtcWebSocketClient = HitBtcWebSocketClient