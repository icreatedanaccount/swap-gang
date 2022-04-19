'use strict';

const TokenOrders = require('../models/token-orders')
const NodeCache = require('node-cache')

class BaseOrdersService {

  constructor () {
    this.symbolToOrdersCache = new NodeCache({stdTTL: 10, checkperiod: 10 })
  }

  /**
   * Adds orders to the service's map.
   * @param symbol string
   * @param orders TokenOrders
   */
  setOrders (symbol, orders) {
    this.symbolToOrdersCache.set(symbol.toUpperCase(), orders)
  }

  /**
   * Get orders for a symbol.
   * @param symbol
   * @return {TokenOrders}
   */
  getOrders (symbol) {
    return this.symbolToOrdersCache.get(symbol.toUpperCase())
  }

  /**
   * Returns a list of cached symbols
   * @return {string[]}
   */
  getSymbols () {
    return this.symbolToOrdersCache.keys()
  }

}

module.exports.BaseOrdersService = BaseOrdersService
