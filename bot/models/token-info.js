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
    this.pancakePricePer1M = pancakePrice.multipliedBy(Math.pow(10, 6))
    this.bitmartPrice = bitmartPrice
    this.bitmartPricePer1M = bitmartPrice.multipliedBy(Math.pow(10, 6))
    this.tax = tax
    this.additionalFee = additionalFee
    this.walletAmount = walletAmount
    this.timesMoved = timesMoved

    const afterTaxRate = 1 - this.tax
    const tokensBoughtOnPancakeSwap = this.walletAmount.dividedBy(pancakePrice)
    const amountPaid = tokensBoughtOnPancakeSwap.multipliedBy(pancakePrice)
    const tokensSoldOnBitMart = tokensBoughtOnPancakeSwap.multipliedBy(
      Math.pow(afterTaxRate, this.timesMoved)
    )
    const cashSoldOnBitMart = tokensSoldOnBitMart.multipliedBy(bitmartPrice)
    this.swapProfit = cashSoldOnBitMart.minus(this.additionalFee).minus(amountPaid)
  }

  toArray () {
    return [this.symbol, this.pancakePricePer1M.toFixed(6), this.bitmartPricePer1M.toFixed(6), this.swapProfit]
  }
}

module.exports.TokenInfo = TokenInfo
