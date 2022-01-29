Pre-requisites:
- git
- nodejs
- A discord bot configured (optional)

Setup in a nut shell
```
git clone https://github.com/icreatedanaccount/swap-gang.git sg
mkdir secrets
echo BOTTOKEN="YOURSECRETTGTOKENHERE" > ./secrets/.env
cd sg/bot
npm install
node sg.js
```

Note: If you use Linux, I'd recommend running the node script as a "screen" so that the session can be detached and continue running after you logout, etc.
