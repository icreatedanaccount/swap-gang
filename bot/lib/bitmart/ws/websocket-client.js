const BaseWebSocketClient = require('../../base-websocket-client')
const axios = require('axios')
const WS_UTILS = require('./utils')
const BASE_URL = 'https://api-cloud.bitmart.com/'
const PRECISIONS_ENDPOINT = `${BASE_URL}spot/v1/symbols/details`

class BitmartWebSocketClient extends BaseWebSocketClient.BaseWebSocketClient {

  exchange = 'BITMART'
  webSocketUri = 'wss://ws-manager-compress.bitmart.com/api?protocol=1.1'

  constructor (userConfig = {}) {
    super()
    Object.keys(userConfig).forEach((key) => {
      this[key] = userConfig[key]
    })
    this.SYMBOL_PRECISIONS_MAP = {}
    this.socket = null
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

  createSocket () {
    super.createSocket()
    this.socket.binaryType = 'arraybuffer'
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
        console.log(`${this.exchange} web socket subscription error: ${errorMessage} (${event})`)
      })
    })
  }

}

module.exports.BitmartWebSocketClient = BitmartWebSocketClient