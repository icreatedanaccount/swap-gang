const TOKENORDERS = require('./token-orders')
const ExToExSwap = require('./exchange-to-exchange-swap')
const EXCHANGES = require('./exchanges');

describe('ExToEx Swap', () => {

    const BM_ORDERS = {
        "buys": [{
            "amount": "10", "total": "10", "price": "10", "count": "1"
        }, {
            "amount": "5", "total": "15", "price": "5", "count": "2"
        },], "sells": [{
            "amount": "1", "total": "1", "price": "10", "count": "1"
        }, {
            "amount": "1", "total": "2", "price": "8", "count": "1"
        }, {
            "amount": "2", "total": "3", "price": "5", "count": "2"
        },]
    }

    const TOKEN = new ExToExSwap.ExchangeToExchangeSwap(
        'PORNROCKET',
        'BSC',
        0.05,
        new TOKENORDERS.TokenOrders(BM_ORDERS),
        new TOKENORDERS.TokenOrders(BM_ORDERS),
        {},
        {},
        EXCHANGES.Exchanges.BITMART,
        EXCHANGES.Exchanges.MEXC,
        1,
        null,
        2
    )

    test('should have a token symbol', () => {
        expect(TOKEN.symbol).toBe('PORNROCKET_USDT')
    })

    test('should have tax information', () => {
        expect(TOKEN.tax).toBe(0.05)
    })

    test('should print to array', () => {
        expect(TOKEN.toArray()).toBeDefined()
    })
})
