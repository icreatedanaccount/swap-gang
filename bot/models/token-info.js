'use strict'

const colors = require('colors')
const FORWARD_SWAP_RATIOS = require('./forward-swap-ratios')
const REVERSE_SWAP_RATIOS = require('./reverse-swap-ratios')
const BigNumber = require('../lib/bignumber')
const BM_WITHDRAW_FEES = require('../lib/bitmart/fees')
const HB_WITHDRAW_FEES = require('../lib/hotbit/fees')
const LATOKEN_FEES = require('../lib/latoken/fees')
const GATEIO_WITHDRAW_FEES = require('../lib/gateio/fees')
const XT_WITHDRAW_FEES = require('../lib/xt/fees')
const TOKEN_ORDERS = require('./token-orders')
const EXCHANGES = require('./exchanges')
const SWAP_TYPES = require('./swap-types')

class TokenInfo {

  static FORWARD_TIMES_MOVED = 3
  static REVERSE_TIMES_MOVED = 2
  static ENABLED = 'ENABLED'
  static DISABLED = 'DISABLED'
  static UNKNOWN = '?'
  static PANCAKE_SWAP = 'Pancake'

  constructor (symbol,
               blockchain,
               pancakePrice,
               pancakeBnbLiquidity,
               tax,
               orders,
               currencyInfo,
               exchange,
               withdrawFeesInTokens,
               withdrawFeesInTokensPercentage) {
    this.symbolShort = symbol
    this.symbol = symbol + '_USDT'
    this.blockchain = blockchain
    this.pancakePrice = pancakePrice
    this.pancakeBnbLiquidity = pancakeBnbLiquidity
    this.bestAskPrice = orders != null ? orders.getBestSellOrderPrice() : NaN
    this.orders = orders
    this.exchange = exchange

    if (currencyInfo != null) {
      this.withdrawEnabled = currencyInfo.withdraw_enabled
      this.depositEnabled = currencyInfo.deposit_enabled
    }

    // FEES & TAXES
    this.tax = tax
    this.afterTaxRate = 1 - this.tax
    this.inverseAfterTaxRate = 1 / this.afterTaxRate
    this.forwardFeesBuyingWithUSD = undefined
    this.forwardFeesSellingOnExchange = undefined
    if (withdrawFeesInTokens != null) {
      this.withdrawFeesInTokens = withdrawFeesInTokens
    }
    else if (withdrawFeesInTokensPercentage != null) {
      this.withdrawFeesInTokensPercentage = withdrawFeesInTokensPercentage
    }
    else {
      if (this.exchange === EXCHANGES.Exchanges.BITMART) {
        this.withdrawFeesInTokens = BM_WITHDRAW_FEES.bitmartFees.has(this.symbolShort) ? BM_WITHDRAW_FEES.bitmartFees.get(this.symbolShort) : 0
      } else if (this.exchange === EXCHANGES.Exchanges.HOTBIT) {
        this.withdrawFeesInTokens = HB_WITHDRAW_FEES.hotbitFees.has(this.symbolShort) ? HB_WITHDRAW_FEES.hotbitFees.get(this.symbolShort) : 0
      }
      else if (this.exchange === EXCHANGES.Exchanges.GATEIO) {
        this.withdrawFeesInTokens = GATEIO_WITHDRAW_FEES.gateIOFees.has(this.symbolShort) ? GATEIO_WITHDRAW_FEES.gateIOFees.get(this.symbolShort) : 0
      }
      else if (this.exchange === EXCHANGES.Exchanges.LATOKEN) {
        this.withdrawFeesInTokensPercentage = LATOKEN_FEES.laTokenPercentFee
      }
      else if (this.exchange === EXCHANGES.Exchanges.XT) {
        this.withdrawFeesInTokens = XT_WITHDRAW_FEES.xtFees.has(this.symbolShort) ? XT_WITHDRAW_FEES.xtFees.get(this.symbolShort) : 0
      }
      else {
        this.withdrawFeesInTokens = 0
      }
    }

    this.forwardTotalFees = undefined
    this.forwardSwapRatio = FORWARD_SWAP_RATIOS.lowSwapRatios.get(this.tax)
    this.reverseSwapRatio = REVERSE_SWAP_RATIOS.lowSwapRatios.get(this.tax)

    // FORWARD SWAP
    this.minBidPrice = undefined
    this.forwardProfitableVolume = undefined
    this.forwardProfitableUSDVolume = undefined
    this.forwardTokensBoughtOnPancake = undefined
    this.forwardPancakeUSDValue = undefined
    this.forwardProfit = undefined
    this.forwardProfitRatio = undefined

    // REVERSE SWAP
    this.maxAskPrice = undefined
    this.reverseProfitableVolume = undefined
    this.reverseProfitableUSDVolume = undefined
    this.reverseTokensSoldOnPancake = undefined
    this.reversePancakeUSDValue = undefined
    this.reverseWithdrawlFeeUSD = undefined
    this.reverseFeesBuyingWithUSD = undefined
    this.reverseFeesSellingOnPancake = undefined
    this.reverseTotalFees = undefined

    this.reverseProfit = undefined
    this.reverseProfitRatio = undefined

    if (this.pricesSet()) {
      this.computeReverseSwapVolumeProfit()
      this.computeForwardSwapVolumeProfit()
    }

    // Destroy orders
    if (this.orders != null) {
      this.orders.destroy()
      this.orders = undefined
    }
  }

  toArray () {
    const isProfitable = this.isForwardProfitable() && this.isForwardRatioProfitable()
    const isReverseProfitable = this.isReverseProfitable() && this.isReverseRatioProfitable()
    const swapType = TokenInfo.getSwapType(isProfitable, isReverseProfitable)
    let from, to = SWAP_TYPES.SwapTypes.NONE
    if (swapType === SWAP_TYPES.SwapTypes.FORWARD) {
      from = TokenInfo.PANCAKE_SWAP
      to = this.exchange
    }
    else {
      from = this.exchange
      to = TokenInfo.PANCAKE_SWAP
    }

    return [
      this.symbolShort,
      this.blockchain,
      from,
      to,
      swapType,
      this.pancakePrice ? this.pancakePrice.toExponential(6) : '?',
      this.getFormattedExchangePrice(isProfitable, isReverseProfitable),
      this.getProfitableTokenVolume(isProfitable, isReverseProfitable),
      this.getProfitableUSDVolume(isProfitable, isReverseProfitable),
      this.getPancakeTokenVolume(isProfitable, isReverseProfitable),
      this.getPancakeUSDVolume(isProfitable, isReverseProfitable),
      this.tax != null ? new BigNumber(this.tax).toFixed(4) : '?',
      this.getTotalFees(isProfitable, isReverseProfitable),
      this.getProfit(isProfitable, isReverseProfitable),
      this.getProfitRatio(isProfitable, isReverseProfitable),
      this.getMovableValue(isProfitable, isReverseProfitable)
    ].map(cell => TokenInfo.applyColors(cell, isProfitable, isReverseProfitable))
  }

  /**
   * Applies colors when profitable/reverse.
   * @param value
   * @param isProfitable
   * @param isReverseProfitable
   */
  static applyColors (value, isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return colors.green(value)
    }
    else if (isReverseProfitable) {
      return colors.blue(value)
    }
    else {
      return value
    }
  }

  /**
   * Returns true if swap is profitable and ratio profitable, false otherwise.
   * @param threshold
   * @returns {boolean}
   */
  isProfitableAndRatioProfitable (threshold = 0) {
    return (this.isForwardProfitable(threshold) && this.isForwardRatioProfitable())
      || (this.isReverseProfitable(threshold) && this.isReverseRatioProfitable())
  }

  /**
   * Returns true if a forward swap is profitable, false otherwise.
   * @param threshold
   * @returns {(undefined|boolean)|boolean}
   */
  isForwardProfitable (threshold = 0) {
    return this.forwardProfit &&
      !isNaN(this.forwardProfit) &&
      this.forwardProfit > threshold
  }

  /**
   * Returns true if a reverse swap is profitable, false otherwise.
   * @param threshold
   * @returns {boolean}
   */
  isReverseProfitable (threshold = 0) {
    return this.reverseProfit &&
      !isNaN(this.reverseProfit) &&
      this.reverseProfit > threshold
  }

  /**
   * Returns true if a forward swap profit ratio is profitable, false otherwise.
   * @param profitRatioThreshold
   * @returns {boolean}
   */
  isForwardRatioProfitable (profitRatioThreshold = 0.03) {
    return this.forwardProfitRatio && !isNaN(this.forwardProfitRatio) && this.forwardProfitRatio >= profitRatioThreshold
  }

  /**
   * Returns true if a reverse swap profit ratio is profitable, false otherwise.
   * @param profitRatioThreshold
   * @returns {boolean}
   */
  isReverseRatioProfitable (profitRatioThreshold = 0.03) {
    return this.reverseProfitRatio && !isNaN(this.reverseProfitRatio) && this.reverseProfitRatio >= profitRatioThreshold
  }

  /**
   * Computes forward swap profit values and ratios.
   * Two important variables being set are forwardProfit & forwardProfitRatio.
   */
  computeForwardSwapVolumeProfit () {
    if (this.forwardSwapRatio) {
      this.minBidPrice = this.pancakePrice.multipliedBy(this.forwardSwapRatio)
      const profitableBuyOrders = this.orders.getProfitableBuyOrders(this.minBidPrice)
      this.forwardProfitableVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableBuyOrdersVolume(this.minBidPrice, profitableBuyOrders))
      this.forwardProfitableUSDVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableBuyOrdersUSDVolume(this.minBidPrice, profitableBuyOrders))
      this.forwardTokensBoughtOnPancake = this.forwardProfitableVolume.multipliedBy(Math.pow(this.inverseAfterTaxRate, TokenInfo.FORWARD_TIMES_MOVED))
      this.forwardPancakeUSDValue = this.pancakePrice.multipliedBy(this.forwardTokensBoughtOnPancake)
      // Fees calculations
      this.forwardFeesBuyingWithUSD = this.forwardPancakeUSDValue.multipliedBy(0.5 / 100)
      this.forwardFeesSellingOnExchange = this.forwardProfitableUSDVolume.multipliedBy(0.25 / 100)
      this.forwardTotalFees = this.forwardFeesBuyingWithUSD.plus(this.forwardFeesSellingOnExchange)
      // Profit-related calculations
      this.forwardProfit = this.forwardProfitableUSDVolume.minus(this.forwardPancakeUSDValue).minus(this.forwardTotalFees)
      this.forwardProfitRatio = this.forwardPancakeUSDValue.isZero() ? 0 : this.forwardProfit.dividedBy(this.forwardPancakeUSDValue)
    }
    else {
      throw 'No Forward Swap Ratio defined for: ' + this.symbolShort
    }
  }

  /**
   * Computes reverse swap profit values and ratios.
   * Two important variables being set are reverseProfit & reverseProfitRatio.
   */
  computeReverseSwapVolumeProfit () {
    if (this.reverseSwapRatio) {
      this.maxAskPrice = this.pancakePrice.multipliedBy(this.reverseSwapRatio)
      const profitableSellOrders = this.orders.getProfitableSellOrders(this.maxAskPrice)
      this.reverseProfitableVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableSellOrdersVolume(this.maxAskPrice, profitableSellOrders))
      this.reverseProfitableUSDVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableSellOrdersUSDVolume(this.maxAskPrice, profitableSellOrders))
      this.reverseTokensSoldOnPancake = this.reverseProfitableVolume.multipliedBy(Math.pow(this.inverseAfterTaxRate, TokenInfo.REVERSE_TIMES_MOVED))
      this.reversePancakeUSDValue = this.pancakePrice.multipliedBy(this.reverseTokensSoldOnPancake)
      // Fees calculations
      if (this.withdrawFeesInTokensPercentage != null) {
        this.reverseWithdrawlFeeUSD = this.reverseProfitableUSDVolume.multipliedBy(this.withdrawFeesInTokensPercentage)
      }
      else {
        this.reverseWithdrawlFeeUSD = this.bestAskPrice.multipliedBy(this.withdrawFeesInTokens)
      }
      this.reverseFeesBuyingWithUSD = this.reverseProfitableUSDVolume.multipliedBy(0.25 / 100)
      this.reverseFeesSellingOnPancake = this.reversePancakeUSDValue.multipliedBy(0.5 / 100)
      this.reverseTotalFees = this.reverseFeesBuyingWithUSD.plus(this.reverseFeesSellingOnPancake).plus(this.reverseWithdrawlFeeUSD)
      // Profit-related calculations
      this.reverseProfit = this.reversePancakeUSDValue.minus(this.reverseProfitableUSDVolume).minus(this.reverseTotalFees)
      this.reverseProfitRatio = this.reversePancakeUSDValue.isZero() ? 0 : this.reverseProfit.dividedBy(this.reversePancakeUSDValue)
    }
    else {
      throw 'No Reverse Swap Ratio defined for: ' + this.symbolShort
    }
  }

  getMaxProfit () {
    if (isFinite(this.forwardProfit) && this.forwardProfit > this.reverseProfit) {
      return this.forwardProfit
    } else if (isFinite(this.reverseProfit)) {
      return this.reverseProfit
    }
    return NaN
  }

  /**
   * Returns dynamic formatted exchange price.
   * If not profitable; will stack min/max prices.
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  getFormattedExchangePrice (isProfitable, isReverseProfitable) {
    const minBidPrice = this.minBidPrice ? this.minBidPrice.toExponential(6) : '?'
    const maxAskPrice = this.maxAskPrice ? this.maxAskPrice.toExponential(6) : '?'
    if (isProfitable) {
      return minBidPrice
    }
    else if (isReverseProfitable) {
      return maxAskPrice
    }
    else {
      return `${minBidPrice}
${maxAskPrice}`
    }
  }

  /**
   * Returns swap type (considering ratios and profit).
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  static getSwapType (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return SWAP_TYPES.SwapTypes.FORWARD
    }
    else if (isReverseProfitable) {
      return SWAP_TYPES.SwapTypes.REVERSE
    }
    else {
      return SWAP_TYPES.SwapTypes.NONE
    }
  }

  /**
   * Returns dynamic token volume (bid/ask depending on swap type).
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  getProfitableTokenVolume (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return this.forwardProfitableVolume.toFixed(0)
    }
    else if (isReverseProfitable) {
      return this.reverseProfitableVolume.toFixed(0)
    }
    else {
      return 0
    }
  }

  /**
   * Returns dynamic USD volume (depending on swap type).
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  getProfitableUSDVolume (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return this.forwardProfitableUSDVolume.toFixed(2)
    }
    else if (isReverseProfitable) {
      return this.reverseProfitableUSDVolume.toFixed(2)
    }
    else {
      return 0
    }
  }

  /**
   * Returns pancake token volume (depending on swap type).
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  getPancakeTokenVolume (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return this.forwardTokensBoughtOnPancake ? this.forwardTokensBoughtOnPancake.toExponential(6) : '?'
    }
    else if (isReverseProfitable) {
      return this.reverseTokensSoldOnPancake ? this.reverseTokensSoldOnPancake.toExponential(6) : '?'
    }
    else {
      return 0
    }
  }

  /**
   * Returns pancake USD token volume (depending on swap type).
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  getPancakeUSDVolume (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return this.forwardPancakeUSDValue ? this.forwardPancakeUSDValue.toFixed(2) : '?'
    }
    else if (isReverseProfitable) {
      return this.reversePancakeUSDValue ? this.reversePancakeUSDValue.toFixed(2) : '?'
    }
    else {
      return 0
    }
  }

  /**
   * Returns total fees.
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  getTotalFees (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return this.forwardTotalFees ? this.forwardTotalFees.toFixed(2) : '?'
    }
    else if (isReverseProfitable) {
      return this.reverseTotalFees ? this.reverseTotalFees.toFixed(2) : '?'
    }
    else {
      return 0
    }
  }

  /**
   * Returns dynamic profit.
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  getProfit (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return this.forwardProfit ? this.forwardProfit.toFixed(2) : '?'
    }
    else if (isReverseProfitable) {
      return this.reverseProfit ? this.reverseProfit.toFixed(2) : '?'
    }
    else {
      return 0
    }
  }

  /**
   * Returns dynamic profit-ratio.
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  getProfitRatio (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return this.forwardProfitRatio ? this.forwardProfitRatio.toFixed(2) : '?'
    }
    else if (isReverseProfitable) {
      return this.reverseProfitRatio ? this.reverseProfitRatio.toFixed(2) : '?'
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
        return TokenInfo.ENABLED
      }
      else if (this.depositEnabled === false) {
        return TokenInfo.DISABLED
      }
      else {
        return TokenInfo.UNKNOWN
      }
    }
    else if (isReverseProfitable) {
      if (this.withdrawEnabled === true) {
        return TokenInfo.ENABLED
      }
      else if (this.withdrawEnabled === false) {
        return TokenInfo.DISABLED
      }
      else {
        return TokenInfo.UNKNOWN
      }
    }
    else {
      return 'D:' + (
        this.depositEnabled != null ? this.depositEnabled : TokenInfo.UNKNOWN
      )  + ',W:' + (
        this.withdrawEnabled != null ? this.withdrawEnabled : TokenInfo.UNKNOWN
      )
    }
  }

  /**
   * Returns true if deposit/withdraw-able.
   * @param isForward
   * @returns {boolean}
   */
  isMovable (isForward = true) {
    if (isForward) {
      return this.depositEnabled !== false
    }
    else {
      return this.withdrawEnabled !== false
    }
  }

  /**
   * Returns true if both Bitmart and Pancake prices are set.
   * @returns {boolean}
   */
  pricesSet () {
    return this.pancakePrice != null && !isNaN(this.pancakePrice) &&
      this.bestAskPrice != null && !isNaN(this.bestAskPrice)
  }

  /**
   * Formats the deposit information.
   * @returns {string}
   */
  formatDepositEnabled () {
    if (this.depositEnabled == null) {
      return TokenInfo.UNKNOWN
    }
    else {
      return this.depositEnabled ? 'Enabled' : 'Disabled'
    }
  }

  /**
   * Formats the withdraw information.
   * @returns {string}
   */
  formatWithdrawEnabled () {
    if (this.withdrawEnabled == null) {
      return TokenInfo.UNKNOWN
    }
    else {
      return this.withdrawEnabled ? 'Enabled' : 'Disabled'
    }
  }

  /**
   * Gets a formatted liquidity string.
   * @return {string}
   */
  getFormattedLiquidity () {
    return this.pancakeBnbLiquidity ? this.pancakeBnbLiquidity.toFixed(2) : '?'
  }

  /**
   * Returns true if the liquidity is lower than the threshold.
   * @param threshold
   * @return {boolean}
   */
  isLowLiquidity (threshold) {
    return this.pancakeBnbLiquidity < threshold
  }
}

module.exports.TokenInfo = TokenInfo
