const TokenOrders =  require('../../models/token-orders')
const NodeCache = require('node-cache')

class BitmartOrdersService {

  constructor() {
    this.symbolToOrdersCache = new NodeCache({stdTTL: parseInt(30)})

  }

  /**
   * Adds orders to the service's map.
   * @param symbol string
   * @param orders TokenOrders
   */
  addOrders(symbol, orders) {
    this.symbolToOrdersCache.set(symbol, orders)
  }

  /**
   * Get orders for a symbol.
   * @param symbol
   * @return {TokenOrders}
   */
  getOrders(symbol) {
    return this.symbolToOrdersCache.get(symbol)
  }

}

module.exports.BitmartOrdersService = BitmartOrdersService
