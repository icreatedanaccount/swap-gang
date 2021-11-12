const {BitmartRestApi} = require('bitmart-api')
const axios = require('axios')
const client = new BitmartRestApi()

class BitMartApi {

  static V1_BASE_URL = 'https://api-cloud.bitmart.com/spot/v1/'

  getCurrencies = async function () {
    const response = await axios.get(BitMartApi.V1_BASE_URL + 'currencies')
    if (response && response.status === 200) {
      return response.data.data.currencies
    }
    else {
      console.error('Unable to fetch bitmart full currencies listing...')
      return []
    }
  }

  getTicker = async function (symbol) {
    return client.getTicker(symbol)
  }

  getOrderBook = async function (symbol, precision = null) {
    return client.getOrderBook(symbol, precision)
  }
}

module.exports.BitMartApi = BitMartApi
