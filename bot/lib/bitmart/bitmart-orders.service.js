'use strict';

const BaseOrdersService = require('../base-orders.service')

class BitmartOrdersService extends BaseOrdersService.BaseOrdersService {

  constructor () {
    super()
  }
}

module.exports.BitmartOrdersService = BitmartOrdersService
