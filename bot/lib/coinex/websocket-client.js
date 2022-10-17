'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const WebSocket = require('ws')

/**************
 * - Supports batched connections (up to 1000 topics per subscribe event / connection)
 * - Supports a maximum of ??? concurrent socket connections (Their documentation implies there's a limit, but no number is mnetioned anywhere)
 *
 * - A total of 30,000 coins can be subbed currently, based on the implied limit of 1000 connections and 30 concurrent connections
 */
class CoinexWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'CoinEX'
  webSocketUri = 'wss://socket.coinex.com/'
  static DEPTH = 20
  static SUFFIX = 'USDT'
  static MAX_CONNECTION_LIMIT = 30 // Unknown limitation on how many concurrent connections a single IP can run
  static MAX_SUB_LIMIT_PER_CONNECTION = 1 // Only 1 sub event can be submitted per WS connection
  static MAX_TOPIC_LIMIT_PER_SUB = 1000 // Unknown limitation on how many topics can be included in a single subscribe event

  constructor() {
    super()
    this.sockets = []
    this.pingIntervals = []
  }

  subscribe (socketIndex, subscription, callback) {
    const socket = this.createSocket(socketIndex)
    
    socket.onopen = () => {
      console.log(`${this.exchange}:${socketIndex + 1} web socket connection open`)
      if (socket && socket.readyState === socket.OPEN) {
        socket.send(JSON.stringify(subscription))
      }

      this.pingIntervals[socketIndex] = setInterval(() => {
        if (socket && socket.readyState === socket.OPEN) {
          socket.send(JSON.stringify({id: 1, method: 'server.ping', params: []}))
        }
      }, 2 * 1000)
    }

    socket.onmessage = (message) => {
        let msg
  
        if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
          msg = JSON.parse(message.data)
          if (msg.result != 'pong') {
            callback(msg)
          }
        }
      }

    socket.onclose = () => {
      console.log(`${this.exchange}:${socketIndex + 1} web socket connection closed`)
      clearInterval(this.pingIntervals[socketIndex])
      // reconnect
      this.subscribe(socketIndex, subscription, callback)
    }

    socket.onerror = (error) => {
      console.log(`web socket ${this.exchange}:${socketIndex + 1} error with connection because`, error.message)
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

    const subscriptions = CoinexWebSocketClient.batchTopicsIntoSubs(pairs)

    let i, j, subscription
    for (i = 0, j = subscriptions.length; i < j && i < CoinexWebSocketClient.MAX_CONNECTION_LIMIT; i++) {
      subscription = subscriptions[i]
      this.subscribe(i, subscription, (msg) => {
        const {
          error, result
        } = msg
        if (error != null) {
          if (msg != null) {
            const startingIndex = data.indexOf(':'), endingIndex = data.indexOf(CoinexWebSocketClient.SUFFIX)

            // If we have the expected topic format present in the error data, lets use that to identify it as delisted.
            if (startingIndex > -1 && endingIndex > -1) {
              const symbolSubstring = data.substring(startingIndex+1, endingIndex+CoinexWebSocketClient.SUFFIX.length)
              errorCallback(symbolSubstring)
            }
          }
          console.error('Coinex subscribe failed for reason: ' + data)
          return
        }
        // Nothing to do, just a sign up success message
        else if (result != null && result.status == 'success') {
          return
        }
        
        if (msg.method == 'depth.update') {
          const symbolSubstring = msg.params[2]
          if (msg.params[1] != null) {
            callback(Object.assign(msg.params[1], {symbol: symbolSubstring}))
            return
          }
          if (symbolSubstring.indexOf(this.suffix) !== -1) {
            errorCallback(symbolSubstring)
          }
        }
      })
    }
  }

  static batchTopicsIntoSubs (args) {
    const subscriptions = []
    let batchedTopicsBuffer = []
    let maxTopicSubscriptions = CoinexWebSocketClient.MAX_TOPIC_LIMIT_PER_SUB * CoinexWebSocketClient.MAX_SUB_LIMIT_PER_CONNECTION * CoinexWebSocketClient.MAX_CONNECTION_LIMIT
    for (let i = 0; i < args.length && i < maxTopicSubscriptions; i++) {
      batchedTopicsBuffer.push(args[i]+CoinexWebSocketClient.SUFFIX)
      if ((i+1) % CoinexWebSocketClient.MAX_TOPIC_LIMIT_PER_SUB === 0) {
        let symbolsToSub = []
        batchedTopicsBuffer.forEach(topicToSub => {
            symbolsToSub.push([
                topicToSub,
                CoinexWebSocketClient.DEPTH,
                "0",
                false
            ])
        })
        subscriptions.push({
          method: 'depth.subscribe_multi',
          id: 1,
          params: symbolsToSub,
        })
        batchedTopicsBuffer = []
      }
    }
    // Create 1 final sub request with all remaining symbols, if some remain
    if (batchedTopicsBuffer.length > 0) {
      let symbolsToSub = []
      batchedTopicsBuffer.forEach(topicToSub => {
        symbolsToSub.push([
          topicToSub,
          CoinexWebSocketClient.DEPTH,
          "0",
          false
        ])
    })
      subscriptions.push({
        method: 'depth.subscribe_multi',
        id: 1,
        params: symbolsToSub,
      })
    }
    if (args.length > maxTopicSubscriptions)
    {
      console.error(`Too many coins provided to Coinex WS, only the first ${maxTopicSubscriptions} are subscribed. Total provided: ${args.length}`)
    }
    return subscriptions
  }
}

module.exports.CoinexWebSocketClient = CoinexWebSocketClient