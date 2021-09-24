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

  getProfitableBuyOrders (orders, minimumPrice) {
    this.buyOrders.filter(order => order.isBuyingProfitable(minimumPrice))
  }

  getProfitableSellOrders (orders, minimumPrice) {
    this.sellOrders.filter(order => order.isSellingProfitable(minimumPrice))
  }

  getProfitableBuyOrdersVolume (minimumPrice) {
    return this.getProfitableBuyOrders(minimumPrice).reduce((a, b) => a.amount + b.amount, 0)
  }

  getProfitableBuyOrdersUSDVolume (minimumPrice) {
    return this.getProfitableBuyOrders(minimumPrice).reduce((a, b) => (a.amount * a.price) + (b.amount * b.price), 0)
  }

}

module.exports.TokenOrders = TokenOrders
