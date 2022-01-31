const WebSocket = require('ws')
const axios = require('axios')
const pako = require('pako')
const WS_UTILS = require('./utils')
const WEBSOCKET_URI = 'wss://ws-manager-compress.bitmart.com/api?protocol=1.1'
const BASE_URL = 'https://api-cloud.bitmart.com/'
const PRECISIONS_ENDPOINT = `${BASE_URL}spot/v1/symbols/details`
const EXCHANGE = 'BITMART'

class WebsocketClient {
  constructor (correlationId, userConfig = {}) {
    Object.keys(userConfig).forEach((key) => {
      this[key] = userConfig[key]
    })
    this.correlationId = correlationId
    this.SYMBOL_PRECISIONS_MAP = {}
    this.socket = null
    this.accessToken = null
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

  subscribe (subscription, callback) {
    this.socket = new WebSocket(WEBSOCKET_URI)
    this.socket.binaryType = 'arraybuffer'

    let pingInterval

    this.socket.onopen = () => {
      console.log(`[correlationId=${this.correlationId}] ${EXCHANGE} web socket connection open`)
      subscription.forEach((sub) => {
        this.socket.send(JSON.stringify(sub))
      })

      pingInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send('ping')
        }
      }, 5000)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (this.isJson(message.data)) {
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

    this.socket.onclose = () => {
      console.log(`[correlationId=${this.correlationId}] ${EXCHANGE} web socket connection closed`)
      clearInterval(pingInterval)
      // reconnect
      this.subscribe(subscription, callback)
    }

    this.socket.onerror = (error) => {
      console.log(`[correlationId=${this.correlationId}] web socket error with ${EXCHANGE} connection because`, error)

      // reconnect if error
      this.subscribe(subscription, callback)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (pairs, callback) {
    this.populatePrecisionsMapping().then(() => {
      const CHANNEL = WS_UTILS.CHANNELS.ORDER_20
      if (!pairs) {
        throw new Error('must provide pairs to subscribe to')
      }

      const args = pairs.map(pair => CHANNEL + `:${pair}_USDT`)
      const subscription = [{
        op: 'subscribe',
        args: args
      }]

      this.subscribe(subscription, (msg) => {
        const {
          table, data: orders, errorCode, errorMessage, event
        } = msg
        if (table === CHANNEL && errorCode == null) {
          callback(Object.assign(orders, {pair: orders.symbol}))
          return
        }
        console.log(`[correlationId=${this.correlationId}] ${EXCHANGE} web socket subscription error: ${errorMessage} (${event})`)
      })
    })
  }

  isJson (str) {
    try {
      JSON.parse(str)
    } catch (e) {
      return false
    }
    return true
  }

}

module.exports.WebsocketClient = WebsocketClient