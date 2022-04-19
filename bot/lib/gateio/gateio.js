'use strict';

const axios = require('axios')

class GateIOApi {

  static V4_BASE_URL = 'https://api.gateio.ws/api/v4'
  static ORDER_BOOK_URL = '/spot/order_book'

  /**
   * Gets order books.
   * @param currencyPair
   * @return {Promise<void>}
   */
  async getOrderBook (currencyPair) {
    const response = await axios.get(GateIOApi.V4_BASE_URL + GateIOApi.ORDER_BOOK_URL,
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

}

module.exports.GateIOApi = GateIOApi
