'use strict';
const TOKEN_ORDER = require('./token-order')

class TokenOrderFactory {

  /**
   * Creates a {TokenOrder} from Tuple/[price, amount] raw order depth response data.
   * @param order
   * @return {TokenOrder}
   */
  static fromTupleTokenOrder (order) {
    return new TOKEN_ORDER.TokenOrder({price: order[0], amount: order[1]})
  }

  /**
   * Creates a {TokenOrder} from LATOKEN raw order depth response data.
   * @param order
   * @return {TokenOrder}
   */
  static fromPriceQuantityTokenOrder (order) {
    return new TOKEN_ORDER.TokenOrder({price: order.price, amount: order.quantity})
  }

}

module.exports.TokenOrderFactory = TokenOrderFactory
