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

}

module.exports.TokenOrderFactory = TokenOrderFactory
