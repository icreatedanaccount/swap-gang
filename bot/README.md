Pre-requisites:
- git
- nodejs
- A telegram bot configured, and a token generated (see https://core.telegram.org/bots)

Setup in a nut shell
```
git clone https://github.com/icreatedanaccount/swap-gang.git sg
cd sg/bot
npm install
mkdir secrets
echo BOTTOKEN="YOURSECRETTGTOKENHERE" > ./secrets/.env
node test.js
```

Note: If you use Linux, I'd recommend running the node script as a "screen" so that the session can be detached and continue running after you logout, etc.
