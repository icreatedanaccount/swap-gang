'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const WebSocket = require('ws')

class ZbWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {
  exchange = 'ZB'
  webSocketUri = 'wss://api.zb.com/websocket'
  static SUFFIX = 'usdt'

  constructor() {
    super()
    this.sockets = []
    this.pingIntervals = []
  }

  subscribe (socketIndex, subscription, callback) {
    const socket = this.createSocket(socketIndex)
    let pingInterval
    const fallbackPingInterval = 20 * 1000

    socket.onopen = () => {
      console.log(`${this.exchange}:${socketIndex + 1} web socket connection open`)
      if (socket && socket.readyState === socket.OPEN) {
        subscription.forEach(sub => {
          socket.send(JSON.stringify(sub))
        })
      }

      pingInterval = setInterval(() => {
        if (socket && socket.readyState === socket.OPEN) {
          socket.send(JSON.stringify({event: 'ping'}))
        }
      }, fallbackPingInterval)
    }

    socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg.action === 'ping' && !!msg.ping) {
          this.socket.send(JSON.stringify({event: 'pong'}))
        }
        else if (msg && msg.action !== 'pong') {
          callback(msg)
        }
      }
      else {
        console.log(`web socket ${this.exchange}:${socketIndex + 1} error with connection because: `, error)
      }
    }

    socket.onclose = () => {
      console.log(`web socket ${this.exchange}:${socketIndex + 1} connection closed`)
      clearInterval(this.pingIntervals[socketIndex])
      // reconnect
      this.subscribe(socketIndex, subscription, callback)
    }

    socket.onerror = (error) => {
      console.log(`web socket ${this.exchange}:${socketIndex + 1} error with connection because: `, error.message)
    }
    return () => { socket.close() }
  }

  createSocket (index) {
    this.sockets[index] = new WebSocket(this.webSocketUri)
    return this.sockets[index]
  }

  subscribeOrders (pairs, callback, errorCallback) {
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }

    const subscriptions = pairs.map(pair => ({ 
      event: "addChannel",
      channel: `${pair.toLowerCase()}${ZbWebSocketClient.SUFFIX}_depth`
    }))

    this.subscribe(0, subscriptions, (msg) => {
      const {
        channel, asks, bids
      } = msg
      let symbol = (channel != null ? channel.substring(0, channel.indexOf('_')).toUpperCase() : null)
      // At least 1 of asks or bids must not be empty.
      if ((asks != null || bids != null) && symbol != null) {
        callback(Object.assign({asks: ((asks == null) ? [] : asks), bids: ((bids == null) ? [] : bids)}, {symbol: symbol}))
        return
      }
      else {
        // Error callback if we have the symbol
        if (symbol != null) {
          errorCallback(symbol)
        }
      }
    })
  }
}

module.exports.ZbWebSocketClient = ZbWebSocketClient
