const TOKENORDERS = require('./token-orders')
const {TokenInfo} = require('./token-info')
const BigNumber = require('../lib/bignumber');

describe('Token Info', () => {

  const BM_ORDERS = {
    "buys": [
      {
        "amount": "10",
        "total": "10",
        "price": "10",
        "count": "1"
      },
      {
        "amount": "5",
        "total": "15",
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

  const TOKEN = new TokenInfo(
    'PORNROCKET',
    new BigNumber(5),
    new BigNumber(6),
    new BigNumber(6),
    0.1,
    2,
    new TOKENORDERS.TokenOrders(BM_ORDERS),
    null
  )

  test('should have a token symbol', () => {
    expect(TOKEN.symbol).toBe('PORNROCKET_USDT')
  })

  test('should have tax information', () => {
    expect(TOKEN.tax).toBe(0.1)
    expect(TOKEN.afterTaxRate).toBe(0.9)
    expect(TOKEN.inverseAfterTaxRate).toBe(1/0.9)
  })

  test('should have swap ratio', () => {
    expect(TOKEN.forwardSwapRatio).toBe(1.271604938)
  })

  test('should print to array', () => {
    expect(TOKEN.toArray()).toBeDefined()
  })

  test('should weight in fees into profit calculations', () => {
    expect(TOKEN.forwardFeesBuyingWithUSD.toNumber()).toEqual(0.308641975308642)
    expect(TOKEN.forwardFeesSellingOnExchange.toNumber()).toBe(0.25)
    expect(TOKEN.forwardTotalFees.toNumber()).toBe(0.558641975308642)
  })

  test('should load bitmart withdraw fees', () => {
    expect(TOKEN.bitmartWithdrawFeesInTokens).toEqual(6500000)
  })
})