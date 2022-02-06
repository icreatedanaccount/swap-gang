const COLUMN_MAP = new Map([
  ['TOKEN', 20],
  ['EXCHANGE', 15],
  ['SWAP TYPE', 15],
  [`PANCAKE 
PRICE`, 15],
  [`EXCHANGE 
PRICE`, 15],
  [`TOKEN 
VOLUME`, 15],
  [`USD VOLUME`, 18],
  [`PANCAKE TOKEN
VOLUME`, 18],
  [`PANCAKE USD 
VOLUME`, 18],
  [`PANCAKE 
LIQUIDITY`, 18],
  [`FEES`, 15],
  [`PROFIT`, 15],
  [`P.R.`, 15],
  [`MOVABLE`, 10]
]);

const COLUMN_NAMES = Array.from(COLUMN_MAP.keys())
const COLUMN_WIDTHS = Array.from(COLUMN_MAP.values())

module.exports.COLUMN_MAP = COLUMN_MAP
module.exports.COLUMN_NAMES = COLUMN_NAMES
module.exports.COLUMN_SIZES = COLUMN_WIDTHS


