'use strict';

require('dotenv').config({
  path: '../secrets/.env'
})
const {Client, Intents} = require('discord.js')

class DiscordBot {
  client = new Client({intents: [Intents.FLAGS.GUILDS]})
  ready = false

  constructor () {
    this.client.on('ready', () => this.readyDiscord())
    this.client.login(process.env.BOT_TOKEN)
  }

  readyDiscord () {
    this.ready = true
    console.log('🤖 DISCORD [READY]')
  }

  sendMessage (message) {
    if (this.ready) {
      this.client.channels.fetch(process.env.CHANNEL_ID)
        .then(channel => channel.send(message))
        .catch(console.error)
    }
  }

  sendTokenProfitNotification (token, threshold) {
    const isReverse = token.isReverseProfitable(threshold)
    const message = isReverse ? DiscordBot.getReverseMessage(token) : DiscordBot.getForwardMessage(token)
    this.sendMessage(message)
  }

  /**
   * Sends a notification for liquidity if it is below a threshold.
   * @param token
   */
  sendLiquidityNotification (token) {
    this.sendMessage(`⚠ Liquidity for ${token.symbol} is $${token.getFormattedLiquidity()}. Please investigate.`)
  }

  /**
   * Sends a notification for unlisted token.
   * @param symbol
   * @param exchange
   */
  sendUnlistedNotification (symbol, exchange) {
    this.sendMessage(`⚠ ${exchange} has disabled ${symbol} for trading. Remove token.`)
  }

  static getForwardMessage (token) {
    return `\`\`\`
📀 Coin Name = ${token.symbol}
⛓ Blockchain = ${token.blockchain}
👉 Direction = Forward
📫 Deposit = ${token.formatDepositEnabled()}
💱 Exchange = ${token.exchange}
💰 Profit = $${token.forwardProfit.toFixed(2)}
➗ Profit Ratio = ${token.forwardProfitRatio.toFixed(2)}
💴 Minimum Bid Price = $${token.minBidPrice.toExponential(6)}
💴 Pancake Price = $${token.pancakePrice.toExponential(6)}
📈 Bid Volume = ${token.forwardProfitableVolume.toFormat()}
💸 Bid USD Volume = $${token.forwardProfitableUSDVolume.toFixed(2)}
💸 Pancake USD Value = $${token.forwardPancakeUSDValue.toFixed(2)}
🧾 Tax = ${token.tax}
\`\`\``
  }

  static getReverseMessage (token) {
    return `\`\`\`
📀 Coin Name = ${token.symbol}
⛓ Blockchain = ${token.blockchain}
👈 Direction = Reverse
📫 Withdrawal = ${token.formatWithdrawEnabled()}
💱 Exchange = ${token.exchange}
💰 Reverse Profit = $${token.reverseProfit.toFixed(2)}
🧾 Withdrawal Fee = $${token.reverseWithdrawlFeeUSD.toFixed(2)}
➗ Reverse Profit Ratio = ${token.reverseProfitRatio.toFixed(2)}
💴 Max Ask Price = $${token.maxAskPrice.toExponential(6)}
💴 Pancake Price = $${token.pancakePrice.toExponential(6)}
📈 Ask Volume = ${token.reverseProfitableVolume.toFormat()}
💸 Ask USD Volume = $${token.reverseProfitableUSDVolume.toFixed(2)}
💸 Pancake USD Value = $${token.reversePancakeUSDValue.toFixed(2)}
🧾 Tax = ${token.tax}
\`\`\``
  }

}

module.exports.DiscordBot = DiscordBot