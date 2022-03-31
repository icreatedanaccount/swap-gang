const axios = require('axios')

class WhiteBitApi {

  static V4_BASE_URL = 'https://whitebit.com/api/v4/public'
  static ORDER_BOOK_URL = '/orderbook/'

  /**
   * Gets order books.
   * @param currencyPair
   * @return {Promise<void>}
   */
  async getOrderBook (currencyPair) {
    const response = await axios.get(WhiteBitApi.V4_BASE_URL + WhiteBitApi.ORDER_BOOK_URL + currencyPair)
    if (response && response.status === 200) {
      return response.data
    }
    else {
      console.error('Unable to fetch WhiteBit order book listings for ' + currencyPair + '...')
      return {asks: [], bids: []}
    }
  }

}

module.exports.WhiteBitApi = WhiteBitApi
