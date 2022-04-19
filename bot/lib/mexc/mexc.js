'use strict';

const axios = require('axios')

class MexcApi {

  static V4_BASE_URL = 'https://www.mexc.com'
  static ORDER_BOOK_URL = '/open/api/v2/market/depth'

  /**
   * Gets order books.
   * @param currencyPair
   * @return {Promise<void>}
   */
  async getOrderBook (currencyPair) {
    const response = await axios.get(MexcApi.V4_BASE_URL + MexcApi.ORDER_BOOK_URL,
      {
        params: {
          symbol: currencyPair,
          depth: 100
        },
        timeout: 2000
      })
    if (response && response.status === 200 && response.data.code === 200) {
      return response.data.data
    }
    else {
      console.error('Unable to fetch MexcApi order book listings for ' + currencyPair + '...')
      return {asks: [], bids: []}
    }
  }

}

module.exports.MexcApi = MexcApi
