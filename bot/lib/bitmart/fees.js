// Generated using https://planetcalc.com/6675/ (fees.json)
const FEES_JSON = require('./fees.json')
const bitmartFees = new Map(FEES_JSON.map(row => [extractTokenName(row[0]), extractFee(row[2])]));

/**
 * Extracts the fee data from third column: https://www.bitmart.com/fee/en
 * @param rawData String
 */
function extractFee(rawData) {
  const splitValues = rawData.split(' ')

  // <VALUE> <TOKEN> Format (i.e. 10 AVH)
  if (splitValues.length === 2) {
    return Number(splitValues[0])
  }
  // <MIN_VALUE> - <MAX_VALUE> <TOKEN> Format (i.e. 500 - 5000 CREDO)
  else if (splitValues.length === 4) {
    return Number(splitValues[2])
  }
  // Unknown format
  else {
    return 0
  }
}

/**
 * Extracts the token name from first column: https://www.bitmart.com/fee/en
 * @param rawData String
 */
function extractTokenName(rawData) {
  return rawData.split(' ')[0]
}

module.exports.bitmartFees = bitmartFees


