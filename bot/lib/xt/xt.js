'use strict';

const axios = require('axios')

class XtApi {
  static BASE_URL = 'https://www.xt.pub/exchange/api/'
  static CURRENCIES_URL = XtApi.BASE_URL + 'assets'
  static NETWORK_ERROR_MESSAGE = 'Network error fetching XT currencies...'

  /**
   * Gets currencies.
   * @return {Promise<void>}
   */
  static async getCurrencies () {
    try {
      const response = await axios.get(XtApi.CURRENCIES_URL)
      if (response && response.status === 200) {
        return response.data
      }
      else {
        console.error(XtApi.NETWORK_ERROR_MESSAGE)
      }
    } catch (e) {
      console.error(XtApi.NETWORK_ERROR_MESSAGE)
    }
    return []
  }
}

module.exports.XtApi = XtApi
