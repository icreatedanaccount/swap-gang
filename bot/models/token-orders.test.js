const TOKENORDERS = require('./token-orders')

describe('Token Orders', () => {

  const BM_RAW_DATA = {
    "buys": [
      {
        "amount": "1",
        "total": "1",
        "price": "10",
        "count": "1"
      },
      {
        "amount": "1",
        "total": "2",
        "price": "8",
        "count": "1"
      },
      {
        "amount": "2",
        "total": "3",
        "price": "5",
        "count": "2"
      },
    ],
    "sells": []
  }
  const ORDERS = new TOKENORDERS.TokenOrders(BM_RAW_DATA)

  test('should get profitable buy orders', () => {
    const actual = ORDERS.getProfitableBuyOrders(6)
    expect(actual.length).toBe(2)
    expect(actual[0].amount).toBe(1)
    expect(actual[0].count).toBe(1)
    expect(actual[0].price).toBe(10)
    expect(actual[0].total).toBe(1)
    expect(actual[1].amount).toBe(1)
    expect(actual[1].count).toBe(1)
    expect(actual[1].price).toBe(8)
    expect(actual[1].total).toBe(2)
  })

  test('should get profitable buy order volumes', () => {
    let actual = ORDERS.getProfitableBuyOrdersVolume(6)
    expect(actual).toBe(2)
    actual = ORDERS.getProfitableBuyOrdersVolume(10)
    expect(actual).toBe(1)
  })

  test('should get profitable buy order USD volumes', () => {
    const actual = ORDERS.getProfitableBuyOrdersUSDVolume(6)
    expect(actual).toBe(18)
  })
})