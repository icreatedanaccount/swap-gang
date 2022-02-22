const BaseWebSocketClient = require('../base-websocket-client')
const WebSocket = require('ws')
const axios = require('axios')
const pako = require('pako')
const WS_UTILS = require('./utils')
const WEBSOCKET_URI = 'wss://www.lbkex.net/ws/V2/'
const EXCHANGE = 'LBANK'

class LBankWebSocketClient extends BaseWebSocketClient {

  exchange = 'LBANK'
  webSocketUri = 'wss://www.lbkex.net/ws/V2/'

  subscribeOrders (pairs, callback) {
    // TODO: Implement this function
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }
  }
}

module.exports.LBankWebSocketClient = LBankWebSocketClient