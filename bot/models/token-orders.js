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

  getProfitableBuyOrdersVolume (minimumPrice) {
    const profitableBuyOrders = this.getProfitableBuyOrders(minimumPrice)
    return profitableBuyOrders.length > 0 ? profitableBuyOrders.reduce((a, b) => a.amount + b.amount) : 0
  }

  getProfitableBuyOrdersUSDVolume (minimumPrice) {
    const profitableBuyOrders = this.getProfitableBuyOrders(minimumPrice)
    return profitableBuyOrders.length > 0 ? profitableBuyOrders.reduce((a, b) => (a.amount * a.price) + (b.amount * b.price)) : 0
  }

}

module.exports.TokenOrders = TokenOrders
