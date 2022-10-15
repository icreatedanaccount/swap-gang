const COLUMN_MAP = new Map([
  ['TOKEN', 20],
  ['BLOCKCHAIN', 15],
  ['FROM', 15],
  ['TO', 15],
  ['SWAP TYPE', 15],
  [`MAX ASK 
PRICE`, 15],
  [`MIN BID 
PRICE`, 15],
  [`TO BID
VOL`, 15],
  [`TO BID
USD`, 18],
  [`FROM
ASK VOL`, 18],
  [`FROM
ASK USD`, 18],
  [`TAX`, 15],
  [`FEES`, 15],
  [`PROFIT`, 15],
  [`P.R.`, 15],
  [`W STATUS`, 10],
  [`D STATUS`, 10],
]);

const COLUMN_NAMES = Array.from(COLUMN_MAP.keys())
const COLUMN_WIDTHS = Array.from(COLUMN_MAP.values())

module.exports.COLUMN_MAP = COLUMN_MAP
module.exports.COLUMN_NAMES = COLUMN_NAMES
module.exports.COLUMN_SIZES = COLUMN_WIDTHS


