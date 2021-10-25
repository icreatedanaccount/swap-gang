const TOKENORDERS = require('./token-orders')
const {TokenInfo} = require('./token-info')
const BigNumber = require('../lib/bignumber');

describe('Token Info', () => {

  const BM_ORDERS = {
    "buys": [
      {
        "amount": "161407766",
        "total": "161407766.00",
        "price": "10",
        "count": "1"
      },
      {
        "amount": "1504413107.000000000000000000000000000000",
        "total": "1665820873.00",
        "price": "5",
        "count": "2"
      },
    ],
    "sells": []
  }

  const TOKEN = new TokenInfo(
    'PORNROCKET',
    new BigNumber(5),
    new BigNumber(6),
    new BigNumber(6),
    0.1,
    0,
    new BigNumber(250),
    3,
    new TOKENORDERS.TokenOrders(BM_ORDERS)
  )

  test('should have a token symbol', () => {
    expect(TOKEN.symbol).toBe('PORNROCKET')
  })

  test('should have tax information', () => {
    expect(TOKEN.tax).toBe(0.1)
    expect(TOKEN.afterTaxRate).toBe(0.9)
    expect(TOKEN.inverseAfterTaxRate).toBe(1/0.9)
  })

  test('should have swap ratio', () => {
    expect(TOKEN.swapRatio).toBe(1.412894377)
  })

  test('should print to array', () => {
    expect(TOKEN.toArray()).toBeDefined()
  })
})