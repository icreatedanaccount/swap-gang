// Generated using https://planetcalc.com/6675/ (fees.json)
const FEES_JSON = require('./fees.json')
const fees = new Map(FEES_JSON.map(i => [i[0], Number(i[2])]));

module.exports.fees = fees


