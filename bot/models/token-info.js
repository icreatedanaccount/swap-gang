const colors = require('colors')

class TokenInfo {

  constructor (symbol,
               pancakePrice,
               bitmartPrice,
               tax,
               additionalFee,
               walletAmount,
               timesMoved) {
    this.symbol = symbol
    this.pancakePrice = pancakePrice
    this.bitmartPrice = bitmartPrice
    this.tax = tax
    this.additionalFee = additionalFee
    this.walletAmount = walletAmount
    this.timesMoved = timesMoved

    if (!isNaN(this.pancakePrice) && !isNaN(this.bitmartPrice)) {
      // Swap profit calculations
      const afterTaxRate = 1 - this.tax
      const tokensBoughtOnPancakeSwap = this.walletAmount.dividedBy(pancakePrice)
      const amountPaid = tokensBoughtOnPancakeSwap.multipliedBy(pancakePrice)
      const tokensSoldOnBitMart = tokensBoughtOnPancakeSwap.multipliedBy(
        Math.pow(afterTaxRate, this.timesMoved)
      )
      const cashSoldOnBitMart = tokensSoldOnBitMart.multipliedBy(bitmartPrice)
      this.swapProfit = cashSoldOnBitMart.minus(this.additionalFee).minus(amountPaid)
    }
  }

  toArray () {
    return [
      this.isProfitable() ? colors.green(this.symbol) : this.symbol,
      this.pancakePrice ? this.pancakePrice.toExponential(6) : '?',
      this.bitmartPrice ? this.bitmartPrice.toExponential(6) : '?',
      this.formatSwapProfit()]
  }

  formatSwapProfit() {
    if (!this.swapProfit) {
      return NaN
    }
    else if (this.isProfitable()) {
      return colors.green(this.swapProfit.toFixed(6))
    }
    else {
      return colors.red(this.swapProfit.toFixed(6))
    }
  }

  isProfitable(threshold = 0) {
    return this.swapProfit && !isNaN(this.swapProfit) && this.swapProfit > threshold
  }
}

module.exports.TokenInfo = TokenInfo
