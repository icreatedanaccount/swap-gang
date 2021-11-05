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
    "sells": []
  }

  const TOKEN = new TokenInfo(
    'PORNROCKET_USDT',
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
    expect(TOKEN.symbol).toBe('PORNROCKET_USDT')
  })

  test('should have tax information', () => {
    expect(TOKEN.tax).toBe(0.1)
    expect(TOKEN.afterTaxRate).toBe(0.9)
    expect(TOKEN.inverseAfterTaxRate).toBe(1/0.9)
  })

  test('should have swap ratio', () => {
    expect(TOKEN.forwardSwapRatio).toBe(1.412894377)
  })

  test('should print to array', () => {
    expect(TOKEN.toArray()).toBeDefined()
  })

  test('should weight in fees into profit calculations', () => {
    expect(TOKEN.forwardFeesBuyingWithUSD.toNumber()).toEqual(0.342935528120713375)
    expect(TOKEN.forwardFeesSellingOnExchange.toNumber()).toBe(0.25)
    expect(TOKEN.forwardTotalFees.toNumber()).toBe(0.5929355281207134)
  })

  test('should load bitmart withdraw fees', () => {
    expect(TOKEN.bitmartWithdrawFeesInTokens).toEqual(6500000)
  })
})