'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const WebSocket = require('ws')
const { MessageFlags } = require('discord.js')

/**
 * - Supports a maximum of 150 connection attempts per rolling 10 minutes. If exceeded, IP is banned for 10 minutes.
 * - Supports a maximum of 1,000 topics for a single connection
 * - Supports a maximum of 1 connection per second, to a maximum of 100 connections per IP.
 * **Note: If we start to use more than 1 connection, we will need a 1s sleep between each connection.**
*/
class KrakenWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {
  exchange = 'Kraken'
  webSocketUri = 'wss://ws.kraken.com'

  static SUFFIX = '/USDT'
  static DEPTH = 25 // Valid options include: 10, 25, 100, 500, 1000

  static MAX_CONNECTIONS_PER_IP = 150
  static RECONNECTION_DELAY = 5 * 1000

  constructor() {
    super()
    this.sockets = []
    this.pingIntervals = []
    this.orderBook = []
  }

  subscribe (socketIndex, subscription, callback) {
    const socket = this.createSocket(socketIndex)
    const fallbackPingInterval = 25 * 1000
    let isFirstConnect = true

    socket.onopen = () => {
      console.log(`${this.exchange}:${socketIndex + 1} web socket connection open`)
      if (socket && socket.readyState === socket.OPEN) {
        isFirstConnect = true
        socket.send(JSON.stringify(subscription))
      }

      this.pingIntervals[socketIndex] = setInterval(() => {
        if (socket && socket.readyState === socket.OPEN) {
          socket.send(JSON.stringify({event: 'ping'}))
        }
      }, fallbackPingInterval)
    }

    socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        if (msg.event == 'ping') {
            socket.send(JSON.stringify({event: 'pong'}))
        }
        else if (msg.event == 'pong' || msg.event == 'heartbeat' || msg.event == 'systemStatus') {
          // Do nothing
        }
        else if (msg && msg.event != 'pong' && msg.event != 'heartbeat' && msg.event != 'systemStatus') {
          callback(msg)
        }
      }
    }

    socket.onclose = () => {
      console.log(`${this.exchange} web socket ${socketIndex + 1} connection closed`)
      clearInterval(this.pingIntervals[socketIndex])
      // reconnect
      if (isFirstConnect == true) {
        isFirstConnect = false
        this.subscribe(socketIndex, subscription, callback)
      } else {
        // We're attempting to reconnect more than once, add a delay.
        setTimeout(() => {
          this.subscribe(socketIndex, subscription, callback)
        }, KrakenWebSocketClient.RECONNECTION_DELAY)
      }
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

    const subscriptions = KrakenWebSocketClient.batchTopicsIntoSubs(pairs)

    let i, j
    for (i = 0, j = subscriptions.length; i < j && i < KrakenWebSocketClient.MAX_CONNECTIONS_PER_IP; i++) {
      this.subscribe(i, subscriptions[i], (message) => {
        const {
          pair, status
        } = message
        if (status == 'error') {
          if (pair != null) {
            errorCallback(pair)
          }
        }
        else if (Object.keys(message).length == 4) {
          let symbol = message[3]
          // TODO: Order book updates before callback.

          // First insert!
          if ('as' in message[1]) {
            if ('as' in message[1]) {
              this.updateOrderBookWithNewData(symbol, 'asks', message[1].as)
              this.updateOrderBookWithNewData(symbol, 'bids', message[1].bs)
            }
          }
          // Update existing records
          else {
            if ('a' in message[1]) {
              this.updateOrderBookWithNewData(symbol, 'asks', message[1].a)
            }
            if ('b' in message[1]) {
              this.updateOrderBookWithNewData(symbol, 'bids', message[1].b)
            }
          }
          let callbackOrders = {
            asks: KrakenWebSocketClient.sortDictToArray(this.orderBook[symbol].asks, true),
            bids: KrakenWebSocketClient.sortDictToArray(this.orderBook[symbol].bids, false),
          }
          callback(Object.assign(callbackOrders, {symbol: symbol}))
        }
      })
    }
  }

  updateOrderBookWithNewData(symbol, bookSide, newData) {
    if (!(symbol in this.orderBook)) {
      this.orderBook[symbol] = {asks: {}, bids: {}}
    }
    let orderBook = this.orderBook[symbol]
    newData.forEach(data => {
      let price_level = data[0]
      let volume = data[1]
      if (parseFloat(volume) > 0.0) {
        orderBook[bookSide][price_level] = {0: price_level, 1: volume}
      }
      else if (price_level in orderBook[bookSide]) {
        delete orderBook[bookSide][price_level]
      }
    })
  }

  static sortDictToArray(orderBook, isReverse) {
    let sortedArray = []
    let keys = Object.keys(orderBook).sort()
    if (isReverse === true) {
      keys = keys.reverse()
    }
    keys.forEach(key => {
      sortedArray.push(orderBook[key])
    })
    return sortedArray
  }

  static batchTopicsIntoSubs(args) {
    const subscriptions = []
    let argsToSubBuffer = []
    for (let i = 0; i < args.length; i++) {
      argsToSubBuffer.push(args[i]+KrakenWebSocketClient.SUFFIX)
    }
    if (argsToSubBuffer.length > 0) {
      subscriptions.push({
        event: 'subscribe',
        pair: argsToSubBuffer,
        subscription: {
          depth: KrakenWebSocketClient.DEPTH,
          name: 'book'
        }
      })
    }
    return subscriptions
  }
}

module.exports.KrakenWebSocketClient = KrakenWebSocketClient

