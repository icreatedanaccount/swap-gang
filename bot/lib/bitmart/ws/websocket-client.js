const WebSocket = require('ws')
const axios = require('axios')
const CryptoJS = require('crypto-js')
const pako = require('pako')
const WS_UTILS = require('./utils')

const WEBSOCKET_URI = 'wss://ws-manager-compress.bitmart.com/api?protocol=1.1'
const BASE_URL = 'https://api-cloud.bitmart.com/'
const PRECISIONS_ENDPOINT = `${BASE_URL}spot/v1/symbols/details`
const EXCHANGE = 'BITMART'

class WebsocketClient {
  constructor (correlationId, userConfig = {}) {
    Object.keys(userConfig).forEach((key) => {
      this[key] = userConfig[key]
    })
    this.correlationId = correlationId
    this.SYMBOL_PRECISIONS_MAP = {}
    this.socket = null
    this.accessToken = null
  }

  async login () {
    if (this.accessToken) {
      return
    }
    if (!this.apiKey || !this.secret || !this.apiName) {
      throw new Error('Must provide credentials for authenticated route')
    }
    const message = `${this.apiKey}:${this.secret}:${this.apiName}`

    const crypt = CryptoJS.HmacSHA256(message, this.secret)
    const signature = crypt.toString(CryptoJS.enc.HEX)

    const options = {
      method: 'POST',
      headers: {
        'content-type': 'application/x-www-form-urlencoded',
      },
      params: {
        grant_type: 'client_credentials',
        client_id: this.apiKey,
        client_secret: signature,
      },
      url: `${BASE_URL}/authentication`,
    }

    const response = await axios(options)
    const {access_token: accessToken} = response.data
    this.accessToken = accessToken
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

  addToSubscription (subscription) {
    if (this.socket && this.socket.readyState === this.socket.OPEN) {
      subscription.forEach((sub) => {
        this.socket.send(JSON.stringify(sub))
      })
      return
    }
    console.log(`[correlationId=${this.correlationId}] ${EXCHANGE} cannot add to subscription, connection not open`)
  }

  subscribe (subscription, callback) {
    this.socket = new WebSocket(WEBSOCKET_URI)
    this.socket.binaryType = 'arraybuffer'

    let pingInterval

    this.socket.onopen = () => {
      console.log(`[correlationId=${this.correlationId}] ${EXCHANGE} connection open`)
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
          if (!msg) {
            console.log('empty payload, skipping...')
          }
          else {
            callback(JSON.parse(msg))
          }
        }
        catch (err) {
          console.log(err)
        }
      }
    }

    this.socket.onclose = () => {
      console.log(`[correlationId=${this.correlationId}] ${EXCHANGE} connection closed`)
      clearInterval(pingInterval)
    }

    this.socket.onerror = (error) => {
      console.log(`[correlationId=${this.correlationId}] error with ${EXCHANGE} connection because`, error)

      // reconnect if error
      this.subscribe(subscription, callback)
    }
    return () => { this.socket.close() }
  }

  subscribePrices (pairs, callback) {
    const CHANNEL = WS_UTILS.CHANNELS.PRICE
    if (!pairs) {
      throw new Error('must provide pairs to subscribe to')
    }
    const subscriptions = pairs.map((pair) => {
      const [base, quote] = pair.split('/')
      return {
        subscribe: CHANNEL,
        symbol: `${base}_${quote}`,
        local: 'en_US',
      }
    })

    this.subscribe(subscriptions, (msg) => {
      const {
        subscribe, symbol, data: tick, code,
      } = msg
      if (subscribe === CHANNEL && code === WS_UTILS.WEBSOCKET_CODES.SUCCESS) {
        // conditional in case bitmart decides to change how they map symbols
        callback(Object.assign(tick, {pair: symbol}))
        return
      }
      console.log(`[correlationId=${this.correlationId}] ${EXCHANGE} subscription error with ${symbol}: ${WS_UTILS.WEBSOCKET_STATUSES[code]}`)
    })
  }

  addToTradeSubscription (pairs) {
    this.populatePrecisionsMapping().then(() => {
      const CHANNEL = WS_UTILS.CHANNELS.TRADE
      if (!pairs) {
        throw new Error('must provide pairs to subscribe to')
      }
      const subscriptions = pairs.map((pair) => {
        const [base, quote] = pair.split('/')
        return {
          subscribe: CHANNEL,
          symbol: `${base}_${quote}`,
          precision: this.SYMBOL_PRECISIONS_MAP[`${base}_${quote}`],
          local: 'en_US',
        }
      })
      this.addToSubscription(subscriptions)
    })
  }

  subscribeTrades (pairs, callback) {
    this.populatePrecisionsMapping().then(() => {
      const CHANNEL = WS_UTILS.CHANNELS.TRADE
      if (!pairs) {
        throw new Error('must provide pairs to subscribe to')
      }
      const subscriptions = pairs.map((pair) => {
        const [base, quote] = pair.split('/')
        return {
          subscribe: CHANNEL,
          symbol: `${base}_${quote}`,
          precision: this.SYMBOL_PRECISIONS_MAP[`${base}_${quote}`],
          local: 'en_US',
        }
      })

      this.subscribe(subscriptions, (msg) => {
        const {
          subscribe, symbol, data: trades, firstSubscribe, code,
        } = msg
        if (subscribe === CHANNEL && code === WS_UTILS.WEBSOCKET_CODES.SUCCESS) {
          // conditional in case bitmart decides to change how they map symbols
          callback(Object.assign(trades, {
            firstSubscribe,
            pair: symbol,
          }))
          return
        }
        console.log(`[correlationId=${this.correlationId}] ${EXCHANGE} subscription error: ${WS_UTILS.WEBSOCKET_STATUS[code]}`)
      })
    })
  }

  addToOrdersSubscription (pairs) {
    this.populatePrecisionsMapping().then(() => {
      const CHANNEL = WS_UTILS.CHANNELS.ORDER_20
      if (!pairs) {
        throw new Error('must provide pairs to subscribe to')
      }
      const subscriptions = pairs.map((pair) => {
        const [base, quote] = pair.split('/')
        return {
          subscribe: CHANNEL,
          symbol: `${base}_${quote}`,
          precision: this.SYMBOL_PRECISIONS_MAP[`${base}_${quote}`],
          local: 'en_US',
        }
      })
      this.addToSubscription(subscriptions)
    })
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
          table, data: orders, errorCode,
        } = msg
        if (table === CHANNEL && errorCode == null) {
          callback(Object.assign(orders, {pair: orders.symbol}))
          return
        }
        console.log(`[correlationId=${this.correlationId}] ${EXCHANGE} subscription error: ${WS_UTILS.WEBSOCKET_STATUS[errorCode]}`)
      })
    })
  }

  subscribeNotify (callback) {
    this.login().then(() => {
      const subscription = {subscribe: 'notify', token: this.accessToken}
      this.subscribe([subscription], (msg) => {
        callback(msg)
      })
    })
  }

  subscribeUserOrders (pairs, callback) {
    this.login().then(() => {
      const args = pairs.map((pair) => `spot/order:${pair.replace('/', '_')}`)
      const subscription = {op: 'subscribe', token: this.accessToken, args}
      this.subscribe([subscription], (msg) => {
        const callbackMessage = msg
        callbackMessage.data.trademapping_name = msg.data.trademapping_name.replace('_', '/')
        callback(callbackMessage)
      })
    })
  }

  unsubscribe () {
    if (this.socket) {
      if (this.socket && this.socket.readyState === this.socket.OPEN) {
        this.socket.close()
      }
      this.socket = null
    }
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

module.exports.WebsocketClient = WebsocketClient