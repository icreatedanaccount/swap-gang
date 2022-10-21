// Fees pulled from https://www.zb.com/help/rate/6 
// Using https://www.convertjson.com/html-table-to-json.htm
// And slightly modified to be easier to read.
const FEES_JSON = require('./fees.json')
const coinKey = "Coin"
const withdrawalKey = "WithdrawalFee"
let zbFees = new Map(FEES_JSON.map(token => [
  `${token[coinKey]}`,
  token[withdrawalKey]
]))

module.exports.zbFees = zbFees
