// Fees pulled from https://support.kraken.com/hc/en-us/articles/360000767986-Cryptocurrency-withdrawal-fees-and-minimums
// Using https://www.convertjson.com/html-table-to-json.htm
// Modified column names
const FEES_JSON = require('./fees.json')
const mainKey = "withdrawalFee"
// withdrawalFee format is '# COIN'
let krakenFees = new Map(FEES_JSON.map(token => [
    token[mainKey].split(' ')[1],
    token[mainKey].split(' ')[0]
]))

module.exports.krakenFees = krakenFees
