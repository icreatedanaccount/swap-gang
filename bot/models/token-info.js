const colors = require('colors')
const SWAP_RATIOS = require('./swap-ratios')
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
    this.swapRatio = SWAP_RATIOS.lowSwapRatios.get(this.tax)

    this.bitMartOrders = bitMartOrders
    this.swapVolumeProfit = undefined
    this.minBitmartBidPrice = undefined
    this.profitableBitmartVolume = undefined
    this.profitableBitmartUSDVolume = undefined
    this.tokensBoughtOnPancake = undefined
    this.pancakeUSDValue = undefined
    this.swapVolumeProfit = undefined
    this.swapVolumeProfitRatio = undefined

    // FEES & TAXES

    if (this.arePricesSet()) {
      this.computeReverseSwapProfit()
      this.computeSwapVolumeProfit()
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
      this.formatSwapProfit(this.swapVolumeProfit),
      this.swapVolumeProfitRatio ? this.swapVolumeProfitRatio.toFixed(2) : 0,
      this.formatSwapProfit(this.reverseSwapProfit)]
  }

  formatSwapProfit (profit) {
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

  isProfitable (threshold = 0, profit = this.swapVolumeProfit) {
    return profit && !isNaN(profit) && profit > threshold
  }

  isRatioProfitable (profitRatio = this.swapVolumeProfitRatio, profitRatioThreshold = 0.03) {
    return profitRatio && !isNaN(profitRatio) && this.swapVolumeProfitRatio > profitRatioThreshold
  }

  isReverseProfitable (threshold = 0) {
    return this.reverseSwapProfit && !isNaN(this.reverseSwapProfit) && this.reverseSwapProfit > threshold
  }

  computeSwapVolumeProfit () {
    if (this.swapRatio) {
      this.minBitmartBidPrice = this.pancakePrice.multipliedBy(this.swapRatio)
      this.profitableBitmartVolume = new BigNumber(this.bitMartOrders.getProfitableBuyOrdersVolume(this.minBitmartBidPrice))
      this.profitableBitmartUSDVolume = new BigNumber(this.bitMartOrders.getProfitableBuyOrdersUSDVolume(this.minBitmartBidPrice))
      this.tokensBoughtOnPancake = this.profitableBitmartVolume.multipliedBy(Math.pow(this.inverseAfterTaxRate, this.timesMoved))
      this.pancakeUSDValue = this.pancakePrice.multipliedBy(this.tokensBoughtOnPancake)
      this.feesBuyingWithUSD = this.pancakeUSDValue.multipliedBy(0.5 / 100)
      this.feesSellingOnExchange = this.profitableBitmartUSDVolume.multipliedBy(0.25 / 100)
      this.totalFees = this.feesBuyingWithUSD.plus(this.feesSellingOnExchange)

      this.swapVolumeProfit = this.profitableBitmartUSDVolume.minus(this.pancakeUSDValue).minus(this.totalFees)
      this.swapVolumeProfitRatio = this.pancakeUSDValue.isZero() ? 0 : this.swapVolumeProfit.dividedBy(this.pancakeUSDValue)
    }
    else {
      throw 'No Swap Ratio defined for: ' + this.symbol
    }
  }

  computeReverseSwapProfit () {
    const tokensBoughtOnBitMart = this.walletAmount.dividedBy(this.bitmartAskPrice)
    const amountPaid = tokensBoughtOnBitMart.multipliedBy(this.bitmartAskPrice)
    const tokensSoldOnPancakeSwap = tokensBoughtOnBitMart.multipliedBy(
      Math.pow(this.afterTaxRate, this.timesMoved)
    )
    const cashSoldOnPancake = tokensSoldOnPancakeSwap.multipliedBy(this.pancakePrice)
    this.reverseSwapProfit = cashSoldOnPancake.minus(this.additionalFee).minus(amountPaid)
  }

  getMaxProfit () {
    if (isFinite(this.swapVolumeProfit) && this.swapVolumeProfit > this.reverseSwapProfit) {
      return this.swapVolumeProfit
    } else if (isFinite(this.reverseSwapProfit)) {
      return this.reverseSwapProfit
    }
    return NaN
  }

  arePricesSet () {
    return !isNaN(this.pancakePrice) && !isNaN(this.bitmartBidPrice) && !isNaN(this.bitmartAskPrice)
  }
}

module.exports.TokenInfo = TokenInfo
