'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const axios = require('axios')

const BASE_URL = 'https://api.kucoin.com/'
const TOKEN_ENDPOINT = `${BASE_URL}api/v1/bullet-public`
const WebSocket = require('ws')

/**************
 * - Supports batched connections (up to 100 topics per subscriber)
 * - Supports multiple subscribers per connection (up to 300 topics, per connection; ie, 3 subscribers with 100 topics each))
 * - Supports a maximum of 30 concurrent socket connections per minute, to a maximum of 50.
 *
 * - A total of 9,000 coins can be subbed currently
 * - We can expand this further by delaying WS connections, which Kucoin supports up to 50 per user, instead of 30, bringing us to a total of 15,000 coins.
 */
class KucoinWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {
  exchange = 'Kucoin'
  webSocketUri = null
  wsToken = null
  wsPingInterval = null
  static DEPTH = 50
  static SUFFIX = '-USDT'
  static MAX_CONNECTION_LIMIT_PER_MIN = 30
  static MAX_CONNECTION_LIMIT_PER_USER = 50 // <-- Not implemented
  static MAX_SUB_LIMIT_PER_CONNECTION = 3
  static MAX_TOPIC_LIMIT_PER_SUB = 100

  constructor() {
    super()
    this.sockets = []
    this.pingIntervals = []
  }

  async initWebSocketData() {
    await axios.post(TOKEN_ENDPOINT)
      .then((response) => {
        if (response && response.status === 200 && response.data.code === '200000') {
          let baseUri = this.getWebSocketUpdatedUrl(response.data.data)
          this.wsToken = this.getWebSocketToken(response.data.data)
          this.webSocketUri = baseUri + '?token='+ this.wsToken
          this.wsPingInterval = this.getWebSocketPingInterval(response.data.data)
        }
      })
      .catch((error) => {
        console.log(error)
      })
  }

  getWebSocketToken(responseData) {
    return responseData.token
  }

  getWebSocketUpdatedUrl(responseData) {
    return responseData.instanceServers[0].endpoint
  }

  getWebSocketPingInterval(responseData) {
    return responseData.instanceServers[0].pingInterval
  }

  subscribe (socketIndex, subscription, callback) {
    const socket = this.createSocket(socketIndex)
    
    socket.onopen = () => {
      console.log(`${this.exchange} web socket ${socketIndex + 1} connection open`)
      subscription.forEach((sub) => {
        socket.send(JSON.stringify(sub))
      })

      this.pingIntervals[socketIndex] = setInterval(() => {
        if (socket && socket.readyState === socket.OPEN) {
          socket.send(JSON.stringify({type: 'ping'}))
        }
      }, this.wsPingInterval)
    }

    socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        if (msg && msg.type !== 'pong' && msg.type !== 'welcome' && msg.type !== 'ack') {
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
      if (error.message.indexOf('401') > -1) {
        this.initWebSocketData().then(() => {
          socket.close()
        })
      }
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

    const subscriptions = KucoinWebSocketClient.batchTopicsIntoSubs(pairs)

    let i, j, batchedSubs
    const chunk = KucoinWebSocketClient.MAX_SUB_LIMIT_PER_CONNECTION, max_chunks = chunk * KucoinWebSocketClient.MAX_CONNECTION_LIMIT_PER_MIN
    for (i = 0, j = subscriptions.length; i < j && i < max_chunks; i += chunk) {
      batchedSubs = subscriptions.slice(i, i + chunk)
      this.subscribe(Math.ceil(i / chunk), batchedSubs, (msg) => {
        const {
          topic, data, code
        } = msg
        if (topic == null || code != null) {
          if (data != null) {
            const startingIndex = data.indexOf(':'), endingIndex = data.indexOf(KucoinWebSocketClient.SUFFIX)

            // If we have the expected topic format present in the error data, lets use that to identify it as delisted.
            if (startingIndex > -1 && endingIndex > -1) {
              const symbolSubstring = data.substring(startingIndex+1, endingIndex+KucoinWebSocketClient.SUFFIX.length)
              errorCallback(symbolSubstring)
            }
          }
          console.error('Kucoin subscribe failed for reason: ' + data)
          return
        }
        const symbolSubstring = topic.substring(topic.indexOf(':') + 1).toUpperCase()
        if (data != null) {
          callback(Object.assign(data, {symbol: symbolSubstring}))
          return
        }
        if (symbolSubstring.indexOf(this.suffix) !== -1) {
          errorCallback(symbolSubstring)
        }
      })
    }
  }

  static batchTopicsIntoSubs (args) {
    const subscriptions = []
    let batchedTopicsBuffer = []
    let maxTopicSubscriptions = KucoinWebSocketClient.MAX_TOPIC_LIMIT_PER_SUB * KucoinWebSocketClient.MAX_SUB_LIMIT_PER_CONNECTION * KucoinWebSocketClient.MAX_CONNECTION_LIMIT_PER_MIN
    for (let i = 0; i < args.length && i < maxTopicSubscriptions; i++) {
      batchedTopicsBuffer.push(args[i]+KucoinWebSocketClient.SUFFIX)
      if ((i+1) % KucoinWebSocketClient.MAX_TOPIC_LIMIT_PER_SUB === 0) {
        const symbolsToSub = batchedTopicsBuffer.join(',')
        subscriptions.push({
          type: 'subscribe',
          topic: `/spotMarket/level2Depth${KucoinWebSocketClient.DEPTH}:${symbolsToSub}`,
          suject: 'level2'
        })
        batchedTopicsBuffer = []
      }
    }
    // Create 1 final sub request with all remaining symbols, if some remain
    if (batchedTopicsBuffer.length > 0) {
      const symbolsToSub = batchedTopicsBuffer.join(',')
      subscriptions.push({
        type: 'subscribe',
        topic: `/spotMarket/level2Depth${KucoinWebSocketClient.DEPTH}:${symbolsToSub}`,
        suject: 'level2'
      })
    }
    if (args.length > maxTopicSubscriptions)
    {
      console.error(`Too many coins provided to Kucoin WS, only the first ${maxTopicSubscriptions} are subscribed. Total provided: ${args.length}`)
    }
    return subscriptions
  }
}

module.exports.KucoinWebSocketClient = KucoinWebSocketClient
