// LIBS
const BigNumber = require('../../../lib/bignumber')
const Web3 = require('web3')
const web3 = new Web3('https://bsc-dataseed1.binance.org:443')
const csv = require('csv-parser')
const fs = require('fs')
const path = require('path')

// ADDRESSES
const PANCAKESWAP_FACTORY_ADDR_V1 = '0xBCfCcbde45cE874adCB698cC183deBcF17952812'
const PANCAKESWAP_FACTORY_ADDR_V2 = '0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73'
const ADDRESS_BNB = '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c'
const ADDRESS_USDT = '0xe9e7cea3dedca5984780bafc599bd69add087d56'

// CSV COLUMNS
const TOKEN_NAME_COLUMN = 'Token Name'
const TAX_COLUMN = 'Tax %'
const CONTRACT_ADDRESS_COLUMN = 'Contract Address'
const DECIMALS_COLUMN = 'Decimals'
const ABI_COLUMN = 'contract ABIS'

class ChainService {
  pancakeswapFactoryAbi = require('../../../abis/PancakeFactoryV2.json')
  pancakeswapPairAbi = require('../../../abis/PancakePair.json')
  pancakeswapFactoryV1 = new web3.eth.Contract(
    this.pancakeswapFactoryAbi,
    PANCAKESWAP_FACTORY_ADDR_V1,
  )
  pancakeswapFactoryV2 = new web3.eth.Contract(
    this.pancakeswapFactoryAbi,
    PANCAKESWAP_FACTORY_ADDR_V2,
  )

  constructor () {
    this.coins = []
    this.symbolAddressMap = new Map()
    this.symbolTaxMap = new Map()
    this.symbolDecimalsMap = new Map()
    this.symbolABIMap = new Map()
    this.symbolContracts = new Map()
  }

  /**
   * Initializes service.
   * Loads data from CSV and callbacks.
   * @param callback
   */
  async init (callback) {
    const dataPath = path.join(__dirname, '..', '..', '..', 'data', '4.CoinABIS.xlsx - BSC Coin ABIs.csv')
    console.log('Loading coin data from: ' + dataPath + ' ...')
    fs.createReadStream(dataPath)
      .pipe(csv())
      .on('data', (data) => !!data[TOKEN_NAME_COLUMN] ? this.coins.push(data) : null)
      .on('end', () => this.populateMappings(this.coins, callback))
  }

  /**
   * Populates mappings from a coins array.
   * @param coins {object[]}
   * @param callback
   */
  async populateMappings (coins, callback) {
    for (const coin of coins) {
      const symbol = coin[TOKEN_NAME_COLUMN]
      this.symbolAddressMap.set(symbol, coin[CONTRACT_ADDRESS_COLUMN])
      this.symbolTaxMap.set(symbol, coin[TAX_COLUMN])

      try {
        this.symbolABIMap.set(symbol, JSON.parse(coin[ABI_COLUMN]))

        const contractPairsA = []
        const contractPairsB = []

        contractPairsA.push(
          await this.getContractPair(this.pancakeswapFactoryV2, this.getAddress(symbol),
            ADDRESS_BNB)
        )

        contractPairsB.push(
          await this.getContractPair(this.pancakeswapFactoryV2, ADDRESS_BNB,
            ADDRESS_USDT)
        )

        this.symbolContracts.set(symbol, {
          contractPairsA,
          contractPairsB
        })
      } catch (e) {
        console.log('Could not parse ABI for: ' + symbol)
      }

      const tokenContract = new web3.eth.Contract(
        this.getABI(symbol),
        this.getAddress(symbol),
      )

      this.symbolDecimalsMap.set(symbol,
        !!coin[DECIMALS_COLUMN] ?
          coin[DECIMALS_COLUMN] : tokenContract.methods && typeof tokenContract.methods.decimals === 'function' ?
          await tokenContract.methods.decimals().call() : 0
      )
    }
    console.log(`Successfully loaded data from ${coins.length} coins`)
    callback.bind(this)();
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
   * Gets a coin ABI using its symbol.
   * @param symbol
   * @return {JSON}
   */
  getABI (symbol) {
    return this.symbolABIMap.get(symbol)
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
   * Gets the latest price from chain.
   * @param symbol {string}
   * @return {Promise<void>}
   */
  getLatestPrice = async function (symbol) {
    if (!this.symbolContracts.has(symbol)) {
      return null
    }
    const reservesResultsA = await this.batchCalls(
      this.symbolContracts.get(symbol).contractPairsA.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    )

    const reservesResultsB = await this.batchCalls(
      this.symbolContracts.get(symbol).contractPairsB.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    )

    const pairPriceA = this.getAveragedPriceFromReserves(reservesResultsA)
    const pairPriceB = this.getAveragedPriceFromReserves(reservesResultsB)

    // Multiply pair A by pair B to get the USD value
    let price = pairPriceA.multipliedBy(pairPriceB)

    // number is still a whole number, apply the proper decimal places from the contract
    return price.dividedBy(Math.pow(10, this.symbolDecimals.get(symbol)))
  }
}

module.exports.ChainService = ChainService
