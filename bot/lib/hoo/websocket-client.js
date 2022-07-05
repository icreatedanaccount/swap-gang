'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const WebSocket = require('ws')
const pako = require('pako')
const uuid = require('uuid')
const CryptoJs = require('crypto-js')

class HooWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'HOO'
  webSocketUri = 'wss://api.hoolgd.com/ws'
  static API_LOGIN_OPERATION = 'apilogin'
  login

  /**
   * Generates a login object using client id and api key.
   * @param clientId
   * @param apiKey
   */
  static login (clientId, apiKey) {
    const epochInSeconds = Math.floor(Date.now() / 1000)
    const nonce = 'abcdefg'
    const login = {
      ts: epochInSeconds,
      nonce,
      sign: null,
      client_id: clientId,
      op: HooWebSocketClient.API_LOGIN_OPERATION
    }
    const sign = `client_id=${clientId}&nonce=${nonce}&ts=${epochInSeconds}`
    const v = CryptoJs.HmacSHA256(sign, apiKey)
    login.sign = v.toString(CryptoJs.enc.Hex)
    return login
  }

  createSocket (clientId, apiKey) {
    this.socket = new WebSocket(this.webSocketUri)
    this.login = HooWebSocketClient.login(clientId, apiKey)
  }

  subscribe (clientId, apiKey, subscription, callback) {
    this.createSocket(clientId, apiKey)

    this.socket.onopen = () => {
      console.log(`${this.exchange} web socket connection open`)
      console.log(`${this.exchange} web socket authenticating...`)
      if (this.socket && this.socket.readyState === this.socket.OPEN) {
        this.socket.send(JSON.stringify(this.login))
        subscription.forEach((sub) => {
          this.socket.send(JSON.stringify(sub))
        })
      }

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
      // reconnect
      this.subscribe(clientId, apiKey, subscription, callback)
    }

    this.socket.onerror = (error) => {
      console.log(`${this.exchange} web socket error connection because`, error.message)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (clientId, apiKey, pairs, callback, errorCallback) {
    if (pairs == null || clientId == null || apiKey == null) {
      throw new Error('Please provide pairs, clientID and API key for Hoo web socket authentication.')
    }

    const subscription = pairs.map(pair => ({
      op: 'sub',
      topic: `depth:20:${pair}-USDT`,
    }))

    this.subscribe(clientId, apiKey, subscription, (message) => {
      const {
        code, msg, op, asks, bids, symbol, timestamp, topic, tpp
      } = message
      if (code === 0) {
        if (op === 'apilogin') {
          console.log(`${this.exchange} web socket authenticating successful`)
        }
      }
      else if (asks != null && bids != null && symbol != null) {
        callback(Object.assign({bids, asks}, {symbol: symbol.replace('-', '_')}))
      }
      else {
        console.log(`${this.exchange} web socket subscription error: ${symbol} ${msg}`)
        errorCallback(JSON.stringify(msg))
      }
    })
  }
}

module.exports.HooWebSocketClient = HooWebSocketClient