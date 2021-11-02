const colors = require('colors')
const FORWARD_SWAP_RATIOS = require('./forward-swap-ratios')
const BigNumber = require('../lib/bignumber')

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
    this.pancakePrice = pancakePrice
    this.bitmartBidPrice = bitmartBidPrice
    this.bitmartAskPrice = bitmartAskPrice
    this.additionalFee = additionalFee
    this.walletAmount = walletAmount
    this.timesMoved = timesMoved

    // FEES & TAXES
    this.tax = tax
    this.afterTaxRate = 1 - this.tax
    this.inverseAfterTaxRate = 1 / this.afterTaxRate
    this.feesBuyingWithUSD = undefined
    this.feesSellingOnExchange = undefined
    this.totalFees = undefined
    this.forwardSwapRatio = FORWARD_SWAP_RATIOS.lowSwapRatios.get(this.tax)

    this.bitMartOrders = bitMartOrders
    this.forwardSwapVolumeProfit = undefined
    this.minBitmartBidPrice = undefined
    this.profitableBitmartVolume = undefined
    this.profitableBitmartUSDVolume = undefined
    this.tokensBoughtOnPancake = undefined
    this.pancakeUSDValue = undefined
    this.forwardSwapVolumeProfit = undefined
    this.forwardSwapVolumeProfitRatio = undefined

    // FEES & TAXES

    if (this.arePricesSet()) {
      this.computeReverseSwapProfit()
      this.computeForwardSwapVolumeProfit()
    }
  }

  toArray () {
    return [
      this.isProfitable() || this.isReverseProfitable() ? colors.green(this.symbol) : this.symbol,
      this.pancakePrice ? this.pancakePrice.toExponential(6) : '?',
      this.bitmartBidPrice ? this.bitmartBidPrice.toExponential(6) : '?',
      this.bitmartAskPrice ? this.bitmartAskPrice.toExponential(6) : '?',
      this.minBitmartBidPrice ? this.minBitmartBidPrice.toExponential(6) : '?',
      this.profitableBitmartVolume ? this.profitableBitmartVolume.toFormat() : '?',
      this.profitableBitmartUSDVolume ? this.profitableBitmartUSDVolume.toFixed(2) : '?',
      this.tokensBoughtOnPancake ? this.tokensBoughtOnPancake.toExponential(6) : '?',
      this.pancakeUSDValue ? this.pancakeUSDValue.toFixed(2) : '?',
      this.totalFees ? this.totalFees.toFixed(2) : '?',
      this.formatProfit(this.forwardSwapVolumeProfit),
      this.forwardSwapVolumeProfitRatio ? this.forwardSwapVolumeProfitRatio.toFixed(2) : 0,
      this.formatProfit(this.reverseSwapProfit)]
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
   * Returns true if a forward swap profit ratio is profitable, false otherwise.
   * @param profitRatio
   * @param profitRatioThreshold
   * @returns {boolean}
   */
  isForwardRatioProfitable (profitRatio = this.forwardSwapVolumeProfitRatio, profitRatioThreshold = 0.03) {
    return profitRatio && !isNaN(profitRatio) && this.forwardSwapVolumeProfitRatio > profitRatioThreshold
  }

  /**
   * Returns true if a reverse swap is profitable, false otherwise.
   * @param threshold
   * @returns {boolean}
   */
  isReverseProfitable (threshold = 0) {
    return this.reverseSwapProfit && !isNaN(this.reverseSwapProfit) && this.reverseSwapProfit > threshold
  }

  /**
   * Computes forward swap profit values and ratios.
   * Two important variables being set are forwardSwapVolumeProfit & forwardSwapVolumeProfitRatio.
   */
  computeForwardSwapVolumeProfit () {
    if (this.forwardSwapRatio) {
      this.minBitmartBidPrice = this.pancakePrice.multipliedBy(this.forwardSwapRatio)
      this.profitableBitmartVolume = new BigNumber(this.bitMartOrders.getProfitableBuyOrdersVolume(this.minBitmartBidPrice))
      this.profitableBitmartUSDVolume = new BigNumber(this.bitMartOrders.getProfitableBuyOrdersUSDVolume(this.minBitmartBidPrice))
      this.tokensBoughtOnPancake = this.profitableBitmartVolume.multipliedBy(Math.pow(this.inverseAfterTaxRate, this.timesMoved))
      this.pancakeUSDValue = this.pancakePrice.multipliedBy(this.tokensBoughtOnPancake)
      this.feesBuyingWithUSD = this.pancakeUSDValue.multipliedBy(0.5 / 100)
      this.feesSellingOnExchange = this.profitableBitmartUSDVolume.multipliedBy(0.25 / 100)
      this.totalFees = this.feesBuyingWithUSD.plus(this.feesSellingOnExchange)

      this.forwardSwapVolumeProfit = this.profitableBitmartUSDVolume.minus(this.pancakeUSDValue).minus(this.totalFees)
      this.forwardSwapVolumeProfitRatio = this.pancakeUSDValue.isZero() ? 0 : this.forwardSwapVolumeProfit.dividedBy(this.pancakeUSDValue)
    }
    else {
      throw 'No Forward Swap Ratio defined for: ' + this.symbol
    }
  }

  computeReverseSwapProfit () {
    const tokensBoughtOnBitMart = this.walletAmount.dividedBy(this.bitmartAskPrice)
    const amountPaid = tokensBoughtOnBitMart.multipliedBy(this.bitmartAskPrice)
    const tokensSoldOnPancakeSwap = tokensBoughtOnBitMart.multipliedBy(
      Math.pow(this.afterTaxRate, 2)
    )
    const cashSoldOnPancake = tokensSoldOnPancakeSwap.multipliedBy(this.pancakePrice)
    this.reverseSwapProfit = cashSoldOnPancake.minus(this.additionalFee).minus(amountPaid)
  }

  getMaxProfit () {
    if (isFinite(this.forwardSwapVolumeProfit) && this.forwardSwapVolumeProfit > this.reverseSwapProfit) {
      return this.forwardSwapVolumeProfit
    } else if (isFinite(this.reverseSwapProfit)) {
      return this.reverseSwapProfit
    }
    return NaN
  }

  /**
   * Returns true if both Bitmart and Pancake prices are set.
   * @returns {boolean}
   */
  arePricesSet () {
    return !isNaN(this.pancakePrice) && !isNaN(this.bitmartBidPrice) && !isNaN(this.bitmartAskPrice)
  }
}

module.exports.TokenInfo = TokenInfo
