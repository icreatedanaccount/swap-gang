'use strict'

const axios = require('axios')

class HotBitApi {

  static V1_BASE_URL = 'https://api.hotbit.io/api/v1/'
  static ERROR_BOOK_ORDER_MSG = 'Unable to fetch LATOKEN order book listings for '

  getOrderBook = async function (market) {
    try {
      const response = await axios.get(HotBitApi.V1_BASE_URL + 'order.depth', {
        params: {
          market: market,
          limit: 100,
          interval: 0.00000001
        },
        timeout: 2000
      })
      if (response && response.status === 200) {
        return response.data.result
      }
      else {
        console.error(HotBitApi.ERROR_BOOK_ORDER_MSG + market)
        return {asks: [], bids: []}
      }
    } catch {
      console.error(HotBitApi.ERROR_BOOK_ORDER_MSG + market)
      return {asks: [], bids: []}
    }
  }

}

module.exports.HotBitApi = HotBitApi
