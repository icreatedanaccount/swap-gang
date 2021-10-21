const {TokenInfo} = require('./token-info')

describe('Token Info', () => {

  test('should have a token symbol', () => {
    const tokenInfo = new TokenInfo('PORNROCKET')
    expect(tokenInfo.symbol).toBe('PORNROCKET')
  })

})