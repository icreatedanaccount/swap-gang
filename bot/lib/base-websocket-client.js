'use strict';

const WebSocket = require('ws')
const pako = require('pako')

class BaseWebSocketClient {

  exchange = null;
  webSocketUri = null;

  constructor () {
    this.socket = null
  }

  createSocket () {
    this.socket = new WebSocket(this.webSocketUri)
  }

  subscribe (subscription, callback) {
    this.createSocket()
    let pingInterval

    this.socket.onopen = () => {
      console.log(`${this.exchange} web socket connection open`)
      subscription.forEach((sub) => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send(JSON.stringify(sub))
        }
      })

      pingInterval = setInterval(() => {
        if (this.socket && this.socket.readyState === this.socket.OPEN) {
          this.socket.send('ping')
        }
      }, 5000)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.isJson(message.data)) {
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

  static isJson (str) {
    try {
      JSON.parse(str)
    } catch (e) {
      return false
    }
    return true
  }

}

module.exports.BaseWebSocketClient = BaseWebSocketClient