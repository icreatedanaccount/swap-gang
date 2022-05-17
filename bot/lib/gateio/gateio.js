'use strict';

const axios = require('axios')

class GateIOApi {

  static V4_BASE_URL = 'https://api.gateio.ws/api/v4'
  static ORDER_BOOK_URL = GateIOApi.V4_BASE_URL + '/spot/order_book'
  static CURRENCIES_URL = GateIOApi.V4_BASE_URL + '/spot/currencies'
  static CURRENCIES_NETWORK_ERROR_MESSAGE = 'Network error fetching GateIO currencies...'

  /**
   * Gets order books.
   * @param currencyPair
   * @return {Promise<void>}
   */
  async getOrderBook (currencyPair) {
    const response = await axios.get(GateIOApi.ORDER_BOOK_URL,
      {
        params: {
          currency_pair: currencyPair
        },
        timeout: 2000
      })
    if (response && response.status === 200) {
      return response.data
    }
    else {
      console.error('Unable to fetch gate.io order book listings for ' + currencyPair + '...')
      return {asks: [], bids: []}
    }
  }


  /**
   * Gets currencies.
   * @return {Promise<void>}
   */
  static async getCurrencies () {
    try {
      const response = await axios.get(GateIOApi.CURRENCIES_URL)
      if (response && response.status === 200) {
        return response.data
      }
      else {
        console.error(GateIOApi.CURRENCIES_NETWORK_ERROR_MESSAGE)
      }
    } catch (e) {
      console.error(GateIOApi.CURRENCIES_NETWORK_ERROR_MESSAGE)
    }
    return []
  }

}

module.exports.GateIOApi = GateIOApi
