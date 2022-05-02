// From https://www.xt.com/exchange-user/api/web/1_0_0/getRate\
let rates = require('./rates.json').data['coinRate']
rates = new Map(rates
  .filter(coin => !!coin['coinName'] && !!coin['payOutEveryRate'])
  .map(coin => [coin['coinName'], coin['payOutEveryRate']]))


module.exports.xtFees = rates