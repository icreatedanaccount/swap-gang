const colors = require('colors')
const FORWARD_SWAP_RATIOS = require('./forward-swap-ratios')
const REVERSE_SWAP_RATIOS = require('./reverse-swap-ratios')
const BigNumber = require('../lib/bignumber')
const BM_WITHDRAW_FEES = require('./fees')

class TokenInfo {

  constructor (symbol,
               pancakePrice,
               bitmartBidPrice,
               bitmartAskPrice,
               tax,
               additionalFee,
               walletAmount,
               timesMoved,
               bitMartOrders) {
    this.symbol = symbol
    this.symbolShort = this.symbol.replace('_USDT', '')
    this.pancakePrice = pancakePrice
    this.bitmartBidPrice = bitmartBidPrice
    this.bitmartAskPrice = bitmartAskPrice
    this.additionalFee = additionalFee
    this.walletAmount = walletAmount
    this.timesMoved = timesMoved
    this.bitMartOrders = bitMartOrders

    // FEES & TAXES
    this.tax = tax
    this.afterTaxRate = 1 - this.tax
    this.inverseAfterTaxRate = 1 / this.afterTaxRate
    this.forwardFeesBuyingWithUSD = undefined
    this.forwardFeesSellingOnExchange = undefined
    this.bitmartWithdrawFeesInTokens = BM_WITHDRAW_FEES.fees.get(this.symbolShort)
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
    return [
      this.isProfitable() || this.isReverseProfitable() ? colors.green(this.symbol) : this.symbol,
      this.pancakePrice ? this.pancakePrice.toExponential(6) : '?',
      this.minBitmartBidPrice ? this.minBitmartBidPrice.toExponential(6) : '?',
      this.maxBitmartAskPrice ? this.maxBitmartAskPrice.toExponential(6) : '?',
      this.forwardProfitableBitmartVolume ? this.forwardProfitableBitmartVolume.toFormat() : '?',
      this.forwardProfitableBitmartUSDVolume ? this.forwardProfitableBitmartUSDVolume.toFixed(2) : '?',
      this.forwardTokensBoughtOnPancake ? this.forwardTokensBoughtOnPancake.toExponential(6) : '?',
      this.forwardPancakeUSDValue ? this.forwardPancakeUSDValue.toFixed(2) : '?',
      this.forwardTotalFees ? this.forwardTotalFees.toFixed(2) : '?',
      this.formatProfit(this.forwardSwapVolumeProfit),
      this.forwardSwapVolumeProfitRatio ? this.forwardSwapVolumeProfitRatio.toFixed(2) : 0,
      this.reverseProfitableBitmartVolume ? this.reverseProfitableBitmartVolume.toFormat() : '?',
      this.reverseProfitableBitmartUSDVolume ? this.reverseProfitableBitmartUSDVolume.toFixed(2) : '?',
      this.reverseTokensSoldOnPancake ? this.reverseTokensSoldOnPancake.toExponential(6) : '?',
      this.reversePancakeUSDValue ? this.reversePancakeUSDValue.toFixed(2) : '?',
      this.reverseTotalFees ? this.reverseTotalFees.toFixed(2) : '?',
      this.formatProfit(this.reverseSwapVolumeProfit),
      this.reverseSwapVolumeProfitRatio ? this.reverseSwapVolumeProfitRatio.toFixed(2) : 0,
    ]
  }

  formatProfit (profit) {
    if (!profit) {
      return NaN
    }
    else if (this.isProfitable(0, profit)) {
      return colors.green(profit.toFixed(2))
    }
    else {
      return colors.red(profit.toFixed(2))
    }
  }

  isProfitable (threshold = 0, profit = this.forwardSwapVolumeProfit) {
    return profit && !isNaN(profit) && profit > threshold
  }

  /**
   * Returns true if a reverse swap is profitable, false otherwise.
   * @param threshold
   * @returns {boolean}
   */
  isReverseProfitable (threshold = 0) {
    return this.isProfitable(threshold, this.reverseSwapVolumeProfit)
  }

  /**
   * Returns true if a forward swap profit ratio is profitable, false otherwise.
   * @param profitRatio
   * @param profitRatioThreshold
   * @returns {boolean}
   */
  isForwardRatioProfitable (profitRatio = this.forwardSwapVolumeProfitRatio, profitRatioThreshold = 0.03) {
    return profitRatio && !isNaN(profitRatio) && this.forwardSwapVolumeProfitRatio > profitRatioThreshold
  }

  /**
   * Returns true if a reverse swap profit ratio is profitable, false otherwise.
   * @param profitRatio
   * @param profitRatioThreshold
   * @returns {boolean}
   */
  isReverseRatioProfitable (profitRatio = this.reverseSwapVolumeProfitRatio, profitRatioThreshold = 0.03) {
    return profitRatio && !isNaN(profitRatio) && this.reverseSwapVolumeProfitRatio > profitRatioThreshold
  }

  /**
   * Computes forward swap profit values and ratios.
   * Two important variables being set are forwardSwapVolumeProfit & forwardSwapVolumeProfitRatio.
   */
  computeForwardSwapVolumeProfit () {
    if (this.forwardSwapRatio) {
      this.minBitmartBidPrice = this.pancakePrice.multipliedBy(this.forwardSwapRatio)
      this.forwardProfitableBitmartVolume = new BigNumber(this.bitMartOrders.getProfitableBuyOrdersVolume(this.minBitmartBidPrice))
      this.forwardProfitableBitmartUSDVolume = new BigNumber(this.bitMartOrders.getProfitableBuyOrdersUSDVolume(this.minBitmartBidPrice))
      this.forwardTokensBoughtOnPancake = this.forwardProfitableBitmartVolume.multipliedBy(Math.pow(this.inverseAfterTaxRate, this.timesMoved))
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
      this.reverseProfitableBitmartVolume = new BigNumber(this.bitMartOrders.getProfitableSellOrdersVolume(this.maxBitmartAskPrice))
      this.reverseProfitableBitmartUSDVolume = new BigNumber(this.bitMartOrders.getProfitableSellOrdersUSDVolume(this.maxBitmartAskPrice))
      this.reverseTokensSoldOnPancake = this.reverseProfitableBitmartVolume.multipliedBy(Math.pow(this.inverseAfterTaxRate, this.timesMoved))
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
   * Returns true if both Bitmart and Pancake prices are set.
   * @returns {boolean}
   */
  pricesSet () {
    return !isNaN(this.pancakePrice) && !isNaN(this.bitmartBidPrice) && !isNaN(this.bitmartAskPrice)
  }
}

module.exports.TokenInfo = TokenInfo
