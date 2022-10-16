class Swap {

  static ENABLED = 'ENABLED'
  static DISABLED = 'DISABLED'
  static UNKNOWN = '?'

  constructor (symbol,
               blockchain,
               tax,
               withdrawFeesInTokens,
               withdrawFeesInTokensPercentage) {
    this.symbolShort = symbol
    this.symbol = symbol + '_USDT'
    this.blockchain = blockchain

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
  }

  getProfit ()  {}

  getTotalFees ()  {}

  isMovable ()  {}

  toArray ()  {}

  isProfitableAndRatioProfitable (threshold = 0)  {}

  isForwardProfitable (threshold = 0)  {}

  isForwardRatioProfitable (profitRatioThreshold = 0.03)  {}

  isReverseProfitable (threshold = 0)  {}

  isReverseRatioProfitable (profitRatioThreshold = 0.03)  {}

  getSwapId() {}

  isLowLiquidity (threshold) {}

  getMessage(threshold = 0) {}
}

module.exports.Swap = Swap
