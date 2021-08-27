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

  sendTokenNotification (token) {
    this.sendMessage(`\`\`\`
${token.symbol}
💰 Profit = $${token.swapProfit.toFixed(6)}

[Buy]() | [Wallet]() | [BSCScan]()
📈 [Charts](): [Bogged]()
\`\`\``)
  }
}

module.exports.DiscordBot = DiscordBot