const BaseWebSocketClient = require('../../base-websocket-client')
const axios = require('axios')
const WS_UTILS = require('./utils')
const BASE_URL = 'https://api-cloud.bitmart.com/'
const PRECISIONS_ENDPOINT = `${BASE_URL}spot/v1/symbols/details`
const WebSocket = require('ws')
const pako = require('pako')

class BitmartWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'BITMART'
  webSocketUri = 'wss://ws-manager-compress.bitmart.com/api?protocol=1.1'
  static TOPICS_PER_SUBS_LIMIT = 20
  static SUB_PER_CONNECTION_LIMIT = 5

  constructor (userConfig = {}) {
    super()
    Object.keys(userConfig).forEach((key) => {
      this[key] = userConfig[key]
    })
    this.SYMBOL_PRECISIONS_MAP = {}
    this.sockets = []
    this.pingIntervals = []
  }


  subscribe (socketIndex, subscription, callback) {
    const socket = this.sockets[socketIndex]

    socket.onopen = () => {
      console.log(`${this.exchange} web socket ${socketIndex + 1} connection open`)
      subscription.forEach((sub) => {
        socket.send(JSON.stringify(sub))
      })

      this.pingIntervals[socketIndex] = setInterval(() => {
        if (socket && socket.readyState === socket.OPEN) {
          socket.send('ping')
        }
      }, 5000)
    }

    socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        if (msg !== 'pong') {
          callback(msg)
        }
      }
      else {
        try {
          msg = pako.inflateRaw(message.data, {to: 'string'})
          if (msg) {
            callback(JSON.parse(msg))
          }
        }
        catch (err) {
          console.log(err)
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
      console.log(`web socket ${socketIndex + 1} error with ${this.exchange} connection because`, error)

      // reconnect if error
      this.subscribe(socketIndex, subscription, callback)
    }
    return () => { socket.close() }
  }

  async populatePrecisionsMapping () {
    if (!Object.keys(this.SYMBOL_PRECISIONS_MAP).length) {
      const response = await axios(PRECISIONS_ENDPOINT)
      this.SYMBOL_PRECISIONS_MAP = response.data.data['symbols'].reduce((acc, obj) => {
        acc[obj.symbol] = obj.price_max_precision
        return acc
      }, {})
    }
  }


  /**
   * Creates a number of sockets from subscriptions.
   * @param subscriptions
   */
  createSockets (subscriptions) {
    const socketsAmount = Math.ceil(subscriptions.length / BitmartWebSocketClient.SUB_PER_CONNECTION_LIMIT)
    for (let i = 0; i < socketsAmount; i++) {
      this.sockets.push(new WebSocket(this.webSocketUri))
      this.sockets[i].binaryType = 'arraybuffer'
    }
  }

  subscribeOrders (pairs, callback) {
    this.populatePrecisionsMapping().then(() => {
      const CHANNEL = WS_UTILS.CHANNELS.ORDER_20
      if (!pairs) {
        throw new Error('must provide pairs to subscribe to')
      }

      const subscriptions = BitmartWebSocketClient.batchTopicsIntoSubs(pairs.map(pair => CHANNEL + `:${pair}_USDT`))
      this.createSockets(subscriptions)

      let i, j, batchedSubs, chunk = BitmartWebSocketClient.SUB_PER_CONNECTION_LIMIT
      for (i = 0,j = subscriptions.length; i < j; i += chunk) {
        batchedSubs = subscriptions.slice(i, i + chunk);
        this.subscribe(Math.ceil(i / chunk), batchedSubs, (msg) => {
          const {
            table, data: orders, errorCode, errorMessage, event
          } = msg
          if (table === CHANNEL && errorCode == null) {
            callback(Object.assign(orders, {pair: orders.symbol}))
            return
          }
          console.log(`${this.exchange} web socket subscription error: ${errorMessage} (${event})`)
        })
      }
    })
  }

  /**
   * Batches topics into subscriptions using the Bitmart limits.
   * @param args
   * @return {Array}
   */
  static batchTopicsIntoSubs (args) {
    const subscriptions = []
    let batchedTopicsBuffer = []
    for (let i = 0; i < args.length; i++) {
      batchedTopicsBuffer.push(args[i])
      if (i % BitmartWebSocketClient.TOPICS_PER_SUBS_LIMIT === 0) {
        subscriptions.push({
          op: 'subscribe',
          args: batchedTopicsBuffer
        })
        batchedTopicsBuffer = []
      }
    }
    if (batchedTopicsBuffer.length > 0) {
      subscriptions.push({
        op: 'subscribe',
        args: batchedTopicsBuffer
      })
    }
    return subscriptions
  }

  /**
   * Returns the state of the websocket as a string.
   * @return {string}
   */
  getState() {
    return this.sockets.map(socket => socket.readyState).toString()
  }
}

module.exports.BitmartWebSocketClient = BitmartWebSocketClient