'use strict';

const BaseWebSocketClient = require('../base-websocket-client')
const zlib = require('zlib')

class DigifinexWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'DIGIFINEX'
  webSocketUri = 'wss://openapi.digifinex.com/ws/v1/'

  subscribe (subscription, callback) {
    this.createSocket()
    let pingInterval

    this.socket.onopen = () => {
      console.log(`${this.exchange} web socket connection open`)
      subscription.forEach((sub) => {
        this.socket.send(JSON.stringify(sub))
      })

      pingInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send(JSON.stringify({id: 1, method: 'server.ping', params: []}))
        }
      }, 5000)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        if (msg && msg.result !== 'pong') {
          callback(msg)
        }
      }
      else {
        try {
          msg = zlib.inflateSync(message.data).toString()
          msg = JSON.parse(msg)
          if (msg && msg.result !== 'pong' && msg.result !== 'success') {
            callback(msg)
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
      console.log(`web socket error with ${this.exchange} connection because`, error)

      // reconnect if error
      this.subscribe(subscription, callback)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (pairs, callback, errorCallback) {
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }

    // TODO: Add orders service and reconnection mechanism (same as XT)
    this.subscribe([{
      id: 2,
      method: 'depth.subscribe',
      params: pairs.map(pair => `${pair}_USDT`)
    }], (msg) => {
      if (msg != null && msg.params != null && msg.params.length === 3) {
        const isClean = msg.params[0]
        const data = msg.params[1]
        const symbol = msg.params[2]
        callback(Object.assign(data, {symbol: symbol, isFull: isClean === true}))
        return
      }
      console.log(`${this.exchange} web socket subscription error: ${msg}`)
      errorCallback(msg)
    })
  }
}

module.exports.DigifinexWebSocketClient = DigifinexWebSocketClient