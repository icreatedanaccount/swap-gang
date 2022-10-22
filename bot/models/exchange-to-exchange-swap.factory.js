const ExchangeToExchangeSwap = require('./exchange-to-exchange-swap')

class ExchangeToExchangeSwapFactory {

  /**
   * Returns an {ExchangeToExchangeSwap} from a 'from' and 'to' {UniSwapSwap} objects.
   * @param fromSwap {UniSwapSwap} A from swap
   * @param toSwap {UniSwapSwap} A to swap
   * @param timesTaxed {number} Amount of times taxed
   * @return {ExchangeToExchangeSwap}
   */
  static fromUniSwapSwaps (fromSwap, toSwap, timesTaxed) {
    return new ExchangeToExchangeSwap.ExchangeToExchangeSwap(
      toSwap.symbolShort,
      toSwap.blockchain,
      toSwap.tax,
      fromSwap.orders,
      toSwap.orders,
      {withdraw_enabled: fromSwap.withdrawEnabled, deposit_enabled: fromSwap.depositEnabled},
      {withdraw_enabled: toSwap.withdrawEnabled, deposit_enabled: toSwap.depositEnabled},
      fromSwap.exchange,
      toSwap.exchange,
      fromSwap.withdrawFeesInTokens,
      fromSwap.withdrawFeesInTokensPercentage,
      timesTaxed)
  }
}

module.exports.ExchangeToExchangeSwapFactory = ExchangeToExchangeSwapFactory
