'use strict'

const axios = require('axios')

class HitBtcApi {
static V1_BASE_URL = 'https://api.hitbtc.com'
static CURRENCIES_URL = this.V1_BASE_URL + '/api/3/public/currency'
static ERROR_MSG_CURRENCIES = 'Unable to fetch HotBTC currencies'

/**
 * Gets currencies.
 * @return {Promise<void>}
 */
static async getCurrencies () {
  try {
    const response = await axios.get(this.CURRENCIES_URL)
    if (response && response.status === 200) {
      return response.data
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

module.exports.HitBtcApi = HitBtcApi
// https://api.hitbtc.com/#market-data
