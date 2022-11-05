'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const pako = require('pako')
const uuid = require('uuid')

class LBankWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'LBANK'
  webSocketUri = 'wss://www.lbkex.net/ws/V2/'

  subscribe (subscription, callback) {
    this.createSocket()
    let pingInterval

    this.socket.onopen = () => {
      console.log(`${this.exchange} web socket connection open`)
      if (this.socket && this.socket.readyState === this.socket.OPEN) {
        subscription.forEach((sub) => {
          this.socket.send(JSON.stringify(sub))
        })
      }

      pingInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send(JSON.stringify({action: 'ping', ping: uuid.v4()}))
        }
      }, 5000)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg.action === 'ping' && !!msg.ping && this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send(JSON.stringify({action: 'pong', pong: msg.ping}))
        }
        else if (msg && msg.action !== 'pong') {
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
      console.log(`${this.exchange} web socket connection closed`)
      clearInterval(pingInterval)
      // reconnect
      this.subscribe(subscription, callback)
    }

    this.socket.onerror = (error) => {
      console.log(`web socket error with ${this.exchange} connection because`, error.message)
      clearInterval(pingInterval)
      // reconnect if error
      this.subscribe(subscription, callback)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (pairs, callback, errorCallback) {
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }

    const subscription = pairs.map(pair => ({
      action: 'subscribe',
      subscribe: 'depth',
      depth: '20',
      pair: `${pair}_USDT`
    }))

    this.subscribe(subscription, (msg) => {
      const {
        pair, depth, message, status
      } = msg
      if (status !== 'error' && pair != null) {
        callback(Object.assign(depth, {symbol: pair.toUpperCase()}))
        return
      }
      if (message != null) {
        console.log(`${this.exchange} web socket subscription error: ${message}`)
        const symbolSubstring = message.substring(message.indexOf('[') + 1, message.lastIndexOf(']')).toUpperCase()
        if (symbolSubstring.indexOf('_USDT') !== -1) {
          errorCallback(symbolSubstring)
        }
      }
    })
  }
}

module.exports.LBankWebSocketClient = LBankWebSocketClient