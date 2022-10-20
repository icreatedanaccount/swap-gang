const UniSwapSwap = require('../models/uniswap-swap')
const ExchangeToExchangeSwapFactory = require('../models/exchange-to-exchange-swap.factory')
const ExchangeService = require('./exchanges.service')

class ExchangeToExchangeService {

  /**
   * Map UniSwapSwaps by exchange.
   * @param {UniSwapSwap[]} uniSwapSwaps An array of Uniswap swaps
   * @return {Map<string, UniSwapSwap>}
   */
  static mapUniSwapSwapsByExchange (uniSwapSwaps) {
    const exchangeSwapMap = new Map()
    uniSwapSwaps.forEach(swap => {
      const exchange = swap.exchange
      exchangeSwapMap.has(exchange) ?
        exchangeSwapMap.set(exchange, exchangeSwapMap.get(exchange).concat(swap)) :
        exchangeSwapMap.set(exchange, [swap])
    })
    return exchangeSwapMap
  }

  /**
   * Gets 'Exchange to Exchange' (or 'EXtoEX') swaps from a list of Uniswap swaps.
   * @param {UniSwapSwap[]} uniSwapSwaps An array of Uniswap swaps
   * @return {ExchangeToExchangeSwap[]}
   */
  static getExchangeToExchangeSwaps (uniSwapSwaps) {
    const swaps = []
    const exchangeSwapMap = this.mapUniSwapSwapsByExchange(uniSwapSwaps)
    for (let [, fromSwaps] of  exchangeSwapMap.entries()) {
      fromSwaps.forEach(fromSwap => swaps.push(this.matchWithOtherExchanges(fromSwap, exchangeSwapMap)))
    }
    return swaps.flat().filter(swap => swap != null && swap.isProfitableAndRatioProfitable())
  }

  /**
   * Match a swap to other exchanges based on symbol.
   * @param fromSwap UniSwapSwap
   * @param exchangeSwapMap {Map<string, UniSwapSwap>}
   * @return {ExchangeToExchangeSwap[]}
   */
  static matchWithOtherExchanges (fromSwap, exchangeSwapMap) {
    const exchangeToSwap = Array.from(exchangeSwapMap.entries()).filter(([exchange, ]) => exchange !== fromSwap.exchange)
    return exchangeToSwap.map(([toExchange, toSwaps]) => {
      const toSwap = toSwaps.find(toSwap => toSwap.symbol === fromSwap.symbol)
      if (toSwap != null && fromSwap != null &&
        fromSwap.orders != null && toSwap.orders != null &&
        fromSwap.orders.sellOrders != null && toSwap.orders.buyOrders != null &&
        fromSwap.orders.sellOrders.length > 0 && toSwap.orders.buyOrders.length > 0) {
        return ExchangeToExchangeSwapFactory.ExchangeToExchangeSwapFactory.fromUniSwapSwaps(fromSwap, toSwap, ExchangeService.ExchangesService.getTimesTaxed(fromSwap.exchange, toSwap.exchange))
      }
    })
  }
}

module.exports.ExchangeToExchangeService = ExchangeToExchangeService
