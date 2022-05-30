'use strict'
const NodeCache = require('node-cache')
const PartialOrdersService = require('../partial-orders.service')

class MandalaOrdersService extends PartialOrdersService.PartialOrdersService {

  // 5 Minute Cache
  symbolToOrdersCache = new NodeCache({stdTTL: 300, checkperiod: 10})

}

module.exports.MandalaOrdersService = MandalaOrdersService
