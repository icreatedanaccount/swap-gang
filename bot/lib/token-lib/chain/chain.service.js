const PANCAKESWAP_FACTORY_ADDR_V1 = '0xBCfCcbde45cE874adCB698cC183deBcF17952812';
const PANCAKESWAP_FACTORY_ADDR_V2 = '0xcA143Ce32Fe78f1f7019d7d551a6402fC5350c73';
const ADDRESS_BNB = '0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c';
const ADDRESS_USDT = '0xe9e7cea3dedca5984780bafc599bd69add087d56';
const BigNumber = require('../bignumber');
const Web3 = require('web3');
const web3 = new Web3('https://bsc-dataseed1.binance.org:443');
const CoinService = require('../../coin.service')
// TODO LOCAL IMPORT FOR ABIS AT GETPRICE TIME
const abi = require('../../abis/sfm.json');
// TODO Handle in a Map
const tokenContract = new web3.eth.Contract(
  abi,
  ADDRESS_COIN,
);


class ChainService {
  pancakeswapFactoryAbi = require('../../abis/PancakeFactoryV2.json');
  pancakeswapPairAbi = require('../../abis/PancakePair.json');
  pancakeswapFactoryV1 = new web3.eth.Contract(
    this.pancakeswapFactoryAbi,
    PANCAKESWAP_FACTORY_ADDR_V1,
  );
  pancakeswapFactoryV2 = new web3.eth.Contract(
    this.pancakeswapFactoryAbi,
    PANCAKESWAP_FACTORY_ADDR_V2,
  );

  constructor() {
    this.init();
  }

  init = async function() {
    this.coinService = new CoinService.CoinService()
    this.symbolContracts = new Map()
    const symbols = this.coinService.getSymbols()
    for (const symbol of symbols) {
      const contractPairsA = [];
      const contractPairsB = [];

      contractPairsA.push(
        await this.getContractPair(this.pancakeswapFactoryV2, this.coinService.getAddress(symbol),
        ADDRESS_BNB));

      contractPairsB.push(
        await this.getContractPair(this.pancakeswapFactoryV2, ADDRESS_BNB,
        ADDRESS_USDT));

      this.symbolContracts.set(symbol, {contractPairsA, contractPairsB})
    }
  };

  getContractPair = async function(factory, address0, address1) {
    const pairAddress = await factory.methods.getPair(address0, address1).
    call();

    const contract = new web3.eth.Contract(this.pancakeswapPairAbi,
      pairAddress);
    const token0 = await contract.methods.token0().call();
    contract.addressOrderReversed = token0.toLowerCase() !==
      address0.toLowerCase();
    return contract;
  };

  // Price is reserve1/reserve0. However, sometimes we want to take the average of all of the pairs in the
  // event there are multiple liquidity pools. This helps in those cases.
  getAveragedPriceFromReserves = function(callContractAndResultList) {
    const reserve0 = callContractAndResultList.reduce(
      (a, b) => a.plus(new BigNumber(
        b.result[b.contract.addressOrderReversed ? '1' : '0'])),
      new BigNumber(0),
    );
    const reserve1 = callContractAndResultList.reduce(
      (a, b) => a.plus(new BigNumber(
        b.result[b.contract.addressOrderReversed ? '0' : '1'])),
      new BigNumber(0),
    );
    return reserve1.dividedBy(reserve0);
  };

  // web3.eth.BatchRequest allows us to batch requests, but each of the requests
  // have their own callback and return individually. It makes it a little hard to manage like this.
  // This is just a Promise that returns the entire result once they've all completed.
  batchCalls = function(callAndContractList) {
    return new Promise((resolve, reject) => {
      let operations = callAndContractList.map((c) => ({
        call: c.call,
        contract: c.contract,
        completed: false,
        result: null,
      }));

      const callback = function(callAndContract, error, response) {
        if (error) {
          reject(error);
        }

        const currentOperation = operations.find(
          (c) => c.call === callAndContract.call);
        currentOperation.completed = true;
        currentOperation.result = response;

        if (operations.every((o) => o.completed)) {
          resolve(operations);
        }
      };

      let batch = new web3.eth.BatchRequest();
      callAndContractList.forEach((cc) => {
        batch.add(cc.call.call.request((e, r) => callback(cc, e, r)));
      });

      batch.execute();
    });
  };

  /**
   * Gets the latest price from chain.
   * @param symbol {string}
   * @return {Promise<void>}
   */
  getLatestPrice = async function(symbol) {
    if (!this.symbolContracts.has(symbol)) {
      return null
    }
    const reservesResultsA = await this.batchCalls(
      this.symbolContracts.get(symbol).contractPairsA.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    );

    const reservesResultsB = await this.batchCalls(
      this.symbolContracts.get(symbol).contractPairsB.map(
        (cp) => ({call: cp.methods.getReserves(), contract: cp})),
    );

    const pairPriceA = this.getAveragedPriceFromReserves(reservesResultsA);
    const pairPriceB = this.getAveragedPriceFromReserves(reservesResultsB);

    // Multiply pair A by pair B to get the USD value
    let price = pairPriceA.multipliedBy(pairPriceB);

    // number is still a whole number, apply the proper decimal places from the contract
    return price.dividedBy(Math.pow(10, this.coinService.getDecimals(symbol)));
  };
}

module.exports.ChainTokenService = ChainService;
