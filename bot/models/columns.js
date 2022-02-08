const COLUMN_MAP = new Map([
  ['TOKEN', 20],
  ['BLOCKCHAIN', 15],
  ['EXC NAME', 15],
  ['SWAP TYPE', 15],
  [`BLOCKCHAIN 
PRICE`, 15],
  [`EXCHANGE 
PRICE`, 15],
  [`EXC TOKEN 
VOL`, 15],
  [`EXC TOTAL
USD`, 18],
  [`BLOCKCHAIN
TOKEN VOL`, 18],
  [`BLOCKCHAIN
TOTAL USD`, 18],
  [`TOKEN 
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


