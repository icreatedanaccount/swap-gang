'use strict';

const axios = require('axios')

class BitMartApi {

  static V1_BASE_URL = 'https://api-cloud.bitmart.com/spot/v1/'
  static NETWORK_ERROR_MESSAGE = 'Network error fetching bitmart currencies...'
  static CURRENCIES_ERROR_MESSAGE = 'Unable to fetch bitmart full currencies listing...'

  getCurrencies = async function () {
    let response
    try {
      response = await axios.get(BitMartApi.V1_BASE_URL + 'currencies')
    } catch (e) {
      console.error(BitMartApi.NETWORK_ERROR_MESSAGE)
    }
    if (response != null && response.status === 200
      && response.data != null
      && response.data.data != null
      && response.data.data.currencies != null) {
      return response.data.data.currencies
    }
    else {
      console.error(BitMartApi.CURRENCIES_ERROR_MESSAGE)
      return []
    }
  }
}

module.exports.BitMartApi = BitMartApi
