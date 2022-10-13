'use strict'

const BaseWebSocketClient = require('../base-websocket-client')
const axios = require('axios')
const uuid = require('uuid')

const BASE_URL = 'https://api.kucoin.com/'
const TOKEN_ENDPOINT = `${BASE_URL}api/v1/bullet-public`

class KucoinWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {
  exchange = 'KuCoin'
  webSocketUri = null
  wsToken = null
  wsPingInterval = null
  depth = 20
  suffix = '-USDT'

  constructor () {
    super()
    this.getWebSocketData()
  }

  async getWebSocketData() {
    // TODO Jbett: This needs to return before the websocket can be created/opened
    // I think it only works because token data parsing takes so long on startup?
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
          this.socket.send(JSON.stringify({type: 'ping', id: uuid.v4()}))
        }
      }, this.wsPingInterval)
    }

    this.socket.onmessage = (message) => {
      let msg

      if (BaseWebSocketClient.BaseWebSocketClient.isJson(message.data)) {
        msg = JSON.parse(message.data)
        // Keep connection alive by replying
        if (msg && msg.action === 'ping' && !!msg.ping) {
          this.socket.send(JSON.stringify({action: 'pong', pong: msg.ping}))
        }
        else if (msg && msg.type !== 'pong' && msg.type !== 'welcome' && msg.type !== 'ack') {
          callback(msg)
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
      throw new Error('must provide pairs for the websocket to subscribe to')
    }

    const subscription = pairs.map(pair => ({
      type: 'message',
      topic: `/spotMarket/level2Depth${this.depth}:${pair}${this.suffix}`,
      suject: 'level2'
    }))

    this.subscribe(subscription, (msg) => {
      const {
        topic, data
      } = msg
      // TODO Jbett: Is there a better error check for this? TBD
      if (data != null && topic != null) {
        const symbolSubstring = topic.substring(topic.indexOf(':') + 1).toUpperCase()
        if (symbolSubstring.indexOf(this.suffix) !== -1) {
          errorCallback(symbolSubstring)
        }
        callback(Object.assign(data, {symbol: symbolSubstring}))
        return
      }
      errorCallback()
    })
  }
}

module.exports.KucoinWebSocketClient = KucoinWebSocketClient

// websocket docs: https://docs.kucoin.com/#websocket-feed
// endpoint docs: https://docs.kucoin.com/#level2-5-best-ask-bid-orders
