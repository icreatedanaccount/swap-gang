const {BitmartRestApi} = require('bitmart-api');
const client = new BitmartRestApi();

class BitMartPrice {

  getTicker = async function(symbol) {
    return client.getTicker(symbol);
  };

  getOrderBook = async function(symbol, precision=null) {
    return client.getOrderBook(symbol, precision);
  };
}

module.exports.BitMartPrice = BitMartPrice;
