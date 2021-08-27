const DISCORDBOTLIB = require('./discord/discord-bot');

(async function () {
  const discordBot = new DISCORDBOTLIB.DiscordBot()
  await new Promise(resolve => setTimeout(resolve, 2000))
  const symbol = 'TEST TOKEN SYMBOL'
  const profit = 25;
  const message = `\`\`\`${symbol}
💰 Profit = $${profit}

[Buy]() | [Wallet]() | [BSCScan]()
📈 [Charts](): [Bogged]()
\`\`\``;
  discordBot.sendMessage(message)
})()
