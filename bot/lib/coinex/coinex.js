'use strict'

const axios = require('axios')

class CoinexApi {
  static V1_BASE_URL = 'https://api.coinex.com/v1/'
  static CURRENCIES_URL = this.V1_BASE_URL + 'common/asset/config'
  static ERROR_MSG_CURRENCIES = 'Unable to fetch Coinex currencies'

  /**
   * Gets currencies.
   * @return {Promise<void>}
   */
  static async getCurrencies () {
    try {
      const response = await axios.get(this.CURRENCIES_URL)
      if (response && response.status === 200 && response.data.code === 0) {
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

module.exports.CoinexApi = CoinexApi