// LIBS
const EXCHANGES = require('../../models/exchanges')
const BigNumber = require('../bignumber')
const csv = require('csv-parser')
const fs = require('fs')
const path = require('path')
const TokenConfiguration = require('../../models/token-configuration')

// ADDRESSES
const PANCAKESWAP_FACTORY_ADDR_V2 = '0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73'
const ADDRESS_BNB = '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c'
const ADDRESS_USDT = '0xe9e7cea3dedca5984780bafc599bd69add087d56'

// CSV COLUMNS
const TOKEN_NAME_COLUMN = 'Token Name'
const TAX_COLUMN = 'Tax %'
const BLOCKCHAIN_COLUMN = 'Block Chain'
const CONTRACT_ADDRESS_COLUMN = 'Contract Address'
const DECIMALS_COLUMN = 'Decimals'
const ABI_COLUMN = 'contract ABIS'
const IS_REMOVED_COLUMN = 'Removed'
const IS_BITMART_EXCHANGE_COLUMN = 'Bitmart Exchange'
const IS_HOTBIT_EXCHANGE_COLUMN = 'Hotbit Exchange'
const IS_LATOKEN_EXCHANGE_COLUMN = 'Latoken Exchange'

// CONFIG
// TODO MOVE THIS TO .ENV?
const disableReverseOnExchanges = new Map([['TCT', [EXCHANGES.Exchanges.HOTBIT]]])

class ChainService {
  constructor () {
    this.coins = []
    this.symbolAddressMap = new Map()
    this.symbolTaxMap = new Map()
    this.symbolBlockMap = new Map()
    this.symbolDecimalsMap = new Map()
    this.symbolContractDecimalsMap = new Map()
    this.symbolABIMap = new Map()
    this.symbolContracts = new Map()
    this.symbolExchanges = new Map()
    this.web3Map = new Map()
    this.pancakeSwapFactoryMap = new Map()
  }

  /**
   * Initializes service.
   * Loads data from CSV and callbacks.
   * @param callback
   */
  async init (callback) {
    const dataPath = path.join(__dirname, '..', '..', 'data', '4.CoinABIS.xlsx - BSC Coin ABIs.csv')
    console.log('Loading coin data from: ' + dataPath + ' ...')
    fs.createReadStream(dataPath)
      .pipe(csv())
      .on('data', (data) => {
        if (!!data[TOKEN_NAME_COLUMN] && data[IS_REMOVED_COLUMN] === 'NO') {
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
    for (const coin of coins) {
      const Web3 = require('web3')
      const symbol = coin[TOKEN_NAME_COLUMN]
      const blockchain = coin[BLOCKCHAIN_COLUMN]
      this.symbolBlockMap.set(symbol, blockchain)
      this.symbolAddressMap.set(symbol, coin[CONTRACT_ADDRESS_COLUMN])
      this.symbolTaxMap.set(symbol, Number(coin[TAX_COLUMN]))
      this.web3Map.set(symbol, new Web3('https://bsc-dataseed1.binance.org:443'))
      this.pancakeSwapFactoryMap.set(symbol, new (this.web3Map.get(symbol)).eth.Contract(
        require('../../abis/PancakeFactoryV2.json'),
        PANCAKESWAP_FACTORY_ADDR_V2,
      ))

      try {
        this.symbolABIMap.set(symbol, JSON.parse(coin[ABI_COLUMN]))

        const contractPairsA = []
        const contractPairsB = []

        contractPairsA.push(
          await this.getContractPair(this.web3Map.get(symbol), this.pancakeSwapFactoryMap.get(symbol), this.getAddress(symbol),
            ADDRESS_BNB)
        )

        contractPairsB.push(
          await this.getContractPair(this.web3Map.get(symbol), this.pancakeSwapFactoryMap.get(symbol), ADDRESS_BNB,
            ADDRESS_USDT)
        )

        this.symbolContracts.set(symbol, {
          contractPairsA,
          contractPairsB
        })
      } catch (e) {
        console.log('Could not parse ABI for: ' + symbol)
      }

      const tokenContract = new (this.web3Map.get(symbol)).eth.Contract(
        this.getABI(symbol),
        this.getAddress(symbol),
      )

      const contractDecimals = tokenContract.methods && typeof tokenContract.methods.decimals === 'function' ?
        await tokenContract.methods.decimals().call() : 0

      this.symbolDecimalsMap.set(symbol,
        !!coin[DECIMALS_COLUMN] ?
          coin[DECIMALS_COLUMN] : contractDecimals
      )
      this.symbolContractDecimalsMap.set(symbol, contractDecimals)

      this.populateCoinExchanges(coin, symbol)
    }
    console.log(`Successfully loaded data from ${coins.length} coins`)
    callback.bind(this)()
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
    if (coin[IS_BITMART_EXCHANGE_COLUMN] === 'YES') {
      exchanges.push(EXCHANGES.Exchanges.BITMART)
    }
    if (coin[IS_HOTBIT_EXCHANGE_COLUMN] === 'YES') {
      exchanges.push(EXCHANGES.Exchanges.HOTBIT)
    }
    if (coin[IS_LATOKEN_EXCHANGE_COLUMN] === 'YES') {
      exchanges.push(EXCHANGES.Exchanges.LATOKEN)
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

  getContractPair = async function (web3, factory, address0, address1) {
    const pairAddress = await factory.methods.getPair(address0, address1).call()

    const contract = new web3.eth.Contract(require('../../abis/PancakePair.json'),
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
  batchCalls = function (web3, callAndContractList) {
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
   * Gets the reserve of BNB.
   * @param symbol
   * @return {Promise<BigNumber>}
   */
  async getReserveBNB (symbol) {
    const reservesResultsA = await this.batchCalls(this.web3Map.get(symbol),
      this.symbolContracts.get(symbol).contractPairsA.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    )

    // BNB decimals (18)
    return this.getReserves(reservesResultsA)[1].dividedBy(Math.pow(10, 18))
  }

  /**
   * Gets the latest BNB price.
   * @param symbol
   * @return {Promise<BigNumber>}
   */
  async getLatestBNBPrice (symbol) {
    const reservesResultsB = await this.batchCalls(
      this.web3Map.get(symbol),
      this.symbolContracts.get(symbol).contractPairsB.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    )
    return this.getAveragedPriceFromReserves(reservesResultsB)
  }

  /**
   * Gets the latest pancake BNB liquidity.
   * @param symbol
   * @return {Promise<BigNumber>}
   */
  async getPancakeBNBLiquidity (symbol) {
    const reserve = await this.getReserveBNB(symbol)
    const bnbPrice = await this.getLatestBNBPrice(symbol)
    return reserve.multipliedBy(bnbPrice)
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
      this.web3Map.get(symbol),
      this.symbolContracts.get(symbol).contractPairsA.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    )

    const reservesResultsB = await this.batchCalls(
      this.web3Map.get(symbol),
      this.symbolContracts.get(symbol).contractPairsB.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    )

    const pairPriceA = this.getAveragedPriceFromReserves(reservesResultsA)
    const pairPriceB = this.getAveragedPriceFromReserves(reservesResultsB)

    // Multiply pair A by pair B to get the USD value
    let price = pairPriceA.multipliedBy(pairPriceB)

    // number is still a whole number, apply the proper decimal places from the contract
    return price.dividedBy(Math.pow(10, this.getDecimals(symbol)))
  }
}

module.exports.ChainService = ChainService
