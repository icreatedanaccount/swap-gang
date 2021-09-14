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
    this.afterTaxRate = 1 - this.tax

    if (!isNaN(this.pancakePrice) && !isNaN(this.bitmartPrice)) {
      this.computeSwapProfit()
      this.computeReverseSwapProfit()
    }
  }

  toArray () {
    return [
      this.isProfitable() || this.isReverseProfitable() ? colors.green(this.symbol) : this.symbol,
      this.pancakePrice ? this.pancakePrice.toExponential(6) : '?',
      this.bitmartPrice ? this.bitmartPrice.toExponential(6) : '?',
      this.formatSwapProfit(this.swapProfit),
      this.formatSwapProfit(this.reverseSwapProfit)]
  }

  formatSwapProfit(profit) {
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

  isProfitable(threshold = 0, profit = this.swapProfit) {
    return profit && !isNaN(profit) && profit > threshold
  }

  isReverseProfitable(threshold = 0) {
    return this.reverseSwapProfit && !isNaN(this.reverseSwapProfit) && this.reverseSwapProfit > threshold
  }

  computeSwapProfit() {
    const tokensBoughtOnPancakeSwap = this.walletAmount.dividedBy(this.pancakePrice)
    const amountPaid = tokensBoughtOnPancakeSwap.multipliedBy(this.pancakePrice)
    const tokensSoldOnBitMart = tokensBoughtOnPancakeSwap.multipliedBy(
      Math.pow(this.afterTaxRate, this.timesMoved)
    )
    const cashSoldOnBitMart = tokensSoldOnBitMart.multipliedBy(this.bitmartPrice)
    this.swapProfit = cashSoldOnBitMart.minus(this.additionalFee).minus(amountPaid)
  }

  computeReverseSwapProfit() {
    const tokensBoughtOnBitMart = this.walletAmount.dividedBy(this.bitmartPrice)
    const amountPaid = tokensBoughtOnBitMart.multipliedBy(this.bitmartPrice)
    const tokensSoldOnPancakeSwap = tokensBoughtOnBitMart.multipliedBy(
      Math.pow(this.afterTaxRate, this.timesMoved)
    )
    const cashSoldOnPancake = tokensSoldOnPancakeSwap.multipliedBy(this.pancakePrice)
    this.reverseSwapProfit = cashSoldOnPancake.minus(this.additionalFee).minus(amountPaid)
  }
}

module.exports.TokenInfo = TokenInfo
