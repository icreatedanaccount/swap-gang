const WebSocket = require('ws')
const axios = require('axios')
const pako = require('pako')
const WS_UTILS = require('./utils')
const WEBSOCKET_URI = 'wss://www.lbkex.net/ws/V2/'
const EXCHANGE = 'LBANK'

class LBankWebSocketClient {

  constructor () {
    this.socket = null
  }

  subscribe (subscription, callback) {
    this.socket = new WebSocket(WEBSOCKET_URI)

    let pingInterval

    this.socket.onopen = () => {
      console.log(`${EXCHANGE} web socket connection open`)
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
      console.log(`${EXCHANGE} web socket connection closed`)
      clearInterval(pingInterval)
      // reconnect
      this.subscribe(subscription, callback)
    }

    this.socket.onerror = (error) => {
      console.log(`web socket error with ${EXCHANGE} connection because`, error)

      // reconnect if error
      this.subscribe(subscription, callback)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (pairs, callback) {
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
      console.log(`${EXCHANGE} web socket subscription error: ${errorMessage} (${event})`)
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

module.exports.LBankWebSocketClient = LBankWebSocketClient