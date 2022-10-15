'use strict'

const axios = require('axios')

class KucoinApi {
    static V1_BASE_URL = 'https://api.kucoin.com/api/v1'
    static CURRENCIES_URL = this.V1_BASE_URL + '/currencies'
    static ERROR_MSG_CURRENCIES = 'Unable to fetch Kucoin currencies'

  /**
   * Gets currencies.
   * @return {Promise<void>}
   */
  static async getCurrencies () {
    try {
      const response = await axios.get(this.CURRENCIES_URL)
      if (response && response.status === 200 && response.data.code === '200000') {
        return response.data.data
      } else {
        console.error(this.ERROR_MSG_CURRENCIES)
      }
    }
    catch (e) {
      console.error(this.ERROR_MSG_CURRENCIES)
    }
    return []
  }

}

module.exports.KucoinApi = KucoinApi