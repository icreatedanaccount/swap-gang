'use strict';

const axios = require('axios')

class DigifinexApi {

  static V3_BASE_URL = 'https://openapi.digifinex.com/v3/'
  static CURRENCIES_URL = DigifinexApi.V3_BASE_URL + 'currencies'
  static ERROR_MSG = 'Unable to fetch currencies for DIGIFINEX'

  /**
   * Gets currencies.
   * @param symbol
   * @return {Promise<void>}
   */
  static async getCurrencies (symbol) {
    try {
      const response = await axios.get(DigifinexApi.CURRENCIES_URL)
      if (response && response.status === 200) {
        return response.data.data
      }
      else {
        console.error(DigifinexApi.ERROR_MSG)
      }
    }
    catch (e) {
      console.error(DigifinexApi.ERROR_MSG)
    }
    return []
  }

}

module.exports.DigifinexApi = DigifinexApi
