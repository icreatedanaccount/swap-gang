'use strict'

const axios = require('axios')

class KucoinApi {
    static V1_BASE_URL = 'https://api.kucoin.com/api/v1'
    // https://docs.kucoin.com/#order-book
    static ORDER_BOOK_URL = this.V1_BASE_URL + '/market/orderbook/level2_20'
    // TODO Jbett: Which API do we want to call? One has fees, one tells us if trading is enabled. Neither seem to mention BEP20
    // https://docs.kucoin.com/#get-symbols-list has `enable Trading
    // https://docs.kucoin.com/#get-all-tickers has `makerFeeRate` and `takerFeeRate`
    static CURRENCIES_URL = this.V1_BASE_URL + '/symbols'
    static ERROR_MSG_ORDER_BOOK = 'Unable to fetch Kucoin order book'
    static ERROR_MSG_CURRENCIES = 'Unable to fetch Kucoin currencies'

  // TODO Jbett: Do we need this? WS should pull this for us. 
  /**
   * Gets order books.
   * @param symbol
   * @return {Promise<void>}
   */
  static async getOrderBook(symbol) {
    try {
      const response = await axios.get(this.ORDER_BOOK_URL, {
        params: {
          symbol: symbol
        },
        timeout: 2000
      })
      if (response && response.status === 200) {
        return response.data // TODO Jbett: Verify the actual response here.
      } else {
        console.error(this.ERROR_MSG_ORDER_BOOK + ' for symbol ' + symbol)
      }
    }
    catch (e) {
      console.error(this.ERROR_MSG_ORDER_BOOK + ' for symbol ' + symbol)
    }
    return []
  }


  /**
   * Gets currencies.
   * @return {Promise<void>}
   */
  static async getCurrencies () {
    try {
      const response = await axios.get(this.CURRENCIES_URL)
      if (response && response.status === 200 && response.data.code === '200000') {
        return response.data.data // TODO Jbett: Verify the actual response here.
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

module.exports.KucoinApi = KucoinApi