const rawData = [
  {
    'FIELD1': '1INCH',
    'FIELD2': '1inch',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.14',
    'FIELD5': 'Free',
    'FIELD6': '0.07'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '18',
    'FIELD5': 'Free',
    'FIELD6': '9.28'
  },
  {
    'FIELD1': 'AUDIO',
    'FIELD2': 'Audius',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '24',
    'FIELD5': 'Free',
    'FIELD6': '12'
  },
  {
    'FIELD1': 'AION',
    'FIELD2': 'AION',
    'FIELD3': 'Aion',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '306',
    'FIELD5': 'Free',
    'FIELD6': '153'
  },
  {
    'FIELD1': 'AE',
    'FIELD2': 'Aeternity',
    'FIELD3': '',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'AR',
    'FIELD2': 'Arweave',
    'FIELD3': 'AR',
    'FIELD4': '0.1',
    'FIELD5': 'Free',
    'FIELD6': '0.03'
  },
  {
    'FIELD1': 'ARDR',
    'FIELD2': 'Ardor',
    'FIELD3': 'Ardor',
    'FIELD4': '4',
    'FIELD5': 'Free',
    'FIELD6': '2'
  },
  {
    'FIELD1': 'ACM',
    'FIELD2': 'AC Milan Fan Token',
    'FIELD3': 'Chiliz Chain (CHZ)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'ADA',
    'FIELD2': 'Cardano',
    'FIELD3': 'Cardano',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.17',
    'FIELD5': 'Free',
    'FIELD6': '0.083'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.17',
    'FIELD5': 'Free',
    'FIELD6': '0.083'
  },
  {
    'FIELD1': 'ADD',
    'FIELD2': 'ADD',
    'FIELD3': 'EOS',
    'FIELD4': '200',
    'FIELD5': 'Free',
    'FIELD6': '100'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ADX',
    'FIELD2': 'AdEx',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.74',
    'FIELD5': 'Free',
    'FIELD6': '0.37'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '98',
    'FIELD5': 'Free',
    'FIELD6': '49'
  },
  {
    'FIELD1': 'AGI',
    'FIELD2': 'SingularityNET',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '166',
    'FIELD5': 'Free',
    'FIELD6': '83'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ATOM',
    'FIELD2': 'Cosmos',
    'FIELD3': 'ATOM',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.005'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.011',
    'FIELD5': 'Free',
    'FIELD6': '0.0057'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.011',
    'FIELD5': 'Free',
    'FIELD6': '0.0057'
  },
  {
    'FIELD1': 'AUCTION',
    'FIELD2': 'Auction',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.014',
    'FIELD5': 'Free',
    'FIELD6': '0.007'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1.86',
    'FIELD5': 'Free',
    'FIELD6': '0.93'
  },
  {
    'FIELD1': 'AMB',
    'FIELD2': 'Ambrosus',
    'FIELD3': 'Ambrosus',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1452',
    'FIELD5': 'Free',
    'FIELD6': '726'
  },
  {
    'FIELD1': 'AERGO',
    'FIELD2': 'Aergo',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '1.44',
    'FIELD5': 'Free',
    'FIELD6': '0.72'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Suspended',
    'FIELD4': '190',
    'FIELD5': 'Free',
    'FIELD6': '95'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'AUTO',
    'FIELD2': 'Auto',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.00034',
    'FIELD5': 'Free',
    'FIELD6': '0.00017'
  },
  {
    'FIELD1': 'ANTOLD',
    'FIELD2': 'Old Aragon',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ANT',
    'FIELD2': 'Aragon',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '9.4',
    'FIELD5': 'Free',
    'FIELD6': '4.7'
  },
  {
    'FIELD1': 'ALICE',
    'FIELD2': 'My Neighbor Alice',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.034',
    'FIELD5': 'Free',
    'FIELD6': '0.017'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4.42',
    'FIELD5': 'Free',
    'FIELD6': '2.21'
  },
  {
    'FIELD1': 'ARPA',
    'FIELD2': 'ARPA Chain',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '5.14',
    'FIELD5': 'Free',
    'FIELD6': '2.57'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '5.14',
    'FIELD5': 'Free',
    'FIELD6': '2.57'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '684',
    'FIELD5': 'Free',
    'FIELD6': '342'
  },
  {
    'FIELD1': 'ARK',
    'FIELD2': 'Ark',
    'FIELD3': 'Ark',
    'FIELD4': '0.4',
    'FIELD5': 'Free',
    'FIELD6': '0.2'
  },
  {
    'FIELD1': 'ARN',
    'FIELD2': 'Aeron',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.52',
    'FIELD5': 'Free',
    'FIELD6': '0.26'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '34',
    'FIELD5': 'Free',
    'FIELD6': '17'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ANKR',
    'FIELD2': 'Ankr',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '4.16',
    'FIELD5': 'Free',
    'FIELD6': '2.08'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '4.16',
    'FIELD5': 'Free',
    'FIELD6': '2.08'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '552',
    'FIELD5': 'Free',
    'FIELD6': '276'
  },
  {
    'FIELD1': 'ALGO',
    'FIELD2': 'Algorand',
    'FIELD3': 'Algorand',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'ASR',
    'FIELD2': 'AS Roma Fan Token',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.04',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Chiliz Chain (CHZ)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'AXSOLD',
    'FIELD2': 'Axie Infinity Old',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '15',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'AST',
    'FIELD2': 'AirSwap',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '160',
    'FIELD5': 'Free',
    'FIELD6': '80'
  },
  {
    'FIELD1': 'ATA',
    'FIELD2': 'Automata',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.34',
    'FIELD5': 'Free',
    'FIELD6': '0.17'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '46',
    'FIELD5': 'Free',
    'FIELD6': '23'
  },
  {
    'FIELD1': 'ATD',
    'FIELD2': 'Atidium',
    'FIELD3': 'EOS',
    'FIELD4': '200',
    'FIELD5': 'Free',
    'FIELD6': '100'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ATM',
    'FIELD2': 'Atlético de Madrid Fan Token',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.04',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Chiliz Chain (CHZ)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'APPC',
    'FIELD2': 'AppCoins',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '684',
    'FIELD5': 'Free',
    'FIELD6': '342'
  },
  {
    'FIELD1': 'ALPHA',
    'FIELD2': 'Alpha Finance Lab',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.38',
    'FIELD5': 'Free',
    'FIELD6': '0.19'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '48',
    'FIELD5': 'Free',
    'FIELD6': '24'
  },
  {
    'FIELD1': 'AVA',
    'FIELD2': 'Travala.com',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.11',
    'FIELD5': 'Free',
    'FIELD6': '0.056'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.11',
    'FIELD5': 'Free',
    'FIELD6': '0.056'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '14',
    'FIELD5': 'Free',
    'FIELD6': '7.47'
  },
  {
    'FIELD1': 'AAVE',
    'FIELD2': 'Aave',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.0012',
    'FIELD5': 'Free',
    'FIELD6': '0.0006'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0012',
    'FIELD5': 'Free',
    'FIELD6': '0.0006'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.32',
    'FIELD5': 'Free',
    'FIELD6': '0.16'
  },
  {
    'FIELD1': 'AXS',
    'FIELD2': 'Axie Infinity',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0062',
    'FIELD5': 'Free',
    'FIELD6': '0.0031'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.82',
    'FIELD5': 'Free',
    'FIELD6': '0.41'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ronin',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.005'
  },
  {
    'FIELD1': 'AVAX',
    'FIELD2': 'Avalanche',
    'FIELD3': 'AVAX',
    'FIELD4': '0.1',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'AVAX C-Chain',
    'FIELD4': '0.1',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0076',
    'FIELD5': 'Free',
    'FIELD6': '0.0038'
  },
  {
    'FIELD1': 'ADXOLD',
    'FIELD2': 'AdEx Old Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ALPACA',
    'FIELD2': 'Alpaca Finance',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.4',
    'FIELD5': 'Free',
    'FIELD6': '0.2'
  },
  {
    'FIELD1': 'AGIX',
    'FIELD2': 'SingularityNET Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '114',
    'FIELD5': 'Free',
    'FIELD6': '57'
  },
  {
    'FIELD1': 'AKRO',
    'FIELD2': 'Akropolis',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1928',
    'FIELD5': 'Free',
    'FIELD6': '964'
  },
  {
    'FIELD1': 'BCD',
    'FIELD2': 'Bitcoin Diamond',
    'FIELD3': 'Bitcoin Diamond',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'BCH',
    'FIELD2': 'Bitcoin Cash',
    'FIELD3': 'BCH',
    'FIELD4': '0.002',
    'FIELD5': 'Free',
    'FIELD6': '0.001'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.00064',
    'FIELD5': 'Free',
    'FIELD6': '0.00032'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.00064',
    'FIELD5': 'Free',
    'FIELD6': '0.00032'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.086',
    'FIELD5': 'Free',
    'FIELD6': '0.043'
  },
  {
    'FIELD1': 'BCX',
    'FIELD2': 'BitcoinX',
    'FIELD3': 'BitcoinX',
    'FIELD4': '0.5',
    'FIELD5': 'Free',
    'FIELD6': '0.5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BKRW',
    'FIELD2': 'Binance KRW',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BEL',
    'FIELD2': 'Bella Protocol',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.19',
    'FIELD5': 'Free',
    'FIELD6': '0.096'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.19',
    'FIELD5': 'Free',
    'FIELD6': '0.096'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '24',
    'FIELD5': 'Free',
    'FIELD6': '12'
  },
  {
    'FIELD1': 'BZRX',
    'FIELD2': 'bZx Protocol',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.28',
    'FIELD5': 'Free',
    'FIELD6': '0.64'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '170',
    'FIELD5': 'Free',
    'FIELD6': '85'
  },
  {
    'FIELD1': 'BLINK',
    'FIELD2': 'Blockmason Link',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '100',
    'FIELD5': 'Free',
    'FIELD6': '50'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '100',
    'FIELD5': 'Free',
    'FIELD6': '50'
  },
  {
    'FIELD1': 'BURGER',
    'FIELD2': 'Burger Swap',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.1',
    'FIELD5': 'Free',
    'FIELD6': '0.05'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.1',
    'FIELD5': 'Free',
    'FIELD6': '0.05'
  },
  {
    'FIELD1': 'BULL',
    'FIELD2': '3X Long Bitcoin Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.0000001',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '0.0000001',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BVND',
    'FIELD2': 'BVND',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '9466',
    'FIELD5': 'Free',
    'FIELD6': '4733'
  },
  {
    'FIELD1': 'BLZ',
    'FIELD2': 'Bluzelle',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.56',
    'FIELD5': 'Free',
    'FIELD6': '0.78'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '206',
    'FIELD5': 'Free',
    'FIELD6': '103'
  },
  {
    'FIELD1': 'BNB',
    'FIELD2': 'BNB',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.0005'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.0005'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.12',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'BADGER',
    'FIELD2': 'Badger DAO',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2.96',
    'FIELD5': 'Free',
    'FIELD6': '1.48'
  },
  {
    'FIELD1': 'BNT',
    'FIELD2': 'Bancor',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.1',
    'FIELD5': 'Free',
    'FIELD6': '0.051'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '13',
    'FIELD5': 'Free',
    'FIELD6': '6.76'
  },
  {
    'FIELD1': 'BOT',
    'FIELD2': 'Bounce Token',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.00018',
    'FIELD5': 'Free',
    'FIELD6': '0.000088'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '0.024',
    'FIELD5': 'Free',
    'FIELD6': '0.012'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BAKE',
    'FIELD2': 'BakeryToken',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'BETH',
    'FIELD2': 'BETH',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.00013',
    'FIELD5': 'Free',
    'FIELD6': '0.000063'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.017',
    'FIELD5': 'Free',
    'FIELD6': '0.0083'
  },
  {
    'FIELD1': 'BQX',
    'FIELD2': 'Voyager Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BRD',
    'FIELD2': 'Bread',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '302',
    'FIELD5': 'Free',
    'FIELD6': '151'
  },
  {
    'FIELD1': 'BUSD',
    'FIELD2': 'BUSD',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0.5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '50',
    'FIELD5': 'Free',
    'FIELD6': '25'
  },
  {
    'FIELD1': 'BNBBEAR',
    'FIELD2': '3X Short BNB Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.022',
    'FIELD5': 'Free',
    'FIELD6': '0.011'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BAND',
    'FIELD2': 'BAND',
    'FIELD3': 'BAND',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.046',
    'FIELD5': 'Free',
    'FIELD6': '0.023'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.046',
    'FIELD5': 'Free',
    'FIELD6': '0.023'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '6.06',
    'FIELD5': 'Free',
    'FIELD6': '3.03'
  },
  {
    'FIELD1': 'BTC',
    'FIELD2': 'Bitcoin',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.0000088',
    'FIELD5': 'Free',
    'FIELD6': '0.0000044'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0000088',
    'FIELD5': 'Free',
    'FIELD6': '0.0000044'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'BTC',
    'FIELD4': '0.001',
    'FIELD5': 'Free',
    'FIELD6': '0.0005'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.0012',
    'FIELD5': 'Free',
    'FIELD6': '0.00059'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'BTC(SegWit)',
    'FIELD4': '0.001',
    'FIELD5': 'Free',
    'FIELD6': '0.0005'
  },
  {
    'FIELD1': 'BTG',
    'FIELD2': 'Bitcoin Gold',
    'FIELD3': 'Bitcoin Gold',
    'FIELD4': '0.002',
    'FIELD5': 'Free',
    'FIELD6': '0.001'
  },
  {
    'FIELD1': 'BTM',
    'FIELD2': 'Bytom',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BTS',
    'FIELD2': 'BitShares',
    'FIELD3': 'BitShares',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'BTT',
    'FIELD2': 'BitTorrent',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '100',
    'FIELD5': 'Free',
    'FIELD6': '50'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '100',
    'FIELD5': 'Free',
    'FIELD6': '50'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Tron (TRC20)',
    'FIELD4': '54',
    'FIELD5': 'Free',
    'FIELD6': '27'
  },
  {
    'FIELD1': 'BOLT',
    'FIELD2': 'BOLT',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BOND',
    'FIELD2': 'BarnBridge',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.8',
    'FIELD5': 'Free',
    'FIELD6': '0.4'
  },
  {
    'FIELD1': 'BIDR',
    'FIELD2': 'BIDR',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '5760',
    'FIELD5': 'Free',
    'FIELD6': '2880'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '5762',
    'FIELD5': 'Free',
    'FIELD6': '2881'
  },
  {
    'FIELD1': 'BCHSV',
    'FIELD2': 'Bitcoin Cash SV',
    'FIELD3': 'Bitcoin Cash SV',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BGBP',
    'FIELD2': 'BGBP',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '5.62',
    'FIELD5': 'Free',
    'FIELD6': '2.81'
  },
  {
    'FIELD1': 'BIFI',
    'FIELD2': 'Beefy.Finance',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.00036',
    'FIELD5': 'Free',
    'FIELD6': '0.00018'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.00036',
    'FIELD5': 'Free',
    'FIELD6': '0.00018'
  },
  {
    'FIELD1': 'BTCST',
    'FIELD2': 'Bitcoin Standard Hashrate Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.022',
    'FIELD5': 'Free',
    'FIELD6': '0.011'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.022',
    'FIELD5': 'Free',
    'FIELD6': '0.011'
  },
  {
    'FIELD1': 'BEAR',
    'FIELD2': '3X Short Bitcoin Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.0001',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '0.00001',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BEAM',
    'FIELD2': 'Beam',
    'FIELD3': 'BEAM',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'BNBBULL',
    'FIELD2': '3X Long BNB Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.024',
    'FIELD5': 'Free',
    'FIELD6': '0.012'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'BAL',
    'FIELD2': 'Balancer',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.016',
    'FIELD5': 'Free',
    'FIELD6': '0.0078'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2.08',
    'FIELD5': 'Free',
    'FIELD6': '1.04'
  },
  {
    'FIELD1': 'BAR',
    'FIELD2': 'FC Barcelona Fan Token BAR',
    'FIELD3': 'Chiliz Chain (CHZ)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'BAT',
    'FIELD2': 'Basic Attention Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.52',
    'FIELD5': 'Free',
    'FIELD6': '0.26'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.52',
    'FIELD5': 'Free',
    'FIELD6': '0.26'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '68',
    'FIELD5': 'Free',
    'FIELD6': '34'
  },
  {
    'FIELD1': 'CDT',
    'FIELD2': 'Blox',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1224',
    'FIELD5': 'Free',
    'FIELD6': '612'
  },
  {
    'FIELD1': 'COVER',
    'FIELD2': 'COVER Protocol',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.34',
    'FIELD5': 'Free',
    'FIELD6': '0.17'
  },
  {
    'FIELD1': 'CFX',
    'FIELD2': 'Conflux Network',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.58',
    'FIELD5': 'Free',
    'FIELD6': '0.79'
  },
  {
    'FIELD1': 'CLOAK',
    'FIELD2': 'CloakCoin',
    'FIELD3': '',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'CHR',
    'FIELD2': 'Chromia',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.26',
    'FIELD5': 'Free',
    'FIELD6': '0.63'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '168',
    'FIELD5': 'Free',
    'FIELD6': '84'
  },
  {
    'FIELD1': 'CHZ',
    'FIELD2': 'Chiliz',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '1.24',
    'FIELD5': 'Free',
    'FIELD6': '0.62'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '164',
    'FIELD5': 'Free',
    'FIELD6': '82'
  },
  {
    'FIELD1': 'CKB',
    'FIELD2': 'CKB',
    'FIELD3': 'Nervos Network (CKB)',
    'FIELD4': '100',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'CLV',
    'FIELD2': 'Clover Finance',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.28',
    'FIELD5': 'Free',
    'FIELD6': '0.14'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '36',
    'FIELD5': 'Free',
    'FIELD6': '18'
  },
  {
    'FIELD1': 'CMT',
    'FIELD2': 'CyberMiles',
    'FIELD3': '',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'CND',
    'FIELD2': 'Cindicator',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '3268',
    'FIELD5': 'Free',
    'FIELD6': '1634'
  },
  {
    'FIELD1': 'COS',
    'FIELD2': 'Contentos',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '19',
    'FIELD5': 'Free',
    'FIELD6': '9.82'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '19',
    'FIELD5': 'Free',
    'FIELD6': '9.83'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2614',
    'FIELD5': 'Free',
    'FIELD6': '1307'
  },
  {
    'FIELD1': 'CELR',
    'FIELD2': 'Celer Network',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '5.14',
    'FIELD5': 'Free',
    'FIELD6': '2.57'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '684',
    'FIELD5': 'Free',
    'FIELD6': '342'
  },
  {
    'FIELD1': 'CELO',
    'FIELD2': 'Celo',
    'FIELD3': 'CELO',
    'FIELD4': '0.002',
    'FIELD5': 'Free',
    'FIELD6': '0.001'
  },
  {
    'FIELD1': 'CRV',
    'FIELD2': 'Curve',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': 'CTK',
    'FIELD2': 'CertiK',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'CTK',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'CTR',
    'FIELD2': 'Centra',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '70',
    'FIELD5': 'Free',
    'FIELD6': '35'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'CAKE',
    'FIELD2': 'PancakeSwap',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'CVC',
    'FIELD2': 'Civic',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '104',
    'FIELD5': 'Free',
    'FIELD6': '52'
  },
  {
    'FIELD1': 'CVP',
    'FIELD2': 'PowerPool',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.28',
    'FIELD5': 'Free',
    'FIELD6': '0.14'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '38',
    'FIELD5': 'Free',
    'FIELD6': '19'
  },
  {
    'FIELD1': 'CTSI',
    'FIELD2': 'Cartesi',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.64',
    'FIELD5': 'Free',
    'FIELD6': '0.32'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '84',
    'FIELD5': 'Free',
    'FIELD6': '42'
  },
  {
    'FIELD1': 'C98',
    'FIELD2': 'Coin98',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.12',
    'FIELD5': 'Free',
    'FIELD6': '0.058'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '15',
    'FIELD5': 'Free',
    'FIELD6': '7.7'
  },
  {
    'FIELD1': 'COCOS',
    'FIELD2': 'Cocos-BCX',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.56',
    'FIELD5': 'Free',
    'FIELD6': '0.28'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.56',
    'FIELD5': 'Free',
    'FIELD6': '0.28'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '72',
    'FIELD5': 'Free',
    'FIELD6': '36'
  },
  {
    'FIELD1': 'COVEROLD',
    'FIELD2': 'COVER Protocol Old',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.11',
    'FIELD5': 'Free',
    'FIELD6': '0.055'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'CTXC',
    'FIELD2': 'Cortex',
    'FIELD3': 'CTXC',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '260',
    'FIELD5': 'Free',
    'FIELD6': '130'
  },
  {
    'FIELD1': 'COMP',
    'FIELD2': 'Compound',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.001',
    'FIELD5': 'Free',
    'FIELD6': '0.00051'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.001',
    'FIELD5': 'Free',
    'FIELD6': '0.00051'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.14',
    'FIELD5': 'Free',
    'FIELD6': '0.068'
  },
  {
    'FIELD1': 'CHAT',
    'FIELD2': 'ChatCoin',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '200',
    'FIELD5': 'Free',
    'FIELD6': '100'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'CAN',
    'FIELD2': 'CanYaCoin',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': 'CREAM',
    'FIELD2': 'Cream Finance',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0026',
    'FIELD5': 'Free',
    'FIELD6': '0.0013'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.34',
    'FIELD5': 'Free',
    'FIELD6': '0.17'
  },
  {
    'FIELD1': 'CBK',
    'FIELD2': 'Cobak',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2.4',
    'FIELD5': 'Free',
    'FIELD6': '1.2'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'CBM',
    'FIELD2': 'Crypto Bonus Miles Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '400',
    'FIELD5': 'Free',
    'FIELD6': '200'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '400',
    'FIELD5': 'Free',
    'FIELD6': '200'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'COTI',
    'FIELD2': 'COTI',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '1.3',
    'FIELD5': 'Free',
    'FIELD6': '0.65'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.3',
    'FIELD5': 'Free',
    'FIELD6': '0.65'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '172',
    'FIELD5': 'Free',
    'FIELD6': '86'
  },
  {
    'FIELD1': 'DGB',
    'FIELD2': 'DigiByte',
    'FIELD3': 'DGB',
    'FIELD4': '0.4',
    'FIELD5': 'Free',
    'FIELD6': '0.2'
  },
  {
    'FIELD1': 'DGD',
    'FIELD2': 'DigixDAO',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.052',
    'FIELD5': 'Free',
    'FIELD6': '0.026'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'DIA',
    'FIELD2': 'DIA',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '26',
    'FIELD5': 'Free',
    'FIELD6': '13'
  },
  {
    'FIELD1': 'DF',
    'FIELD2': 'dForce',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.76',
    'FIELD5': 'Free',
    'FIELD6': '0.88'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '234',
    'FIELD5': 'Free',
    'FIELD6': '117'
  },
  {
    'FIELD1': 'DREPOLD',
    'FIELD2': 'Old DREP',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1322',
    'FIELD5': 'Free',
    'FIELD6': '661'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'DLT',
    'FIELD2': 'Agrello',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '544',
    'FIELD5': 'Free',
    'FIELD6': '272'
  },
  {
    'FIELD1': 'DNT',
    'FIELD2': 'district0x',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '972',
    'FIELD5': 'Free',
    'FIELD6': '486'
  },
  {
    'FIELD1': 'DON',
    'FIELD2': 'Donnie Finance',
    'FIELD3': 'IOST',
    'FIELD4': '0.038',
    'FIELD5': 'Free',
    'FIELD6': '0.019'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'DOT',
    'FIELD2': 'Polkadot',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.011',
    'FIELD5': 'Free',
    'FIELD6': '0.0057'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.011',
    'FIELD5': 'Free',
    'FIELD6': '0.0057'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'DOT',
    'FIELD4': '1.5',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1.52',
    'FIELD5': 'Free',
    'FIELD6': '0.76'
  },
  {
    'FIELD1': 'DEGO',
    'FIELD2': 'Dego Finance',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.048',
    'FIELD5': 'Free',
    'FIELD6': '0.024'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '6.46',
    'FIELD5': 'Free',
    'FIELD6': '3.23'
  },
  {
    'FIELD1': 'DREP',
    'FIELD2': 'DREP',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.62',
    'FIELD5': 'Free',
    'FIELD6': '0.31'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '82',
    'FIELD5': 'Free',
    'FIELD6': '41'
  },
  {
    'FIELD1': 'DOCK',
    'FIELD2': 'DOCK',
    'FIELD3': 'DOCK',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': 'DENT',
    'FIELD2': 'DENT',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '11380',
    'FIELD5': 'Free',
    'FIELD6': '5690'
  },
  {
    'FIELD1': 'DODO',
    'FIELD2': 'DODO',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.28',
    'FIELD5': 'Free',
    'FIELD6': '0.14'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '36',
    'FIELD5': 'Free',
    'FIELD6': '18'
  },
  {
    'FIELD1': 'DOGE',
    'FIELD2': 'Dogecoin',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '1.7',
    'FIELD5': 'Free',
    'FIELD6': '0.85'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.7',
    'FIELD5': 'Free',
    'FIELD6': '0.85'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'dogecoin',
    'FIELD4': '25',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': 'DUSK',
    'FIELD2': 'Dusk Network',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '2.64',
    'FIELD5': 'Free',
    'FIELD6': '1.32'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '2.64',
    'FIELD5': 'Free',
    'FIELD6': '1.32'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '350',
    'FIELD5': 'Free',
    'FIELD6': '175'
  },
  {
    'FIELD1': 'DEXE',
    'FIELD2': 'DeXe',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.032',
    'FIELD5': 'Free',
    'FIELD6': '0.016'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4.34',
    'FIELD5': 'Free',
    'FIELD6': '2.17'
  },
  {
    'FIELD1': 'DAI',
    'FIELD2': 'Dai',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0.8'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '30',
    'FIELD5': 'Free',
    'FIELD6': '15'
  },
  {
    'FIELD1': 'DASH',
    'FIELD2': 'Dash',
    'FIELD3': 'Dash',
    'FIELD4': '0.004',
    'FIELD5': 'Free',
    'FIELD6': '0.002'
  },
  {
    'FIELD1': 'DCR',
    'FIELD2': 'Decred',
    'FIELD3': 'Decred',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'DATA',
    'FIELD2': 'Streamr DATAcoin',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '438',
    'FIELD5': 'Free',
    'FIELD6': '219'
  },
  {
    'FIELD1': 'DYDX',
    'FIELD2': 'dYdX',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '19',
    'FIELD5': 'Free',
    'FIELD6': '9.72'
  },
  {
    'FIELD1': 'EASY',
    'FIELD2': 'EasyFi',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.03',
    'FIELD5': 'Free',
    'FIELD6': '0.015'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '4',
    'FIELD5': 'Free',
    'FIELD6': '2'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ELF',
    'FIELD2': 'aelf',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.56',
    'FIELD5': 'Free',
    'FIELD6': '0.28'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.56',
    'FIELD5': 'Free',
    'FIELD6': '0.28'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '72',
    'FIELD5': 'Free',
    'FIELD6': '36'
  },
  {
    'FIELD1': 'EZ',
    'FIELD2': 'EasyFi',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.076',
    'FIELD5': 'Free',
    'FIELD6': '0.038'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5.12'
  },
  {
    'FIELD1': 'ENG',
    'FIELD2': 'Enigma',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ENJ',
    'FIELD2': 'Enjin Coin',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '32',
    'FIELD5': 'Free',
    'FIELD6': '16'
  },
  {
    'FIELD1': 'EON',
    'FIELD2': 'EOS Network',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'EOP',
    'FIELD2': 'EOSpace',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'EOS',
    'FIELD2': 'EOS',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.082',
    'FIELD5': 'Free',
    'FIELD6': '0.041'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.082',
    'FIELD5': 'Free',
    'FIELD6': '0.041'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'EOS',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'EOSBULL',
    'FIELD2': '3X Long EOS Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.0064',
    'FIELD5': 'Free',
    'FIELD6': '0.0032'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.005'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'EPS',
    'FIELD2': 'Ellipsis',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.64',
    'FIELD5': 'Free',
    'FIELD6': '0.32'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.64',
    'FIELD5': 'Free',
    'FIELD6': '0.32'
  },
  {
    'FIELD1': 'ERD',
    'FIELD2': 'Elrond',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1500',
    'FIELD5': 'Free',
    'FIELD6': '1000'
  },
  {
    'FIELD1': 'ERN',
    'FIELD2': 'Ethernity Chain',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '3.78',
    'FIELD5': 'Free',
    'FIELD6': '1.89'
  },
  {
    'FIELD1': 'ETC',
    'FIELD2': 'Ethereum Classic',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.0072',
    'FIELD5': 'Free',
    'FIELD6': '0.0036'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0072',
    'FIELD5': 'Free',
    'FIELD6': '0.0036'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum Classic',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'ETF',
    'FIELD2': 'ETF',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ETH',
    'FIELD2': 'Ethereum',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.00012',
    'FIELD5': 'Free',
    'FIELD6': '0.00006'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.00012',
    'FIELD5': 'Free',
    'FIELD6': '0.00006'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.005'
  },
  {
    'FIELD1': 'EOSBEAR',
    'FIELD2': '3X Short EOS Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.00082',
    'FIELD5': 'Free',
    'FIELD6': '0.00041'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '0.044',
    'FIELD5': 'Free',
    'FIELD6': '0.022'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'EGLD',
    'FIELD2': 'Elrond eGold',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0015',
    'FIELD5': 'Free',
    'FIELD6': '0.00073'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'EGLD',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.001'
  },
  {
    'FIELD1': 'EVX',
    'FIELD2': 'Everex',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.76',
    'FIELD5': 'Free',
    'FIELD6': '0.38'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '98',
    'FIELD5': 'Free',
    'FIELD6': '49'
  },
  {
    'FIELD1': 'ETHBEAR',
    'FIELD2': '3X Short Ethereum Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.00001',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '0.0001',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ETHBNT',
    'FIELD2': 'BNT Smart Token Relay',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '5',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ETHBULL',
    'FIELD2': '3X Long Ethereum Token',
    'FIELD3': '',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'EDO',
    'FIELD2': 'Eidoo',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4.46',
    'FIELD5': 'Free',
    'FIELD6': '2.23'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ENTRP',
    'FIELD2': 'Hut34 Entropy',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': 'FARM',
    'FIELD2': 'Harvest Finance',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.002',
    'FIELD5': 'Free',
    'FIELD6': '0.001'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.26',
    'FIELD5': 'Free',
    'FIELD6': '0.13'
  },
  {
    'FIELD1': 'FLM',
    'FIELD2': 'Flamingo',
    'FIELD3': 'NEP5',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '0.5'
  },
  {
    'FIELD1': 'FOR',
    'FIELD2': 'ForTube',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '6.7',
    'FIELD5': 'Free',
    'FIELD6': '3.35'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '890',
    'FIELD5': 'Free',
    'FIELD6': '445'
  },
  {
    'FIELD1': 'FLOW',
    'FIELD2': 'Flow',
    'FIELD3': 'Flow',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'FTM',
    'FIELD2': 'Fantom',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.32',
    'FIELD5': 'Free',
    'FIELD6': '0.16'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.32',
    'FIELD5': 'Free',
    'FIELD6': '0.16'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '40',
    'FIELD5': 'Free',
    'FIELD6': '20'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'FTM',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'FTT',
    'FIELD2': 'FTX Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.78',
    'FIELD5': 'Free',
    'FIELD6': '0.39'
  },
  {
    'FIELD1': 'FUN',
    'FIELD2': 'FunToken',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2450',
    'FIELD5': 'Free',
    'FIELD6': '1225'
  },
  {
    'FIELD1': 'FUEL',
    'FIELD2': 'Etherparty',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1128',
    'FIELD5': 'Free',
    'FIELD6': '564'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'FXS',
    'FIELD2': 'Frax Share',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.076',
    'FIELD5': 'Free',
    'FIELD6': '0.038'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5.12'
  },
  {
    'FIELD1': 'FRONT',
    'FIELD2': 'Frontier',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.28',
    'FIELD5': 'Free',
    'FIELD6': '0.14'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '38',
    'FIELD5': 'Free',
    'FIELD6': '19'
  },
  {
    'FIELD1': 'FIRO',
    'FIELD2': 'Firo',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.056',
    'FIELD5': 'Free',
    'FIELD6': '0.028'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Firo',
    'FIELD4': '0.04',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': 'FORTH',
    'FIELD2': 'Ampleforth Governance Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '9.1',
    'FIELD5': 'Free',
    'FIELD6': '4.55'
  },
  {
    'FIELD1': 'FET',
    'FIELD2': 'Fetch.AI',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.42',
    'FIELD5': 'Free',
    'FIELD6': '0.21'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '56',
    'FIELD5': 'Free',
    'FIELD6': '28'
  },
  {
    'FIELD1': 'FIL',
    'FIELD2': 'Filecoin',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.005',
    'FIELD5': 'Free',
    'FIELD6': '0.0025'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.005',
    'FIELD5': 'Free',
    'FIELD6': '0.0025'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.68',
    'FIELD5': 'Free',
    'FIELD6': '0.34'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'FIL',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.001'
  },
  {
    'FIELD1': 'FIO',
    'FIELD2': 'FIO Protocol',
    'FIELD3': 'FIO',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': 'FIS',
    'FIELD2': 'Stafi',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.26',
    'FIELD5': 'Free',
    'FIELD6': '0.13'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '34',
    'FIELD5': 'Free',
    'FIELD6': '17'
  },
  {
    'FIELD1': 'GLM',
    'FIELD2': 'Golem',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '106',
    'FIELD5': 'Free',
    'FIELD6': '53'
  },
  {
    'FIELD1': 'GNO',
    'FIELD2': 'Gnosis',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.19',
    'FIELD5': 'Free',
    'FIELD6': '0.096'
  },
  {
    'FIELD1': 'GNT',
    'FIELD2': 'Golem',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'GRT',
    'FIELD2': 'The Graph',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '62',
    'FIELD5': 'Free',
    'FIELD6': '31'
  },
  {
    'FIELD1': 'GRS',
    'FIELD2': 'Groestlcoin',
    'FIELD3': 'GRS',
    'FIELD4': '0.4',
    'FIELD5': 'Free',
    'FIELD6': '0.2'
  },
  {
    'FIELD1': 'GO',
    'FIELD2': 'GoChain',
    'FIELD3': 'GoChain',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'GTC',
    'FIELD2': 'Gitcoin',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5.2'
  },
  {
    'FIELD1': 'GTO',
    'FIELD2': 'Gifto',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '8.94',
    'FIELD5': 'Free',
    'FIELD6': '4.47'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1188',
    'FIELD5': 'Free',
    'FIELD6': '594'
  },
  {
    'FIELD1': 'GYEN',
    'FIELD2': 'GYEN',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2450',
    'FIELD5': 'Free',
    'FIELD6': '1225'
  },
  {
    'FIELD1': 'GVT',
    'FIELD2': 'Genesis Vision',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '14',
    'FIELD5': 'Free',
    'FIELD6': '7.18'
  },
  {
    'FIELD1': 'GXS',
    'FIELD2': 'GXChain',
    'FIELD3': 'GXChain',
    'FIELD4': '0.6',
    'FIELD5': 'Free',
    'FIELD6': '0.3'
  },
  {
    'FIELD1': 'GAS',
    'FIELD2': 'NeoGas',
    'FIELD3': 'NEP5',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0.005'
  },
  {
    'FIELD1': 'GHST',
    'FIELD2': 'Aavegotchi',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '30',
    'FIELD5': 'Free',
    'FIELD6': '15'
  },
  {
    'FIELD1': 'GALA',
    'FIELD2': 'Gala',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '8.04',
    'FIELD5': 'Free',
    'FIELD6': '4.02'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1060',
    'FIELD5': 'Free',
    'FIELD6': '530'
  },
  {
    'FIELD1': 'HNT',
    'FIELD2': 'Helium',
    'FIELD3': 'HNT',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0.05'
  },
  {
    'FIELD1': 'HOT',
    'FIELD2': 'Holo',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '5534',
    'FIELD5': 'Free',
    'FIELD6': '2767'
  },
  {
    'FIELD1': 'HARD',
    'FIELD2': 'HARD Protocol',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.42',
    'FIELD5': 'Free',
    'FIELD6': '0.21'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'KAVA',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'HC',
    'FIELD2': 'HyperCash',
    'FIELD3': 'HyperCash',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.005'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'HEGIC',
    'FIELD2': 'Hegic',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '296',
    'FIELD5': 'Free',
    'FIELD6': '148'
  },
  {
    'FIELD1': 'HNST',
    'FIELD2': 'Honest',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': 'HBAR',
    'FIELD2': 'Hedera Hashgraph',
    'FIELD3': 'HBAR',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'HCC',
    'FIELD2': 'HealthCare Chain',
    'FIELD3': 'HealthCare Chain',
    'FIELD4': '0.0005',
    'FIELD5': 'Free',
    'FIELD6': '0.0005'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'HIVE',
    'FIELD2': 'Hive',
    'FIELD3': 'HIVE',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'IRIS',
    'FIELD2': 'IRISnet',
    'FIELD3': 'IRIS',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'IDRT',
    'FIELD2': 'Rupiah Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '5726',
    'FIELD5': 'Free',
    'FIELD6': '2863'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '762102',
    'FIELD5': 'Free',
    'FIELD6': '381051'
  },
  {
    'FIELD1': 'IQ',
    'FIELD2': 'Everipedia',
    'FIELD3': 'EOS',
    'FIELD4': '100',
    'FIELD5': 'Free',
    'FIELD6': '50'
  },
  {
    'FIELD1': 'IOTX',
    'FIELD2': 'IoTeX',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '6.54',
    'FIELD5': 'Free',
    'FIELD6': '3.27'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '6.56',
    'FIELD5': 'Free',
    'FIELD6': '3.28'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'IOTX',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'IOST',
    'FIELD2': 'IOST',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '784',
    'FIELD5': 'Free',
    'FIELD6': '392'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'IOST',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'IOTA',
    'FIELD2': 'MIOTA',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.28',
    'FIELD5': 'Free',
    'FIELD6': '0.14'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'MIOTA',
    'FIELD4': '1.5',
    'FIELD5': 'Free',
    'FIELD6': '0.5'
  },
  {
    'FIELD1': 'ICP',
    'FIELD2': 'Internet Computer',
    'FIELD3': 'ICP',
    'FIELD4': '0.001',
    'FIELD5': 'Free',
    'FIELD6': '0.0003'
  },
  {
    'FIELD1': 'ICX',
    'FIELD2': 'ICON',
    'FIELD3': 'ICON',
    'FIELD4': '0.04',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': 'IDR',
    'FIELD2': 'Indonesian Rupiah',
    'FIELD3': 'FIAT',
    'FIELD4': '0',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'IDEX',
    'FIELD2': 'IDEX',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.82',
    'FIELD5': 'Free',
    'FIELD6': '0.41'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '108',
    'FIELD5': 'Free',
    'FIELD6': '54'
  },
  {
    'FIELD1': 'INJ',
    'FIELD2': 'Injective Protocol',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.038',
    'FIELD5': 'Free',
    'FIELD6': '0.019'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.038',
    'FIELD5': 'Free',
    'FIELD6': '0.019'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2.26',
    'FIELD5': 'Free',
    'FIELD6': '1.13'
  },
  {
    'FIELD1': 'INS',
    'FIELD2': 'Insolar',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '104',
    'FIELD5': 'Free',
    'FIELD6': '52'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'JST',
    'FIELD2': 'JUST',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '4.74',
    'FIELD5': 'Free',
    'FIELD6': '2.37'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Tron (TRC20)',
    'FIELD4': '100',
    'FIELD5': 'Free',
    'FIELD6': '50'
  },
  {
    'FIELD1': 'JUV',
    'FIELD2': 'Juventus Fan Token',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Chiliz Chain (CHZ)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'JEX',
    'FIELD2': 'Jex Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '100',
    'FIELD5': 'Free',
    'FIELD6': '50'
  },
  {
    'FIELD1': 'KNCL',
    'FIELD2': 'Kyber Network Crystal Legacy',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '8',
    'FIELD5': 'Free',
    'FIELD6': '4'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'KLAY',
    'FIELD2': 'Klaytn',
    'FIELD3': 'KLAY',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.005'
  },
  {
    'FIELD1': 'KEY',
    'FIELD2': 'Selfkey',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '6528',
    'FIELD5': 'Free',
    'FIELD6': '3264'
  },
  {
    'FIELD1': 'KP3R',
    'FIELD2': 'Keep3rV1',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.12',
    'FIELD5': 'Free',
    'FIELD6': '0.059'
  },
  {
    'FIELD1': 'KAVA',
    'FIELD2': 'Kava',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.064',
    'FIELD5': 'Free',
    'FIELD6': '0.032'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'KAVA',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '0.001'
  },
  {
    'FIELD1': 'KEYFI',
    'FIELD2': 'KeyFi',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '34',
    'FIELD5': 'Free',
    'FIELD6': '17'
  },
  {
    'FIELD1': 'KMD',
    'FIELD2': 'Komodo',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.36',
    'FIELD5': 'Free',
    'FIELD6': '0.18'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Komodo',
    'FIELD4': '0.004',
    'FIELD5': 'Free',
    'FIELD6': '0.002'
  },
  {
    'FIELD1': 'KNC',
    'FIELD2': 'KyberNetwork',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.22',
    'FIELD5': 'Free',
    'FIELD6': '0.11'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '8',
    'FIELD5': 'Free',
    'FIELD6': '4'
  },
  {
    'FIELD1': 'KEEP',
    'FIELD2': 'Keep Network',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '126',
    'FIELD5': 'Free',
    'FIELD6': '63'
  },
  {
    'FIELD1': 'KSM',
    'FIELD2': 'Kusama',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.00098',
    'FIELD5': 'Free',
    'FIELD6': '0.00049'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'KSM',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'LOOMOLD',
    'FIELD2': 'Old Loom Network',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '230',
    'FIELD5': 'Free',
    'FIELD6': '115'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'LEND',
    'FIELD2': 'Aave',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'LUNA',
    'FIELD2': 'Terra',
    'FIELD3': 'LUNA',
    'FIELD4': '3.9',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': 'LBA',
    'FIELD2': 'Lend Borrow Asset',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': 'LIT',
    'FIELD2': 'Litentry',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.084',
    'FIELD5': 'Free',
    'FIELD6': '0.042'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '11',
    'FIELD5': 'Free',
    'FIELD6': '5.55'
  },
  {
    'FIELD1': 'LOOM',
    'FIELD2': 'Loom Network',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '3.96',
    'FIELD5': 'Free',
    'FIELD6': '1.98'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '526',
    'FIELD5': 'Free',
    'FIELD6': '263'
  },
  {
    'FIELD1': 'LLT',
    'FIELD2': 'LLToken',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '200',
    'FIELD5': 'Free',
    'FIELD6': '100'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'LPT',
    'FIELD2': 'Livepeer',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '3.02',
    'FIELD5': 'Free',
    'FIELD6': '1.51'
  },
  {
    'FIELD1': 'LRC',
    'FIELD2': 'Loopring',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '122',
    'FIELD5': 'Free',
    'FIELD6': '61'
  },
  {
    'FIELD1': 'LSK',
    'FIELD2': 'Lisk',
    'FIELD3': 'Lisk',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'LTC',
    'FIELD2': 'Litecoin',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.0022',
    'FIELD5': 'Free',
    'FIELD6': '0.0011'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0022',
    'FIELD5': 'Free',
    'FIELD6': '0.0011'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'LTC',
    'FIELD4': '0.002',
    'FIELD5': 'Free',
    'FIELD6': '0.001'
  },
  {
    'FIELD1': 'LTO',
    'FIELD2': 'LTO Network',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '1.4',
    'FIELD5': 'Free',
    'FIELD6': '0.7'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.4',
    'FIELD5': 'Free',
    'FIELD6': '0.7'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '186',
    'FIELD5': 'Free',
    'FIELD6': '93'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'LTO',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': 'LINA',
    'FIELD2': 'Linear',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '8.58',
    'FIELD5': 'Free',
    'FIELD6': '4.29'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1712',
    'FIELD5': 'Free',
    'FIELD6': '856'
  },
  {
    'FIELD1': 'LINK',
    'FIELD2': 'ChainLink',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.002'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.015',
    'FIELD5': 'Free',
    'FIELD6': '0.0073'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1.024',
    'FIELD5': 'Free',
    'FIELD6': '0.512'
  },
  {
    'FIELD1': 'LUN',
    'FIELD2': 'Lunyr',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '3.08',
    'FIELD5': 'Free',
    'FIELD6': '1.54'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'MINA',
    'FIELD2': 'Mina',
    'FIELD3': 'Mina',
    'FIELD4': '2.5',
    'FIELD5': 'Free',
    'FIELD6': '0.5'
  },
  {
    'FIELD1': 'MITH',
    'FIELD2': 'Mithril',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '8.04',
    'FIELD5': 'Free',
    'FIELD6': '4.02'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1068',
    'FIELD5': 'Free',
    'FIELD6': '534'
  },
  {
    'FIELD1': 'MBL',
    'FIELD2': 'MovieBloc',
    'FIELD3': 'ONT',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5.17'
  },
  {
    'FIELD1': 'MTLX',
    'FIELD2': 'Mettalex',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '3',
    'FIELD5': 'Free',
    'FIELD6': '1.5'
  },
  {
    'FIELD1': 'MCO',
    'FIELD2': 'MCO',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2.82',
    'FIELD5': 'Free',
    'FIELD6': '1.41'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'MDA',
    'FIELD2': 'Moeda Loyalty Points',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.5',
    'FIELD5': 'Free',
    'FIELD6': '0.25'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '66',
    'FIELD5': 'Free',
    'FIELD6': '33'
  },
  {
    'FIELD1': 'MDT',
    'FIELD2': 'Measurable Data Token',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5.33'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1416',
    'FIELD5': 'Free',
    'FIELD6': '708'
  },
  {
    'FIELD1': 'MDX',
    'FIELD2': 'Mdex',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.24',
    'FIELD5': 'Free',
    'FIELD6': '0.12'
  },
  {
    'FIELD1': 'MFT',
    'FIELD2': 'Mainframe',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4522',
    'FIELD5': 'Free',
    'FIELD6': '2261'
  },
  {
    'FIELD1': 'MATIC',
    'FIELD2': 'Polygon',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.32',
    'FIELD5': 'Free',
    'FIELD6': '0.16'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.32',
    'FIELD5': 'Free',
    'FIELD6': '0.16'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '19.44',
    'FIELD5': 'Free',
    'FIELD6': '9.72'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'MATIC',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'MBOX',
    'FIELD2': 'MOBOX',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.082',
    'FIELD5': 'Free',
    'FIELD6': '0.041'
  },
  {
    'FIELD1': 'MIR',
    'FIELD2': 'Mirror Protocol',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.11',
    'FIELD5': 'Free',
    'FIELD6': '0.057'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '22',
    'FIELD5': 'Free',
    'FIELD6': '11'
  },
  {
    'FIELD1': 'MANA',
    'FIELD2': 'Decentraland',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '64',
    'FIELD5': 'Free',
    'FIELD6': '32'
  },
  {
    'FIELD1': 'MEETONE',
    'FIELD2': 'MEETONE',
    'FIELD3': 'EOS',
    'FIELD4': '600',
    'FIELD5': 'Free',
    'FIELD6': '300'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'MKR',
    'FIELD2': 'Maker',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.00014',
    'FIELD5': 'Free',
    'FIELD6': '0.00007'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.00014',
    'FIELD5': 'Free',
    'FIELD6': '0.000071'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.019',
    'FIELD5': 'Free',
    'FIELD6': '0.0094'
  },
  {
    'FIELD1': 'MLN',
    'FIELD2': 'Enzyme',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'MASK',
    'FIELD2': 'Mask Network',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.034',
    'FIELD5': 'Free',
    'FIELD6': '0.017'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4.64',
    'FIELD5': 'Free',
    'FIELD6': '2.32'
  },
  {
    'FIELD1': 'MOD',
    'FIELD2': 'Modum',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'MDXT',
    'FIELD2': 'MANDALA EXCHANGE TOKEN',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '200',
    'FIELD5': 'Free',
    'FIELD6': '100'
  },
  {
    'FIELD1': 'MTH',
    'FIELD2': 'Monetha',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1548',
    'FIELD5': 'Free',
    'FIELD6': '774'
  },
  {
    'FIELD1': 'MTL',
    'FIELD2': 'Metal',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '16',
    'FIELD5': 'Free',
    'FIELD6': '8.3'
  },
  {
    'FIELD1': 'NEAR',
    'FIELD2': 'NEAR Protocol',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.048',
    'FIELD5': 'Free',
    'FIELD6': '0.024'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.048',
    'FIELD5': 'Free',
    'FIELD6': '0.024'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'NEAR',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'NPXS',
    'FIELD2': 'Old Pundi X',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '9830',
    'FIELD5': 'Free',
    'FIELD6': '4915'
  },
  {
    'FIELD1': 'NEBL',
    'FIELD2': 'Neblio',
    'FIELD3': 'Neblio',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'NCASH',
    'FIELD2': 'Nucleus Vision',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '21050',
    'FIELD5': 'Free',
    'FIELD6': '10525'
  },
  {
    'FIELD1': 'NSBT',
    'FIELD2': 'Neutrino Token',
    'FIELD3': 'Waves',
    'FIELD4': '0.0076',
    'FIELD5': 'Free',
    'FIELD6': '0.0038'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'NAS',
    'FIELD2': 'Nebulas',
    'FIELD3': 'Nebulas',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'NAV',
    'FIELD2': 'Navcoin',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.96',
    'FIELD5': 'Free',
    'FIELD6': '0.48'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'NAV Coin',
    'FIELD4': '0.4',
    'FIELD5': 'Free',
    'FIELD6': '0.2'
  },
  {
    'FIELD1': 'NBS',
    'FIELD2': 'New BitShares',
    'FIELD3': 'NBS',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'NEO',
    'FIELD2': 'NEO',
    'FIELD3': 'NEP5',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'NFT',
    'FIELD2': 'APENFT',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '88590',
    'FIELD5': 'Free',
    'FIELD6': '44295'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Tron (TRC20)',
    'FIELD4': '33600',
    'FIELD5': 'Free',
    'FIELD6': '16800'
  },
  {
    'FIELD1': 'NULS',
    'FIELD2': 'Nuls',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.76',
    'FIELD5': 'Free',
    'FIELD6': '0.38'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Nuls',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'NU',
    'FIELD2': 'NuCypher',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '168',
    'FIELD5': 'Free',
    'FIELD6': '84'
  },
  {
    'FIELD1': 'NKN',
    'FIELD2': 'NKN',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '144',
    'FIELD5': 'Free',
    'FIELD6': '72'
  },
  {
    'FIELD1': 'NMR',
    'FIELD2': 'Numeraire',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1.2',
    'FIELD5': 'Free',
    'FIELD6': '0.6'
  },
  {
    'FIELD1': 'NANO',
    'FIELD2': 'NANO',
    'FIELD3': 'NANO',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'NVT',
    'FIELD2': 'NerveNetwork',
    'FIELD3': 'Nuls',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'NXS',
    'FIELD2': 'Nexus',
    'FIELD3': 'Nexus',
    'FIELD4': '0.04',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': 'OCEAN',
    'FIELD2': 'Ocean Protocol',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.52',
    'FIELD5': 'Free',
    'FIELD6': '0.26'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '68',
    'FIELD5': 'Free',
    'FIELD6': '34'
  },
  {
    'FIELD1': 'OAX',
    'FIELD2': 'openANX',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '2.14',
    'FIELD5': 'Free',
    'FIELD6': '1.07'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '284',
    'FIELD5': 'Free',
    'FIELD6': '142'
  },
  {
    'FIELD1': 'OGN',
    'FIELD2': 'OriginToken',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '56',
    'FIELD5': 'Free',
    'FIELD6': '28'
  },
  {
    'FIELD1': 'OG',
    'FIELD2': 'OG Fan Token',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.04',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Chiliz Chain (CHZ)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'OM',
    'FIELD2': 'MANTRA DAO',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.78',
    'FIELD5': 'Free',
    'FIELD6': '0.89'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '236',
    'FIELD5': 'Free',
    'FIELD6': '118'
  },
  {
    'FIELD1': 'OMG',
    'FIELD2': 'OMG Network',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '6.3',
    'FIELD5': 'Free',
    'FIELD6': '3.15'
  },
  {
    'FIELD1': 'ONE',
    'FIELD2': 'Harmony',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '8',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'ONE',
    'FIELD4': '60',
    'FIELD5': 'Free',
    'FIELD6': '0.002'
  },
  {
    'FIELD1': 'ONG',
    'FIELD2': 'Ontology Gas',
    'FIELD3': 'ONT',
    'FIELD4': '0.09',
    'FIELD5': 'Free',
    'FIELD6': '0.045'
  },
  {
    'FIELD1': 'ONT',
    'FIELD2': 'Ontology',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.42',
    'FIELD5': 'Free',
    'FIELD6': '0.21'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.42',
    'FIELD5': 'Free',
    'FIELD6': '0.21'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'ONT',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'ONX',
    'FIELD2': 'OnX.Finance',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '8.42',
    'FIELD5': 'Free',
    'FIELD6': '4.21'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'ORN',
    'FIELD2': 'Orion Protocol',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.044',
    'FIELD5': 'Free',
    'FIELD6': '0.022'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '5.92',
    'FIELD5': 'Free',
    'FIELD6': '2.96'
  },
  {
    'FIELD1': 'OST',
    'FIELD2': 'OST',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '5650',
    'FIELD5': 'Free',
    'FIELD6': '2825'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'OMOLD',
    'FIELD2': 'Old MANTRA DAO',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '82',
    'FIELD5': 'Free',
    'FIELD6': '41'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'OXT',
    'FIELD2': 'Orchid',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '144',
    'FIELD5': 'Free',
    'FIELD6': '72'
  },
  {
    'FIELD1': 'PAXG',
    'FIELD2': 'PAX Gold',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.03',
    'FIELD5': 'Free',
    'FIELD6': '0.015'
  },
  {
    'FIELD1': 'PAX',
    'FIELD2': 'Paxos Standard',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0.8'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '30',
    'FIELD5': 'Free',
    'FIELD6': '15'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'POWR',
    'FIELD2': 'PowerLedger',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '134',
    'FIELD5': 'Free',
    'FIELD6': '67'
  },
  {
    'FIELD1': 'PHA',
    'FIELD2': 'Phala.Network',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.48',
    'FIELD5': 'Free',
    'FIELD6': '0.24'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '32',
    'FIELD5': 'Free',
    'FIELD6': '16'
  },
  {
    'FIELD1': 'PHB',
    'FIELD2': 'Phoenix Global',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '44',
    'FIELD5': 'Free',
    'FIELD6': '22'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '44',
    'FIELD5': 'Free',
    'FIELD6': '22'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'NEP5',
    'FIELD4': '6',
    'FIELD5': 'Free',
    'FIELD6': '3'
  },
  {
    'FIELD1': 'PUNDIX',
    'FIELD2': 'Pundi X',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '34',
    'FIELD5': 'Free',
    'FIELD6': '17'
  },
  {
    'FIELD1': 'PNT',
    'FIELD2': 'pNetwork',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.38',
    'FIELD5': 'Free',
    'FIELD6': '0.19'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '50',
    'FIELD5': 'Free',
    'FIELD6': '25'
  },
  {
    'FIELD1': 'POA',
    'FIELD2': 'POA Network',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1508',
    'FIELD5': 'Free',
    'FIELD6': '754'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Suspended',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'POA',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'POE',
    'FIELD2': 'Po.et',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '98880',
    'FIELD5': 'Free',
    'FIELD6': '49440'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'PPT',
    'FIELD2': 'Populous',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '24',
    'FIELD5': 'Free',
    'FIELD6': '12'
  },
  {
    'FIELD1': 'PIVX',
    'FIELD2': 'PIVX',
    'FIELD3': 'PIVX',
    'FIELD4': '0.4',
    'FIELD5': 'Free',
    'FIELD6': '0.2'
  },
  {
    'FIELD1': 'PSG',
    'FIELD2': 'Paris Saint-Germain Fan Token',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Chiliz Chain (CHZ)',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': 'PERL',
    'FIELD2': 'Perlin',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '4.12',
    'FIELD5': 'Free',
    'FIELD6': '2.06'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '546',
    'FIELD5': 'Free',
    'FIELD6': '273'
  },
  {
    'FIELD1': 'PERP',
    'FIELD2': 'Perpetual Protocol',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.024',
    'FIELD5': 'Free',
    'FIELD6': '0.012'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4.96',
    'FIELD5': 'Free',
    'FIELD6': '2.48'
  },
  {
    'FIELD1': 'PERLOLD',
    'FIELD2': 'Perlin Old Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'PROS',
    'FIELD2': 'Prosper',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.13',
    'FIELD5': 'Free',
    'FIELD6': '0.063'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '16',
    'FIELD5': 'Free',
    'FIELD6': '8.34'
  },
  {
    'FIELD1': 'PROM',
    'FIELD2': 'Prometeus',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.022',
    'FIELD5': 'Free',
    'FIELD6': '0.011'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '3',
    'FIELD5': 'Free',
    'FIELD6': '1.5'
  },
  {
    'FIELD1': 'POND',
    'FIELD2': 'Marlin',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '3.82',
    'FIELD5': 'Free',
    'FIELD6': '1.91'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '506',
    'FIELD5': 'Free',
    'FIELD6': '253'
  },
  {
    'FIELD1': 'POLS',
    'FIELD2': 'Polkastarter',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.24',
    'FIELD5': 'Free',
    'FIELD6': '0.12'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '30',
    'FIELD5': 'Free',
    'FIELD6': '15'
  },
  {
    'FIELD1': 'POLY',
    'FIELD2': 'Polymath',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '72',
    'FIELD5': 'Free',
    'FIELD6': '36'
  },
  {
    'FIELD1': 'QUICK',
    'FIELD2': 'QuickSwap',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.13',
    'FIELD5': 'Free',
    'FIELD6': '0.064'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'MATIC',
    'FIELD4': '0.0006',
    'FIELD5': 'Free',
    'FIELD6': '0.0003'
  },
  {
    'FIELD1': 'QKC',
    'FIELD2': 'QuarkChain',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '17',
    'FIELD5': 'Free',
    'FIELD6': '8.85'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2352',
    'FIELD5': 'Free',
    'FIELD6': '1176'
  },
  {
    'FIELD1': 'QLC',
    'FIELD2': 'QLC Chain',
    'FIELD3': 'NEP5',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'QNT',
    'FIELD2': 'Quant',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.14',
    'FIELD5': 'Free',
    'FIELD6': '0.07'
  },
  {
    'FIELD1': 'QI',
    'FIELD2': 'QiSwap',
    'FIELD3': 'Qtum',
    'FIELD4': '0.52',
    'FIELD5': 'Free',
    'FIELD6': '0.26'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'QSP',
    'FIELD2': 'Quantstamp',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1050',
    'FIELD5': 'Free',
    'FIELD6': '525'
  },
  {
    'FIELD1': 'QTUM',
    'FIELD2': 'Qtum',
    'FIELD3': 'Qtum',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'RENBTC',
    'FIELD2': 'renBTC',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0000088',
    'FIELD5': 'Free',
    'FIELD6': '0.0000044'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.0012',
    'FIELD5': 'Free',
    'FIELD6': '0.00059'
  },
  {
    'FIELD1': 'RAY',
    'FIELD2': 'Raydium',
    'FIELD3': 'SOL',
    'FIELD4': '0.24',
    'FIELD5': 'Free',
    'FIELD6': '0.12'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'RAMP',
    'FIELD2': 'RAMP',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.06',
    'FIELD5': 'Free',
    'FIELD6': '0.53'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '142',
    'FIELD5': 'Free',
    'FIELD6': '71'
  },
  {
    'FIELD1': 'RCN',
    'FIELD2': 'Ripio Credit Network',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1160',
    'FIELD5': 'Free',
    'FIELD6': '580'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'RDN',
    'FIELD2': 'Raiden Network Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '94',
    'FIELD5': 'Free',
    'FIELD6': '47'
  },
  {
    'FIELD1': 'REN',
    'FIELD2': 'Ren',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '78',
    'FIELD5': 'Free',
    'FIELD6': '39'
  },
  {
    'FIELD1': 'REP',
    'FIELD2': 'Augur v2',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2.1',
    'FIELD5': 'Free',
    'FIELD6': '1.05'
  },
  {
    'FIELD1': 'REQ',
    'FIELD2': 'Request Network',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '242',
    'FIELD5': 'Free',
    'FIELD6': '121'
  },
  {
    'FIELD1': 'RIF',
    'FIELD2': 'RSK Infrastructure Framework',
    'FIELD3': 'RSK',
    'FIELD4': '6',
    'FIELD5': 'Free',
    'FIELD6': '3'
  },
  {
    'FIELD1': 'RLC',
    'FIELD2': 'iExecRLC',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '13',
    'FIELD5': 'Free',
    'FIELD6': '6.87'
  },
  {
    'FIELD1': 'ROSE',
    'FIELD2': 'Oasis Network',
    'FIELD3': 'ROSE',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'RSR',
    'FIELD2': 'Reserve Rights',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1488',
    'FIELD5': 'Free',
    'FIELD6': '744'
  },
  {
    'FIELD1': 'REEF',
    'FIELD2': 'Reef Finance',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '17',
    'FIELD5': 'Free',
    'FIELD6': '8.67'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2306',
    'FIELD5': 'Free',
    'FIELD6': '1153'
  },
  {
    'FIELD1': 'RVN',
    'FIELD2': 'Ravencoin',
    'FIELD3': 'Ravencoin',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'RUNE',
    'FIELD2': 'THORChain',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.048',
    'FIELD5': 'Free',
    'FIELD6': '0.024'
  },
  {
    'FIELD1': 'REPV1',
    'FIELD2': 'Augur',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'STPT',
    'FIELD2': 'Standard Tokenization Protocol',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '926',
    'FIELD5': 'Free',
    'FIELD6': '463'
  },
  {
    'FIELD1': 'SPARTA',
    'FIELD2': 'Spartan Protocol',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '4',
    'FIELD5': 'Free',
    'FIELD6': '2'
  },
  {
    'FIELD1': 'SUSD',
    'FIELD2': 'sUSD',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '30',
    'FIELD5': 'Free',
    'FIELD6': '15'
  },
  {
    'FIELD1': 'SFP',
    'FIELD2': 'SafePal',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.36',
    'FIELD5': 'Free',
    'FIELD6': '0.18'
  },
  {
    'FIELD1': 'SLPOLD',
    'FIELD2': 'Small Love Potion Old',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '614',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'SALT',
    'FIELD2': 'Salt',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10.4',
    'FIELD5': 'Free',
    'FIELD6': '5.2'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'STORM',
    'FIELD2': 'Storm',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '200',
    'FIELD5': 'Free',
    'FIELD6': '100'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'STORJ',
    'FIELD2': 'Storj',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '38',
    'FIELD5': 'Free',
    'FIELD6': '19'
  },
  {
    'FIELD1': 'SGT',
    'FIELD2': 'snglsDAO Governance Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '400',
    'FIELD5': 'Free',
    'FIELD6': '200'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'SAND',
    'FIELD2': 'The Sandbox',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '68',
    'FIELD5': 'Free',
    'FIELD6': '34'
  },
  {
    'FIELD1': 'SCRT',
    'FIELD2': 'Secret',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.19',
    'FIELD5': 'Free',
    'FIELD6': '0.097'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'SCRT',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'SBTC',
    'FIELD2': 'Super Bitcoin',
    'FIELD3': 'SBTC',
    'FIELD4': '0.001',
    'FIELD5': 'Free',
    'FIELD6': '0.0005'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'SKL',
    'FIELD2': 'SKALE Network',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '208',
    'FIELD5': 'Free',
    'FIELD6': '104'
  },
  {
    'FIELD1': 'SKY',
    'FIELD2': 'Skycoin',
    'FIELD3': 'Skycoin',
    'FIELD4': '0.04',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': 'STEEM',
    'FIELD2': 'Steem',
    'FIELD3': 'Steem',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'SLP',
    'FIELD2': 'Smooth Love Potion',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '4.96',
    'FIELD5': 'Free',
    'FIELD6': '2.48'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '660',
    'FIELD5': 'Free',
    'FIELD6': '330'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ronin',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'SNM',
    'FIELD2': 'SONM',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '264',
    'FIELD5': 'Free',
    'FIELD6': '132'
  },
  {
    'FIELD1': 'SNT',
    'FIELD2': 'Status',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '590',
    'FIELD5': 'Free',
    'FIELD6': '295'
  },
  {
    'FIELD1': 'SNX',
    'FIELD2': 'Synthetix Network Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.032',
    'FIELD5': 'Free',
    'FIELD6': '0.016'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.032',
    'FIELD5': 'Free',
    'FIELD6': '0.016'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '7.34',
    'FIELD5': 'Free',
    'FIELD6': '3.67'
  },
  {
    'FIELD1': 'SNMOLD',
    'FIELD2': 'SONM OLD',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '652',
    'FIELD5': 'Free',
    'FIELD6': '326'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'SOL',
    'FIELD2': 'Solana',
    'FIELD3': 'SOL',
    'FIELD4': '0.1',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'SRM',
    'FIELD2': 'Serum',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4.82',
    'FIELD5': 'Free',
    'FIELD6': '2.41'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'SOL',
    'FIELD4': '0.3',
    'FIELD5': 'Free',
    'FIELD6': '0.15'
  },
  {
    'FIELD1': 'SHIB',
    'FIELD2': 'SHIBA INU',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '61430',
    'FIELD5': 'Free',
    'FIELD6': '30715'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '8171444',
    'FIELD5': 'Free',
    'FIELD6': '4085722'
  },
  {
    'FIELD1': 'STX',
    'FIELD2': 'Stacks',
    'FIELD3': 'STX',
    'FIELD4': '5',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'SUB',
    'FIELD2': 'Substratum',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '40',
    'FIELD5': 'Free',
    'FIELD6': '40'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'SUN',
    'FIELD2': 'SUN',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '11',
    'FIELD5': 'Free',
    'FIELD6': '5.98'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Tron (TRC20)',
    'FIELD4': '6.44',
    'FIELD5': 'Free',
    'FIELD6': '3.22'
  },
  {
    'FIELD1': 'SUNOLD',
    'FIELD2': 'SUN OLD',
    'FIELD3': 'Tron (TRC20)',
    'FIELD4': '0.0058',
    'FIELD5': 'Free',
    'FIELD6': '0.0027'
  },
  {
    'FIELD1': 'SPARTAOLD',
    'FIELD2': 'Spartan Protocol Old',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '4',
    'FIELD5': 'Free',
    'FIELD6': '2'
  },
  {
    'FIELD1': 'SUSHI',
    'FIELD2': 'Sushi',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.036',
    'FIELD5': 'Free',
    'FIELD6': '0.018'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.036',
    'FIELD5': 'Free',
    'FIELD6': '0.018'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4.68',
    'FIELD5': 'Free',
    'FIELD6': '2.34'
  },
  {
    'FIELD1': 'SC',
    'FIELD2': 'Siacoin',
    'FIELD3': 'Siacoin',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'SXP',
    'FIELD2': 'Swipe',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.15',
    'FIELD5': 'Free',
    'FIELD6': '0.076'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.15',
    'FIELD5': 'Free',
    'FIELD6': '0.076'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': 'SYS',
    'FIELD2': 'Syscoin',
    'FIELD3': 'Syscoin',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'STRAX',
    'FIELD2': 'Stratis',
    'FIELD3': 'STRAX',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'SNGLS',
    'FIELD2': 'Breaker',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '6772',
    'FIELD5': 'Free',
    'FIELD6': '3386'
  },
  {
    'FIELD1': 'SWRV',
    'FIELD2': 'Swerve',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '48',
    'FIELD5': 'Free',
    'FIELD6': '24'
  },
  {
    'FIELD1': 'SUPER',
    'FIELD2': 'SuperFarm',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.52',
    'FIELD5': 'Free',
    'FIELD6': '0.26'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '104',
    'FIELD5': 'Free',
    'FIELD6': '52'
  },
  {
    'FIELD1': 'STMX',
    'FIELD2': 'StormX',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1610',
    'FIELD5': 'Free',
    'FIELD6': '805'
  },
  {
    'FIELD1': 'TRIG',
    'FIELD2': 'Triggers',
    'FIELD3': 'Triggers',
    'FIELD4': '51',
    'FIELD5': 'Free',
    'FIELD6': '50'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'TUSD',
    'FIELD2': 'TrueUSD',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.4',
    'FIELD5': 'Free',
    'FIELD6': '0.2'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '30',
    'FIELD5': 'Free',
    'FIELD6': '15'
  },
  {
    'FIELD1': 'TKO',
    'FIELD2': 'Tokocrypto',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.098'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.098'
  },
  {
    'FIELD1': 'TFUEL',
    'FIELD2': 'Theta Fuel',
    'FIELD3': 'Theta Token',
    'FIELD4': '4.96',
    'FIELD5': 'Free',
    'FIELD6': '2.48'
  },
  {
    'FIELD1': 'TROY',
    'FIELD2': 'Troy',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '48',
    'FIELD5': 'Free',
    'FIELD6': '24'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '6532',
    'FIELD5': 'Free',
    'FIELD6': '3266'
  },
  {
    'FIELD1': 'TLM',
    'FIELD2': 'Alien Worlds',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '396',
    'FIELD5': 'Free',
    'FIELD6': '198'
  },
  {
    'FIELD1': 'TNB',
    'FIELD2': 'Time New Bank',
    'FIELD3': '',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'TNT',
    'FIELD2': 'Tierion',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4140',
    'FIELD5': 'Free',
    'FIELD6': '2070'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'TOMO',
    'FIELD2': 'TomoChain',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.18',
    'FIELD5': 'Free',
    'FIELD6': '0.089'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '22',
    'FIELD5': 'Free',
    'FIELD6': '11'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'TOMO',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'TRB',
    'FIELD2': 'Tellor Tributes',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1.02',
    'FIELD5': 'Free',
    'FIELD6': '0.51'
  },
  {
    'FIELD1': 'TRU',
    'FIELD2': 'TrueFi',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.9',
    'FIELD5': 'Free',
    'FIELD6': '0.45'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '120',
    'FIELD5': 'Free',
    'FIELD6': '60'
  },
  {
    'FIELD1': 'TRX',
    'FIELD2': 'TRON',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '3.74',
    'FIELD5': 'Free',
    'FIELD6': '1.87'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '3.74',
    'FIELD5': 'Free',
    'FIELD6': '1.87'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '494',
    'FIELD5': 'Free',
    'FIELD6': '247'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Tron (TRC20)',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'TORN',
    'FIELD2': 'Tornado Cash',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.92',
    'FIELD5': 'Free',
    'FIELD6': '0.46'
  },
  {
    'FIELD1': 'TVK',
    'FIELD2': 'Terra Virtua',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '214',
    'FIELD5': 'Free',
    'FIELD6': '107'
  },
  {
    'FIELD1': 'TWT',
    'FIELD2': 'Trust Wallet Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.34',
    'FIELD5': 'Free',
    'FIELD6': '0.17'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.34',
    'FIELD5': 'Free',
    'FIELD6': '0.17'
  },
  {
    'FIELD1': 'THETA',
    'FIELD2': 'Theta Token',
    'FIELD3': 'Theta Token',
    'FIELD4': '0.24',
    'FIELD5': 'Free',
    'FIELD6': '0.12'
  },
  {
    'FIELD1': 'TBCC',
    'FIELD2': 'TBCC',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'TCT',
    'FIELD2': 'TokenClub Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '11',
    'FIELD5': 'Free',
    'FIELD6': '5.6'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '11',
    'FIELD5': 'Free',
    'FIELD6': '5.6'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1488',
    'FIELD5': 'Free',
    'FIELD6': '744'
  },
  {
    'FIELD1': 'TRIBE',
    'FIELD2': 'Tribe',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '84',
    'FIELD5': 'Free',
    'FIELD6': '42'
  },
  {
    'FIELD1': 'UMA',
    'FIELD2': 'UMA',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '5.14',
    'FIELD5': 'Free',
    'FIELD6': '2.57'
  },
  {
    'FIELD1': 'UND',
    'FIELD2': 'Unification',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '5'
  },
  {
    'FIELD1': 'UNI',
    'FIELD2': 'Uniswap',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.017',
    'FIELD5': 'Free',
    'FIELD6': '0.0087'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.017',
    'FIELD5': 'Free',
    'FIELD6': '0.0087'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2.32',
    'FIELD5': 'Free',
    'FIELD6': '1.16'
  },
  {
    'FIELD1': 'UNFI',
    'FIELD2': 'Unifi Protocol DAO',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.038',
    'FIELD5': 'Free',
    'FIELD6': '0.019'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '4.94',
    'FIELD5': 'Free',
    'FIELD6': '2.47'
  },
  {
    'FIELD1': 'UTK',
    'FIELD2': 'Utrust',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '142',
    'FIELD5': 'Free',
    'FIELD6': '71'
  },
  {
    'FIELD1': 'USDT',
    'FIELD2': 'TetherUS',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0.8'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '50',
    'FIELD5': 'Free',
    'FIELD6': '25'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Tron (TRC20)',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'USDS',
    'FIELD2': 'StableUSD',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0',
    'FIELD5': 'Free',
    'FIELD6': '0'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '4',
    'FIELD5': 'Free',
    'FIELD6': '2'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'USDP',
    'FIELD2': 'Pax Dollar',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Suspended',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0.8'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '50',
    'FIELD5': 'Free',
    'FIELD6': '25'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'USDC',
    'FIELD2': 'USD Coin',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0.8'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '50',
    'FIELD5': 'Free',
    'FIELD6': '25'
  },
  {
    'FIELD1': 'UFT',
    'FIELD2': 'UniLend',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.36',
    'FIELD5': 'Free',
    'FIELD6': '0.18'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '46',
    'FIELD5': 'Free',
    'FIELD6': '23'
  },
  {
    'FIELD1': 'VITE',
    'FIELD2': 'VITE',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '5.12',
    'FIELD5': 'Free',
    'FIELD6': '2.56'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'VITE',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'VTHO',
    'FIELD2': 'VeThor Token',
    'FIELD3': 'VeChain',
    'FIELD4': '400',
    'FIELD5': 'Free',
    'FIELD6': '200'
  },
  {
    'FIELD1': 'VRT',
    'FIELD2': 'Venus Reward Token',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '94',
    'FIELD5': 'Free',
    'FIELD6': '47'
  },
  {
    'FIELD1': 'VIDT',
    'FIELD2': 'VIDT Datalink',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.42',
    'FIELD5': 'Free',
    'FIELD6': '0.21'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '56',
    'FIELD5': 'Free',
    'FIELD6': '28'
  },
  {
    'FIELD1': 'VAB',
    'FIELD2': 'Vabble',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '284',
    'FIELD5': 'Free',
    'FIELD6': '142'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'VAI',
    'FIELD2': 'Vai',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0.8'
  },
  {
    'FIELD1': 'VET',
    'FIELD2': 'VeChain',
    'FIELD3': 'VeChain',
    'FIELD4': '40',
    'FIELD5': 'Free',
    'FIELD6': '20'
  },
  {
    'FIELD1': 'VGX',
    'FIELD2': 'Voyager Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '20',
    'FIELD5': 'Free',
    'FIELD6': '10'
  },
  {
    'FIELD1': 'VIB',
    'FIELD2': 'Viberate',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '1152',
    'FIELD5': 'Free',
    'FIELD6': '576'
  },
  {
    'FIELD1': 'VIA',
    'FIELD2': 'Viacoin',
    'FIELD3': 'Viacoin',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'VRAB',
    'FIELD2': 'Verasity',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '200',
    'FIELD5': 'Free',
    'FIELD6': '100'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '600',
    'FIELD5': 'Free',
    'FIELD6': '300'
  },
  {
    'FIELD1': 'WING',
    'FIELD2': 'Wing Token',
    'FIELD3': 'ONT',
    'FIELD4': '0.0046',
    'FIELD5': 'Free',
    'FIELD6': '0.0023'
  },
  {
    'FIELD1': 'WNXM',
    'FIELD2': 'Wrapped NXM',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.82',
    'FIELD5': 'Free',
    'FIELD6': '0.41'
  },
  {
    'FIELD1': 'WAVES',
    'FIELD2': 'Waves',
    'FIELD3': 'Waves',
    'FIELD4': '0.004',
    'FIELD5': 'Free',
    'FIELD6': '0.002'
  },
  {
    'FIELD1': 'WPR',
    'FIELD2': 'WePower',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '3224',
    'FIELD5': 'Free',
    'FIELD6': '1612'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'WABI',
    'FIELD2': 'TAEL',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '248',
    'FIELD5': 'Free',
    'FIELD6': '124'
  },
  {
    'FIELD1': 'WRX',
    'FIELD2': 'WazirX',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.34',
    'FIELD5': 'Free',
    'FIELD6': '0.17'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.34',
    'FIELD5': 'Free',
    'FIELD6': '0.17'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '46',
    'FIELD5': 'Free',
    'FIELD6': '23'
  },
  {
    'FIELD1': 'WTC',
    'FIELD2': 'Walton',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '50',
    'FIELD5': 'Free',
    'FIELD6': '25'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'WTC',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'WINGS',
    'FIELD2': 'WINGS',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '40',
    'FIELD5': 'Free',
    'FIELD6': '20'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'WBNB',
    'FIELD2': 'Wrapped BNB',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.002'
  },
  {
    'FIELD1': 'WETH',
    'FIELD2': 'Wrapped Ether',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.02',
    'FIELD5': 'Free',
    'FIELD6': '0.01'
  },
  {
    'FIELD1': 'WBTC',
    'FIELD2': 'Wrapped Bitcoin',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.0012',
    'FIELD5': 'Free',
    'FIELD6': '0.00059'
  },
  {
    'FIELD1': 'WAN',
    'FIELD2': 'Wanchain',
    'FIELD3': 'Wanchain',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'WAXP',
    'FIELD2': 'WAX',
    'FIELD3': 'WAX',
    'FIELD4': '3',
    'FIELD5': 'Free',
    'FIELD6': '1.5'
  },
  {
    'FIELD1': 'WIN',
    'FIELD2': 'WINK',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '774',
    'FIELD5': 'Free',
    'FIELD6': '387'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '774',
    'FIELD5': 'Free',
    'FIELD6': '387'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Tron (TRC20)',
    'FIELD4': '412',
    'FIELD5': 'Free',
    'FIELD6': '206'
  },
  {
    'FIELD1': 'XPR',
    'FIELD2': 'Proton',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'XRP',
    'FIELD2': 'Ripple',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.38',
    'FIELD5': 'Free',
    'FIELD6': '0.19'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.38',
    'FIELD5': 'Free',
    'FIELD6': '0.19'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'XRP',
    'FIELD4': '20.25',
    'FIELD5': 'Free',
    'FIELD6': '0.25'
  },
  {
    'FIELD1': 'XTZ',
    'FIELD2': 'Tezos',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.056',
    'FIELD5': 'Free',
    'FIELD6': '0.028'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.1',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Tezos',
    'FIELD4': '1',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'XDATA',
    'FIELD2': 'Streamr XDATA',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '286',
    'FIELD5': 'Free',
    'FIELD6': '143'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'XVG',
    'FIELD2': 'Verge',
    'FIELD3': 'Verge',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': 'XVS',
    'FIELD2': 'Venus',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.012',
    'FIELD5': 'Free',
    'FIELD6': '0.0062'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.012',
    'FIELD5': 'Free',
    'FIELD6': '0.0062'
  },
  {
    'FIELD1': 'XRPBULL',
    'FIELD2': '3X Long XRP Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.0028',
    'FIELD5': 'Free',
    'FIELD6': '0.0014'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '0.15',
    'FIELD5': 'Free',
    'FIELD6': '0.076'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'XYM',
    'FIELD2': 'Symbol',
    'FIELD3': 'Symbol',
    'FIELD4': '0.2',
    'FIELD5': 'Free',
    'FIELD6': '0.1'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Deposit Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'XRPBEAR',
    'FIELD2': '3X Short XRP Token',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.000044',
    'FIELD5': 'Free',
    'FIELD6': '0.000022'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '0.0024',
    'FIELD5': 'Free',
    'FIELD6': '0.0012'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Withdrawal Suspended',
    'FIELD4': '',
    'FIELD5': '',
    'FIELD6': ''
  },
  {
    'FIELD1': 'XEC',
    'FIELD2': 'eCash',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1892',
    'FIELD5': 'Free',
    'FIELD6': '946'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'eCash',
    'FIELD4': '20000',
    'FIELD5': 'Free',
    'FIELD6': '10000'
  },
  {
    'FIELD1': 'XEM',
    'FIELD2': 'NEM',
    'FIELD3': 'NEM',
    'FIELD4': '8',
    'FIELD5': 'Free',
    'FIELD6': '4'
  },
  {
    'FIELD1': 'XLM',
    'FIELD2': 'Stellar Lumens',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '1.24',
    'FIELD5': 'Free',
    'FIELD6': '0.62'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Stellar Lumens',
    'FIELD4': '10',
    'FIELD5': 'Free',
    'FIELD6': '0.02'
  },
  {
    'FIELD1': 'XMR',
    'FIELD2': 'Monero',
    'FIELD3': 'Monero',
    'FIELD4': '0.0002',
    'FIELD5': 'Free',
    'FIELD6': '0.0001'
  },
  {
    'FIELD1': 'YOYO',
    'FIELD2': 'YOYOW',
    'FIELD3': 'YOYOW',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'YFII',
    'FIELD2': 'DFI.Money',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.000094',
    'FIELD5': 'Free',
    'FIELD6': '0.000047'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.000094',
    'FIELD5': 'Free',
    'FIELD6': '0.000047'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.012',
    'FIELD5': 'Free',
    'FIELD6': '0.0062'
  },
  {
    'FIELD1': 'YFI',
    'FIELD2': 'yearn.finance',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.000012',
    'FIELD5': 'Free',
    'FIELD6': '0.000006'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.000012',
    'FIELD5': 'Free',
    'FIELD6': '0.000006'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '0.0016',
    'FIELD5': 'Free',
    'FIELD6': '0.0008'
  },
  {
    'FIELD1': 'ZRX',
    'FIELD2': '0x',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '52',
    'FIELD5': 'Free',
    'FIELD6': '26'
  },
  {
    'FIELD1': 'ZCX',
    'FIELD2': 'ZEN Exchange Token',
    'FIELD3': 'Ethereum (ERC20)',
    'FIELD4': '2',
    'FIELD5': 'Free',
    'FIELD6': '1'
  },
  {
    'FIELD1': 'ZEC',
    'FIELD2': 'Zcash',
    'FIELD3': 'Binance Chain (BEP2)',
    'FIELD4': '0.0032',
    'FIELD5': 'Free',
    'FIELD6': '0.0016'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '0.0032',
    'FIELD5': 'Free',
    'FIELD6': '0.0016'
  },
  {
    'FIELD1': '',
    'FIELD2': '',
    'FIELD3': 'Zcash',
    'FIELD4': '0.01',
    'FIELD5': 'Free',
    'FIELD6': '0.001'
  },
  {
    'FIELD1': 'ZEN',
    'FIELD2': 'Horizen',
    'FIELD3': 'Horizen',
    'FIELD4': '0.004',
    'FIELD5': 'Free',
    'FIELD6': '0.002'
  },
  {
    'FIELD1': 'ZIL',
    'FIELD2': 'Zilliqa',
    'FIELD3': 'Binance Smart Chain (BEP20)',
    'FIELD4': '3.9',
    'FIELD5': 'Free',
    'FIELD6': '1.95'
  },
]
const mandalaFees = new Map(rawData
  .filter(token => !!token['FIELD1'] && !!token['FIELD7'])
  .map(token => [token['FIELD1'], Number(token['FIELD7'])]))

module.exports.mandalaFees = mandalaFees


