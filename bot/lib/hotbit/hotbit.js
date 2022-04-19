'use strict';

const axios = require('axios')

class HotBitApi {

  static V1_BASE_URL = 'https://api.hotbit.io/api/v1/'

  getOrderBook = async function (market) {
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
      console.error('Unable to fetch hotbit order book listings for ' + market + '...')
      return {asks: [], bids: []}
    }
  }

}

module.exports.HotBitApi = HotBitApi
