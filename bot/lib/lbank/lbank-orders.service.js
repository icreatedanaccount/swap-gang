const BaseOrdersService = require('../base-orders.service')

class LBankOrdersService extends BaseOrdersService.BaseOrdersService {

  constructor () {
    super()
  }
}

module.exports.LBankOrdersService = LBankOrdersService
