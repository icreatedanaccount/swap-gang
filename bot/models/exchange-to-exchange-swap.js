'use strict'
const Swap = require('./swap')
const BigNumber = require('../lib/bignumber')
const TOKEN_ORDERS = require('./token-orders')
const EXCHANGES = require('./exchanges')
const SWAP_TYPES = require('./swap-types')
const ExchangeService = require('../services/exchanges.service')

// Exchange-specific fees
const BM_WITHDRAW_FEES = require('../lib/bitmart/fees')
const CRYPTOCOM_WITHDRAW_FEES = require('../lib/cryptocom/fees')
const HB_WITHDRAW_FEES = require('../lib/hotbit/fees')
const KRAKEN_WITHDRAW_FEES = require('../lib/kraken/fees')
const LATOKEN_FEES = require('../lib/latoken/fees')
const GATEIO_WITHDRAW_FEES = require('../lib/gateio/fees')
const XT_WITHDRAW_FEES = require('../lib/xt/fees')
const ZB_WITHDRAW_FEES = require('../lib/zb/fees')

class ExchangeToExchangeSwap extends Swap.Swap {

  constructor (symbol,
               blockchain,
               tax,
               fromOrders,
               toOrders,
               fromCurrencyInfo,
               toCurrencyInfo,
               fromExchange,
               toExchange,
               withdrawFeesInTokens,
               withdrawFeesInTokensPercentage,
               timesTaxed) {
    super(symbol, blockchain, tax, withdrawFeesInTokens, withdrawFeesInTokensPercentage)
    this.fromCurrencyInfo = fromCurrencyInfo
    this.toCurrencyInfo = toCurrencyInfo
    this.fromOrders = fromOrders
    this.toOrders = toOrders
    this.fromExchange = fromExchange
    this.toExchange = toExchange
    this.totalFees = undefined
    this.fromTakerFeeRate = ExchangeService.ExchangesService.exchangeTakerFeesMap.get(this.fromExchange)
    this.toTakerFeeRate = ExchangeService.ExchangesService.exchangeTakerFeesMap.get(this.toExchange)
    this.profit = undefined
    this.profitRatio = undefined
    this.timesTaxed = timesTaxed
    this.taxFormula = 1 / (Math.pow(1 - this.tax, this.timesTaxed))

    // FEES & TAXES
    if (withdrawFeesInTokens == null && withdrawFeesInTokensPercentage == null) {
      if (this.toExchange === EXCHANGES.Exchanges.BITMART) {
        this.withdrawFeesInTokens = BM_WITHDRAW_FEES.bitmartFees.has(this.symbolShort) ? BM_WITHDRAW_FEES.bitmartFees.get(this.symbolShort) : 0
      }
      else if (this.toExchange === EXCHANGES.Exchanges.CRYPTOCOM) {
        const network = this.blockchain.replace('-', '')
        this.withdrawFeesInTokens = CRYPTOCOM_WITHDRAW_FEES.cryptoComFees.has(`${this.symbolShort}-${network}`) ? CRYPTOCOM_WITHDRAW_FEES.cryptoComFees.get(`${this.symbolShort}-${network}`) : 0
      }
      else if (this.toExchange === EXCHANGES.Exchanges.GATEIO) {
        this.withdrawFeesInTokens = GATEIO_WITHDRAW_FEES.gateIOFees.has(this.symbolShort) ? GATEIO_WITHDRAW_FEES.gateIOFees.get(this.symbolShort) : 0
      }
      else if (this.toExchange === EXCHANGES.Exchanges.HOTBIT) {
        this.withdrawFeesInTokens = HB_WITHDRAW_FEES.hotbitFees.has(this.symbolShort) ? HB_WITHDRAW_FEES.hotbitFees.get(this.symbolShort) : 0
      }
      else if (this.toExchange === EXCHANGES.Exchanges.KRAKEN) {
        this.withdrawFeesInTokens = KRAKEN_WITHDRAW_FEES.krakenFees.has(this.symbolShort) ? KRAKEN_WITHDRAW_FEES.krakenFees.get(this.symbolShort) : 0
      }
      else if (this.toExchange === EXCHANGES.Exchanges.LATOKEN) {
        this.withdrawFeesInTokensPercentage = LATOKEN_FEES.laTokenPercentFee
      }
      else if (this.toExchange === EXCHANGES.Exchanges.XT) {
        this.withdrawFeesInTokens = XT_WITHDRAW_FEES.xtFees.has(this.symbolShort) ? XT_WITHDRAW_FEES.xtFees.get(this.symbolShort) : 0
      }
      else if (this.toExchange === EXCHANGES.Exchanges.ZB) {
        this.withdrawFeesInTokens = ZB_WITHDRAW_FEES.zbFees.has(this.symbolShort) ? ZB_WITHDRAW_FEES.zbFees.get(this.symbolShort) : 0
      }
      else {
        this.withdrawFeesInTokens = 0
      }
    }
    this.computeSwapVolumeProfit()
  }

  /**
   * Returns an ID unique per symbol and exchange combination.
   */
  getSwapId () {
    return this.symbol + this.fromExchange + this.toExchange
  }

  toArray () {
    return [
      this.symbolShort,
      this.blockchain,
      this.fromExchange,
      this.toExchange,
      SWAP_TYPES.SwapTypes.EXCHANGE_TO_EXCHANGE,
      this.maxAskPrice != null ? this.maxAskPrice.toExponential(6) : '?',
      this.minBidPrice != null ? this.minBidPrice.toExponential(6) : '?',
      this.toBidVolume != null ? this.toBidVolume.toFixed(2) : '?',
      this.toBidUSDVolume != null ? this.toBidUSDVolume.toFixed(2) : '?',
      this.fromAskVolume != null ? this.fromAskVolume.toExponential(6) : '?',
      this.fromAskUSDVolume != null ? this.fromAskUSDVolume.toFixed(2) : '?',
      this.tax != null ? new BigNumber(this.tax).toFixed(4) : '?',
      this.getTotalFees(),
      this.getProfitFormatted(),
      this.getProfitRatio(),
      this.getWithdrawStatus(),
      this.getDepositStatus(),
    ]
  }

  /**
   * Returns true if swap is profitable and ratio profitable, false otherwise.
   * @param threshold
   * @returns {boolean}
   */
  isProfitableAndRatioProfitable (threshold = 0) {
    return this.isForwardProfitable(threshold) && this.isForwardRatioProfitable()
  }

  /**
   * Returns true if a forward swap is profitable, false otherwise.
   * @param threshold
   * @returns {boolean}
   */
  isForwardProfitable (threshold = 0) {
    return this.profit &&
      !isNaN(this.profit) &&
      this.profit > threshold
  }

  /**
   * Returns false.
   * @param threshold
   * @returns {boolean}
   */
  isReverseProfitable (threshold = 0) {
    return false
  }

  /**
   * Returns true if a forward swap profit ratio is profitable, false otherwise.
   * @param profitRatioThreshold
   * @returns {boolean}
   */
  isForwardRatioProfitable (profitRatioThreshold = 0.03) {
    return this.profitRatio && !isNaN(this.profitRatio) && this.profitRatio >= profitRatioThreshold
  }

  /**
   * Returns true if a reverse swap profit ratio is profitable, false otherwise.
   * @param profitRatioThreshold
   * @returns {boolean}
   */
  isReverseRatioProfitable (profitRatioThreshold = 0.03) {
    return false
  }

  /**
   * Computes swap profit values and ratios.
   * Two important variables being set are profit & profitRatio.
   */
  computeSwapVolumeProfit () {
    if (this.toOrders != null && this.fromOrders && this.toOrders.buyOrders != null && this.toOrders.buyOrders.length > 0 && this.fromOrders.sellOrders != null && this.fromOrders.sellOrders.length > 0) {
      this.maxAskPrice = new BigNumber(this.toOrders.buyOrders[0].price).dividedBy(this.taxFormula)
      this.minBidPrice = new BigNumber(this.fromOrders.sellOrders[0].price).multipliedBy(this.taxFormula)
      const profitableSellOrders = this.fromOrders.getProfitableSellOrders(this.maxAskPrice)
      const profitableBuyOrders = this.toOrders.getProfitableBuyOrders(this.minBidPrice)
      this.maxAskVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableSellOrdersVolume(profitableSellOrders))
      this.minBidVolume = new BigNumber(TOKEN_ORDERS.TokenOrders.getProfitableBuyOrdersVolume(profitableBuyOrders))
      // Fees calculations
      if (this.withdrawFeesInTokensPercentage != null && isFinite(this.withdrawFeesInTokensPercentage)) {
        this.withdrawFeesInTokens = this.maxAskVolume.multipliedBy(this.withdrawFeesInTokensPercentage)
      }
      else {
        this.withdrawlFeeUSD = this.maxAskPrice.multipliedBy(this.withdrawFeesInTokens)
      }
      this.fromAskVolume = this.maxAskVolume.isLessThan(this.minBidVolume) ? this.maxAskVolume : this.minBidVolume.multipliedBy(this.taxFormula).plus(this.withdrawFeesInTokens)
      this.fromAskUSDVolume = TOKEN_ORDERS.TokenOrders.getUSDVolumeUpToVolume(profitableSellOrders, this.fromAskVolume)
      this.toBidVolume = this.maxAskVolume.isLessThan(this.minBidVolume) ? this.maxAskVolume.dividedBy(this.taxFormula).minus(this.withdrawFeesInTokens) : this.minBidVolume
      this.toBidUSDVolume = TOKEN_ORDERS.TokenOrders.getUSDVolumeUpToVolume(profitableBuyOrders, this.toBidVolume)
      this.totalTakerFees = this.fromAskUSDVolume.multipliedBy(this.fromTakerFeeRate).plus(this.toBidUSDVolume.multipliedBy(this.toTakerFeeRate))
      this.profit = this.toBidUSDVolume.minus(this.fromAskUSDVolume).minus(this.totalTakerFees)
      this.profitRatio = this.profit.dividedBy(this.fromAskUSDVolume)
      if (this.fromCurrencyInfo != null) {
        this.withdrawEnabled = this.fromCurrencyInfo.withdraw_enabled
      }
      if (this.toCurrencyInfo != null) {
        this.depositEnabled = this.fromCurrencyInfo.deposit_enabled
      }
      if (this.withdrawFeesInTokensPercentage != null && isFinite(this.withdrawFeesInTokensPercentage)) {
        this.withdrawlFeeUSD = this.toBidUSDVolume.multipliedBy(this.withdrawFeesInTokensPercentage)
      }
    }
    else {
      throw 'Orders are missing for to construct an Ex to Ex Swap calculation: ' + this.symbolShort + this.fromExchange + this.toExchange
    }
  }

  /**
   * Get profit value.
   * @return {*}
   */
  getProfit () {
    if (isFinite(this.profit)) {
      return this.profit
    }
    return NaN
  }

  /**
   * Returns profit.
   * @returns {string}
   */
  getProfitFormatted () {
    return this.profit != null && isFinite(this.profit) ? this.profit.toFixed(2) : '?'
  }

  /**
   * Returns total fees.
   * @returns {string}
   */
  getTotalFees () {
    return this.withdrawlFeeUSD ? this.withdrawlFeeUSD.toFixed(2) : '?'
  }

  /**
   * Returns dynamic profit-ratio.
   * @returns {string}
   */
  getProfitRatio () {
    return this.profitRatio ? this.profitRatio.toFixed(2) : '?'
  }

  /**
   * Returns withdraw-able.
   * @returns {string}
   */
  getWithdrawStatus () {
    return this.withdrawEnabled == null ? Swap.Swap.UNKNOWN : this.withdrawEnabled === true ? Swap.Swap.ENABLED : Swap.Swap.DISABLED
  }

  /**
   * Returns deposit-able.
   * @returns {string}
   */
  getDepositStatus () {
    return this.depositEnabled == null ? Swap.Swap.UNKNOWN : this.depositEnabled === true ? Swap.Swap.ENABLED : Swap.Swap.DISABLED
  }

  /**
   * Returns true if deposit/withdraw-able.
   * @returns {boolean}
   */
  isMovable () {
    return this.depositEnabled !== false && this.withdrawEnabled !== false
  }

  /**
   * Returns true if the liquidity is lower than the threshold.
   * @param threshold
   * @return {boolean}
   */
  isLowLiquidity (threshold) {
    // TODO: Figure out a metric with Nunz
    return false
  }

  /**
   * Gets a formatted message to summarize the swap.
   * @param threshold
   */
  getMessage (threshold = 0) {
    return `\`\`\`
📀 Coin Name = ${this.symbol}
⛓ Blockchain = ${this.blockchain}
👉 Direction = ExToEx
📫 Deposit = ${this.getDepositStatus()}
📫 Withdrawal = ${this.getWithdrawStatus()}
💱 From Exchange = ${this.fromExchange}
💱 To Exchange = ${this.toExchange}
💰 Profit = $${this.profit.toFixed(2)}
➗ Profit Ratio = ${this.profitRatio.toFixed(2)}
💴 Minimum Bid Price = $${this.minBidPrice.toExponential(6)}
💴 Maximum Ask Price = $${this.maxAskPrice.toExponential(6)}
📈 To Bid Volume = ${this.toBidVolume.toFixed(0)}
💸 To Bid USD Volume = $${this.toBidUSDVolume.toFixed(2)}
💸 From Ask USD Value = $${this.fromAskUSDVolume.toFixed(2)}
🧾 Tax = ${this.tax}
\`\`\``
  }

}

module.exports.ExchangeToExchangeSwap = ExchangeToExchangeSwap
