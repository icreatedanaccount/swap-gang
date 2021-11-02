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
    let message = null
    if (isReverse) {
      message = `\`\`\`
${token.symbol}
💰 Reverse Profit = $${token.reverseSwapProfit.toFixed(2)}
\`\`\``
    } else {
      message = `\`\`\`
${token.symbol}
💰 Profit = $${token.forwardSwapVolumeProfit.toFixed(2)}
➗ Profit Ratio = ${token.forwardSwapVolumeProfitRatio.toFixed(2)}
💴 Bitmart Minimum Price = $${token.minBitmartBidPrice.toExponential(6)}
📈 Bitmart Bid Volume = ${token.forwardProfitableBitmartVolume.toFormat()}
💸 Bitmart USD Volume = $${token.forwardProfitableBitmartUSDVolume.toFixed(2)}
💸 Pancake USD Value = $${token.forwardPancakeUSDValue.toFixed(2)}
\`\`\``
    }
    this.sendMessage(message)
  }

}

module.exports.DiscordBot = DiscordBot