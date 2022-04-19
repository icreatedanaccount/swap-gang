'use strict';

class TokenOrder {

  constructor (order) {
    this.amount = Number(order.amount)
    this.count = Number(order.count)
    this.price = Number(order.price)
    this.total = Number(order.total)
  }

  destroy() {
    this.amount = undefined
    this.count = undefined
    this.price = undefined
    this.total = undefined
  }

  isBuyingProfitable(minimumPrice) {
    return this.price >= minimumPrice
  }

  isSellingProfitable(minimumPrice) {
    return this.price <= minimumPrice
  }

}

module.exports.TokenOrder = TokenOrder
