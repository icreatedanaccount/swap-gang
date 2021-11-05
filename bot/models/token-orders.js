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
    if (profitableBuyOrders.length === 0) {
      return 0
    }
    else {
      return profitableBuyOrders.map(order => order.amount).reduce((a, b) => a + b, 0)
    }
  }

  getProfitableBuyOrdersUSDVolume (minimumPrice) {
    const profitableBuyOrders = this.getProfitableBuyOrders(minimumPrice)
    if (profitableBuyOrders.length === 0) {
      return 0
    }
    else {
      return profitableBuyOrders.map(order => order.amount * order.price).reduce((a, b) => a + b, 0)
    }
  }

  getProfitableSellOrdersVolume (minimumPrice) {
    const profitableSellOrders = this.getProfitableSellOrders(minimumPrice)
    if (profitableSellOrders.length === 0) {
      return 0
    }
    else {
      return profitableSellOrders.map(order => order.amount).reduce((a, b) => a + b, 0)
    }
  }

  getProfitableSellOrdersUSDVolume (minimumPrice) {
    const profitableSellOrders = this.getProfitableSellOrders(minimumPrice)
    if (profitableSellOrders.length === 0) {
      return 0
    }
    else {
      return profitableSellOrders.map(order => order.amount * order.price).reduce((a, b) => a + b, 0)
    }
  }

}

module.exports.TokenOrders = TokenOrders
