'use strict'
const colors = require('colors')

class Swap {

  static ENABLED = 'ENABLED'
  static DISABLED = 'DISABLED'
  static UNKNOWN = '?'

  constructor (symbol,
               blockchain,
               tax,
               currencyInfo,
               withdrawFeesInTokens,
               withdrawFeesInTokensPercentage) {
    this.symbolShort = symbol
    this.symbol = symbol + '_USDT'
    this.blockchain = blockchain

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
    if (withdrawFeesInTokens != null) {
      this.withdrawFeesInTokens = withdrawFeesInTokens
    }
    else if (withdrawFeesInTokensPercentage != null) {
      this.withdrawFeesInTokensPercentage = withdrawFeesInTokensPercentage
    }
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
}

module.exports.Swap = Swap
