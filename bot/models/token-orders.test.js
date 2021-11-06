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
    "sells": [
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
    ]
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

  test('should get profitable sell orders', () => {
    const actual = ORDERS.getProfitableSellOrders(8)
    expect(actual.length).toBe(2)
    expect(actual[0].amount).toBe(1)
    expect(actual[0].count).toBe(1)
    expect(actual[0].price).toBe(8)
    expect(actual[0].total).toBe(2)
    expect(actual[1].amount).toBe(2)
    expect(actual[1].count).toBe(2)
    expect(actual[1].price).toBe(5)
    expect(actual[1].total).toBe(3)
  })

  test('should get profitable buy order volumes', () => {
    let actual = TOKENORDERS.TokenOrders.getProfitableBuyOrdersVolume(6, ORDERS.getProfitableBuyOrders(6))
    expect(actual).toBe(2)
    actual = TOKENORDERS.TokenOrders.getProfitableBuyOrdersVolume(10, ORDERS.getProfitableBuyOrders(10))
    expect(actual).toBe(1)
  })

  test('should get profitable sell order volumes', () => {
    let actual = TOKENORDERS.TokenOrders.getProfitableSellOrdersVolume(8, ORDERS.getProfitableSellOrders(8))
    expect(actual).toBe(3)
    actual = TOKENORDERS.TokenOrders.getProfitableSellOrdersVolume(10, ORDERS.getProfitableSellOrders(10))
    expect(actual).toBe(4)
  })

  test('should get profitable buy order USD volumes', () => {
    const actual = TOKENORDERS.TokenOrders.getProfitableBuyOrdersUSDVolume(6, ORDERS.getProfitableBuyOrders(6))
    expect(actual).toBe(18)
  })

  test('should get profitable sell order USD volumes', () => {
    let actual = TOKENORDERS.TokenOrders.getProfitableBuyOrdersUSDVolume(5, ORDERS.getProfitableBuyOrders(5))
    expect(actual).toBe(28)
    actual = TOKENORDERS.TokenOrders.getProfitableBuyOrdersUSDVolume(8, ORDERS.getProfitableBuyOrders(8))
    expect(actual).toBe(18)
  })
})