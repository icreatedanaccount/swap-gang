'use strict';

const TOKEN_ORDERS = require('./token-orders')
const TOKEN_ORDER_FACTORY = require('./token-order.factory')

class TokenOrdersFactory {

  /**
   * Creates a {TokenOrders} from {asks: ..., bids: ...} depth object response data.
   * @param orders
   * @return {TokenOrder}
   */
  static fromAsksBidsTokenOrders (orders) {
    let buyOrders = []
    let sellOrders = []
    if (orders && orders.bids && orders.asks) {
      buyOrders = orders.bids.map(order => TOKEN_ORDER_FACTORY.TokenOrderFactory.fromTupleTokenOrder(order))
      sellOrders = orders.asks.map(order => TOKEN_ORDER_FACTORY.TokenOrderFactory.fromTupleTokenOrder(order))
    }

    return new TOKEN_ORDERS.TokenOrders({buys: buyOrders, sells: sellOrders})
  }


  /**
   * Creates a {TokenOrders} from {ask: ..., bid: ...} depth object response data.
   * @param orders
   * @return {TokenOrder}
   */
  static fromAskBidTokenOrders (orders) {
    let buyOrders = []
    let sellOrders = []
    if (orders && orders.bid && orders.ask) {
      buyOrders = orders.bid.map(order => TOKEN_ORDER_FACTORY.TokenOrderFactory.fromPriceQuantityTokenOrder(order))
      sellOrders = orders.ask.map(order => TOKEN_ORDER_FACTORY.TokenOrderFactory.fromPriceQuantityTokenOrder(order))
    }

    return new TOKEN_ORDERS.TokenOrders({buys: buyOrders, sells: sellOrders})
  }

  /**
   * Creates a {TokenOrders} from MEXC depth object response data.
   * @param orders
   * @return {TokenOrder}
   */
  static fromMEXCAsksBidsTokenOrders (orders) {
    let buyOrders = []
    let sellOrders = []
    if (orders && orders.bids && orders.asks) {
      buyOrders = orders.bids.map(order => TOKEN_ORDER_FACTORY.TokenOrderFactory.fromPriceQuantityTokenOrder(order))
      sellOrders = orders.asks.map(order => TOKEN_ORDER_FACTORY.TokenOrderFactory.fromPriceQuantityTokenOrder(order))
    }

    return new TOKEN_ORDERS.TokenOrders({buys: buyOrders, sells: sellOrders})
  }

}

module.exports.TokenOrdersFactory = TokenOrdersFactory
