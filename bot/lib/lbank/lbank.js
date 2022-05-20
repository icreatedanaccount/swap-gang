'use strict';

const axios = require('axios')

class LBankApi {
  static BASE_URL = 'https://api.lbkex.com/v2/'
  static CURRENCIES_URL = LBankApi.BASE_URL + 'withdrawConfigs.do'
  static ERROR_MSG = 'Unable to fetch currencies for LBANK'

  /**
   * Gets currencies.
   * @param symbol
   * @return {Promise<void>}
   */
  static async getCurrencies () {
    try {
      const response = await axios.get(LBankApi.CURRENCIES_URL)
      if (response && response.status === 200) {
        return response.data.data
      }
      else {
        console.error(LBankApi.ERROR_MSG)
      }
    } catch {
      console.error(LBankApi.ERROR_MSG)
    }
    return []
  }
}

module.exports.LBankApi = LBankApi
