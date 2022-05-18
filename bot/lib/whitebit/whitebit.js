'use strict';

const axios = require('axios')

class WhiteBitApi {

  static V4_BASE_URL = 'https://whitebit.com/api/v4/public'
  static ORDER_BOOK_URL = WhiteBitApi.V4_BASE_URL + '/orderbook/'
  static CURRENCIES_URL = WhiteBitApi.V4_BASE_URL + '/assets'
  static NETWORK_ERROR_MESSAGE = 'Network error fetching WhiteBit currencies...'

  /**
   * Gets order books.
   * @param currencyPair
   * @return {Promise<void>}
   */
  async getOrderBook (currencyPair) {
    const response = await axios.get(WhiteBitApi.ORDER_BOOK_URL + currencyPair, {timeout: 2000})
    if (response && response.status === 200) {
      return response.data
    }
    else {
      console.error('Unable to fetch WhiteBit order book listings for ' + currencyPair + '...')
      return {asks: [], bids: []}
    }
  }

  /**
   * Gets currencies.
   * @return {Promise<void>}
   */
  static async getCurrencies () {
    try {
      const response = await axios.get(WhiteBitApi.CURRENCIES_URL)
      if (response && response.status === 200) {
        return response.data
      }
      else {
        console.error(WhiteBitApi.NETWORK_ERROR_MESSAGE)
      }
    } catch (e) {
      console.error(WhiteBitApi.NETWORK_ERROR_MESSAGE)
    }
    return []
  }

}

module.exports.WhiteBitApi = WhiteBitApi
