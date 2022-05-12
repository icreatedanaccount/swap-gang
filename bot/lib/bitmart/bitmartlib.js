'use strict';

const axios = require('axios')

class BitMartApi {

  static V1_BASE_URL = 'https://api-cloud.bitmart.com/spot/v1/'
  static NETWORK_ERROR_MESSAGE = 'Network error fetching bitmart currencies...'
  static CURRENCIES_ERROR_MESSAGE = 'Unable to fetch bitmart full currencies listing...'

  getCurrencies = async function () {
    let response
    try {
      response = await axios.get(BitMartApi.V1_BASE_URL + 'currenciese')
    } catch (e) {
      console.error(BitMartApi.NETWORK_ERROR_MESSAGE)
    }
    if (response != null && response.status === 200) {
      return response.data.data.currencies
    }
    else {
      console.error(BitMartApi.CURRENCIES_ERROR_MESSAGE)
      return []
    }
  }

  getOrderBook = async function (symbol, precision = null) {
    if (!symbol) {
      throw new Error('No symbol provided!');
    }
    let endpoint = `symbols/book?symbol=${symbol}`;
    if (precision) {
      endpoint += `&precision=${precision}`;
    }
    const response = await axios.get(BitMartApi.V1_BASE_URL + endpoint, {timeout: 2000})
    if (response && response.status === 200) {
      return response.data.data
    }
    else {
      console.error('Unable to fetch bitmart order book for ' + symbol +'...')
      return []
    }
  }
}

module.exports.BitMartApi = BitMartApi
