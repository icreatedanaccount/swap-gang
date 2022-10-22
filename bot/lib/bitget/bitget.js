'use strict'

const axios = require('axios')

class BitGetApi {
  static V1_BASE_URL = 'https://api.bitget.com'
  static CURRENCIES_URL = this.V1_BASE_URL + '/api/spot/v1/public/currencies'
  static ERROR_MSG_CURRENCIES = 'Unable to fetch BitGet currencies'

  /**
   * Gets currencies.
   * @return {Promise<void>}
   */
  static async getCurrencies () {
    try {
      const response = await axios.get(this.CURRENCIES_URL)
      if (response && response.status === 200 && response.data.code === '00000') {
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

module.exports.BitGetApi = BitGetApi
// https://bitgetlimited.github.io/apidoc/en/spot/#get-coin-list
