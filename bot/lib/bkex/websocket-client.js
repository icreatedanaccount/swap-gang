'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const WebSocket = require('ws')

/**************
 * - Supports batched connections (up to 10 topics per subscribe event / connection)
 * - Supports a maximum of ??? concurrent socket connections (Their documentation implies there's a limit, but no number is mnetioned anywhere)
 *
 * - A total of 10,000 coins can be subbed currently, based on the implied limit of 1000 connections.
 */
class BkexWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'BKEX'
  webSocketUri = 'wss://api.bkex.com/socket.io/?EIO=3&transport=websocket'
  static PRE_0 = "0"
  static PRE_40 = "40"
  static PRE_40_QUOTATION = "40/quotation"
  static PRE_42_QUOTATION = "42/quotation"
  static SUFFIX = '_USDT'
  static DEPTH = 20
  static PONG_RESPONSE = '3'
  static MAX_TOPIC_LIMIT_PER_SUB = 10
  static MAX_CONNECTION_LIMIT = 1000 // Value unknown, but docs mention one exists.

  // 5 Minutes
  static RESTART_INTERVAL_MS = 300000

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
    }

    socket.onmessage = (message) => {
      // Pong!
      if (message.data === BkexWebSocketClient.PONG_RESPONSE) {
      }
      // Welcome message
      else if (message.data.startsWith(BkexWebSocketClient.PRE_0)) {
        const jsonMsg = JSON.parse(message.data.slice(1))
        // Ping Interval is supposed to be provided in the WS welcome msg
        const pingIntervalMs = (jsonMsg == null || jsonMsg.pingInterval == null) ? fallbackPingInterval : jsonMsg.pingInterval

        pingInterval = setInterval(() => {
          if (socket && socket.readyState === socket.OPEN) {
            socket.send('2')
          }
        }, pingIntervalMs)
      }
      // Ack'd our request to stream data, send the subscribe event
      else if (message.data.startsWith(BkexWebSocketClient.PRE_40) && !message.data.startsWith(BkexWebSocketClient.PRE_40_QUOTATION)) {
        socket.send(BkexWebSocketClient.PRE_40_QUOTATION)
      }
      else if (message.data.startsWith(BkexWebSocketClient.PRE_40_QUOTATION)){
        socket.send(subscription.msg)
      }
      // Response to one of our subs
      else if (message.data.startsWith(BkexWebSocketClient.PRE_42_QUOTATION)) {
        let preJson = message.data.replace(BkexWebSocketClient.PRE_42_QUOTATION+',', '')
        if (BaseWebSocketClient.BaseWebSocketClient.isJson(preJson)) {
          let msg = JSON.parse(preJson)
          callback(msg[1])
        }
      }
      else {
        console.log(`web socket ${this.exchange}:${socketIndex + 1} error with connection because: `, message.data)
      }
    }

    socket.onclose = () => {
      console.log(`web socket ${this.exchange}:${socketIndex + 1} connection closed`)
      clearInterval(this.pingIntervals[socketIndex])
      // reconnect
      setTimeout(() => this.subscribe(socketIndex, subscription, callback), BkexWebSocketClient.RESTART_INTERVAL_MS)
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

    const subscriptions = BkexWebSocketClient.batchTopicsIntoSubs(pairs)

    let i, j, subscription
    for (i = 0, j = subscriptions.length; i < j && i < BkexWebSocketClient.MAX_CONNECTION_LIMIT; i++) {
      subscription = subscriptions[i]
      this.subscribe(i, subscription, (msg) => {
        const {
          symbol, asks, bids
        } = msg
        // At least 1 of asks or bids must not be empty.
        if ((asks != null || bids != null) && symbol != null) {
          callback(Object.assign({asks: ((asks == null) ? [] : asks), bids: ((bids == null) ? [] : bids)}, {symbol: symbol.toUpperCase()}))
          return
        }
        else {
          // BKEX doesn't publish the symbol that failed unfortunately... ie; `{"code":-1,"msg":"Subscribed symbol is Empty ","status":0}`
          if (msg != null) {
            console.log(`web socket ${this.exchange}:${i} subscription error: ${msg}`)
          }
          // Try anyways, if ever.
          if (symbol != null) {
            errorCallback(symbol)
          }
        }
      })
    }
  }

  static batchTopicsIntoSubs (args) {
    const subscriptions = []
    let batchedTopicsBuffer = []
    for (let i = 0; i < args.length; i++) {
      batchedTopicsBuffer.push(args[i]+BkexWebSocketClient.SUFFIX)
      if ((i+1) % BkexWebSocketClient.MAX_TOPIC_LIMIT_PER_SUB === 0) {
        const symbolsToSub = batchedTopicsBuffer.join(',')
        subscriptions.push({
          msg: `${BkexWebSocketClient.PRE_42_QUOTATION},["subOrderDepth",{"symbol": "${symbolsToSub}","number": "${BkexWebSocketClient.DEPTH}"}]`
        })
        batchedTopicsBuffer = []
      }
    }
    if (batchedTopicsBuffer.length > 0) {
      const symbolsToSub = batchedTopicsBuffer.join(',')
      subscriptions.push({
        msg: `${BkexWebSocketClient.PRE_42_QUOTATION},["subOrderDepth",{"symbol": "${symbolsToSub}","number": "${BkexWebSocketClient.DEPTH}"}]`
      })
    }
    return subscriptions
  }
}

module.exports.BkexWebSocketClient = BkexWebSocketClient