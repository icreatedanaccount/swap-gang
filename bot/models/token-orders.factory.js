const TOKEN_ORDERS = require('./token-orders')
const TOKEN_ORDER_FACTORY = require('./token-order.factory')

class TokenOrdersFactory {

  /**
   * Creates a {TokenOrders} from Hotbit raw order depth response data.
   * @param orders
   * @return {TokenOrder}
   */
  static fromHotbitTokenOrders (orders) {
    let buyOrders = []
    let sellOrders = []
    if (orders && orders.bids && orders.asks) {
      buyOrders = orders.bids.map(order => new TOKEN_ORDER_FACTORY.TokenOrderFactory.fromHotbitTokenOrder(order))
      sellOrders = orders.asks.map(order => new TOKEN_ORDER_FACTORY.TokenOrderFactory.fromHotbitTokenOrder(order))
    }

    return new TOKEN_ORDERS.TokenOrders({buys: buyOrders, sells: sellOrders})
  }

}

module.exports.TokenOrdersFactory = TokenOrdersFactory
