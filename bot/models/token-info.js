const colors = require('colors')
const FORWARD_SWAP_RATIOS = require('./forward-swap-ratios')
const REVERSE_SWAP_RATIOS = require('./reverse-swap-ratios')
const BigNumber = require('../lib/bignumber')
const BM_WITHDRAW_FEES = require('./fees')
const TOKEN_ORDERS = require('./token-orders')

class TokenInfo {

  static FORWARD_TIMES_MOVED = 3
  static REVERSE_TIMES_MOVED = 2

  constructor (symbol,
               pancakePrice,
               bitmartBidPrice,
               bitmartAskPrice,
               tax,
               bitMartOrders,
               currencyInfo) {
    this.symbolShort = symbol
    this.symbol = symbol + '_USDT'
    this.pancakePrice = pancakePrice
    this.bitmartBidPrice = bitmartBidPrice
    this.bitmartAskPrice = bitmartAskPrice
    this.bitMartOrders = bitMartOrders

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
    this.bitmartWithdrawFeesInTokens = BM_WITHDRAW_FEES.fees.has(this.symbolShort) ? BM_WITHDRAW_FEES.fees.get(this.symbolShort) : 0
    this.forwardTotalFees = undefined
    this.forwardSwapRatio = FORWARD_SWAP_RATIOS.lowSwapRatios.get(this.tax)
    this.reverseSwapRatio = REVERSE_SWAP_RATIOS.lowSwapRatios.get(this.tax)

    // FORWARD SWAP
    this.minBitmartBidPrice = undefined
    this.forwardProfitableBitmartVolume = undefined
    this.forwardProfitableBitmartUSDVolume = undefined
    this.forwardTokensBoughtOnPancake = undefined
    this.forwardPancakeUSDValue = undefined
    this.forwardSwapVolumeProfit = undefined
    this.forwardSwapVolumeProfitRatio = undefined

    // REVERSE SWAP
    this.maxBitmartAskPrice = undefined
    this.reverseProfitableBitmartVolume = undefined
    this.reverseProfitableBitmartUSDVolume = undefined
    this.reverseTokensSoldOnPancake = undefined
    this.reversePancakeUSDValue = undefined
    this.reverseWithdrawlFeeUSD = undefined
    this.reverseFeesBuyingWithUSD = undefined
    this.reverseFeesSellingOnPancake = undefined
    this.reverseTotalFees = undefined

    this.reverseSwapVolumeProfit = undefined
    this.reverseSwapVolumeProfitRatio = undefined

    if (this.pricesSet()) {
      this.computeReverseSwapVolumeProfit()
      this.computeForwardSwapVolumeProfit()
    }
  }

  toArray () {
    const isProfitable = this.isForwardProfitable() && this.isForwardRatioProfitable()
    const isReverseProfitable = this.isReverseProfitable() && this.isReverseRatioProfitable()
    return [
      this.symbolShort,
      this.pancakePrice ? this.pancakePrice.toExponential(6) : '?',
      this.getFormattedExchangePrice(isProfitable, isReverseProfitable),
      this.forwardProfitableBitmartVolume ? this.forwardProfitableBitmartVolume.toFixed(0) : '?',
      this.forwardProfitableBitmartUSDVolume ? this.forwardProfitableBitmartUSDVolume.toFixed(2) : '?',
      this.forwardTokensBoughtOnPancake ? this.forwardTokensBoughtOnPancake.toExponential(6) : '?',
      this.forwardPancakeUSDValue ? this.forwardPancakeUSDValue.toFixed(2) : '?',
      this.forwardTotalFees ? this.forwardTotalFees.toFixed(2) : '?',
      this.forwardSwapVolumeProfit.toFixed(2),
      this.forwardSwapVolumeProfitRatio ? this.forwardSwapVolumeProfitRatio.toFixed(2) : 0,
      this.reverseSwapVolumeProfit.toFixed(2),
      this.reverseSwapVolumeProfitRatio ? this.reverseSwapVolumeProfitRatio.toFixed(2) : 0,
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
    return this.forwardSwapVolumeProfit &&
      !isNaN(this.forwardSwapVolumeProfit) &&
      this.forwardSwapVolumeProfit > threshold
  }

  /**
   * Returns true if a reverse swap is profitable, false otherwise.
   * @param threshold
   * @returns {boolean}
   */
  isReverseProfitable (threshold = 0) {
    return this.reverseSwapVolumeProfit &&
      !isNaN(this.reverseSwapVolumeProfit) &&
      this.reverseSwapVolumeProfit > threshold
  }

  /**
   * Returns true if a forward swap profit ratio is profitable, false otherwise.
   * @param profitRatioThreshold
   * @returns {boolean}
   */
  isForwardRatioProfitable (profitRatioThreshold = 0.03) {
    return this.forwardSwapVolumeProfitRatio && !isNaN(this.forwardSwapVolumeProfitRatio) && this.forwardSwapVolumeProfitRatio >= profitRatioThreshold
  }

  /**
   * Returns true if a reverse swap profit ratio is profitable, false otherwise.
   * @param profitRatioThreshold
   * @returns {boolean}
   */
  isReverseRatioProfitable (profitRatioThreshold = 0.03) {
    return this.reverseSwapVolumeProfitRatio && !isNaN(this.reverseSwapVolumeProfitRatio) && this.reverseSwapVolumeProfitRatio >= profitRatioThreshold
  }

  /**
   * Computes forward swap profit values and ratios.
   * Two important variables being set are forwardSwapVolumeProfit & forwardSwapVolumeProfitRatio.
   */
  computeForwardSwapVolumeProfit () {
    if (this.forwardSwapRatio) {
      this.minBitmartBidPrice = this.pancakePrice.multipliedBy(this.forwardSwapRatio)
      const profitableBuyOrders = this.bitMartOrders.getProfitableBuyOrders(this.minBitmartBidPrice)
      this.forwardProfitableBitmartVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableBuyOrdersVolume(this.minBitmartBidPrice, profitableBuyOrders))
      this.forwardProfitableBitmartUSDVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableBuyOrdersUSDVolume(this.minBitmartBidPrice, profitableBuyOrders))
      this.forwardTokensBoughtOnPancake = this.forwardProfitableBitmartVolume.multipliedBy(Math.pow(this.inverseAfterTaxRate, TokenInfo.FORWARD_TIMES_MOVED))
      this.forwardPancakeUSDValue = this.pancakePrice.multipliedBy(this.forwardTokensBoughtOnPancake)
      // Fees calculations
      this.forwardFeesBuyingWithUSD = this.forwardPancakeUSDValue.multipliedBy(0.5 / 100)
      this.forwardFeesSellingOnExchange = this.forwardProfitableBitmartUSDVolume.multipliedBy(0.25 / 100)
      this.forwardTotalFees = this.forwardFeesBuyingWithUSD.plus(this.forwardFeesSellingOnExchange)
      // Profit-related calculations
      this.forwardSwapVolumeProfit = this.forwardProfitableBitmartUSDVolume.minus(this.forwardPancakeUSDValue).minus(this.forwardTotalFees)
      this.forwardSwapVolumeProfitRatio = this.forwardPancakeUSDValue.isZero() ? 0 : this.forwardSwapVolumeProfit.dividedBy(this.forwardPancakeUSDValue)
    }
    else {
      throw 'No Forward Swap Ratio defined for: ' + this.symbol
    }
  }

  /**
   * Computes reverse swap profit values and ratios.
   * Two important variables being set are reverseSwapVolumeProfit & reverseSwapVolumeProfitRatio.
   */
  computeReverseSwapVolumeProfit () {
    if (this.reverseSwapRatio) {
      this.maxBitmartAskPrice = this.pancakePrice.multipliedBy(this.reverseSwapRatio)
      const profitableSellOrders = this.bitMartOrders.getProfitableSellOrders(this.maxBitmartAskPrice)
      this.reverseProfitableBitmartVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableSellOrdersVolume(this.maxBitmartAskPrice, profitableSellOrders))
      this.reverseProfitableBitmartUSDVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableSellOrdersUSDVolume(this.maxBitmartAskPrice, profitableSellOrders))
      this.reverseTokensSoldOnPancake = this.reverseProfitableBitmartVolume.multipliedBy(Math.pow(this.inverseAfterTaxRate, TokenInfo.REVERSE_TIMES_MOVED))
      this.reversePancakeUSDValue = this.pancakePrice.multipliedBy(this.reverseTokensSoldOnPancake)
      // Fees calculations
      this.reverseWithdrawlFeeUSD = this.bitmartAskPrice.multipliedBy(this.bitmartWithdrawFeesInTokens)
      this.reverseFeesBuyingWithUSD = this.reverseProfitableBitmartUSDVolume.multipliedBy(0.25 / 100)
      this.reverseFeesSellingOnPancake = this.reversePancakeUSDValue.multipliedBy(0.5 / 100)
      this.reverseTotalFees = this.reverseFeesBuyingWithUSD.plus(this.reverseFeesSellingOnPancake).plus(this.reverseWithdrawlFeeUSD)
      // Profit-related calculations
      this.reverseSwapVolumeProfit = this.reversePancakeUSDValue.minus(this.reverseProfitableBitmartUSDVolume).minus(this.reverseTotalFees)
      this.reverseSwapVolumeProfitRatio = this.reversePancakeUSDValue.isZero() ? 0 : this.reverseSwapVolumeProfit.dividedBy(this.reversePancakeUSDValue)
    }
    else {
      throw 'No Reverse Swap Ratio defined for: ' + this.symbol
    }
  }

  getMaxProfit () {
    if (isFinite(this.forwardSwapVolumeProfit) && this.forwardSwapVolumeProfit > this.reverseSwapVolumeProfit) {
      return this.forwardSwapVolumeProfit
    } else if (isFinite(this.reverseSwapVolumeProfit)) {
      return this.reverseSwapVolumeProfit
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
  getFormattedExchangePrice(isProfitable, isReverseProfitable) {
    const minBitmartBidPrice = this.minBitmartBidPrice ? this.minBitmartBidPrice.toExponential(6) : '?'
    const maxBitmartAskPrice = this.maxBitmartAskPrice ? this.maxBitmartAskPrice.toExponential(6) : '?'
    if (isProfitable) {
      return minBitmartBidPrice
    }
    else if (isReverseProfitable) {
      return maxBitmartAskPrice
    }
    else {
      return `${minBitmartBidPrice}
${maxBitmartAskPrice}`
    }
  }

  /**
   * Returns true if both Bitmart and Pancake prices are set.
   * @returns {boolean}
   */
  pricesSet () {
    return !isNaN(this.pancakePrice) && !isNaN(this.bitmartBidPrice) && !isNaN(this.bitmartAskPrice)
  }

  /**
   * Formats the deposit information.
   * @returns {string}
   */
  formatDepositEnabled () {
    if (this.depositEnabled == null) {
      return '?'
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
      return '?'
    }
    else {
      return this.withdrawEnabled ? 'Enabled' : 'Disabled'
    }
  }
}

module.exports.TokenInfo = TokenInfo
