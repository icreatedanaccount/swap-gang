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
    this.sendMessage(token.getMessage(threshold))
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

}

module.exports.DiscordBot = DiscordBot