'use strict';

const axios = require('axios')

class MexcApi {
  static BASE_URL = 'https://www.mexc.com/open/api/v2/'
  static CURRENCIES_URL = MexcApi.BASE_URL + 'market/coin/list'
  static NETWORK_ERROR_MESSAGE = 'Network error fetching MEXC currencies...'

  /**
   * Gets currencies.
   * @param symbol
   * @return {Promise<void>}
   */
  static async getCurrencies (symbol) {
    try {
      const response = await axios.get(MexcApi.CURRENCIES_URL)
      if (response && response.status === 200) {
        return response.data.data
      }
      else {
        console.error(MexcApi.NETWORK_ERROR_MESSAGE)
      }
    } catch (e) {
      console.error(MexcApi.NETWORK_ERROR_MESSAGE)
    }
    return []
  }
}

module.exports.MexcApi = MexcApi
