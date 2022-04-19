'use strict';

const TOKEN_ORDER = require('./token-order')
const BigNumber = require('../lib/bignumber')

class TokenOrders {

  constructor (orders) {
    if (orders && orders.buys && orders.sells) {
      this.buyOrders = orders.buys.map(order => new TOKEN_ORDER.TokenOrder(order))
      this.sellOrders = orders.sells.map(order => new TOKEN_ORDER.TokenOrder(order))
    }
    else {
      this.buyOrders = []
      this.sellOrders = []
    }
  }

  destroy() {
    this.buyOrders.forEach(order => order.destroy())
    this.sellOrders.forEach(order => order.destroy())
    this.buyOrders = undefined
    this.sellOrders = undefined
  }

  getProfitableBuyOrders (minimumPrice) {
    return this.buyOrders.filter(order => order.isBuyingProfitable(minimumPrice))
  }

  getProfitableSellOrders (minimumPrice) {
    return this.sellOrders.filter(order => order.isSellingProfitable(minimumPrice))
  }

  /**
   * Returns the best sell order price (ask_1)
   * @return {Number | NaN}
   */
  getBestSellOrderPrice() {
    return this.sellOrders && this.sellOrders.length > 0 ? new BigNumber(this.sellOrders[0].price) : NaN
  }

  static getProfitableBuyOrdersVolume (minimumPrice, profitableBuyOrders) {
    if (profitableBuyOrders.length === 0) {
      return 0
    }
    else {
      return profitableBuyOrders.map(order => order.amount).reduce((a, b) => a + b, 0)
    }
  }

  static getProfitableBuyOrdersUSDVolume (minimumPrice, profitableBuyOrders) {
    if (profitableBuyOrders.length === 0) {
      return 0
    }
    else {
      return profitableBuyOrders.map(order => order.amount * order.price).reduce((a, b) => a + b, 0)
    }
  }

  static getProfitableSellOrdersVolume (minimumPrice, profitableSellOrders) {
    if (profitableSellOrders.length === 0) {
      return 0
    }
    else {
      return profitableSellOrders.map(order => order.amount).reduce((a, b) => a + b, 0)
    }
  }

  static getProfitableSellOrdersUSDVolume (minimumPrice, profitableSellOrders) {
    if (profitableSellOrders.length === 0) {
      return 0
    }
    else {
      return profitableSellOrders.map(order => order.amount * order.price).reduce((a, b) => a + b, 0)
    }
  }

}

module.exports.TokenOrders = TokenOrders
