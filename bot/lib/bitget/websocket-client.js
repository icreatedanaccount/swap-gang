'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const WebSocket = require('ws')

/**
 * - Supports a maximum of 240 subscriptions per hour
 * - Supports a maximum of 1,000 topics for a single connection
 * - Supports a maximum of 1 connection per second, to a maximum of 100 connections per IP.
 * **Note: If we start to use more than 1 connection, we will need a 1s sleep between each connection.**
*/
class BitGetWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {
  exchange = 'BitGet'
  webSocketUri = 'wss://ws.bitgetapi.com/spot/v1/stream'

  static DEPTH = 20
  static SUFFIX = 'USDT'

  static MAX_TOPICS_PER_CONNECTION = 1000
  static MAX_CONNECTIONS_PER_IP = 100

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

    const subscriptions = BitGetWebSocketClient.batchTopicsIntoSubs(pairs)

    let i, j
    for (i = 0, j = subscriptions.length; i < j && i < BitGetWebSocketClient.MAX_CONNECTIONS_PER_IP; i++) {
      this.subscribe(i, subscriptions[i], (message) => {
        const {
          event, code, arg, msg, data: orders
        } = message
        if (code == null && event != 'error' && orders != null) {
          // orders.symbol = arg.instId
          callback(Object.assign(orders[0], {symbol: arg.instId}))
          if (orders.length > 1) {
            console.log("JEFF WAS WRONG, WS CAN RETURN MORE THAN 1 RECORD")
          }
        }
        else if (code != null && event == 'error') {
          const symbolSubstring = msg.substring(msg.lastIndexOf(':')+1, msg.indexOf(BitGetWebSocketClient.SUFFIX)+BitGetWebSocketClient.SUFFIX.length)
          if (symbolSubstring != null) {
            errorCallback(symbolSubstring)
          }
        }
      })
    }
  }

  static batchTopicsIntoSubs(args) {
    const subscriptions = []
    const maxTopicSubs = BitGetWebSocketClient.MAX_TOPICS_PER_CONNECTION * BitGetWebSocketClient.MAX_CONNECTIONS_PER_IP
    let argsToSubBuffer = []
    for (let i = 0; i < args.length && i < maxTopicSubs; i++) {
      argsToSubBuffer.push({
        instType: 'sp',
        channel: 'books15',
        instId: args[i]+BitGetWebSocketClient.SUFFIX
      })
      if ((i+1) % BitGetWebSocketClient.MAX_TOPICS_PER_CONNECTION === 0) {
        subscriptions.push({
          op: 'subscribe',
          args: argsToSubBuffer
        })
        argsToSubBuffer = []
      }
    }
    // Final sub
    if (argsToSubBuffer.length > 0) {
      subscriptions.push({
        op: 'subscribe',
        args: argsToSubBuffer
      })
    }
    if (args.length > maxTopicSubs)
    {
      console.error(`Too many coins provided to BitGet WS, only the first ${maxTopicSubs} are subscribed. Total provided: ${args.length}`)
    }
    return subscriptions
  }
}

module.exports.BitGetWebSocketClient = BitGetWebSocketClient

// https://bitgetlimited.github.io/apidoc/en/spot/#websocketapi
// https://bitgetlimited.github.io/apidoc/en/spot/#depth-channel
// https://github.com/BitgetLimited/v3-bitget-api-sdk/blob/master/bitget-node-sdk-api/src/lib/ws/BitgetWsClient.ts
