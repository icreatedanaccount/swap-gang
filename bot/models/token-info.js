const colors = require('colors')
const FORWARD_SWAP_RATIOS = require('./forward-swap-ratios')
const REVERSE_SWAP_RATIOS = require('./reverse-swap-ratios')
const BigNumber = require('../lib/bignumber')
const BM_WITHDRAW_FEES = require('./fees')
const TOKEN_ORDERS = require('./token-orders')

class TokenInfo {

  static FORWARD_TIMES_MOVED = 3
  static REVERSE_TIMES_MOVED = 2
  static REVERSE_SWAP_TYPE = 'Reverse'
  static FORWARD_SWAP_TYPE = 'Forward'
  static NONE_SWAP_TYPE = 'None'
  static ENABLED = 'ENABLED'
  static DISABLED = 'DISABLED'

  constructor (symbol,
               pancakePrice,
               bitmartAskPrice,
               tax,
               bitMartOrders,
               currencyInfo,
               exchange) {
    this.symbolShort = symbol
    this.symbol = symbol + '_USDT'
    this.pancakePrice = pancakePrice
    this.bitmartAskPrice = bitmartAskPrice
    this.bitMartOrders = bitMartOrders
    this.exchange = exchange

    if (currencyInfo != null) {
      this.withdrawEnabled = currencyInfo.withdraw_enabled
      this.depositEnabled = currencyInfo.deposit_enabled
    } else {
      this.withdrawEnabled = true
      this.depositEnabled = true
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
    this.forwardProfit = undefined
    this.forwardProfitRatio = undefined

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

    this.reverseProfit = undefined
    this.reverseProfitRatio = undefined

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
      this.exchange,
      TokenInfo.getSwapType(isProfitable, isReverseProfitable),
      this.pancakePrice ? this.pancakePrice.toExponential(6) : '?',
      this.getFormattedExchangePrice(isProfitable, isReverseProfitable),
      this.getProfitableTokenVolume(isProfitable, isReverseProfitable),
      this.getProfitableUSDVolume(isProfitable, isReverseProfitable),
      this.getPancakeTokenVolume(isProfitable, isReverseProfitable),
      this.getPancakeUSDVolume(isProfitable, isReverseProfitable),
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
      this.forwardProfit = this.forwardProfitableBitmartUSDVolume.minus(this.forwardPancakeUSDValue).minus(this.forwardTotalFees)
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
      this.reverseProfit = this.reversePancakeUSDValue.minus(this.reverseProfitableBitmartUSDVolume).minus(this.reverseTotalFees)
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
   * Returns swap type (considering ratios and profit).
   * @param isProfitable
   * @param isReverseProfitable
   * @returns {string}
   */
  static getSwapType (isProfitable, isReverseProfitable) {
    if (isProfitable) {
      return TokenInfo.FORWARD_SWAP_TYPE
    }
    else if (isReverseProfitable) {
      return TokenInfo.REVERSE_SWAP_TYPE
    }
    else {
      return TokenInfo.NONE_SWAP_TYPE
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
      return this.forwardProfitableBitmartVolume.toFixed(0)
    }
    else if (isReverseProfitable) {
      return this.reverseProfitableBitmartVolume.toFixed(0)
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
      return this.forwardProfitableBitmartUSDVolume.toFixed(2)
    }
    else if (isReverseProfitable) {
      return this.reverseProfitableBitmartUSDVolume.toFixed(2)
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
      return this.depositEnabled ? TokenInfo.ENABLED : TokenInfo.DISABLED
    }
    else if (isReverseProfitable) {
      return this.withdrawEnabled ? TokenInfo.ENABLED : TokenInfo.DISABLED
    }
    else {
      return 'Deposit: ' + this.depositEnabled + ', Withdraw: ' + this.withdrawEnabled
    }
  }

  /**
   * Returns true if deposit/withdraw-able.
   * @param isForward
   * @returns {boolean}
   */
  isMovable (isForward = true) {
    if (isForward) {
      return this.depositEnabled
    }
    else {
      return this.withdrawEnabled
    }
  }

  /**
   * Returns true if both Bitmart and Pancake prices are set.
   * @returns {boolean}
   */
  pricesSet () {
    return !isNaN(this.pancakePrice) && !isNaN(this.bitmartAskPrice)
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
