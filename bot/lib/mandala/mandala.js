'use strict';

const axios = require('axios')

class MandalaApi {

  static V4_BASE_URL = 'https://trade.mandala.exchange'
  static ORDER_BOOK_URL = '/open/v1/market/depth'

  /**
   * Gets order books.
   * @param symbol
   * @return {Promise<void>}
   */
  async getOrderBook (symbol) {
    const response = await axios.get(
      MandalaApi.V4_BASE_URL +
      MandalaApi.ORDER_BOOK_URL,
      {
        params: {symbol},
        timeout: 2000
      })
    if (response && response.status === 200) {
      return response.data.data
    }
    else {
      console.error('Unable to fetch Mandala order book listings for ' + symbol + '...')
      return {asks: [], bids: []}
    }
  }
}

module.exports.MandalaApi = MandalaApi
