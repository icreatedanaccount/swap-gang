const FEES = require('./fees')

describe('Fees', () => {

  const fees = FEES.fees

  test('should get fees for BTC', () => {
    const actual = fees.get('BTC')
    expect(actual).toBe(0.0005)
  })


  test('should get fees for 100X', () => {
    const actual = fees.get('100X')
    expect(actual).toBe(80000000)
  })
})