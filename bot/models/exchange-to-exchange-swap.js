'use strict'
const Swap = require('./swap')
const FORWARD_SWAP_RATIOS = require('./forward-swap-ratios')
const BigNumber = require('../lib/bignumber')
const BM_WITHDRAW_FEES = require('../lib/bitmart/fees')
const HB_WITHDRAW_FEES = require('../lib/hotbit/fees')
const LATOKEN_FEES = require('../lib/latoken/fees')
const GATEIO_WITHDRAW_FEES = require('../lib/gateio/fees')
const XT_WITHDRAW_FEES = require('../lib/xt/fees')
const TOKEN_ORDERS = require('./token-orders')
const EXCHANGES = require('./exchanges')
const SWAP_TYPES = require('./swap-types')

class ExchangeToExchangeSwap extends Swap.Swap {

  constructor (symbol,
               blockchain,
               tax,
               fromOrders,
               toOrders,
               fromCurrencyInfo,
               toCurrencyInfo,
               fromExchange,
               toExchange,
               withdrawFeesInTokens,
               withdrawFeesInTokensPercentage,
               timesTaxed) {
    super(symbol, blockchain, tax, withdrawFeesInTokens, withdrawFeesInTokensPercentage)
    this.fromCurrencyInfo = fromCurrencyInfo
    this.toCurrencyInfo = toCurrencyInfo
    this.fromOrders = fromOrders
    this.toOrders = toOrders
    this.fromExchange = fromExchange
    this.toExchange = toExchange
    this.totalFees = undefined
    this.swapRatio = FORWARD_SWAP_RATIOS.lowSwapRatios.get(this.tax)
    this.profit = undefined
    this.profitRatio = undefined
    this.timesTaxed = timesTaxed
    this.taxFormula = Math.pow(this.inverseAfterTaxRate, this.timesTaxed)

    // FEES & TAXES
    if (withdrawFeesInTokens == null && withdrawFeesInTokensPercentage == null) {
      if (this.toExchange === EXCHANGES.Exchanges.BITMART) {
        this.withdrawFeesInTokens = BM_WITHDRAW_FEES.bitmartFees.has(this.symbolShort) ? BM_WITHDRAW_FEES.bitmartFees.get(this.symbolShort) : 0
      } else if (this.toExchange === EXCHANGES.Exchanges.HOTBIT) {
        this.withdrawFeesInTokens = HB_WITHDRAW_FEES.hotbitFees.has(this.symbolShort) ? HB_WITHDRAW_FEES.hotbitFees.get(this.symbolShort) : 0
      }
      else if (this.toExchange === EXCHANGES.Exchanges.GATEIO) {
        this.withdrawFeesInTokens = GATEIO_WITHDRAW_FEES.gateIOFees.has(this.symbolShort) ? GATEIO_WITHDRAW_FEES.gateIOFees.get(this.symbolShort) : 0
      }
      else if (this.toExchange === EXCHANGES.Exchanges.LATOKEN) {
        this.withdrawFeesInTokensPercentage = LATOKEN_FEES.laTokenPercentFee
      }
      else if (this.toExchange === EXCHANGES.Exchanges.XT) {
        this.withdrawFeesInTokens = XT_WITHDRAW_FEES.xtFees.has(this.symbolShort) ? XT_WITHDRAW_FEES.xtFees.get(this.symbolShort) : 0
      }
      else {
        this.withdrawFeesInTokens = 0
      }
    }
    this.computeSwapVolumeProfit()
  }

  toArray () {
    const isProfitable = this.isForwardProfitable() && this.isForwardRatioProfitable()
    return [
      this.symbolShort,
      this.blockchain,
      this.fromExchange,
      this.toExchange,
      SWAP_TYPES.SwapTypes.EXCHANGE_TO_EXCHANGE,
      this.pancakePrice ? this.pancakePrice.toExponential(6) : '?',
      this.getFormattedExchangePrice(isProfitable),
      this.getProfitableTokenVolume(isProfitable),
      this.getProfitableUSDVolume(isProfitable),
      this.getPancakeTokenVolume(isProfitable),
      this.getPancakeUSDVolume(isProfitable),
      this.tax != null ? new BigNumber(this.tax).toFixed(4) : '?',
      this.getTotalFees(isProfitable),
      this.getProfit(isProfitable),
      this.getProfitRatio(isProfitable),
      this.getMovableValue(isProfitable)
    ].map(cell => Swap.Swap.applyColors(cell, isProfitable))
  }

  /**
   * Returns true if swap is profitable and ratio profitable, false otherwise.
   * @param threshold
   * @returns {boolean}
   */
  isProfitableAndRatioProfitable (threshold = 0) {
    return this.isForwardProfitable(threshold) && this.isForwardRatioProfitable()
  }

  /**
   * Computes swap profit values and ratios.
   * Two important variables being set are profit & profitRatio.
   */
  computeSwapVolumeProfit () {
    if (this.swapRatio && this.toOrders.buyOrders != null && this.toOrders.buyOrders.length > 0 && this.fromOrders.sellOrders != null && this.fromOrders.sellOrders.length > 0) {
      this.maxAskPrice = this.toOrders.buyOrders[0].dividedBy(this.taxFormula)
      const profitableSellOrders = this.fromOrders.getProfitableSellOrders(this.maxAskPrice)
      const profitableBuyOrders = this.toOrders.getProfitableBuyOrders(this.minBidPrice)
      this.maxAskVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableSellOrdersVolume(this.maxAskPrice, profitableSellOrders))
      this.minBidPrice = this.fromOrders.sellOrders[0].multipliedBy(this.taxFormula)
      this.minBidVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableBuyOrdersVolume(this.minBidPrice, profitableBuyOrders))
      this.fromAskVolume = this.maxAskVolume < this.minBidVolume ? this.maxAskVolume: this.minBidVolume.multipliedBy(this.taxFormula)
      this.fromAskUSDVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableSellOrdersUSDVolume(this.maxAskPrice, profitableSellOrders))
      // Fees calculations
      if (this.withdrawFeesInTokensPercentage != null) {
        this.withdrawlFeeUSD = this.reverseProfitableUSDVolume.multipliedBy(this.withdrawFeesInTokensPercentage)
        this.withdrawFeesInTokens = this.maxAskVolume.multipliedBy(this.withdrawFeesInTokensPercentage)
      }
      else {
        this.withdrawlFeeUSD = this.maxAskPrice.multipliedBy(this.withdrawFeesInTokens)
      }
      this.toBidVolume = this.maxAskVolume < this.minBidVolume ? this.maxAskVolume.dividedBy(this.taxFormula).minus(this.withdrawFeesInTokens): this.minBidVolume.multipliedBy(this.taxFormula)
      this.toBidUSDVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableBuyOrdersUSDVolume(this.minBidPrice, profitableBuyOrders))

      // this.profit = this.toBidUSDVolume.minus(this.fromAskUSDVolume).minus()

      // const profitableSellOrders = this.orders.getProfitableSellOrders(this.maxAskPrice)
      // this.reverseProfitableVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableSellOrdersVolume(this.maxAskPrice, profitableSellOrders))
      // this.reverseProfitableUSDVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableSellOrdersUSDVolume(this.maxAskPrice, profitableSellOrders))
      // this.reverseTokensSoldOnPancake = this.reverseProfitableVolume.multipliedBy(Math.pow(this.inverseAfterTaxRate, UniSwapSwap.REVERSE_TIMES_MOVED))
      // this.reversePancakeUSDValue = this.pancakePrice.multipliedBy(this.reverseTokensSoldOnPancake)
      // // Fees calculations
      // if (this.withdrawFeesInTokensPercentage != null) {
      //   this.reverseWithdrawlFeeUSD = this.reverseProfitableUSDVolume.multipliedBy(this.withdrawFeesInTokensPercentage)
      // }
      // else {
      //   this.reverseWithdrawlFeeUSD = this.bestAskPrice.multipliedBy(this.withdrawFeesInTokens)
      // }
      // this.reverseFeesBuyingWithUSD = this.reverseProfitableUSDVolume.multipliedBy(0.25 / 100)
      // this.reverseFeesSellingOnPancake = this.reversePancakeUSDValue.multipliedBy(0.5 / 100)
      // this.reverseTotalFees = this.reverseFeesBuyingWithUSD.plus(this.reverseFeesSellingOnPancake).plus(this.reverseWithdrawlFeeUSD)
      // // Profit-related calculations
      // this.reverseProfit = this.reversePancakeUSDValue.minus(this.reverseProfitableUSDVolume).minus(this.reverseTotalFees)
      // this.reverseProfitRatio = this.reversePancakeUSDValue.isZero() ? 0 : this.reverseProfit.dividedBy(this.reversePancakeUSDValue)
    }
    else {
      throw 'No Swap Ratio defined for: ' + this.symbolShort
    }
  }

  getMaxProfit () {
    if (isFinite(this.profit)) {
      return this.profit
    }
    return NaN
  }

  /**
   * Returns dynamic formatted exchange price.
   * If not profitable; will stack min/max prices.
   * @param isProfitable
   * @returns {string}
   */
  getFormattedExchangePrice (isProfitable) {
    const minBidPrice = this.minBidPrice ? this.minBidPrice.toExponential(6) : '?'
    const maxAskPrice = this.maxAskPrice ? this.maxAskPrice.toExponential(6) : '?'
    if (isProfitable) {
      return minBidPrice
    }
    else {
      return `${minBidPrice}
${maxAskPrice}`
    }
  }

  /**
   * Returns dynamic token volume.
   * @param isProfitable
   * @returns {string}
   */
  getProfitableTokenVolume (isProfitable) {
    if (isProfitable) {
      return this.profitableVolume.toFixed(0)
    }
    else {
      return 0
    }
  }

  /**
   * Returns dynamic USD volume.
   * @param isProfitable
   * @returns {string}
   */
  getProfitableUSDVolume (isProfitable) {
    if (isProfitable) {
      return this.profitableUSDVolume.toFixed(2)
    }
    else {
      return 0
    }
  }


  /**
   * Returns total fees.
   * @param isProfitable
   * @returns {string}
   */
  getTotalFees (isProfitable) {
    if (isProfitable) {
      return this.totalFees ? this.totalFees.toFixed(2) : '?'
    }
    else {
      return 0
    }
  }

  /**
   * Returns dynamic profit.
   * @param isProfitable
   * @returns {string}
   */
  getProfit (isProfitable) {
    if (isProfitable) {
      return this.profit ? this.profit.toFixed(2) : '?'
    }
    else {
      return 0
    }
  }

  /**
   * Returns dynamic profit-ratio.
   * @param isProfitable
   * @returns {string}
   */
  getProfitRatio (isProfitable) {
    if (isProfitable) {
      return this.profitRatio ? this.profitRatio.toFixed(2) : '?'
    }
    else {
      return 0
    }
  }

  /**
   * Returns dynamic deposit/withdraw-able.
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  getMovableValue (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      if (this.depositEnabled === true) {
        return Swap.Swap.ENABLED
      }
      else if (this.depositEnabled === false) {
        return Swap.Swap.DISABLED
      }
      else {
        return Swap.Swap.UNKNOWN
      }
    }
    else {
      return 'D:' + (
        this.depositEnabled != null ? this.depositEnabled : Swap.Swap.UNKNOWN
      ) + ',W:' + (
        this.withdrawEnabled != null ? this.withdrawEnabled : Swap.Swap.UNKNOWN
      )
    }
  }
}

module.exports.ExchangeToExchangeSwap = ExchangeToExchangeSwap
