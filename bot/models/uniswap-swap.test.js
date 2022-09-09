const TOKENORDERS = require('./token-orders')
const UniswapTokenInfo = require('./uniswap-swap')
const BigNumber = require('../lib/bignumber');
const EXCHANGES = require('./exchanges');

describe('UniSwap Swap', () => {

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

  const TOKEN = new UniswapTokenInfo.UniSwapSwap(
    'PORNROCKET',
    'BSC',
    new BigNumber(5),
    new BigNumber(10000),
    0.1,
    new TOKENORDERS.TokenOrders(BM_ORDERS),
    null,
      EXCHANGES.Exchanges.BITMART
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
    expect(TOKEN.forwardFeesBuyingWithUSD.toNumber()).toEqual(0.3429355281207134)
    expect(TOKEN.forwardFeesSellingOnExchange.toNumber()).toBe(0.25)
    expect(TOKEN.forwardTotalFees.toNumber()).toBe(0.5929355281207134)
  })

  test('should load bitmart withdraw fees', () => {
    expect(TOKEN.withdrawFeesInTokens).toEqual(6500000)
  })
})
