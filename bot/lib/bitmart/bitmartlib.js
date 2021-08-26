const {BitmartRestApi} = require('bitmart-api');
const client = new BitmartRestApi();

class BitMartPrice {

  constructor() {
    this.init();
  }

  init = async function() {
    this.time = await client.getTime();
  };

  getLatestPrice = async function(symbol) {
    return client.getTicker(symbol);
  };
}

module.exports.BitMartPrice = BitMartPrice;
