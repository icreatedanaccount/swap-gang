const TOKEN_ORDER = require('./token-order')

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

  getProfitableBuyOrders (minimumPrice) {
    return this.buyOrders.filter(order => order.isBuyingProfitable(minimumPrice))
  }

  getProfitableSellOrders (minimumPrice) {
    return this.sellOrders.filter(order => order.isSellingProfitable(minimumPrice))
  }

  /**
   * Returns the best sell order (ask_1)
   * @return {TokenOrder | null}
   */
  getBestSellOrder() {
    return this.sellOrders && this.sellOrders.length > 0 ? this.sellOrders[0] : null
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
