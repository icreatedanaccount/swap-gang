'use strict';
const NodeCache = require('node-cache')
const BaseOrdersService = require('../base-orders.service')

class XtOrdersService extends BaseOrdersService.BaseOrdersService {

  // No TTL for this exchange as we update the orders incrementally.
  symbolToOrdersCache = new NodeCache()

  constructor () {
    super()
  }

  /**
   * Adds orders to the service's map.
   * @param symbol string
   * @param ordersUpdate TokenOrders
   * @param isFull boolean
   */
  setOrders (symbol, ordersUpdate, isFull) {
    let orders = this.getOrders(symbol)
    if (orders == null) {
      orders = ordersUpdate
    }
    else if (!isFull && orders != null) {
      ordersUpdate.buyOrders.forEach(newBuyOrder => {
        const index = orders.buyOrders.findIndex(order => order.price === newBuyOrder.price)
        // Delete
        if (newBuyOrder.quantity === 0 && index >= 0) {
          orders.buyOrders.splice(index, 1)
        }
        // Update
        if (index >= 0) {
          orders.buyOrders[index] = newBuyOrder
        }
        // Create
        else {
          orders.buyOrders.push(newBuyOrder)
        }
      })
      ordersUpdate.sellOrders.forEach(newSellOrder => {
        const index = orders.sellOrders.findIndex(order => order.price === newSellOrder.price)
        // Delete
        if (newSellOrder.quantity === 0 && index >= 0) {
          orders.sellOrders.splice(index, 1)
        }
        // Update
        if (index >= 0) {
          orders.sellOrders[index] = newSellOrder
        }
        // Create
        else {
          orders.sellOrders.push(newSellOrder)
        }
      })
    }
    super.setOrders(symbol, orders)
  }
}

module.exports.XtOrdersService = XtOrdersService
