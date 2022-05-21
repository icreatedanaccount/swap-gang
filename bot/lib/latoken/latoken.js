'use strict'

const axios = require('axios')

class LaTokenApi {

  static V4_BASE_URL = 'https://api.latoken.com/v2'
  static ORDER_BOOK_URL = '/book/'
  static AVAILABLE_URL = '/currency/available'
  static ERROR_MSG = 'Unable to fetch LATOKEN available currencies'
  static ERROR_BOOK_ORDER_MSG = 'Unable to fetch LATOKEN order book listings for '

  constructor () {
    this.currencyIdMap = new Map()
    this.suffixCurrencyId = null
  }

  async populateCurrencyIds (suffix = 'USDT') {
    try {
      const response = await axios.get(LaTokenApi.V4_BASE_URL + LaTokenApi.AVAILABLE_URL)
      if (response && response.status === 200) {
        response.data.forEach(currency => {
          if (currency.tag === suffix) {
            this.suffixCurrencyId = currency.id
          }
          else {
            this.currencyIdMap.set(currency.tag + '_' + suffix, currency.id)
          }
        })
      }
      else {
        console.error(LaTokenApi.ERROR_MSG)
      }
    } catch (e) {
      console.error(LaTokenApi.ERROR_MSG)
    }
  }

  /**
   * Gets order books.
   * @param currency
   * @return {Promise<void>}
   */
  async getOrderBook (currency) {
    try {
      const response = await axios.get(
        LaTokenApi.V4_BASE_URL +
        LaTokenApi.ORDER_BOOK_URL +
        this.currencyIdMap.get(currency) + '/' + this.suffixCurrencyId, {timeout: 2000})
      if (response && response.status === 200) {
        return response.data
      }
      else {
        console.error(LaTokenApi.ERROR_BOOK_ORDER_MSG + currency )
        return {asks: [], bids: []}
      }
    }
    catch {
      console.error(LaTokenApi.ERROR_BOOK_ORDER_MSG + currency)
      return {asks: [], bids: []}
    }
  }
}

module.exports.LaTokenApi = LaTokenApi
