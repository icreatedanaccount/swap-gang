'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const pako = require('pako')
const uuid = require('uuid')
const CryptoJs = require('crypto-js')

class HooWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'HOO'
  webSocketUri = 'wss://api.hoolgd.com/ws'
  static API_LOGIN_OPERATION = 'apilogin'

  /**
   * Generates a login object using client id and api key.
   * @param clientId
   * @param apiKey
   */
  static login (clientId, apiKey) {
    const epochInSeconds = Math.floor(Date.now() / 1000)
    const nonce = uuid.v4()
    const login = {
      ts: epochInSeconds,
      nonce,
      sign: null,
      client_id: clientId,
      op: HooWebSocketClient.API_LOGIN_OPERATION
    }
    const sign = `client_id=${clientId}&nonce=${nonce}&ts=${epochInSeconds}`
    const v = CryptoJs.HmacSHA256(apiKey, sign)
    login.sign = v.hexDigest()
    return login
  }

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
        if (msg && msg.action === 'ping' && !!msg.ping) {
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
      if (status !== 'error') {
        callback(Object.assign(depth, {symbol: pair.toUpperCase()}))
        return
      }
      console.log(`${this.exchange} web socket subscription error: ${message}`)
      errorCallback(message.substring(message.indexOf('[') + 1, message.lastIndexOf(']')).toUpperCase())
    })
  }
}

module.exports.HooWebSocketClient = HooWebSocketClient