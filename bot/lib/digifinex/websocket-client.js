'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const zlib = require('zlib')

class DigifinexWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'DIGIFINEX'
  webSocketUri = 'wss://openapi.digifinex.com/ws/v1/'

  // 5 Minutes
  static RESTART_INTERVAL_MS = 300000

  subscribe (subscription, callback) {
    this.createSocket()
    let pingInterval
    let restartInterval

    this.socket.onopen = () => {
      // console.log(`${this.exchange} web socket connection open`)
      subscription.forEach((sub) => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send(JSON.stringify(sub))
        }
      })

      pingInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send(JSON.stringify({
            id: 12312,
            method: 'server.ping',
            params: [new Date().getTime().toString()]
          }))
        }
      }, 2000)

      restartInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.close()
        }
      }, DigifinexWebSocketClient.RESTART_INTERVAL_MS)
    }

    this.socket.onmessage = (message) => {
      let msg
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

    this.socket.onclose = () => {
      // console.log(`${this.exchange} web socket connection closed`)
      clearInterval(pingInterval)
      clearInterval(restartInterval)
      // reconnect
      try {
        this.subscribe(subscription, callback)
      } catch (e) {
        setTimeout(() => this.subscribe(subscription, callback), DigifinexWebSocketClient.RESTART_INTERVAL_MS)
      }
    }

    this.socket.onerror = (error) => {
      console.log(`web socket error with ${this.exchange} connection because`, error.message)
    }
    return () => { this.socket.close() }
  }

  subscribeOrders (pairs, callback, errorCallback) {
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }

    const subscription = pairs.map((pair, idx) => ({
      id: idx + 2,
      method: 'depth.subscribe',
      params: [`${pair}_USDT`]
    }))

    this.subscribe(subscription, (msg) => {
      if (msg != null && msg.params != null && msg.params.length === 3) {
        const isClean = msg.params[0]
        const data = msg.params[1]
        const symbol = msg.params[2]
        callback(Object.assign(data, {symbol: symbol, isFull: isClean === true}))
      }
      else if (msg != null && msg.result != null && msg.result.status !== 'success') {
        console.log(`${this.exchange} web socket subscription error: ${msg}`)
        errorCallback(msg)
      }
    })
  }
}

module.exports.DigifinexWebSocketClient = DigifinexWebSocketClient