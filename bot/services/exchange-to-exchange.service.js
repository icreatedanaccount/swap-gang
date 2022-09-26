const UniSwapSwap = require('../models/uniswap-swap')
const ExchangesService = require('./exchanges.service')
const ExchangeToExchangeSwapFactory = require('../models/exchange-to-exchange-swap.factory')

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
      exchangeSwapMap.set(exchange,
        exchangeSwapMap.has(exchange) ?
          exchangeSwapMap.get(exchange).concat(swap) :
          exchangeSwapMap.set(exchange, [swap]))
    })
    return exchangeSwapMap
  }

  /**
   * Gets 'Exchange to Exchange' (or 'EXtoEX') swaps from a list of Uniswap swaps.
   * @param {UniSwapSwap[]} uniSwapSwaps An array of Uniswap swaps
   * @return {Array<Swap>}
   */
  static getExchangeToExchangeSwaps (uniSwapSwaps) {
    const swaps = []
    const exchangeSwapMap = this.mapUniSwapSwapsByExchange(uniSwapSwaps)
    Object.entries(exchangeSwapMap).forEach(([, fromSwaps]) => {
      fromSwaps.forEach(fromSwap => swaps.push(this.matchWithOtherExchanges(fromSwap, exchangeSwapMap)))
    })
    return swaps
  }

  /**
   * Match a swap to other exchanges based on symbol.
   * @param fromSwap UniSwapSwap
   * @param exchangeSwapMap {Map<string, UniSwapSwap>}
   * @return {ExchangeToExchangeSwap[]}
   */
  static matchWithOtherExchanges (fromSwap, exchangeSwapMap) {
    return Object.entries(exchangeSwapMap).filter(([exchange]) => exchange !== fromSwap.exchange).map(([toExchange, toSwaps]) => {
      const toSwap = toSwaps.find(toSwap => toSwap.symbol === fromSwap.symbol)
      if (toSwap != null && fromSwap != null) {
        return ExchangeToExchangeSwapFactory.ExchangeToExchangeSwapFactory.fromUniSwapSwaps(fromSwap, toSwap)
      }
    })
  }
}

module.exports.ExchangeToExchangeService = ExchangeToExchangeService
