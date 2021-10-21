const colors = require('colors')
const SWAP_RATIOS = require('./swap-ratios')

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
    this.tax = tax
    this.additionalFee = additionalFee
    this.walletAmount = walletAmount
    this.timesMoved = timesMoved
    this.afterTaxRate = 1 - this.tax
    this.inverseAfterTaxRate = 1 / this.afterTaxRate
    this.bitMartOrders = bitMartOrders
    this.swapRatio = SWAP_RATIOS.swapRatios.get(this.tax)
    this.swapVolumeProfit = undefined
    this.swapVolumeProfitRatio = undefined

    if (this.arePricesSet()) {
      this.computeSwapProfit()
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
      this.formatSwapProfit(this.swapProfit),
      this.formatSwapProfit(this.reverseSwapProfit)]
  }

  formatSwapProfit (profit) {
    if (!profit) {
      return NaN
    }
    else if (this.isProfitable(0, profit)) {
      return colors.green(profit.toFixed(6))
    }
    else {
      return colors.red(profit.toFixed(6))
    }
  }

  isProfitable (threshold = 0, profit = this.swapProfit) {
    return profit && !isNaN(profit) && profit > threshold
  }

  isReverseProfitable (threshold = 0) {
    return this.reverseSwapProfit && !isNaN(this.reverseSwapProfit) && this.reverseSwapProfit > threshold
  }

  computeSwapProfit () {
    const tokensBoughtOnPancakeSwap = this.walletAmount.dividedBy(this.pancakePrice)
    const amountPaid = tokensBoughtOnPancakeSwap.multipliedBy(this.pancakePrice)
    const tokensSoldOnBitMart = tokensBoughtOnPancakeSwap.multipliedBy(
      Math.pow(this.afterTaxRate, this.timesMoved)
    )
    const cashSoldOnBitMart = tokensSoldOnBitMart.multipliedBy(this.bitmartBidPrice)
    this.swapProfit = cashSoldOnBitMart.minus(this.additionalFee).minus(amountPaid)
  }

  computeSwapVolumeProfit () {
    if (this.swapRatio) {
      this.minBitmartBidPrice = this.pancakePrice.multipliedBy(this.swapRatio)
      this.profitableBitmartVolume = this.bitMartOrders.getProfitableBuyOrdersVolume(this.minBitmartBidPrice)
      this.profitableBitmartUSDVolume = this.bitMartOrders.getProfitableBuyOrdersUSDVolume(this.minBitmartBidPrice)
      const tokensBoughtOnPancake = this.profitableBitmartVolume * Math.pow(this.inverseAfterTaxRate, this.timesMoved)
      const pancakeUSDValue = this.pancakePrice.multipliedBy(tokensBoughtOnPancake)
      this.swapVolumeProfit = this.profitableBitmartUSDVolume - pancakeUSDValue
      this.swapVolumeProfitRatio = this.swapVolumeProfit / pancakeUSDValue
    }
    else {
      throw 'No Swap Ratio defined for: ' + this.symbol;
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
    if (isFinite(this.swapProfit) && this.swapProfit > this.reverseSwapProfit) {
      return this.swapProfit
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
