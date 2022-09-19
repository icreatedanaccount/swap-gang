'use strict'
const colors = require('colors')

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
   * Returns true if deposit/withdraw-able.
   * @param isForward
   * @returns {boolean}
   */
  isMovable (isForward = true) {
    if (isForward) {
      return this.depositEnabled !== false
    }
    else {
      return this.withdrawEnabled !== false
    }
  }

  /**
   * Formats the deposit information.
   * @returns {string}
   */
  formatDepositEnabled () {
    if (this.depositEnabled == null) {
      return UniSwapSwap.UNKNOWN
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
      return UniSwapSwap.UNKNOWN
    }
    else {
      return this.withdrawEnabled ? 'Enabled' : 'Disabled'
    }
  }
}

module.exports.Swap = Swap
