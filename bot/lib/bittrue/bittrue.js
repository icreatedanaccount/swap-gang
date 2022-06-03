'use strict'

const axios = require('axios')

class BitTrueApi {

  static V4_BASE_URL = 'https://openapi.bitrue.com/api/v1/'
  static ORDER_BOOK_URL = BitTrueApi.V4_BASE_URL + '/depth'
  static CURRENCIES_URL = BitTrueApi.V4_BASE_URL + '/exchangeInfo'
  static NETWORK_ERROR_MESSAGE = 'Network error fetching BitTrueApi currencies...'

  /**
   * Gets order books.
   * @param currencyPair
   * @return {Promise<void>}
   */
  static async getOrderBook (currencyPair) {
    try {
      const response = await axios.get(BitTrueApi.ORDER_BOOK_URL,
        {
          params: {
            symbol: currencyPair
          }
        })
      if (response && response.status === 200) {
        return response.data
      }
      else {
        console.error('Unable to fetch BitTrueApi order book listings for ' + currencyPair + '...')
        return {asks: [], bids: []}
      }
    }
    catch (e) {
      console.error('Unable to fetch BitTrueApi order book listings for ' + currencyPair + '...')
    }

  }

  /**
   * Gets currencies.
   * @return {Promise<void>}
   */
  static async getCurrencies () {
    try {
      const response = await axios.get(BitTrueApi.CURRENCIES_URL)
      if (response && response.status === 200) {
        return response.data
      }
      else {
        console.error(BitTrueApi.NETWORK_ERROR_MESSAGE)
      }
    } catch (e) {
      console.error(BitTrueApi.NETWORK_ERROR_MESSAGE)
    }
    return []
  }

}

module.exports.BitTrueApi = BitTrueApi
