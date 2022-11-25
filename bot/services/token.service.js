// LIBS
const EXCHANGES = require('../models/exchanges')
const BigNumber = require('../lib/bignumber')
const Web3 = require('web3')
const web3 = new Web3('https://rpc.ankr.com/bsc/a8bf32ffd3b40137099b6233b46b9d00077bbe59e42fe1b019cbdafcd244dbaa')
const csv = require('csv-parser')
const fs = require('fs')
const path = require('path')
const TokenConfiguration = require('../models/token-configuration')
const APPROVED_TOKENS_COLUMNS = require('../models/approved-tokens-data-columns')
const LPS = require('../models/lp')
const ExchangesService = require('./exchanges.service')
const GoogleSpreadSheet = require('google-spreadsheet')

const serviceAccountCredentials = require('../../secrets/google-credentials')

// ADDRESSES
const PANCAKESWAP_FACTORY_ADDR_V2 = '0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73'
const ADDRESS_BNB = '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c'
const ADDRESS_BUSD = '0xe9e7CEA3DedcA5984780Bafc599bD69ADd087D56'
const ADDRESS_USDT = '0x524bc91dc82d6b90ef29f76a3ecaabafffd490bc'

// DECIMALS
const USDT_DECIMALS = 6
const BUSD_DECIMALS = 18
const BNB_DECIMALS = 18

// CONFIG
// TODO MOVE THIS TO .ENV?
const disableReverseOnExchanges = new Map([['TCT', [EXCHANGES.Exchanges.HOTBIT]]])

// TEST FILES
const dataPath = 'data'
const coinDataTestFile = 'coinDataTest.csv'
const matrixAndFeesFile = 'matrixAndFeesTest.csv'

class TokenService {

  static YES = 'YES'
  static NO = 'NO'
  static BEP20 = 'BEP-20'

  pancakeswapFactoryAbi = require('../abis/PancakeFactoryV2.json')
  pancakeswapPairAbi = require('../abis/PancakePair.json')
  pancakeswapFactoryV2 = new web3.eth.Contract(
    this.pancakeswapFactoryAbi,
    PANCAKESWAP_FACTORY_ADDR_V2,
  )

  constructor (sheetId) {
    this.sheetId = sheetId
    this.coins = []
    this.symbolAddressMap = new Map()
    this.symbolTaxMap = new Map()
    this.symbolBlockMap = new Map()
    this.symbolDecimalsMap = new Map()
    this.symbolContractDecimalsMap = new Map()
    this.symbolABIMap = new Map()
    this.symbolLpMap = new Map()
    this.symbolContracts = new Map()
    this.symbolExchanges = new Map()
  }

  /**
   * Initializes service.
   * Loads data from CSV and callbacks.
   * @param callback
   */
  async init (callback) {
    if (this.sheetId != null && serviceAccountCredentials) {
      await this.loadGoogleSheetData(callback)
    }
    else {
      console.log('No Google Sheet ID specified. Proceeding with local data file...')
      this.loadLocalCsv(callback)
    }
  }

  /**
   * Loads data from Google Sheet.
   * @param callback
   * @return {Promise<void>}
   */
  async loadGoogleSheetData (callback) {
    console.log('Downloading data from Google Sheets...')
    const doc = new GoogleSpreadSheet.GoogleSpreadsheet(this.sheetId)
    await doc.useServiceAccountAuth(serviceAccountCredentials)
    await doc.loadInfo()
    await this.parseExchangeMatrixAndTakerFees(doc)
    await this.parseApprovedTokens(doc, callback)
  }

  /**
   * Parses approved tokens. This list is quite large in size as it contains all coins ABIs in JSON format.
   * @param doc
   * @param callback
   * @return {Promise<void>}
   */
  async parseApprovedTokens (doc, callback) {
    const approvedTokensSheet = doc.sheetsByIndex[1]
    let tokenRows = await approvedTokensSheet.getRows()
    console.log('Successfully downloaded "' + doc.title + '" (' + tokenRows.length + ' rows)')
    this.coins = tokenRows.filter(row =>
      !!row[APPROVED_TOKENS_COLUMNS.SYMBOL_COLUMN] &&
      row[APPROVED_TOKENS_COLUMNS.IS_DISABLED_COLUMN] === TokenService.NO)
    this.populateMappings(this.coins, callback)
  }

  /**
   * Parses the exchange matrix and taker fee information.
   * @param doc
   * @return {Promise<void>}
   */
  async parseExchangeMatrixAndTakerFees (doc) {
    console.log('Parsing move times matrix and taker fees...')
    const matrixMoveTimesSheet = doc.sheetsByTitle['Matrix And Fees']
    let moveTimesAndTakerFeesRows = await matrixMoveTimesSheet.getRows()
    moveTimesAndTakerFeesRows.forEach(row => ExchangesService.ExchangesService.setMoveTimesTakerFeesAndRouter(row))
    console.log(`Successfully parsed matrix and taker fees.`)
  }

  /**
   * Loads data from local CSV.
   * @param callback
   */
  loadLocalCsv (callback) {
    console.log('Parsing move times matrix and taker fees...')
    const matrixAndFeesPath = path.join(__dirname, '..', dataPath, matrixAndFeesFile)
    fs.createReadStream(matrixAndFeesPath)
      .pipe(csv())
      .on('data', (data) => {
        ExchangesService.ExchangesService.setMoveTimesTakerFeesAndRouter(data)
      })
      .on('end', () => console.log(`Successfully parsed matrix and taker fees.`)
      )
    const coinDataPath = path.join(__dirname, '..', dataPath, coinDataTestFile)
    console.log('Loading coin data from: ' + coinDataPath + '...')
    fs.createReadStream(coinDataPath)
      .pipe(csv())
      .on('data', (data) => {
        if (!!data[APPROVED_TOKENS_COLUMNS.SYMBOL_COLUMN] &&
          data[APPROVED_TOKENS_COLUMNS.IS_DISABLED_COLUMN] === TokenService.NO) {
          this.coins.push(data)
        }
      })
      .on('end', () => this.populateMappings(this.coins, callback))
  }

  /**
   * Populates mappings from a coins array.
   * @param coins {object[]}
   * @param callback
   */
  async populateMappings (coins, callback) {
    console.log('Beginning token data parsing (should take a minute)...')
    ExchangesService.ExchangesService.init(coins)
    for (const coin of coins) {
      const symbol = coin[APPROVED_TOKENS_COLUMNS.SYMBOL_COLUMN]
      const blockchain = coin[APPROVED_TOKENS_COLUMNS.BLOCKCHAIN_COLUMN]
      this.symbolBlockMap.set(symbol, blockchain)
      this.symbolAddressMap.set(symbol, coin[APPROVED_TOKENS_COLUMNS.CONTRACT_ADDRESS_COLUMN])
      this.symbolTaxMap.set(symbol, Number(coin[APPROVED_TOKENS_COLUMNS.TAX_COLUMN]))
      this.symbolLpMap.set(symbol, coin[APPROVED_TOKENS_COLUMNS.LP_COLUMN])
      await this.initializeBEP20Info(blockchain, symbol, coin)
      this.populateCoinExchanges(coin, symbol)
    }
    this.printTokenLoadStatistics()
    callback.bind(this)()
  }

  /**
   * Initializes BEP-20 related information such as ABI and contracts.
   * @param blockchain
   * @param symbol
   * @param coin
   * @return {Promise<void>}
   */
  async initializeBEP20Info (blockchain, symbol, coin) {
    if (blockchain === TokenService.BEP20) {
      try {
        this.symbolABIMap.set(symbol, JSON.parse(coin[APPROVED_TOKENS_COLUMNS.ABI_COLUMN]))

        const contractPairsA = []
        const contractPairsB = []
        await this.createContracts(symbol, contractPairsA, contractPairsB)

        this.symbolContracts.set(symbol, {
          contractPairsA,
          contractPairsB
        })
      } catch (e) {
        console.log('Could not parse ABI for: ' + symbol)
        // console.error(e)
      }

      try {
        const tokenContract = new web3.eth.Contract(
          this.getABI(symbol),
          this.getAddress(symbol),
        )
        const contractDecimals = tokenContract.methods && typeof tokenContract.methods.decimals === 'function' ?
          await tokenContract.methods.decimals().call() : 0

        this.symbolDecimalsMap.set(symbol,
          !!coin[APPROVED_TOKENS_COLUMNS.DECIMALS_COLUMN] ?
            coin[APPROVED_TOKENS_COLUMNS.DECIMALS_COLUMN] : contractDecimals
        )
        this.symbolContractDecimalsMap.set(symbol, contractDecimals)
        // Displays all decimals
        // console.log(symbol + ' ' + contractDecimals)
      }
      catch (e) {
        console.log('Could not create token contract for: ' + symbol)
        // console.error(e)
      }
    }
  }

  /**
   * Prints general statistics about loaded tokens.
   */
  printTokenLoadStatistics () {
    console.log(`Successfully loaded data from ${this.symbolContractDecimalsMap.size} coins`)
    console.log(`---`)
    const tokenAmountPerExchange = new Map()
    for (const [key, value] of this.symbolExchanges.entries()) {
      value.forEach(exchange => {
        let tokenAmountForExchange = tokenAmountPerExchange.get(exchange)
        tokenAmountPerExchange.set(exchange, !!tokenAmountForExchange ? tokenAmountForExchange + 1 : 1)
      })
    }

    for (const [key, value] of tokenAmountPerExchange.entries()) {
      console.log(`${value} ${key} tokens`)
    }
    console.log(`---`)
  }

  /**
   * Creates contracts depending on the symbol's LP.
   * @param symbol
   * @param contractPairsA
   * @param contractPairsB
   * @return {Promise<void>}
   */
  async createContracts (symbol, contractPairsA, contractPairsB) {
    if (this.symbolLpMap.get(symbol) === LPS.Lp.BUSD) {
      contractPairsA.push(
        await this.getContractPair(this.pancakeswapFactoryV2, this.getAddress(symbol),
          ADDRESS_BUSD)
      )
    }
    if (this.symbolLpMap.get(symbol) === LPS.Lp.USDT) {
      contractPairsA.push(
        await this.getContractPair(this.pancakeswapFactoryV2, this.getAddress(symbol),
          ADDRESS_USDT)
      )
    }
    else {
      contractPairsA.push(
        await this.getContractPair(this.pancakeswapFactoryV2, this.getAddress(symbol),
          ADDRESS_BNB)
      )

      contractPairsB.push(
        await this.getContractPair(this.pancakeswapFactoryV2, ADDRESS_BNB,
          ADDRESS_BUSD)
      )
    }
  }

  /**
   * Gets an array of all {TokenConfiguration} loaded from CSV.
   * P.S. init() should be called first before calling this function to get data.
   * @return {TokenConfiguration}[]
   */
  getTokenConfigurations () {
    return this.getSymbols().map(symbol => new TokenConfiguration.TokenConfiguration(
      symbol,
      this.getBlockchain(symbol),
      this.getTax(symbol),
      this.getDecimals(symbol),
      this.getAddress(symbol),
      this.getABI(symbol),
      this.getContracts(symbol),
      this.getExchanges(symbol),
      disableReverseOnExchanges.get(symbol)
      )
    )
  }

  /**
   * Populates the symbolExchanges map.
   * @param coin
   * @param symbol
   */
  populateCoinExchanges (coin, symbol) {
    const exchanges = []
    if (coin[APPROVED_TOKENS_COLUMNS.IS_BITGET_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.BITGET)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_BITMART_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.BITMART)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_BITRUE_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.BITRUE)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_BKEX_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.BKEX)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_COINEX_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.COINEX)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_CRYPTOCOM_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.CRYPTOCOM)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_DIGIFINEX_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.DIGIFINEX)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_GATIO_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.GATEIO)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_HITBTC_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.HITBTC)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_HOTBIT_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.HOTBIT)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_KRAKEN_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.KRAKEN)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_KUCOIN_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.KUCOIN)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_LATOKEN_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.LATOKEN)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_LBANK_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.LBANK)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_MEXC_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.MEXC)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_MANDALA_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.MANDALA)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_WHITEBIT_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.WHITEBIT)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_XT_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.XT)
    }
    if (coin[APPROVED_TOKENS_COLUMNS.IS_ZB_EXCHANGE_COLUMN] === TokenService.YES) {
      exchanges.push(EXCHANGES.Exchanges.ZB)
    }
    this.symbolExchanges.set(symbol, exchanges)
  }

  /**
   * Gets a coin address using its symbol.
   * @param symbol
   * @return {string}
   */
  getAddress (symbol) {
    return this.symbolAddressMap.get(symbol)
  }

  /**
   * Gets a coin decimals using its symbol.
   * @param symbol
   * @return {number}
   */
  getDecimals (symbol) {
    return this.symbolDecimalsMap.get(symbol)
  }

  /**
   * Gets a coin exchanges using its symbol.
   * @param symbol
   * @return {number}
   */
  getExchanges (symbol) {
    return this.symbolExchanges.get(symbol)
  }

  /**
   * Gets a coin ABI using its symbol.
   * @param symbol
   * @return {JSON}
   */
  getABI (symbol) {
    return this.symbolABIMap.get(symbol)
  }

  /**
   * Gets a coin contracts using its symbol.
   * @param symbol
   * @return {JSON}
   */
  getContracts (symbol) {
    return this.symbolContracts.get(symbol)
  }

  /**
   * Gets a coin tax using its symbol.
   * @param symbol
   * @return {JSON}
   */
  getTax (symbol) {
    return this.symbolTaxMap.get(symbol)
  }

  /**
   * Gets a coin's blockchain using its symbol.
   * @param symbol
   * @return {string}
   */
  getBlockchain (symbol) {
    return this.symbolBlockMap.get(symbol)
  }

  /**
   * Returns all symbols.
   * @return {string[]}
   */
  getSymbols () {
    return Array.from(this.symbolAddressMap.keys())
  }

  getContractPair = async function (factory, address0, address1) {
    const pairAddress = await factory.methods.getPair(address0, address1).call()

    const contract = new web3.eth.Contract(this.pancakeswapPairAbi,
      pairAddress)
    const token0 = await contract.methods.token0().call()
    contract.addressOrderReversed = token0.toLowerCase() !==
      address0.toLowerCase()
    return contract
  }

  // Price is reserve1/reserve0. However, sometimes we want to take the average of all of the pairs in the
  // event there are multiple liquidity pools. This helps in those cases.
  getAveragedPriceFromReserves = function (callContractAndResultList) {
    const reserve0 = callContractAndResultList.reduce(
      (a, b) => a.plus(new BigNumber(
        b.result[b.contract.addressOrderReversed ? '1' : '0'])),
      new BigNumber(0),
    )
    const reserve1 = callContractAndResultList.reduce(
      (a, b) => a.plus(new BigNumber(
        b.result[b.contract.addressOrderReversed ? '0' : '1'])),
      new BigNumber(0),
    )
    return reserve1.dividedBy(reserve0)
  }

  /**
   * Gets reserves for a contract.
   * @param callContractAndResultList
   * @return {*[]}
   */
  getReserves (callContractAndResultList) {
    const reserve0 = callContractAndResultList.reduce(
      (a, b) => a.plus(new BigNumber(
        b.result[b.contract.addressOrderReversed ? '1' : '0'])),
      new BigNumber(0),
    )
    const reserve1 = callContractAndResultList.reduce(
      (a, b) => a.plus(new BigNumber(
        b.result[b.contract.addressOrderReversed ? '0' : '1'])),
      new BigNumber(0),
    )
    return [reserve0, reserve1]
  }

  // web3.eth.BatchRequest allows us to batch requests, but each of the requests
  // have their own callback and return individually. It makes it a little hard to manage like this.
  // This is just a Promise that returns the entire result once they've all completed.
  batchCalls = function (callAndContractList) {
    return new Promise((resolve, reject) => {
      let operations = callAndContractList.map((c) => ({
        call: c.call,
        contract: c.contract,
        completed: false,
        result: null,
      }))

      const callback = function (callAndContract, error, response) {
        if (error) {
          reject(error)
        }

        const currentOperation = operations.find(
          (c) => c.call === callAndContract.call)
        currentOperation.completed = true
        currentOperation.result = response

        if (operations.every((o) => o.completed)) {
          resolve(operations)
        }
      }

      let batch = new web3.eth.BatchRequest()
      callAndContractList.forEach((cc) => {
        batch.add(cc.call.call.request((e, r) => callback(cc, e, r)))
      })

      batch.execute()
    })
  }

  /**
   * Gets the LP reserve.
   * @param symbol
   * @return {Promise<BigNumber>}
   */
  async getLPReserve (symbol) {
    const reservesResultsA = await this.batchCalls(
      this.symbolContracts.get(symbol).contractPairsA.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    )

    return this.getReserves(reservesResultsA)[1]
  }

  /**
   * Gets the latest LP Token (BUSD/BNB/USDT) price.
   * @param symbol
   * @return {Promise<BigNumber>}
   */
  async getLatestLPTokenPrice (symbol) {
    const reservesResultsB = await this.batchCalls(
      this.symbolContracts.get(symbol).contractPairsB.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    )
    return this.getAveragedPriceFromReserves(reservesResultsB)
  }

  /**
   * Gets the latest pancake liquidity.
   * @param symbol
   * @return {Promise<BigNumber>}
   */
  async getPancakeLiquidity (symbol) {
    let reserve
    try {
      reserve = await this.getLPReserve(symbol)
    } catch {}
    if (reserve != null) {
      if (this.symbolLpMap.get(symbol) === LPS.Lp.USDT) {
        return reserve.dividedBy(Math.pow(10, USDT_DECIMALS))
      }
      else if (this.symbolLpMap.get(symbol) === LPS.Lp.BUSD) {
        return reserve.dividedBy(Math.pow(10, BUSD_DECIMALS))
      }
      else {
        const bnbPrice = await this.getLatestLPTokenPrice(symbol)
        return reserve.dividedBy(Math.pow(10, BNB_DECIMALS)).multipliedBy(bnbPrice)
      }
    }
  }

  /**
   * Gets the latest price from chain.
   * @param symbol {string}
   * @return {Promise<void>}
   */
  async getLatestPrice (symbol) {
    if (!this.symbolContracts.has(symbol)) {
      return null
    }
    const reservesResultsA = await this.batchCalls(
      this.symbolContracts.get(symbol).contractPairsA.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    )
    const pairPriceA = this.getAveragedPriceFromReserves(reservesResultsA)

    if (this.symbolLpMap.get(symbol) === LPS.Lp.USDT) {
      return pairPriceA.dividedBy(Math.pow(10, USDT_DECIMALS) / Math.pow(10, this.getDecimals(symbol)))
    }

    else if (this.symbolLpMap.get(symbol) === LPS.Lp.BUSD) {
      return pairPriceA.dividedBy(Math.pow(10, BUSD_DECIMALS) / Math.pow(10, this.getDecimals(symbol)))
    }
    else {
      const reservesResultsB = await this.batchCalls(
        this.symbolContracts.get(symbol).contractPairsB.map(
          (cp) => ({call: cp.methods.getReserves(), contract: cp})),
      )

      const pairPriceB = this.getAveragedPriceFromReserves(reservesResultsB)

      // Multiply pair A by pair B to get the USD value
      let price = pairPriceA.multipliedBy(pairPriceB)

      // number is still a whole number, apply the proper decimal places from the contract
      return price.dividedBy(Math.pow(10, this.getDecimals(symbol)))
    }
  }
}

module.exports.TokenService = TokenService
