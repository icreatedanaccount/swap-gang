const axios = require('axios')

class LaTokenApi {

  static V4_BASE_URL = 'https://api.latoken.com/v2'
  static ORDER_BOOK_URL = '/book/'

  /**
   * Gets order books.
   * @param currencyPair
   * @return {Promise<void>}
   */
  async getOrderBook (currencyPair) {
    const response = await axios.get(LaTokenApi.V4_BASE_URL + LaTokenApi.ORDER_BOOK_URL,
      {
        params: {
          currency_pair: currencyPair
        }
      })
    if (response && response.status === 200) {
      return response.data
    }
    else {
      console.error('Unable to fetch LATOKEN order book listings for ' + currencyPair + '...')
      return {asks: [], bids: []}
    }
  }

}

module.exports.LaTokenApi = LaTokenApi
