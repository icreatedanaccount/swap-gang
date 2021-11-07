require('dotenv').config({
  path: '../secrets/.env'
})
const {Client, Intents} = require('discord.js')

class DiscordBot {
  client = new Client({intents: [Intents.FLAGS.GUILDS]})
  ready = false

  constructor () {
    this.client.on('ready', () => this.readyDiscord())
    this.client.login(process.env.BOTTOKEN)
  }

  readyDiscord () {
    this.ready = true
    console.log('🤖 DISCORD [READY]')
  }

  sendMessage (message) {
    if (this.ready) {
      this.client.channels.fetch(process.env.CHANNELID)
        .then(channel => channel.send(message))
        .catch(console.error)
    }
  }

  sendTokenNotification (token, threshold) {
    const isReverse = token.isReverseProfitable(threshold)
    if (isReverse && token.symbolShort === 'HODL') {
      return
    }
    const message = isReverse ? DiscordBot.getReverseMessage(token) : DiscordBot.getForwardMessage(token)
    this.sendMessage(message)
  }

  static getForwardMessage (token) {
    return `\`\`\`
${token.symbol}
👉 Direction = Forward
💰 Profit = $${token.forwardSwapVolumeProfit.toFixed(2)}
➗ Profit Ratio = ${token.forwardSwapVolumeProfitRatio.toFixed(2)}
💴 Bitmart Minimum Bid Price = $${token.minBitmartBidPrice.toExponential(6)}
📈 Bitmart Bid Volume = ${token.forwardProfitableBitmartVolume.toFormat()}
💸 Bitmart USD Volume = $${token.forwardProfitableBitmartUSDVolume.toFixed(2)}
💸 Pancake USD Value = $${token.forwardPancakeUSDValue.toFixed(2)}
\`\`\``
  }

  static getReverseMessage (token) {
    return `\`\`\`
${token.symbol}
👈 Direction = Reverse
💰 Profit = $${token.reverseSwapVolumeProfit.toFixed(2)}
➗ Profit Ratio = ${token.reverseSwapVolumeProfitRatio.toFixed(2)}
💴 Bitmart Max Ask Price = $${token.maxBitmartAskPrice.toExponential(6)}
📈 Bitmart Bid Volume = ${token.reverseProfitableBitmartVolume.toFormat()}
💸 Bitmart USD Volume = $${token.reverseProfitableBitmartUSDVolume.toFixed(2)}
💸 Pancake USD Value = $${token.reversePancakeUSDValue.toFixed(2)}
\`\`\``
  }

}

module.exports.DiscordBot = DiscordBot