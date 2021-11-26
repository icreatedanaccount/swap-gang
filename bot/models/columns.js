const COLUMN_MAP = new Map([
  ['Token', 20],
  [`Pancake 
Price`, 15],
  [`Exchange 
Price`, 15],
  [`Bitmart 
Bid Volume`, 15],
  [`Forward Bitmart 
USD Volume`, 18],
  [`Tokens Bought 
On Pancake`, 18],
  [`For. Pancake 
USD Value`, 18],
  [`Forward 
Fees`, 15],
  [`Forward 
Profit`, 15],
  [`Forward 
P.R.`, 15],
  [`Reverse 
Profit`, 10],
  [`Reverse 
P.R.`, 12],
]);

const COLUMN_NAMES = Array.from(COLUMN_MAP.keys())
const COLUMN_WIDTHS = Array.from(COLUMN_MAP.values())

module.exports.COLUMN_MAP = COLUMN_MAP
module.exports.COLUMN_NAMES = COLUMN_NAMES
module.exports.COLUMN_SIZES = COLUMN_WIDTHS


