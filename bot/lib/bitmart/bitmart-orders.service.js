const TokenOrders =  require('../../models/token-orders')

class BitmartOrdersService {

  constructor() {
    this.symbolToOrders = new Map();
  }

  /**
   * Adds orders to the service's map.
   * @param symbol string
   * @param orders TokenOrders
   */
  addOrders(symbol, orders) {
    this.symbolToOrders.set(symbol, orders)
  }

  /**
   * Get orders for a symbol.
   * @param symbol
   * @return {TokenOrders}
   */
  getOrders(symbol) {
    return this.symbolToOrders.get(symbol)
  }

}

module.exports.BitmartOrdersService = BitmartOrdersService
