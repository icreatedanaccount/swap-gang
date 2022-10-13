const BaseOrdersService = require('../base-orders.service')

class KucoinOrdersService extends BaseOrdersService.BaseOrdersService {

  constructor () {
    super()
  }
}

module.exports.KucoinOrdersService = KucoinOrdersService
