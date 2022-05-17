'use strict';

const axios = require('axios')

class LBankApi {
  static BASE_URL = 'https://api.lbkex.com/v2/'
  static CURRENCIES_URL = LBankApi.BASE_URL + 'withdrawConfigs.do'

  /**
   * Gets currencies.
   * @param symbol
   * @return {Promise<void>}
   */
  static async getCurrencies (symbol) {
    const response = await axios.get(LBankApi.CURRENCIES_URL)
    if (response && response.status === 200) {
      return response.data.data
    }
    else {
      console.error('Unable to fetch currencies for LBANK')
    }
    return []
  }
}

module.exports.LBankApi = LBankApi
