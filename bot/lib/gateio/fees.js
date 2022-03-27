const coinKey = "Coin"
const withdrawalKey = "Withdrawal Fee"
let gateIOFees = [
  {
    "Coin": "NEO",
    "Withdrawal Fee": "",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 18,
    "Minimum Withdrawal Amount": "1 NEO"
  },
  {
    "Coin": "Prophet Set",
    "Withdrawal Fee": "0.01 PPS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.11 PPS"
  },
  {
    "Coin": "EOSADD",
    "Withdrawal Fee": "20 ADD",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "20.1 ADD"
  },
  {
    "Coin": "MEET.ONE",
    "Withdrawal Fee": "5 MEETONE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "5.1 MEETONE"
  },
  {
    "Coin": "Bitcoin Faith",
    "Withdrawal Fee": "0.1 BTF",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.2 BTF"
  },
  {
    "Coin": "Wings",
    "Withdrawal Fee": "0.1 WINGS",
    "Best in Market": "at Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.2 WINGS"
  },
  {
    "Coin": "Conflux",
    "Withdrawal Fee": "0.01 CFX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "0.11 CFX"
  },
  {
    "Coin": "Stellar",
    "Withdrawal Fee": "0.01 XLM",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 24,
    "Minimum Withdrawal Amount": "1.01 XLM"
  },
  {
    "Coin": "Hurify",
    "Withdrawal Fee": "10 HUR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "10.1 HUR"
  },
  {
    "Coin": "Lunyr",
    "Withdrawal Fee": "0.2 LUN",
    "Best in Market": "at Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "0.3 LUN"
  },
  {
    "Coin": "Lendroid Support Token",
    "Withdrawal Fee": "10 LST",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "10.1 LST"
  },
  {
    "Coin": "ThunderCore",
    "Withdrawal Fee": "1 TT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "1.1 TT"
  },
  {
    "Coin": "SUN",
    "Withdrawal Fee": "400 SUN",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "400.1 SUN"
  },
  {
    "Coin": "Nebula AI",
    "Withdrawal Fee": "20 NBAI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "20.1 NBAI"
  },
  {
    "Coin": "CryptoPlanes",
    "Withdrawal Fee": "920 CPAN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "920.1 CPAN"
  },
  {
    "Coin": "ShipChain",
    "Withdrawal Fee": "10 SHIP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "10.1 SHIP"
  },
  {
    "Coin": "Traxia",
    "Withdrawal Fee": "20 TMT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "20.1 TMT"
  },
  {
    "Coin": "Oasis Network",
    "Withdrawal Fee": "0.1 ROSE",
    "Best in Market": "0.01 ROSEat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "0.2 ROSE"
  },
  {
    "Coin": "Pundi X [OLD]",
    "Withdrawal Fee": "40 NPXS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "40.1 NPXS"
  },
  {
    "Coin": "100xCoin",
    "Withdrawal Fee": "30000000 100X",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "30000000.1 100X"
  },
  {
    "Coin": "BitKan",
    "Withdrawal Fee": "20 KAN",
    "Best in Market": "15 KANat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "20.1 KAN"
  },
  {
    "Coin": "Decentral Games",
    "Withdrawal Fee": "0.13 DG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.23 DG"
  },
  {
    "Coin": "Bitcoin God",
    "Withdrawal Fee": "0.1 GOD",
    "Best in Market": "0.005 GODat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.2 GOD"
  },
  {
    "Coin": "Ravencoin",
    "Withdrawal Fee": "1 RVN",
    "Best in Market": "0.8 RVNat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "1.1 RVN"
  },
  {
    "Coin": "TRON",
    "Withdrawal Fee": "1 TRX",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 28,
    "Minimum Withdrawal Amount": "1.1 TRX"
  },
  {
    "Coin": "IOTA",
    "Withdrawal Fee": "0.1 MIOTA",
    "Best in Market": "at Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "0.2 MIOTA"
  },
  {
    "Coin": "Education Ecosystem",
    "Withdrawal Fee": "10 LEDU",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "10.1 LEDU"
  },
  {
    "Coin": "Genesis Vision",
    "Withdrawal Fee": "0.2 GVT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.3 GVT"
  },
  {
    "Coin": "Waltonchain",
    "Withdrawal Fee": "0.2 WTC",
    "Best in Market": "0.008 WTCat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "0.3 WTC"
  },
  {
    "Coin": "KIMCHI.finance",
    "Withdrawal Fee": "1400 KIMCHI",
    "Best in Market": "2 KIMCHIat BW",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1400.1 KIMCHI"
  },
  {
    "Coin": "Visor",
    "Withdrawal Fee": "51 VISR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "51.1 VISR"
  },
  {
    "Coin": "PAID Network",
    "Withdrawal Fee": "0.5 PAID",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.6 PAID"
  },
  {
    "Coin": "Permission Coin",
    "Withdrawal Fee": "1500 ASK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1500.1 ASK"
  },
  {
    "Coin": "Lisk",
    "Withdrawal Fee": "0.1 LSK",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "0.2 LSK"
  },
  {
    "Coin": "Everipedia",
    "Withdrawal Fee": "20 IQ",
    "Best in Market": "0.1 IQat CREX24",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "20.1 IQ"
  },
  {
    "Coin": "LLToken",
    "Withdrawal Fee": "10 LLT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "10.1 LLT"
  },
  {
    "Coin": "Hedera",
    "Withdrawal Fee": "1 HBAR",
    "Best in Market": "0.1 HBARat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "1.1 HBAR"
  },
  {
    "Coin": "BitcoinX",
    "Withdrawal Fee": "3400 BCX",
    "Best in Market": "0.5 BCXat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "3400.1 BCX"
  },
  {
    "Coin": "Aeron",
    "Withdrawal Fee": "2700 ARNX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2700.1 ARNX"
  },
  {
    "Coin": "WaultSwap",
    "Withdrawal Fee": "1500 WEX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1500.1 WEX"
  },
  {
    "Coin": "Alephium",
    "Withdrawal Fee": "1 ALPH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1.1 ALPH"
  },
  {
    "Coin": "Bytecoin",
    "Withdrawal Fee": "2600 BCN",
    "Best in Market": "0.1 BCNat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "2600.1 BCN"
  },
  {
    "Coin": "Ontology",
    "Withdrawal Fee": "1 ONT",
    "Best in Market": "0.1 ONTat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 13,
    "Minimum Withdrawal Amount": "2 ONT"
  },
  {
    "Coin": "Pirate Chain",
    "Withdrawal Fee": "0.5 ARRR",
    "Best in Market": "0.01 ARRRat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "0.6 ARRR"
  },
  {
    "Coin": "eCash",
    "Withdrawal Fee": "10000 XEC",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "10000.1 XEC"
  },
  {
    "Coin": "GateToken",
    "Withdrawal Fee": "0.16 GT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "0.26 GT"
  },
  {
    "Coin": "CryptoMines Eternal",
    "Withdrawal Fee": "1.8 ETERNAL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1.9 ETERNAL"
  },
  {
    "Coin": "YAM v2",
    "Withdrawal Fee": "0.1 YAMV2",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.2 YAMV2"
  },
  {
    "Coin": "Wall Street Games",
    "Withdrawal Fee": "70000000 WSG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "70000000.1 WSG"
  },
  {
    "Coin": "Wonderland",
    "Withdrawal Fee": "0.0037 TIME",
    "Best in Market": "0.000017 TIMEat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.1037 TIME"
  },
  {
    "Coin": "Altair",
    "Withdrawal Fee": "20 AIR",
    "Best in Market": "3 AIRat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "20.1 AIR"
  },
  {
    "Coin": "BitTorrent",
    "Withdrawal Fee": "740000 BTT",
    "Best in Market": "at Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "740000.1 BTT"
  },
  {
    "Coin": "BXH Token",
    "Withdrawal Fee": "120 BXH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "120.1 BXH"
  },
  {
    "Coin": "QiSwap",
    "Withdrawal Fee": "29 QI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "29.1 QI"
  },
  {
    "Coin": "Coinversation",
    "Withdrawal Fee": "20 CTO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "20.1 CTO"
  },
  {
    "Coin": "ThetaDrop",
    "Withdrawal Fee": "58 TDROP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "58.1 TDROP"
  },
  {
    "Coin": "ChainX",
    "Withdrawal Fee": "1.3 PCX",
    "Best in Market": "0.1 PCXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1.4 PCX"
  },
  {
    "Coin": "XDC Network",
    "Withdrawal Fee": "37 XDC",
    "Best in Market": "0.01 XDCat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "37.1 XDC"
  },
  {
    "Coin": "Gaia Everworld",
    "Withdrawal Fee": "37 GAIA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "37.1 GAIA"
  },
  {
    "Coin": "Universal Liquidity Union",
    "Withdrawal Fee": "1.6 ULU",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1.7 ULU"
  },
  {
    "Coin": "NKN",
    "Withdrawal Fee": "10 NKN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "10.1 NKN"
  },
  {
    "Coin": "Akash Network",
    "Withdrawal Fee": "1.7 AKT",
    "Best in Market": "0.01 AKTat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "1.8 AKT"
  },
  {
    "Coin": "Moonbeam",
    "Withdrawal Fee": "0.81 GLMR",
    "Best in Market": "0.01 GLMRat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "0.91 GLMR"
  },
  {
    "Coin": "Reef Finance",
    "Withdrawal Fee": "200 REEF",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "200.1 REEF"
  },
  {
    "Coin": "Harmony",
    "Withdrawal Fee": "14 ONE",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "14.1 ONE"
  },
  {
    "Coin": "Nebulas",
    "Withdrawal Fee": "10 NAS",
    "Best in Market": "0.08 NASat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "10.1 NAS"
  },
  {
    "Coin": "Zcash",
    "Withdrawal Fee": "0.019 ZEC",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 19,
    "Minimum Withdrawal Amount": "0.029 ZEC"
  },
  {
    "Coin": "CertiK",
    "Withdrawal Fee": "1.9 CTK",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "2 CTK"
  },
  {
    "Coin": "GoChain",
    "Withdrawal Fee": "100 GO",
    "Best in Market": "1 GOat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "100.1 GO"
  },
  {
    "Coin": "Aeternity",
    "Withdrawal Fee": "23 AE",
    "Best in Market": "0.1 AEat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "23.1 AE"
  },
  {
    "Coin": "Proton",
    "Withdrawal Fee": "190 XPR",
    "Best in Market": "0.8 XPRat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "190.1 XPR"
  },
  {
    "Coin": "Nervos Network",
    "Withdrawal Fee": "160 CKB",
    "Best in Market": "0.01 CKBat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "360 CKB"
  },
  {
    "Coin": "PolyDoge",
    "Withdrawal Fee": "100000000 POLYDOGE",
    "Best in Market": "10000000 POLYDOGEat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "100000000.1 POLYDOGE"
  },
  {
    "Coin": "NextDAO",
    "Withdrawal Fee": "2200 NAX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2200.1 NAX"
  },
  {
    "Coin": "WaykiChain Governance Coin",
    "Withdrawal Fee": "1500 WGRT",
    "Best in Market": "10 WGRTat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1500.1 WGRT"
  },
  {
    "Coin": "Monero",
    "Withdrawal Fee": "0.013 XMR",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 18,
    "Minimum Withdrawal Amount": "0.113 XMR"
  },
  {
    "Coin": "Monsoon Finance",
    "Withdrawal Fee": "120 MCASH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "120.1 MCASH"
  },
  {
    "Coin": "Switcheo",
    "Withdrawal Fee": "150 SWTH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "150.1 SWTH"
  },
  {
    "Coin": "ICON",
    "Withdrawal Fee": "3.1 ICX",
    "Best in Market": "0.02 ICXat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "3.2 ICX"
  },
  {
    "Coin": "New BitShares",
    "Withdrawal Fee": "180 NBS",
    "Best in Market": "1 NBSat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "180.1 NBS"
  },
  {
    "Coin": "Spookyswap",
    "Withdrawal Fee": "0.13 BOO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.23 BOO"
  },
  {
    "Coin": "Handshake",
    "Withdrawal Fee": "10 HNS",
    "Best in Market": "0.1 HNSat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "10.1 HNS"
  },
  {
    "Coin": "Trust Wallet Token",
    "Withdrawal Fee": "4.1 TWT",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "4.2 TWT"
  },
  {
    "Coin": "DataHighway",
    "Withdrawal Fee": "0.35 DHX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.45 DHX"
  },
  {
    "Coin": "Symbol",
    "Withdrawal Fee": "13 XYM",
    "Best in Market": "0.1 XYMat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "13.1 XYM"
  },
  {
    "Coin": "TomoChain",
    "Withdrawal Fee": "2.1 TOMO",
    "Best in Market": "0.01 TOMOat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "2.2 TOMO"
  },
  {
    "Coin": "Voxies",
    "Withdrawal Fee": "2 VOXEL",
    "Best in Market": "0.28 VOXELat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2.1 VOXEL"
  },
  {
    "Coin": "THORChain",
    "Withdrawal Fee": "0.55 RUNE",
    "Best in Market": "0.025 RUNEat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "0.65 RUNE"
  },
  {
    "Coin": "Polkadot",
    "Withdrawal Fee": "0.12 DOT",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 21,
    "Minimum Withdrawal Amount": "2.12 DOT"
  },
  {
    "Coin": "Band Protocol",
    "Withdrawal Fee": "0.51 BAND",
    "Best in Market": "0.01 BANDat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 19,
    "Minimum Withdrawal Amount": "0.61 BAND"
  },
  {
    "Coin": "Ink",
    "Withdrawal Fee": "2100 INK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2100.1 INK"
  },
  {
    "Coin": "Fetch.ai",
    "Withdrawal Fee": "7 FET",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "7.1 FET"
  },
  {
    "Coin": "Acala",
    "Withdrawal Fee": "1.8 ACA",
    "Best in Market": "0.02 ACAat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "1.9 ACA"
  },
  {
    "Coin": "Telos",
    "Withdrawal Fee": "1.9 TLOS",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "2 TLOS"
  },
  {
    "Coin": "Bytom",
    "Withdrawal Fee": "74 BTM",
    "Best in Market": "0.1 BTMat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "74.1 BTM"
  },
  {
    "Coin": "Theta Network",
    "Withdrawal Fee": "0.72 THETA",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "0.82 THETA"
  },
  {
    "Coin": "EOS",
    "Withdrawal Fee": "0.93 EOS",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 24,
    "Minimum Withdrawal Amount": "1.03 EOS"
  },
  {
    "Coin": "Kava",
    "Withdrawal Fee": "0.66 KAVA",
    "Best in Market": "0.001 KAVAat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "0.76 KAVA"
  },
  {
    "Coin": "COCOS BCX",
    "Withdrawal Fee": "1.7 COCOS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1.8 COCOS"
  },
  {
    "Coin": "Pangolin",
    "Withdrawal Fee": "6.9 PNG",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "7 PNG"
  },
  {
    "Coin": "Cosmos",
    "Withdrawal Fee": "0.081 ATOM",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 18,
    "Minimum Withdrawal Amount": "0.181 ATOM"
  },
  {
    "Coin": "Bitcoin SV",
    "Withdrawal Fee": "0.024 BSV",
    "Best in Market": "0.0001 BSVat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 16,
    "Minimum Withdrawal Amount": "0.124 BSV"
  },
  {
    "Coin": "Swop",
    "Withdrawal Fee": "0.48 SWOP",
    "Best in Market": "0.1 SWOPat Tidex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.58 SWOP"
  },
  {
    "Coin": "Internet Computer",
    "Withdrawal Fee": "0.11 ICP",
    "Best in Market": "0.0002 ICPat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "0.21 ICP"
  },
  {
    "Coin": "Shyft Network",
    "Withdrawal Fee": "6.7 SHFT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "6.8 SHFT"
  },
  {
    "Coin": "Hydra",
    "Withdrawal Fee": "0.23 HYDRA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.33 HYDRA"
  },
  {
    "Coin": "BitShares",
    "Withdrawal Fee": "100 BTS",
    "Best in Market": "1 BTSat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "100.1 BTS"
  },
  {
    "Coin": "Grin",
    "Withdrawal Fee": "14 GRIN",
    "Best in Market": "0.01 GRINat OKCoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "14.1 GRIN"
  },
  {
    "Coin": "Karura",
    "Withdrawal Fee": "1.5 KAR",
    "Best in Market": "0.01 KARat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "1.6 KAR"
  },
  {
    "Coin": "Dock",
    "Withdrawal Fee": "58 DOCK",
    "Best in Market": "4.2 DOCKat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "58.1 DOCK"
  },
  {
    "Coin": "BEAM",
    "Withdrawal Fee": "6.5 BEAM",
    "Best in Market": "0.005 BEAMat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "6.6 BEAM"
  },
  {
    "Coin": "Fedoracoin",
    "Withdrawal Fee": "320000 TIPS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "320000.1 TIPS"
  },
  {
    "Coin": "Qbao",
    "Withdrawal Fee": "360 QBT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "360.1 QBT"
  },
  {
    "Coin": "Qtum",
    "Withdrawal Fee": "0.34 QTUM",
    "Best in Market": "0.008 QTUMat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 21,
    "Minimum Withdrawal Amount": "0.44 QTUM"
  },
  {
    "Coin": "TaleCraft",
    "Withdrawal Fee": "5.9 CRAFT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "6 CRAFT"
  },
  {
    "Coin": "Zeepin",
    "Withdrawal Fee": "3000 ZPT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3000.1 ZPT"
  },
  {
    "Coin": "Tezos",
    "Withdrawal Fee": "0.65 XTZ",
    "Best in Market": "0.08 XTZat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 20,
    "Minimum Withdrawal Amount": "0.75 XTZ"
  },
  {
    "Coin": "IoTeX",
    "Withdrawal Fee": "27 IOTX",
    "Best in Market": "0.08 IOTXat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "27.1 IOTX"
  },
  {
    "Coin": "Verge",
    "Withdrawal Fee": "210 XVG",
    "Best in Market": "0.1 XVGat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "210.1 XVG"
  },
  {
    "Coin": "Travala.com",
    "Withdrawal Fee": "1.7 AVA",
    "Best in Market": "0.25478745 AVAat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "1.8 AVA"
  },
  {
    "Coin": "Kintsugi",
    "Withdrawal Fee": "0.14 KINT",
    "Best in Market": "0.1 KINTat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.24 KINT"
  },
  {
    "Coin": "Playermon",
    "Withdrawal Fee": "140 PYM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "140.1 PYM"
  },
  {
    "Coin": "Mobius",
    "Withdrawal Fee": "86 MOBI",
    "Best in Market": "0.001 MOBIat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "86.1 MOBI"
  },
  {
    "Coin": "Centrifuge",
    "Withdrawal Fee": "3.8 CFG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "3.9 CFG"
  },
  {
    "Coin": "Persistence",
    "Withdrawal Fee": "0.66 XPRT",
    "Best in Market": "0.004 XPRTat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "0.76 XPRT"
  },
  {
    "Coin": "Zilliqa",
    "Withdrawal Fee": "49 ZIL",
    "Best in Market": "at Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "49.1 ZIL"
  },
  {
    "Coin": "aelf",
    "Withdrawal Fee": "6.7 ELF",
    "Best in Market": "1 ELFat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "6.8 ELF"
  },
  {
    "Coin": "Ethereum Classic",
    "Withdrawal Fee": "0.078 ETC",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 26,
    "Minimum Withdrawal Amount": "0.178 ETC"
  },
  {
    "Coin": "Swingby",
    "Withdrawal Fee": "150 SWINGBY",
    "Best in Market": "10 SWINGBYat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "150.1 SWINGBY"
  },
  {
    "Coin": "IOST",
    "Withdrawal Fee": "91 IOST",
    "Best in Market": "0.8 IOSTat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 13,
    "Minimum Withdrawal Amount": "91.1 IOST"
  },
  {
    "Coin": "Hathor",
    "Withdrawal Fee": "3.8 HTR",
    "Best in Market": "0.01 HTRat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "3.9 HTR"
  },
  {
    "Coin": "Project WITH",
    "Withdrawal Fee": "180 WIKEN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "180.1 WIKEN"
  },
  {
    "Coin": "MovieBloc",
    "Withdrawal Fee": "370 MBL",
    "Best in Market": "4.58 MBLat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "370.1 MBL"
  },
  {
    "Coin": "Avalanche",
    "Withdrawal Fee": "0.028 AVAX",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 15,
    "Minimum Withdrawal Amount": "0.128 AVAX"
  },
  {
    "Coin": "Edgeware",
    "Withdrawal Fee": "460 EDG",
    "Best in Market": "0.1 EDGat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "460.1 EDG"
  },
  {
    "Coin": "Astar",
    "Withdrawal Fee": "15 ASTR",
    "Best in Market": "at Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "15.1 ASTR"
  },
  {
    "Coin": "Stafi",
    "Withdrawal Fee": "3.3 FIS",
    "Best in Market": "0.3 FISat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "3.4 FIS"
  },
  {
    "Coin": "Siacoin",
    "Withdrawal Fee": "230 SC",
    "Best in Market": "0.08 SCat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "230.1 SC"
  },
  {
    "Coin": "DefiBox",
    "Withdrawal Fee": "1 BOX",
    "Best in Market": "0.1 BOXat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1.1 BOX"
  },
  {
    "Coin": "JOE",
    "Withdrawal Fee": "2 JOE",
    "Best in Market": "0.1 JOEat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "2.1 JOE"
  },
  {
    "Coin": "Coral Swap",
    "Withdrawal Fee": "13 CORAL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "13.1 CORAL"
  },
  {
    "Coin": "SpiritSwap",
    "Withdrawal Fee": "24 SPIRIT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "24.1 SPIRIT"
  },
  {
    "Coin": "Trinity Network Credit",
    "Withdrawal Fee": "2700 TNC",
    "Best in Market": "1 TNCat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2700.1 TNC"
  },
  {
    "Coin": "Gas",
    "Withdrawal Fee": "0.43 GAS",
    "Best in Market": "at Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "0.53 GAS"
  },
  {
    "Coin": "Sologenic",
    "Withdrawal Fee": "5.3 SOLO",
    "Best in Market": "at Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "5.4 SOLO"
  },
  {
    "Coin": "Algorand",
    "Withdrawal Fee": "2.5 ALGO",
    "Best in Market": "0.008 ALGOat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 13,
    "Minimum Withdrawal Amount": "2.6 ALGO"
  },
  {
    "Coin": "Bitcoin Cash",
    "Withdrawal Fee": "0.0069 BCH",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 31,
    "Minimum Withdrawal Amount": "0.1069 BCH"
  },
  {
    "Coin": "Meter Stable",
    "Withdrawal Fee": "1.6 MTR",
    "Best in Market": "1 MTRat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1.7 MTR"
  },
  {
    "Coin": "Celo",
    "Withdrawal Fee": "0.82 CELO",
    "Best in Market": "0.0008 CELOat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "0.92 CELO"
  },
  {
    "Coin": "Verso",
    "Withdrawal Fee": "61 VSO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "61.1 VSO"
  },
  {
    "Coin": "Contentos",
    "Withdrawal Fee": "150 COS",
    "Best in Market": "2 COSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "150.1 COS"
  },
  {
    "Coin": "Kalao",
    "Withdrawal Fee": "9.4 KLO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "9.5 KLO"
  },
  {
    "Coin": "IRISnet",
    "Withdrawal Fee": "35 IRIS",
    "Best in Market": "0.04 IRISat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "35.1 IRIS"
  },
  {
    "Coin": "Nyzo",
    "Withdrawal Fee": "23 NYZO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "43 NYZO"
  },
  {
    "Coin": "CREDITS",
    "Withdrawal Fee": "52 CS",
    "Best in Market": "2 CSat GetBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "52.1 CS"
  },
  {
    "Coin": "Chainge Finance",
    "Withdrawal Fee": "25 CHNG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "25.1 CHNG"
  },
  {
    "Coin": "VeThor Token",
    "Withdrawal Fee": "620 VTHO",
    "Best in Market": "40 VTHOat Bitrue",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "620.1 VTHO"
  },
  {
    "Coin": "Litecoin",
    "Withdrawal Fee": "0.019 LTC",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 35,
    "Minimum Withdrawal Amount": "0.119 LTC"
  },
  {
    "Coin": "Nuls",
    "Withdrawal Fee": "5.2 NULS",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "5.3 NULS"
  },
  {
    "Coin": "Polygon",
    "Withdrawal Fee": "1.4 MATIC",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 18,
    "Minimum Withdrawal Amount": "1.5 MATIC"
  },
  {
    "Coin": "ABBC",
    "Withdrawal Fee": "18 ABBC",
    "Best in Market": "0.1 ABBCat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "18.1 ABBC"
  },
  {
    "Coin": "FUSION",
    "Withdrawal Fee": "3.5 FSN",
    "Best in Market": "0.01 FSNat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "3.6 FSN"
  },
  {
    "Coin": "WAX",
    "Withdrawal Fee": "7.3 WAXP",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "7.4 WAXP"
  },
  {
    "Coin": "Roco Finance",
    "Withdrawal Fee": "4.2 ROCO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "4.3 ROCO"
  },
  {
    "Coin": "FileStar",
    "Withdrawal Fee": "34 STAR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "34.1 STAR"
  },
  {
    "Coin": "NFTMart Token",
    "Withdrawal Fee": "90 NMT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "90.1 NMT"
  },
  {
    "Coin": "Casper Network",
    "Withdrawal Fee": "26 CSPR",
    "Best in Market": "0.001 CSPRat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "29.5 CSPR"
  },
  {
    "Coin": "Zenlink Network Token",
    "Withdrawal Fee": "5.1 ZLK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5.2 ZLK"
  },
  {
    "Coin": "Cardano",
    "Withdrawal Fee": "2.3 ADA",
    "Best in Market": "0.3 ADAat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 26,
    "Minimum Withdrawal Amount": "12.3 ADA"
  },
  {
    "Coin": "QuarkChain",
    "Withdrawal Fee": "140 QKC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "140.1 QKC"
  },
  {
    "Coin": "Ontology Gas",
    "Withdrawal Fee": "2.9 ONG",
    "Best in Market": "0.01 ONGat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "3 ONG"
  },
  {
    "Coin": "Plian",
    "Withdrawal Fee": "310 PI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "310.1 PI"
  },
  {
    "Coin": "Bloktopia",
    "Withdrawal Fee": "120 BLOK",
    "Best in Market": "10 BLOKat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "120.1 BLOK"
  },
  {
    "Coin": "Bottos",
    "Withdrawal Fee": "3000 BTO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3000.1 BTO"
  },
  {
    "Coin": "Findora",
    "Withdrawal Fee": "95 FRA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "95.1 FRA"
  },
  {
    "Coin": "Wirex",
    "Withdrawal Fee": "520 WXT",
    "Best in Market": "50 WXTat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "520.1 WXT"
  },
  {
    "Coin": "Waves",
    "Withdrawal Fee": "0.23 WAVES",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "0.33 WAVES"
  },
  {
    "Coin": "Steem",
    "Withdrawal Fee": "6.9 STEEM",
    "Best in Market": "0.01 STEEMat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "7 STEEM"
  },
  {
    "Coin": "Integritee",
    "Withdrawal Fee": "0.96 TEER",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1.06 TEER"
  },
  {
    "Coin": "Decred",
    "Withdrawal Fee": "0.039 DCR",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 13,
    "Minimum Withdrawal Amount": "0.139 DCR"
  },
  {
    "Coin": "Songbird",
    "Withdrawal Fee": "33 SGB",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "33.1 SGB"
  },
  {
    "Coin": "TrueUSD",
    "Withdrawal Fee": "2 TUSD",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 21,
    "Minimum Withdrawal Amount": "2.1 TUSD"
  },
  {
    "Coin": "Hive",
    "Withdrawal Fee": "2.4 HIVE",
    "Best in Market": "at CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "2.5 HIVE"
  },
  {
    "Coin": "Kasta",
    "Withdrawal Fee": "6.2 KASTA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "6.3 KASTA"
  },
  {
    "Coin": "Bitcoin Gold",
    "Withdrawal Fee": "0.073 BTG",
    "Best in Market": "0.0005 BTGat CREX24",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "0.173 BTG"
  },
  {
    "Coin": "USD Coin",
    "Withdrawal Fee": "2 USDC",
    "Best in Market": "at Bleutrade",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 26,
    "Minimum Withdrawal Amount": "2.1 USDC"
  },
  {
    "Coin": "Sway Social",
    "Withdrawal Fee": "72 SWAY",
    "Best in Market": "57.1 SWAYat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "72.1 SWAY"
  },
  {
    "Coin": "Theta Fuel",
    "Withdrawal Fee": "12 TFUEL",
    "Best in Market": "1.94 TFUELat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "12.1 TFUEL"
  },
  {
    "Coin": "FIO Protocol",
    "Withdrawal Fee": "22 FIO",
    "Best in Market": "5 FIOat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "22.1 FIO"
  },
  {
    "Coin": "WaykiChain",
    "Withdrawal Fee": "15 WICC",
    "Best in Market": "0.01 WICCat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "15.1 WICC"
  },
  {
    "Coin": "Snook",
    "Withdrawal Fee": "8.3 SNK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "8.4 SNK"
  },
  {
    "Coin": "SmartMesh",
    "Withdrawal Fee": "600 SMT",
    "Best in Market": "at Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "600.1 SMT"
  },
  {
    "Coin": "Ergo",
    "Withdrawal Fee": "0.69 ERG",
    "Best in Market": "0.01 ERGat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "0.79 ERG"
  },
  {
    "Coin": "OEC Binance Coin",
    "Withdrawal Fee": "0.0056 BNB",
    "Best in Market": "at Bleutrade",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "0.1056 BNB"
  },
  {
    "Coin": "Filecash",
    "Withdrawal Fee": "120 FIC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "120.1 FIC"
  },
  {
    "Coin": "Calamari Network",
    "Withdrawal Fee": "260 KMA",
    "Best in Market": "1 KMAat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "260.1 KMA"
  },
  {
    "Coin": "Atlas Protocol",
    "Withdrawal Fee": "6000 ATP",
    "Best in Market": "20 ATPat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "6000.1 ATP"
  },
  {
    "Coin": "Galaxy Fight Club",
    "Withdrawal Fee": "5.2 GCOIN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5.3 GCOIN"
  },
  {
    "Coin": "eosDAC",
    "Withdrawal Fee": "2400 EOSDAC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2400.1 EOSDAC"
  },
  {
    "Coin": "Flamingo Finance",
    "Withdrawal Fee": "10 FLM",
    "Best in Market": "0.4 FLMat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "10.1 FLM"
  },
  {
    "Coin": "Attack Wagon",
    "Withdrawal Fee": "180 ATK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "180.1 ATK"
  },
  {
    "Coin": "HurricaneSwap Token",
    "Withdrawal Fee": "240 HCT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "240.1 HCT"
  },
  {
    "Coin": "Hashgard",
    "Withdrawal Fee": "27000 GARD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "27000.1 GARD"
  },
  {
    "Coin": "Energy Web Token",
    "Withdrawal Fee": "0.38 EWT",
    "Best in Market": "0.25 EWTat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "0.48 EWT"
  },
  {
    "Coin": "Starcoin",
    "Withdrawal Fee": "20 STC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "20.1 STC"
  },
  {
    "Coin": "e-Radix",
    "Withdrawal Fee": "17 EXRD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "17.1 EXRD"
  },
  {
    "Coin": "Bitcoin Diamond",
    "Withdrawal Fee": "2.6 BCD",
    "Best in Market": "0.005 BCDat CREX24",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "2.7 BCD"
  },
  {
    "Coin": "Witnet",
    "Withdrawal Fee": "61 WIT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "61.1 WIT"
  },
  {
    "Coin": "Klaytn",
    "Withdrawal Fee": "1.7 KLAY",
    "Best in Market": "0.002 KLAYat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "1.8 KLAY"
  },
  {
    "Coin": "Dash",
    "Withdrawal Fee": "0.023 DASH",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 24,
    "Minimum Withdrawal Amount": "0.123 DASH"
  },
  {
    "Coin": "Fantom",
    "Withdrawal Fee": "1.3 FTM",
    "Best in Market": "at Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 16,
    "Minimum Withdrawal Amount": "1.4 FTM"
  },
  {
    "Coin": "Hacken Token",
    "Withdrawal Fee": "28 HAI",
    "Best in Market": "5 HAIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "28.1 HAI"
  },
  {
    "Coin": "NASDEX Token",
    "Withdrawal Fee": "17 NSDX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "17.1 NSDX"
  },
  {
    "Coin": "QLC Chain",
    "Withdrawal Fee": "130 QLC",
    "Best in Market": "at Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "130.1 QLC"
  },
  {
    "Coin": "Shiden Network",
    "Withdrawal Fee": "2.4 SDN",
    "Best in Market": "0.004 SDNat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "2.5 SDN"
  },
  {
    "Coin": "Ravencoin Classic",
    "Withdrawal Fee": "27000 RVC",
    "Best in Market": "1 RVCat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "27000.1 RVC"
  },
  {
    "Coin": "Pocket Network",
    "Withdrawal Fee": "2.3 POKT",
    "Best in Market": "0.01 POKTat OKCoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "2.4 POKT"
  },
  {
    "Coin": "Bitkub Coin",
    "Withdrawal Fee": "0.23 KUB",
    "Best in Market": "0.01 KUBat Bitkub",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.33 KUB"
  },
  {
    "Coin": "KardiaChain",
    "Withdrawal Fee": "54 KAI",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "54.1 KAI"
  },
  {
    "Coin": "Kusama",
    "Withdrawal Fee": "0.016 KSM",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 15,
    "Minimum Withdrawal Amount": "0.116 KSM"
  },
  {
    "Coin": "Chia",
    "Withdrawal Fee": "0.027 XCH",
    "Best in Market": "0.0004 XCHat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.127 XCH"
  },
  {
    "Coin": "High Performance Blockchain",
    "Withdrawal Fee": "69 HPB",
    "Best in Market": "1 HPBat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "69.1 HPB"
  },
  {
    "Coin": "Buying.com",
    "Withdrawal Fee": "120 BUY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "120.1 BUY"
  },
  {
    "Coin": "Waves Enterprise",
    "Withdrawal Fee": "13 WEST",
    "Best in Market": "0.2 WESTat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "13.1 WEST"
  },
  {
    "Coin": "Moonriver",
    "Withdrawal Fee": "0.03 MOVR",
    "Best in Market": "0.0001 MOVRat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "0.13 MOVR"
  },
  {
    "Coin": "Velo",
    "Withdrawal Fee": "32 VELO",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "32.1 VELO"
  },
  {
    "Coin": "SAVAGE",
    "Withdrawal Fee": "120 SAVG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "120.1 SAVG"
  },
  {
    "Coin": "Revuto",
    "Withdrawal Fee": "20 REVU",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "20.1 REVU"
  },
  {
    "Coin": "PolyLion",
    "Withdrawal Fee": "16000 LION",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "16000.1 LION"
  },
  {
    "Coin": "Sentinel Protocol",
    "Withdrawal Fee": "20 UPP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "20.1 UPP"
  },
  {
    "Coin": "ENNO Cash",
    "Withdrawal Fee": "2 ENNO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2.1 ENNO"
  },
  {
    "Coin": "NEM",
    "Withdrawal Fee": "25 XEM",
    "Best in Market": "0.1 XEMat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "25.1 XEM"
  },
  {
    "Coin": "CHEQD Network",
    "Withdrawal Fee": "25 CHEQ",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "25.1 CHEQ"
  },
  {
    "Coin": "Zone",
    "Withdrawal Fee": "50 ZONE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "50.1 ZONE"
  },
  {
    "Coin": "Infinity Skies",
    "Withdrawal Fee": "10 ISKY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "10.1 ISKY"
  },
  {
    "Coin": "Dogecoin",
    "Withdrawal Fee": "20 DOGE",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 28,
    "Minimum Withdrawal Amount": "170 DOGE"
  },
  {
    "Coin": "Polkadex",
    "Withdrawal Fee": "0.46 PDEX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1.46 PDEX"
  },
  {
    "Coin": "Libre DeFi",
    "Withdrawal Fee": "120 LIBRE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "120.1 LIBRE"
  },
  {
    "Coin": "OptionRoom",
    "Withdrawal Fee": "54 ROOM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "54.1 ROOM"
  },
  {
    "Coin": "Mobox",
    "Withdrawal Fee": "1.1 MBOX",
    "Best in Market": "0.066 MBOXat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "1.2 MBOX"
  },
  {
    "Coin": "Ftribe Fighters",
    "Withdrawal Fee": "110 F2C",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "110.1 F2C"
  },
  {
    "Coin": "MacaronSwap",
    "Withdrawal Fee": "3.8 MCRN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3.9 MCRN"
  },
  {
    "Coin": "PolygonumOnline",
    "Withdrawal Fee": "15 POG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "15.1 POG"
  },
  {
    "Coin": "JulSwap",
    "Withdrawal Fee": "210 JULD",
    "Best in Market": "5 JULDat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "210.1 JULD"
  },
  {
    "Coin": "Mint Club",
    "Withdrawal Fee": "250000 MINT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "250000.1 MINT"
  },
  {
    "Coin": "WazirX",
    "Withdrawal Fee": "5 WRX",
    "Best in Market": "0.49020334 WRXat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "5.1 WRX"
  },
  {
    "Coin": "Plant vs Undead Token",
    "Withdrawal Fee": "53 PVU",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "53.1 PVU"
  },
  {
    "Coin": "My DeFi Pet",
    "Withdrawal Fee": "7.1 DPET",
    "Best in Market": "1 DPETat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "7.2 DPET"
  },
  {
    "Coin": "Nerve Finance",
    "Withdrawal Fee": "160 NRV",
    "Best in Market": "2.89 NRVat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "160.1 NRV"
  },
  {
    "Coin": "Auto",
    "Withdrawal Fee": "0.0078 AUTO",
    "Best in Market": "0.00046 AUTOat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.1078 AUTO"
  },
  {
    "Coin": "Hashtagger",
    "Withdrawal Fee": "17 MOOO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "17.1 MOOO"
  },
  {
    "Coin": "Monsta Infinite",
    "Withdrawal Fee": "11 MONI",
    "Best in Market": "1 MONIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "11.1 MONI"
  },
  {
    "Coin": "Argon",
    "Withdrawal Fee": "360 ARGON",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "360.1 ARGON"
  },
  {
    "Coin": "Kaby Arena",
    "Withdrawal Fee": "270 KABY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "270.1 KABY"
  },
  {
    "Coin": "Smaugs NFT",
    "Withdrawal Fee": "89 SMG",
    "Best in Market": "70 SMGat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "89.1 SMG"
  },
  {
    "Coin": "Shopping.io Governance",
    "Withdrawal Fee": "1.7 GSPI",
    "Best in Market": "0.4 GSPIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1.8 GSPI"
  },
  {
    "Coin": "DAOLaunch",
    "Withdrawal Fee": "1.2 DAL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1.3 DAL"
  },
  {
    "Coin": "KickPad",
    "Withdrawal Fee": "680 KPAD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "680.1 KPAD"
  },
  {
    "Coin": "Altura",
    "Withdrawal Fee": "45 ALU",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "45.1 ALU"
  },
  {
    "Coin": "Good Games Guild",
    "Withdrawal Fee": "1.9 GGG",
    "Best in Market": "0.3 GGGat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2 GGG"
  },
  {
    "Coin": "Defi For You",
    "Withdrawal Fee": "190 DFY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "190.1 DFY"
  },
  {
    "Coin": "Battle Pets",
    "Withdrawal Fee": "71 PET",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "71.1 PET"
  },
  {
    "Coin": "Metagame Arena",
    "Withdrawal Fee": "7.7 MGA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "7.8 MGA"
  },
  {
    "Coin": "Planet Sandbox",
    "Withdrawal Fee": "16 PSB",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "16.1 PSB"
  },
  {
    "Coin": "Monster Galaxy",
    "Withdrawal Fee": "28 GGM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "28.1 GGM"
  },
  {
    "Coin": "MetaverseX",
    "Withdrawal Fee": "3.3 METAX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3.4 METAX"
  },
  {
    "Coin": "BunnyPark",
    "Withdrawal Fee": "34 BP",
    "Best in Market": "10 BPat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "34.1 BP"
  },
  {
    "Coin": "WonderHero",
    "Withdrawal Fee": "2.9 WND",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3 WND"
  },
  {
    "Coin": "TOOLS",
    "Withdrawal Fee": "42 TOOLS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "42.1 TOOLS"
  },
  {
    "Coin": "CryptoXpress",
    "Withdrawal Fee": "3.8 XPRESS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3.9 XPRESS"
  },
  {
    "Coin": "Half Pizza",
    "Withdrawal Fee": "28000 PIZA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "28000.1 PIZA"
  },
  {
    "Coin": "Option Panda Platform",
    "Withdrawal Fee": "1600 OPA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1600.1 OPA"
  },
  {
    "Coin": "Demole",
    "Withdrawal Fee": "140 DMLG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "140.1 DMLG"
  },
  {
    "Coin": "Battle Hero",
    "Withdrawal Fee": "210 BATH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "210.1 BATH"
  },
  {
    "Coin": "Heroes & Empires",
    "Withdrawal Fee": "92 HE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "92.1 HE"
  },
  {
    "Coin": "Titan Hunters",
    "Withdrawal Fee": "74 TITA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "74.1 TITA"
  },
  {
    "Coin": "NFTBomb",
    "Withdrawal Fee": "290 NBP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "290.1 NBP"
  },
  {
    "Coin": "BinaryX",
    "Withdrawal Fee": "0.13 BNX",
    "Best in Market": "0.003 BNXat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "0.23 BNX"
  },
  {
    "Coin": "Ellipsis",
    "Withdrawal Fee": "18 EPS",
    "Best in Market": "1.05 EPSat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "18.1 EPS"
  },
  {
    "Coin": "Kalmar",
    "Withdrawal Fee": "2.4 KALM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2.5 KALM"
  },
  {
    "Coin": "Radio Caca",
    "Withdrawal Fee": "1700 RACA",
    "Best in Market": "100 RACAat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1700.1 RACA"
  },
  {
    "Coin": "Goose Finance",
    "Withdrawal Fee": "26 EGG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "26.1 EGG"
  },
  {
    "Coin": "BabySwap",
    "Withdrawal Fee": "13 BABY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "13.1 BABY"
  },
  {
    "Coin": "My Master War",
    "Withdrawal Fee": "18 MAT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "18.1 MAT"
  },
  {
    "Coin": "Kishu Inu",
    "Withdrawal Fee": "2000000000 KISHU",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "2000000000.1 KISHU"
  },
  {
    "Coin": "Monsters Clan",
    "Withdrawal Fee": "31 MONS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "31.1 MONS"
  },
  {
    "Coin": "Loser Coin",
    "Withdrawal Fee": "62000 LOWB",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "62000.1 LOWB"
  },
  {
    "Coin": "OneLedger",
    "Withdrawal Fee": "200 OLT",
    "Best in Market": "1 OLTat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "200.1 OLT"
  },
  {
    "Coin": "Helium",
    "Withdrawal Fee": "0.15 HNT",
    "Best in Market": "0.04 HNTat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "0.25 HNT"
  },
  {
    "Coin": "Secret",
    "Withdrawal Fee": "0.6 SCRT",
    "Best in Market": "0.1 SCRTat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "0.7 SCRT"
  },
  {
    "Coin": "Sinverse",
    "Withdrawal Fee": "30 SIN",
    "Best in Market": "0.0006 SINat CREX24",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "30.1 SIN"
  },
  {
    "Coin": "Umee",
    "Withdrawal Fee": "20 UMEE",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "20.1 UMEE"
  },
  {
    "Coin": "Medibloc",
    "Withdrawal Fee": "100 MED",
    "Best in Market": "10 MEDat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "100.1 MED"
  },
  {
    "Coin": "Crust Network",
    "Withdrawal Fee": "0.6 CRU",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "0.7 CRU"
  },
  {
    "Coin": "Ardana",
    "Withdrawal Fee": "2 DANA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2.1 DANA"
  },
  {
    "Coin": "Equilibrium Games",
    "Withdrawal Fee": "20 EQ",
    "Best in Market": "5 EQat WhiteBit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "20.1 EQ"
  },
  {
    "Coin": "Neutrino System Base Token",
    "Withdrawal Fee": "0.3 NSBT",
    "Best in Market": "0.0014 NSBTat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "0.4 NSBT"
  },
  {
    "Coin": "VeChain",
    "Withdrawal Fee": "100 VET",
    "Best in Market": "0.05 VETat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 13,
    "Minimum Withdrawal Amount": "100.1 VET"
  },
  {
    "Coin": "SupreNFT",
    "Withdrawal Fee": "160 SNFT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "160.1 SNFT"
  },
  {
    "Coin": "Stratis",
    "Withdrawal Fee": "5 STRAX",
    "Best in Market": "0.01 STRAXat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "5.1 STRAX"
  },
  {
    "Coin": "TrustBase",
    "Withdrawal Fee": "2900 TBE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2900.1 TBE"
  },
  {
    "Coin": "Saber",
    "Withdrawal Fee": "140 SBR",
    "Best in Market": "10 SBRat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "140.1 SBR"
  },
  {
    "Coin": "Kin",
    "Withdrawal Fee": "110000 KIN",
    "Best in Market": "10000 KINat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "110000.1 KIN"
  },
  {
    "Coin": "xHashtag",
    "Withdrawal Fee": "13 XTAG",
    "Best in Market": "0.5 XTAGat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "13.1 XTAG"
  },
  {
    "Coin": "MonkeyLeague",
    "Withdrawal Fee": "12 MBS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "12.1 MBS"
  },
  {
    "Coin": "Raydium",
    "Withdrawal Fee": "1.8 RAY",
    "Best in Market": "0.1 RAYat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "1.9 RAY"
  },
  {
    "Coin": "VidyX",
    "Withdrawal Fee": "2100 VIDYX",
    "Best in Market": "10 VIDYXat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2100.1 VIDYX"
  },
  {
    "Coin": "Aldrin",
    "Withdrawal Fee": "3.5 RIN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3.6 RIN"
  },
  {
    "Coin": "Horizen",
    "Withdrawal Fee": "0.15 ZEN",
    "Best in Market": "0.0016 ZENat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 12,
    "Minimum Withdrawal Amount": "0.25 ZEN"
  },
  {
    "Coin": "Ref Finance",
    "Withdrawal Fee": "3.5 REF",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3.6 REF"
  },
  {
    "Coin": "Cryowar",
    "Withdrawal Fee": "18 CWAR",
    "Best in Market": "0.5 CWARat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "18.1 CWAR"
  },
  {
    "Coin": "Operon Origins",
    "Withdrawal Fee": "110 ORO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "110.1 ORO"
  },
  {
    "Coin": "Pearl Finance",
    "Withdrawal Fee": "0.21 PEARL",
    "Best in Market": "0.0006 PEARLat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.31 PEARL"
  },
  {
    "Coin": "RMRK",
    "Withdrawal Fee": "0.3 RMRK",
    "Best in Market": "0.2 RMRKat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.4 RMRK"
  },
  {
    "Coin": "Decimated",
    "Withdrawal Fee": "20 DIO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "20.1 DIO"
  },
  {
    "Coin": "CORN",
    "Withdrawal Fee": "0.29 CORN",
    "Best in Market": "0.007 CORNat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.39 CORN"
  },
  {
    "Coin": "SafePal",
    "Withdrawal Fee": "7.6 SFP",
    "Best in Market": "0.15 SFPat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "7.7 SFP"
  },
  {
    "Coin": "PancakeSwap",
    "Withdrawal Fee": "0.71 CAKE",
    "Best in Market": "0.021 CAKEat BTSE",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "0.81 CAKE"
  },
  {
    "Coin": "Lido Staked SOL",
    "Withdrawal Fee": "0.057 STSOL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.157 STSOL"
  },
  {
    "Coin": "tBridge Token",
    "Withdrawal Fee": "14 TAI",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "14.1 TAI"
  },
  {
    "Coin": "SolChicks Token",
    "Withdrawal Fee": "250 CHICKS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "250.1 CHICKS"
  },
  {
    "Coin": "Solrise Finance",
    "Withdrawal Fee": "17 SLRS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "17.1 SLRS"
  },
  {
    "Coin": "Prism",
    "Withdrawal Fee": "320 PRISM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "320.1 PRISM"
  },
  {
    "Coin": "NFTb",
    "Withdrawal Fee": "41 NFTB",
    "Best in Market": "9 NFTBat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "41.1 NFTB"
  },
  {
    "Coin": "RealFevr",
    "Withdrawal Fee": "2300 FEVR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2300.1 FEVR"
  },
  {
    "Coin": "Samoyedcoin",
    "Withdrawal Fee": "250 SAMO",
    "Best in Market": "15 SAMOat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "250.1 SAMO"
  },
  {
    "Coin": "Flow",
    "Withdrawal Fee": "0.93 FLOW",
    "Best in Market": "0.008 FLOWat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "1.03 FLOW"
  },
  {
    "Coin": "Socean Staked Sol",
    "Withdrawal Fee": "0.057 SCNSOL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.157 SCNSOL"
  },
  {
    "Coin": "ALL.ART",
    "Withdrawal Fee": "410 AART",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "410.1 AART"
  },
  {
    "Coin": "Solend",
    "Withdrawal Fee": "2.7 SLND",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2.8 SLND"
  },
  {
    "Coin": "Terra",
    "Withdrawal Fee": "0.098 LUNA",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "0.198 LUNA"
  },
  {
    "Coin": "Mines of Dalarnia",
    "Withdrawal Fee": "6.6 DAR",
    "Best in Market": "0.2 DARat GetBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "6.7 DAR"
  },
  {
    "Coin": "Marinade staked SOL",
    "Withdrawal Fee": "0.057 MSOL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.157 MSOL"
  },
  {
    "Coin": "JUST",
    "Withdrawal Fee": "110 JST",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 12,
    "Minimum Withdrawal Amount": "110.1 JST"
  },
  {
    "Coin": "Mercurial",
    "Withdrawal Fee": "36 MER",
    "Best in Market": "1 MERat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "36.1 MER"
  },
  {
    "Coin": "Solana",
    "Withdrawal Fee": "0.059 SOL",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 19,
    "Minimum Withdrawal Amount": "0.159 SOL"
  },
  {
    "Coin": "SolRazr",
    "Withdrawal Fee": "8 SOLR",
    "Best in Market": "0.3 SOLRat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "8.1 SOLR"
  },
  {
    "Coin": "Solvent",
    "Withdrawal Fee": "28 SVT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "28.1 SVT"
  },
  {
    "Coin": "Huobi Token",
    "Withdrawal Fee": "0.52 HT",
    "Best in Market": "0.1 HTat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "0.62 HT"
  },
  {
    "Coin": "Sunny Aggregator",
    "Withdrawal Fee": "1200 SUNNY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1200.1 SUNNY"
  },
  {
    "Coin": "Filda",
    "Withdrawal Fee": "270 FILDA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "270.1 FILDA"
  },
  {
    "Coin": "Star Atlas",
    "Withdrawal Fee": "140 ATLAS",
    "Best in Market": "4.4 ATLASat OKCoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "140.1 ATLAS"
  },
  {
    "Coin": "Apricot",
    "Withdrawal Fee": "150 APT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "150.1 APT"
  },
  {
    "Coin": "Klever",
    "Withdrawal Fee": "240 KLV",
    "Best in Market": "2.5 KLVat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "240.1 KLV"
  },
  {
    "Coin": "Lavaswap",
    "Withdrawal Fee": "910 LAVA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "910.1 LAVA"
  },
  {
    "Coin": "BakerySwap",
    "Withdrawal Fee": "9.5 BAKE",
    "Best in Market": "0.33 BAKEat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "9.6 BAKE"
  },
  {
    "Coin": "Only1",
    "Withdrawal Fee": "46 LIKE",
    "Best in Market": "1 LIKEat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "46.1 LIKE"
  },
  {
    "Coin": "GooseFX",
    "Withdrawal Fee": "53 GOFX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "53.1 GOFX"
  },
  {
    "Coin": "Infinity Pad",
    "Withdrawal Fee": "200 IPAD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "200.1 IPAD"
  },
  {
    "Coin": "CircleSwap",
    "Withdrawal Fee": "19 CIR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "19.1 CIR"
  },
  {
    "Coin": "Meanfi",
    "Withdrawal Fee": "8.8 MEAN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "8.9 MEAN"
  },
  {
    "Coin": "APENFT",
    "Withdrawal Fee": "2800000 NFT",
    "Best in Market": "at Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "2800000.1 NFT"
  },
  {
    "Coin": "Basis Gold Share (Heco)",
    "Withdrawal Fee": "1.4 BAGS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1.5 BAGS"
  },
  {
    "Coin": "Tranchess",
    "Withdrawal Fee": "5.9 CHESS",
    "Best in Market": "0.22 CHESSat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "6 CHESS"
  },
  {
    "Coin": "Step Finance",
    "Withdrawal Fee": "36 STEP",
    "Best in Market": "4 STEPat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "36.1 STEP"
  },
  {
    "Coin": "Near",
    "Withdrawal Fee": "0.58 NEAR",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "0.68 NEAR"
  },
  {
    "Coin": "SonarWatch",
    "Withdrawal Fee": "41 SONAR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "41.1 SONAR"
  },
  {
    "Coin": "Wam",
    "Withdrawal Fee": "39 WAM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "39.1 WAM"
  },
  {
    "Coin": "Port Finance",
    "Withdrawal Fee": "6 PORT",
    "Best in Market": "0.1 PORTat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "6.1 PORT"
  },
  {
    "Coin": "Larix",
    "Withdrawal Fee": "910 LARIX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "910.1 LARIX"
  },
  {
    "Coin": "Gro DAO Token",
    "Withdrawal Fee": "2.4 GRO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2.5 GRO"
  },
  {
    "Coin": "Bonfida",
    "Withdrawal Fee": "2.7 FIDA",
    "Best in Market": "0.1 FIDAat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "2.8 FIDA"
  },
  {
    "Coin": "Seedify.fund",
    "Withdrawal Fee": "0.84 SFUND",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.94 SFUND"
  },
  {
    "Coin": "WeStarter",
    "Withdrawal Fee": "74 WAR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "74.1 WAR"
  },
  {
    "Coin": "PsyOptions",
    "Withdrawal Fee": "39 PSY",
    "Best in Market": "10 PSYat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "39.1 PSY"
  },
  {
    "Coin": "Atlas DEX",
    "Withdrawal Fee": "16 ATS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "16.1 ATS"
  },
  {
    "Coin": "WINkLink",
    "Withdrawal Fee": "18000 WIN",
    "Best in Market": "2.5 WINat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "18000.1 WIN"
  },
  {
    "Coin": "Nosana",
    "Withdrawal Fee": "33 NOS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "33.1 NOS"
  },
  {
    "Coin": "Waggle Network",
    "Withdrawal Fee": "26 WAG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "26.1 WAG"
  },
  {
    "Coin": "TerraUSD",
    "Withdrawal Fee": "5 UST",
    "Best in Market": "at Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 12,
    "Minimum Withdrawal Amount": "5.1 UST"
  },
  {
    "Coin": "Solice",
    "Withdrawal Fee": "3.5 SLC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3.6 SLC"
  },
  {
    "Coin": "Sentre",
    "Withdrawal Fee": "360 SNTR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "360.1 SNTR"
  },
  {
    "Coin": "TabTrader",
    "Withdrawal Fee": "67 TTT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "67.1 TTT"
  },
  {
    "Coin": "Synchrony",
    "Withdrawal Fee": "290 SCY",
    "Best in Market": "50 SCYat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "290.1 SCY"
  },
  {
    "Coin": "HoDooi.com",
    "Withdrawal Fee": "92 HOD",
    "Best in Market": "5 HODat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "92.1 HOD"
  },
  {
    "Coin": "X World Games",
    "Withdrawal Fee": "70 XWG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "70.1 XWG"
  },
  {
    "Coin": "X Protocol",
    "Withdrawal Fee": "18 POT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "18.1 POT"
  },
  {
    "Coin": "Refinable",
    "Withdrawal Fee": "43 FINE",
    "Best in Market": "5 FINEat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "43.1 FINE"
  },
  {
    "Coin": "Blocto Token",
    "Withdrawal Fee": "9.2 BLT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "9.3 BLT"
  },
  {
    "Coin": "CryptoBlades",
    "Withdrawal Fee": "0.83 SKILL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.93 SKILL"
  },
  {
    "Coin": "Solanium",
    "Withdrawal Fee": "4.9 SLIM",
    "Best in Market": "0.5 SLIMat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "5 SLIM"
  },
  {
    "Coin": "Tokyo AU",
    "Withdrawal Fee": "400000000 TOKAU",
    "Best in Market": "20000000 TOKAUat BW",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "400000000.1 TOKAU"
  },
  {
    "Coin": "xNFT Protocol",
    "Withdrawal Fee": "270 XNFT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "270.1 XNFT"
  },
  {
    "Coin": "Star Atlas DAO",
    "Withdrawal Fee": "2.5 POLIS",
    "Best in Market": "0.15 POLISat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2.6 POLIS"
  },
  {
    "Coin": "Betu",
    "Withdrawal Fee": "51 BETU",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "51.1 BETU"
  },
  {
    "Coin": "Venus Reward Token",
    "Withdrawal Fee": "11000 VRT",
    "Best in Market": "47 VRTat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "11000.1 VRT"
  },
  {
    "Coin": "BSCPAD",
    "Withdrawal Fee": "9.4 BSCPAD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "9.5 BSCPAD"
  },
  {
    "Coin": "Mango",
    "Withdrawal Fee": "32 MNGO",
    "Best in Market": "4 MNGOat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "32.1 MNGO"
  },
  {
    "Coin": "The Killbox Game",
    "Withdrawal Fee": "680 KBOX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "680.1 KBOX"
  },
  {
    "Coin": "Dragon Mainland Shards",
    "Withdrawal Fee": "160 DMS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "160.1 DMS"
  },
  {
    "Coin": "Dark Frontiers",
    "Withdrawal Fee": "25 DARK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "25.1 DARK"
  },
  {
    "Coin": "DekBox",
    "Withdrawal Fee": "1400 DEK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1400.1 DEK"
  },
  {
    "Coin": "Synthetify Token",
    "Withdrawal Fee": "4.9 SNY",
    "Best in Market": "0.5 SNYat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "5 SNY"
  },
  {
    "Coin": "Alpaca Finance",
    "Withdrawal Fee": "14 ALPACA",
    "Best in Market": "0.53 ALPACAat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "14.1 ALPACA"
  },
  {
    "Coin": "Landshare",
    "Withdrawal Fee": "3.3 LAND",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3.4 LAND"
  },
  {
    "Coin": "CoreStarter",
    "Withdrawal Fee": "97 CSTR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "97.1 CSTR"
  },
  {
    "Coin": "Orca",
    "Withdrawal Fee": "1.9 ORCA",
    "Best in Market": "0.25 ORCAat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2 ORCA"
  },
  {
    "Coin": "FansTime",
    "Withdrawal Fee": "67000 FTI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "67000.1 FTI"
  },
  {
    "Coin": "Tokocrypto",
    "Withdrawal Fee": "7.8 TKO",
    "Best in Market": "0.27 TKOat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "7.9 TKO"
  },
  {
    "Coin": "Cyclos",
    "Withdrawal Fee": "15 CYS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "15.1 CYS"
  },
  {
    "Coin": "XP Network",
    "Withdrawal Fee": "630 XPNET",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "630.1 XPNET"
  },
  {
    "Coin": "MemePad",
    "Withdrawal Fee": "630 MEPAD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "630.1 MEPAD"
  },
  {
    "Coin": "Mdex",
    "Withdrawal Fee": "22 MDX",
    "Best in Market": "0.01 MDXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "22.1 MDX"
  },
  {
    "Coin": "Mist",
    "Withdrawal Fee": "120 MIST",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "120.1 MIST"
  },
  {
    "Coin": "Nafter",
    "Withdrawal Fee": "800 NAFT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "800.1 NAFT"
  },
  {
    "Coin": "Zodium",
    "Withdrawal Fee": "76 ZODI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "76.1 ZODI"
  },
  {
    "Coin": "Starpunk",
    "Withdrawal Fee": "56 SRP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "56.1 SRP"
  },
  {
    "Coin": "Meli Games",
    "Withdrawal Fee": "75 MELI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "75.1 MELI"
  },
  {
    "Coin": "LIQ Protocol",
    "Withdrawal Fee": "43 LIQ",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "43.1 LIQ"
  },
  {
    "Coin": "Binemon",
    "Withdrawal Fee": "800 BIN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "800.1 BIN"
  },
  {
    "Coin": "Splinterlands",
    "Withdrawal Fee": "40 SPS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "40.1 SPS"
  },
  {
    "Coin": "SpaceFalcon",
    "Withdrawal Fee": "1400 FCON",
    "Best in Market": "600 FCONat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1400.1 FCON"
  },
  {
    "Coin": "PlayPad",
    "Withdrawal Fee": "74 PPAD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "74.1 PPAD"
  },
  {
    "Coin": "Syscoin",
    "Withdrawal Fee": "10 SYS",
    "Best in Market": "0.0002 SYSat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "10.1 SYS"
  },
  {
    "Coin": "XCarnival",
    "Withdrawal Fee": "80 XCV",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "80.1 XCV"
  },
  {
    "Coin": "Hero Arena",
    "Withdrawal Fee": "84 HERA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "84.1 HERA"
  },
  {
    "Coin": "SugarBounce",
    "Withdrawal Fee": "26 TIP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "26.1 TIP"
  },
  {
    "Coin": "FastSwap",
    "Withdrawal Fee": "680 FAST",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "680.1 FAST"
  },
  {
    "Coin": "CyberDragon Gold",
    "Withdrawal Fee": "2200 GOLD",
    "Best in Market": "0.48 GOLDat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2200.1 GOLD"
  },
  {
    "Coin": "The Three Kingdoms",
    "Withdrawal Fee": "170 TTK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "170.1 TTK"
  },
  {
    "Coin": "Dragon Kart Token",
    "Withdrawal Fee": "46 KART",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "46.1 KART"
  },
  {
    "Coin": "Thetan Arena",
    "Withdrawal Fee": "3.1 THG",
    "Best in Market": "0.2 THGat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "3.2 THG"
  },
  {
    "Coin": "Gari Network",
    "Withdrawal Fee": "5.7 GARI",
    "Best in Market": "1 GARIat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "5.8 GARI"
  },
  {
    "Coin": "Woonkly Power",
    "Withdrawal Fee": "43 WOOP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "43.1 WOOP"
  },
  {
    "Coin": "Ariva",
    "Withdrawal Fee": "14000 ARV",
    "Best in Market": "2500 ARVat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "14000.1 ARV"
  },
  {
    "Coin": "ProjectX",
    "Withdrawal Fee": "330 XIL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "330.1 XIL"
  },
  {
    "Coin": "OpenOcean",
    "Withdrawal Fee": "45 OOE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "45.1 OOE"
  },
  {
    "Coin": "Warena",
    "Withdrawal Fee": "11 RENA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "11.1 RENA"
  },
  {
    "Coin": "Binamon",
    "Withdrawal Fee": "120 BMON",
    "Best in Market": "10 BMONat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "120.1 BMON"
  },
  {
    "Coin": "GameFi",
    "Withdrawal Fee": "0.12 GAFI",
    "Best in Market": "0.015 GAFIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.22 GAFI"
  },
  {
    "Coin": "Shirtum",
    "Withdrawal Fee": "64 SHI",
    "Best in Market": "1 SHIat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "64.1 SHI"
  },
  {
    "Coin": "Lazio Fan Token",
    "Withdrawal Fee": "1.8 LAZIO",
    "Best in Market": "0.063 LAZIOat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1.9 LAZIO"
  },
  {
    "Coin": "Metastrike",
    "Withdrawal Fee": "24 MTS",
    "Best in Market": "4 MTSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "24.1 MTS"
  },
  {
    "Coin": "Paris Saint-Germain Fan Token",
    "Withdrawal Fee": "0.37 PSG",
    "Best in Market": "at HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.47 PSG"
  },
  {
    "Coin": "Octopus Protocol",
    "Withdrawal Fee": "220 OPS",
    "Best in Market": "50 OPSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "220.1 OPS"
  },
  {
    "Coin": "CryptoZoon",
    "Withdrawal Fee": "2400 ZOON",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2400.1 ZOON"
  },
  {
    "Coin": "KingdomX",
    "Withdrawal Fee": "180 KT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "180.1 KT"
  },
  {
    "Coin": "Defi Warrior",
    "Withdrawal Fee": "2100 FIWA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2100.1 FIWA"
  },
  {
    "Coin": "DNAxCAT",
    "Withdrawal Fee": "11 DXCT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "11.1 DXCT"
  },
  {
    "Coin": "Squid Game",
    "Withdrawal Fee": "190 SQUID",
    "Best in Market": "5 SQUIDat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "190.1 SQUID"
  },
  {
    "Coin": "AstroSwap",
    "Withdrawal Fee": "310 ASTRO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "310.1 ASTRO"
  },
  {
    "Coin": "Kryptomon",
    "Withdrawal Fee": "120 KMON",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "120.1 KMON"
  },
  {
    "Coin": "Knight War Spirits",
    "Withdrawal Fee": "430 KWS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "430.1 KWS"
  },
  {
    "Coin": "Youclout",
    "Withdrawal Fee": "340 YCT",
    "Best in Market": "30 YCTat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "340.1 YCT"
  },
  {
    "Coin": "VelasPad",
    "Withdrawal Fee": "30 VLXPAD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "30.1 VLXPAD"
  },
  {
    "Coin": "Enjinstarter",
    "Withdrawal Fee": "180 EJS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "180.1 EJS"
  },
  {
    "Coin": "Bitlocus",
    "Withdrawal Fee": "170 BTL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "170.1 BTL"
  },
  {
    "Coin": "BSC Station",
    "Withdrawal Fee": "67 BSCS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "67.1 BSCS"
  },
  {
    "Coin": "PolkaWar",
    "Withdrawal Fee": "49 PWAR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "49.1 PWAR"
  },
  {
    "Coin": "Galactic Arena: The NFTverse",
    "Withdrawal Fee": "5900 GAN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5900.1 GAN"
  },
  {
    "Coin": "League of Ancients",
    "Withdrawal Fee": "55 LOA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "55.1 LOA"
  },
  {
    "Coin": "PulsePad",
    "Withdrawal Fee": "220 PLSPAD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "220.1 PLSPAD"
  },
  {
    "Coin": "Ramifi Protocol",
    "Withdrawal Fee": "85 RAM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "85.1 RAM"
  },
  {
    "Coin": "AgeOfGods",
    "Withdrawal Fee": "31 AOG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "31.1 AOG"
  },
  {
    "Coin": "NFTLaunch",
    "Withdrawal Fee": "140 NFTL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "140.1 NFTL"
  },
  {
    "Coin": "CryptoCars",
    "Withdrawal Fee": "400 CCAR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "400.1 CCAR"
  },
  {
    "Coin": "MooMonster",
    "Withdrawal Fee": "42 MOO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "42.1 MOO"
  },
  {
    "Coin": "Mytheria",
    "Withdrawal Fee": "21 MYRA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "21.1 MYRA"
  },
  {
    "Coin": "Ferrum Network",
    "Withdrawal Fee": "65 FRM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "65.1 FRM"
  },
  {
    "Coin": "Green Beli",
    "Withdrawal Fee": "450 GRBE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "450.1 GRBE"
  },
  {
    "Coin": "Roseon Finance",
    "Withdrawal Fee": "48 ROSN",
    "Best in Market": "20 ROSNat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "48.1 ROSN"
  },
  {
    "Coin": "Venus",
    "Withdrawal Fee": "0.64 XVS",
    "Best in Market": "0.021 XVSat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "0.74 XVS"
  },
  {
    "Coin": "Real Realm",
    "Withdrawal Fee": "520 REAL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "520.1 REAL"
  },
  {
    "Coin": "Fanadise",
    "Withdrawal Fee": "310 FAN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "310.1 FAN"
  },
  {
    "Coin": "Stacks",
    "Withdrawal Fee": "5 STX",
    "Best in Market": "0.5 STXat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "5.1 STX"
  },
  {
    "Coin": "PolkaCipher",
    "Withdrawal Fee": "890 CPHR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "890.1 CPHR"
  },
  {
    "Coin": "GamesPad",
    "Withdrawal Fee": "15 GMPD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "15.1 GMPD"
  },
  {
    "Coin": "Genshiro",
    "Withdrawal Fee": "260 GENS",
    "Best in Market": "30 GENSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "260.1 GENS"
  },
  {
    "Coin": "Blockasset",
    "Withdrawal Fee": "25 BLOCK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "25.1 BLOCK"
  },
  {
    "Coin": "BTC Standard Hashrate Token",
    "Withdrawal Fee": "0.41 BTCST",
    "Best in Market": "0.005 BTCSTat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.51 BTCST"
  },
  {
    "Coin": "Supe Infinity",
    "Withdrawal Fee": "0.48 SUPE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.58 SUPE"
  },
  {
    "Coin": "Kadena",
    "Withdrawal Fee": "1 KDA",
    "Best in Market": "0.1 KDAat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "1.1 KDA"
  },
  {
    "Coin": "GameZone",
    "Withdrawal Fee": "50 GZONE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "50.1 GZONE"
  },
  {
    "Coin": "PureFi",
    "Withdrawal Fee": "100 UFI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "100.1 UFI"
  },
  {
    "Coin": "ShopNEXT",
    "Withdrawal Fee": "140 NEXT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "140.1 NEXT"
  },
  {
    "Coin": "CryptoTycoon",
    "Withdrawal Fee": "0.81 CTT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.91 CTT"
  },
  {
    "Coin": "Single Finance",
    "Withdrawal Fee": "40 SINGLE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "40.1 SINGLE"
  },
  {
    "Coin": "Phantasma",
    "Withdrawal Fee": "5 SOUL",
    "Best in Market": "2 SOULat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "5.1 SOUL"
  },
  {
    "Coin": "ApolloX",
    "Withdrawal Fee": "110 APX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "110.1 APX"
  },
  {
    "Coin": "Elrond",
    "Withdrawal Fee": "0.052 EGLD",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "0.152 EGLD"
  },
  {
    "Coin": "Pig Finance",
    "Withdrawal Fee": "190000000 PIG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "190000000.1 PIG"
  },
  {
    "Coin": "YooShi",
    "Withdrawal Fee": "27000000 YOOSHI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "27000000.1 YOOSHI"
  },
  {
    "Coin": "MetaSoccer",
    "Withdrawal Fee": "80 MSU",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "80.1 MSU"
  },
  {
    "Coin": "Mithril Share",
    "Withdrawal Fee": "77 MIS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "77.1 MIS"
  },
  {
    "Coin": "Metis Token",
    "Withdrawal Fee": "0.1 METIS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.2 METIS"
  },
  {
    "Coin": "Berry Data",
    "Withdrawal Fee": "32 BRY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "32.1 BRY"
  },
  {
    "Coin": "Avalaunch",
    "Withdrawal Fee": "2 XAVA",
    "Best in Market": "1 XAVAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2.1 XAVA"
  },
  {
    "Coin": "Arweave",
    "Withdrawal Fee": "0.5 AR",
    "Best in Market": "0.01 ARat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "0.6 AR"
  },
  {
    "Coin": "Metahero",
    "Withdrawal Fee": "200 HERO",
    "Best in Market": "2.5 HEROat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "200.1 HERO"
  },
  {
    "Coin": "Rai Reflex Index",
    "Withdrawal Fee": "13 RAI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "13.1 RAI"
  },
  {
    "Coin": "Altbase",
    "Withdrawal Fee": "6700 ALTB",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "6700.1 ALTB"
  },
  {
    "Coin": "GYEN",
    "Withdrawal Fee": "1500 GYEN",
    "Best in Market": "2.5 GYENat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1500.1 GYEN"
  },
  {
    "Coin": "Flux",
    "Withdrawal Fee": "10 FLUX",
    "Best in Market": "0.01 FLUXat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "10.1 FLUX"
  },
  {
    "Coin": "Position Token",
    "Withdrawal Fee": "7.3 POSI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "7.4 POSI"
  },
  {
    "Coin": "Doge Dash",
    "Withdrawal Fee": "66000 DOGEDASH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "66000.1 DOGEDASH"
  },
  {
    "Coin": "WEMIX Token",
    "Withdrawal Fee": "4 WEMIX",
    "Best in Market": "0.005 WEMIXat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "4.1 WEMIX"
  },
  {
    "Coin": "Alpha5",
    "Withdrawal Fee": "1200 A5T",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1200.1 A5T"
  },
  {
    "Coin": "NFT Champions",
    "Withdrawal Fee": "200 CHAMP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "200.1 CHAMP"
  },
  {
    "Coin": "Olympus",
    "Withdrawal Fee": "0.39 OHM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.49 OHM"
  },
  {
    "Coin": "CumRocket",
    "Withdrawal Fee": "3400 CUMMIES",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3400.1 CUMMIES"
  },
  {
    "Coin": "DeHub",
    "Withdrawal Fee": "3600 DEHUB",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3600.1 DEHUB"
  },
  {
    "Coin": "Anchor Protocol",
    "Withdrawal Fee": "9.4 ANC",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "9.5 ANC"
  },
  {
    "Coin": "QASH",
    "Withdrawal Fee": "350 QASH",
    "Best in Market": "2.5 QASHat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "350.1 QASH"
  },
  {
    "Coin": "Ethereum",
    "Withdrawal Fee": "0.01 ETH",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 36,
    "Minimum Withdrawal Amount": "0.11 ETH"
  },
  {
    "Coin": "NuCypher",
    "Withdrawal Fee": "63 NU",
    "Best in Market": "0.01 NUat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "63.1 NU"
  },
  {
    "Coin": "Rich Quack",
    "Withdrawal Fee": "19000000000 QUACK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "19000000000.1 QUACK"
  },
  {
    "Coin": "KILT Protocol",
    "Withdrawal Fee": "20 KILT",
    "Best in Market": "0.2 KILTat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "20.1 KILT"
  },
  {
    "Coin": "AntiMatter",
    "Withdrawal Fee": "82 MATTER",
    "Best in Market": "28 MATTERat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "82.1 MATTER"
  },
  {
    "Coin": "ConstitutionDAO",
    "Withdrawal Fee": "650 PEOPLE",
    "Best in Market": "150 PEOPLEat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "650.1 PEOPLE"
  },
  {
    "Coin": "CEEK Smart VR Token",
    "Withdrawal Fee": "98 CEEK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "98.1 CEEK"
  },
  {
    "Coin": "DOSE",
    "Withdrawal Fee": "340 DOSE",
    "Best in Market": "316.7576244 DOSEat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "340.1 DOSE"
  },
  {
    "Coin": "Keep Network",
    "Withdrawal Fee": "56 KEEP",
    "Best in Market": "18 KEEPat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "56.1 KEEP"
  },
  {
    "Coin": "Vodra",
    "Withdrawal Fee": "7200 VDR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "7200.1 VDR"
  },
  {
    "Coin": "MXC",
    "Withdrawal Fee": "380 MXC",
    "Best in Market": "196.52116878 MXCat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "380.1 MXC"
  },
  {
    "Coin": "ClassZZ",
    "Withdrawal Fee": "880 CZZ",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "880.1 CZZ"
  },
  {
    "Coin": "Ally",
    "Withdrawal Fee": "17000 ALY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "17000.1 ALY"
  },
  {
    "Coin": "Primas",
    "Withdrawal Fee": "1700 PST",
    "Best in Market": "1543.32638191 PSTat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1700.1 PST"
  },
  {
    "Coin": "Red",
    "Withdrawal Fee": "9400 RED",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "9400.1 RED"
  },
  {
    "Coin": "Adventure Gold",
    "Withdrawal Fee": "36 AGLD",
    "Best in Market": "5 AGLDat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "36.1 AGLD"
  },
  {
    "Coin": "Depo",
    "Withdrawal Fee": "420 DEPO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "420.1 DEPO"
  },
  {
    "Coin": "Delphy",
    "Withdrawal Fee": "2900 DPY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2900.1 DPY"
  },
  {
    "Coin": "Sushi",
    "Withdrawal Fee": "10 SUSHI",
    "Best in Market": "0.0008 SUSHIat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 20,
    "Minimum Withdrawal Amount": "10.1 SUSHI"
  },
  {
    "Coin": "0chain",
    "Withdrawal Fee": "93 ZCN",
    "Best in Market": "38.825 ZCNat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "93.1 ZCN"
  },
  {
    "Coin": "Zeusshield",
    "Withdrawal Fee": "190000 ZSC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "190000.1 ZSC"
  },
  {
    "Coin": "Curve DAO Token",
    "Withdrawal Fee": "14 CRV",
    "Best in Market": "4 CRVat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "14.1 CRV"
  },
  {
    "Coin": "ARMOR",
    "Withdrawal Fee": "1600 ARMOR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1600.1 ARMOR"
  },
  {
    "Coin": "AIOZ Network",
    "Withdrawal Fee": "210 AIOZ",
    "Best in Market": "40 AIOZat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "210.1 AIOZ"
  },
  {
    "Coin": "Storj",
    "Withdrawal Fee": "37 STORJ",
    "Best in Market": "2.5 STORJat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "37.1 STORJ"
  },
  {
    "Coin": "Strong",
    "Withdrawal Fee": "0.11 STRONG",
    "Best in Market": "0.05 STRONGat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.21 STRONG"
  },
  {
    "Coin": "Tokenlon",
    "Withdrawal Fee": "33 LON",
    "Best in Market": "15 LONat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "33.1 LON"
  },
  {
    "Coin": "Smooth Love Potion",
    "Withdrawal Fee": "1800 SLP",
    "Best in Market": "600 SLPat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "1800.1 SLP"
  },
  {
    "Coin": "Ovr",
    "Withdrawal Fee": "20 OVR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "20.1 OVR"
  },
  {
    "Coin": "Verox",
    "Withdrawal Fee": "0.32 VRX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.42 VRX"
  },
  {
    "Coin": "TosDis",
    "Withdrawal Fee": "3.8 DIS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3.9 DIS"
  },
  {
    "Coin": "Baby Doge Coin",
    "Withdrawal Fee": "10000000000 BABYDOGE",
    "Best in Market": "900000000 BABYDOGEat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "10000000000.1 BABYDOGE"
  },
  {
    "Coin": "DxChain Token",
    "Withdrawal Fee": "78000 DX",
    "Best in Market": "40000 DXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "78000.1 DX"
  },
  {
    "Coin": "Pickle Finance",
    "Withdrawal Fee": "5.4 PICKLE",
    "Best in Market": "4.73616 PICKLEat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "5.5 PICKLE"
  },
  {
    "Coin": "Swarm",
    "Withdrawal Fee": "22 BZZ",
    "Best in Market": "19.55151915 BZZat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "22.1 BZZ"
  },
  {
    "Coin": "Sentinel Chain",
    "Withdrawal Fee": "43000 SENC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "43000.1 SENC"
  },
  {
    "Coin": "DFI.money",
    "Withdrawal Fee": "0.019 YFII",
    "Best in Market": "0.00467 YFIIat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "0.119 YFII"
  },
  {
    "Coin": "Dafi Protocol",
    "Withdrawal Fee": "2400 DAFI",
    "Best in Market": "2000 DAFIat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2400.1 DAFI"
  },
  {
    "Coin": "Krypton Galaxy Coin",
    "Withdrawal Fee": "160000 KGC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "160000.1 KGC"
  },
  {
    "Coin": "Streamr",
    "Withdrawal Fee": "430 DATA",
    "Best in Market": "40 DATAat BitForex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "430.1 DATA"
  },
  {
    "Coin": "Injective Protocol",
    "Withdrawal Fee": "6.9 INJ",
    "Best in Market": "1.5 INJat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "7 INJ"
  },
  {
    "Coin": "saffron.finance",
    "Withdrawal Fee": "0.22 SFI",
    "Best in Market": "0.16355325 SFIat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.32 SFI"
  },
  {
    "Coin": "S.Finance",
    "Withdrawal Fee": "330 SFG",
    "Best in Market": "0.01 SFGat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "330.1 SFG"
  },
  {
    "Coin": "Mirror Protocol",
    "Withdrawal Fee": "30 MIR",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 12,
    "Minimum Withdrawal Amount": "30.1 MIR"
  },
  {
    "Coin": "XCAD Network",
    "Withdrawal Fee": "10 XCAD",
    "Best in Market": "3.5 XCADat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "10.1 XCAD"
  },
  {
    "Coin": "1inch",
    "Withdrawal Fee": "25 1INCH",
    "Best in Market": "5 1INCHat BW",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 15,
    "Minimum Withdrawal Amount": "25.1 1INCH"
  },
  {
    "Coin": "Metal",
    "Withdrawal Fee": "25 MTL",
    "Best in Market": "2.5 MTLat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "25.1 MTL"
  },
  {
    "Coin": "Perpetual Protocol",
    "Withdrawal Fee": "6.5 PERP",
    "Best in Market": "2 PERPat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "6.6 PERP"
  },
  {
    "Coin": "TokenClub",
    "Withdrawal Fee": "2000 TCT",
    "Best in Market": "5 TCTat CoinTiger",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "2000.1 TCT"
  },
  {
    "Coin": "Numeraire",
    "Withdrawal Fee": "1.3 NMR",
    "Best in Market": "0.6 NMRat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "1.4 NMR"
  },
  {
    "Coin": "IDEX",
    "Withdrawal Fee": "220 IDEX",
    "Best in Market": "117.44883191 IDEXat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "220.1 IDEX"
  },
  {
    "Coin": "Mithril",
    "Withdrawal Fee": "1100 MITH",
    "Best in Market": "2.5 MITHat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "1100.1 MITH"
  },
  {
    "Coin": "Dragonchain",
    "Withdrawal Fee": "570 DRGN",
    "Best in Market": "300 DRGNat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "570.1 DRGN"
  },
  {
    "Coin": "OpenDAO",
    "Withdrawal Fee": "17000000 SOS",
    "Best in Market": "4000000 SOSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "17000000.1 SOS"
  },
  {
    "Coin": "DODO",
    "Withdrawal Fee": "77 DODO",
    "Best in Market": "11 DODOat BW",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "77.1 DODO"
  },
  {
    "Coin": "LGCY Network",
    "Withdrawal Fee": "16000 LGCY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "16000.1 LGCY"
  },
  {
    "Coin": "D Community",
    "Withdrawal Fee": "440000 DILI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "440000.1 DILI"
  },
  {
    "Coin": "Hegic",
    "Withdrawal Fee": "1100 HEGIC",
    "Best in Market": "240 HEGICat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "1100.1 HEGIC"
  },
  {
    "Coin": "Cere Network",
    "Withdrawal Fee": "1300 CERE",
    "Best in Market": "200 CEREat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "1300.1 CERE"
  },
  {
    "Coin": "Convex Finance",
    "Withdrawal Fee": "1.6 CVX",
    "Best in Market": "0.8 CVXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "1.7 CVX"
  },
  {
    "Coin": "Mars",
    "Withdrawal Fee": "7700 MARS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "7700.1 MARS"
  },
  {
    "Coin": "K21",
    "Withdrawal Fee": "36 K21",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "36.1 K21"
  },
  {
    "Coin": "Token Pocket",
    "Withdrawal Fee": "2200 TPT",
    "Best in Market": "2.5 TPTat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2200.1 TPT"
  },
  {
    "Coin": "Spell Token",
    "Withdrawal Fee": "7600 SPELL",
    "Best in Market": "1400 SPELLat OKCoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "7600.1 SPELL"
  },
  {
    "Coin": "Dreamverse",
    "Withdrawal Fee": "1900 DV",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1900.1 DV"
  },
  {
    "Coin": "Serum",
    "Withdrawal Fee": "18 SRM",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 15,
    "Minimum Withdrawal Amount": "18.1 SRM"
  },
  {
    "Coin": "Basic Attention Token",
    "Withdrawal Fee": "53 BAT",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 27,
    "Minimum Withdrawal Amount": "53.1 BAT"
  },
  {
    "Coin": "API3",
    "Withdrawal Fee": "6.1 API3",
    "Best in Market": "2.08543542 API3at Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "6.2 API3"
  },
  {
    "Coin": "Izumi Finance",
    "Withdrawal Fee": "610 IZI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "610.1 IZI"
  },
  {
    "Coin": "QANplatform",
    "Withdrawal Fee": "770 QANX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "770.1 QANX"
  },
  {
    "Coin": "Moon Rabbit",
    "Withdrawal Fee": "340000 AAA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "340000.1 AAA"
  },
  {
    "Coin": "EQIFi",
    "Withdrawal Fee": "390 EQX",
    "Best in Market": "100 EQXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "390.1 EQX"
  },
  {
    "Coin": "JasmyCoin",
    "Withdrawal Fee": "1800 JASMY",
    "Best in Market": "200 JASMYat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "1800.1 JASMY"
  },
  {
    "Coin": "BoringDAO",
    "Withdrawal Fee": "1000 BORING",
    "Best in Market": "437.40691446 BORINGat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1000.1 BORING"
  },
  {
    "Coin": "FACTS",
    "Withdrawal Fee": "1100000 BKC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1100000.1 BKC"
  },
  {
    "Coin": "Phala Network",
    "Withdrawal Fee": "140 PHA",
    "Best in Market": "0.01 PHAat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "140.1 PHA"
  },
  {
    "Coin": "GSENetwork",
    "Withdrawal Fee": "640000 GSE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "640000.1 GSE"
  },
  {
    "Coin": "PERL.eco",
    "Withdrawal Fee": "820 PERL",
    "Best in Market": "546.6 PERLat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "820.1 PERL"
  },
  {
    "Coin": "Alien Worlds",
    "Withdrawal Fee": "340 TLM",
    "Best in Market": "30 TLMat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "340.1 TLM"
  },
  {
    "Coin": "SoPay",
    "Withdrawal Fee": "920000 SOP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "920000.1 SOP"
  },
  {
    "Coin": "Hedget",
    "Withdrawal Fee": "17 HGET",
    "Best in Market": "11.7574661 HGETat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "17.1 HGET"
  },
  {
    "Coin": "Bluzelle",
    "Withdrawal Fee": "220 BLZ",
    "Best in Market": "121.47672368 BLZat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "220.1 BLZ"
  },
  {
    "Coin": "Cartesi",
    "Withdrawal Fee": "95 CTSI",
    "Best in Market": "9 CTSIat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "95.1 CTSI"
  },
  {
    "Coin": "Amepay",
    "Withdrawal Fee": "7300 AME",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "7300.1 AME"
  },
  {
    "Coin": "One Cash",
    "Withdrawal Fee": "230 ONC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "230.1 ONC"
  },
  {
    "Coin": "Konomi Network",
    "Withdrawal Fee": "300 KONO",
    "Best in Market": "40 KONOat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "300.1 KONO"
  },
  {
    "Coin": "Gnosis",
    "Withdrawal Fee": "0.11 GNO",
    "Best in Market": "0.043503 GNOat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "0.21 GNO"
  },
  {
    "Coin": "Orchid Protocol",
    "Withdrawal Fee": "160 OXT",
    "Best in Market": "50 OXTat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "160.1 OXT"
  },
  {
    "Coin": "The Sandbox",
    "Withdrawal Fee": "12 SAND",
    "Best in Market": "2.5 SANDat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 16,
    "Minimum Withdrawal Amount": "12.1 SAND"
  },
  {
    "Coin": "Yield Guild Games",
    "Withdrawal Fee": "14 YGG",
    "Best in Market": "3 YGGat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "14.1 YGG"
  },
  {
    "Coin": "Swerve",
    "Withdrawal Fee": "190 SWRV",
    "Best in Market": "4 SWRVat BTSE",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "190.1 SWRV"
  },
  {
    "Coin": "REN",
    "Withdrawal Fee": "130 REN",
    "Best in Market": "2.5 RENat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "130.1 REN"
  },
  {
    "Coin": "Sora",
    "Withdrawal Fee": "0.49 XOR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.59 XOR"
  },
  {
    "Coin": "Polinate",
    "Withdrawal Fee": "5200 POLI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5200.1 POLI"
  },
  {
    "Coin": "Cover Protocol",
    "Withdrawal Fee": "1.7 COVER",
    "Best in Market": "0.004 COVERat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1.8 COVER"
  },
  {
    "Coin": "LibraToken",
    "Withdrawal Fee": "13000 LBA",
    "Best in Market": "8 LBAat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "13000.1 LBA"
  },
  {
    "Coin": "Popsicle Finance",
    "Withdrawal Fee": "12 ICE",
    "Best in Market": "4.4196 ICEat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "12.1 ICE"
  },
  {
    "Coin": "Ripio Credit Network",
    "Withdrawal Fee": "3900 RCN",
    "Best in Market": "431.2 RCNat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "3900.1 RCN"
  },
  {
    "Coin": "Quiztok",
    "Withdrawal Fee": "3700 QTCON",
    "Best in Market": "2351.94174757 QTCONat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "3700.1 QTCON"
  },
  {
    "Coin": "ECOMI",
    "Withdrawal Fee": "7500 OMI",
    "Best in Market": "1 OMIat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "7500.1 OMI"
  },
  {
    "Coin": "Maker",
    "Withdrawal Fee": "0.021 MKR",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 20,
    "Minimum Withdrawal Amount": "0.121 MKR"
  },
  {
    "Coin": "MediShares",
    "Withdrawal Fee": "28000 MDS",
    "Best in Market": "15907.22765462 MDSat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "28000.1 MDS"
  },
  {
    "Coin": "KittenFinance",
    "Withdrawal Fee": "2.1 KIF",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2.2 KIF"
  },
  {
    "Coin": "Power Ledger",
    "Withdrawal Fee": "73 POWR",
    "Best in Market": "2.5 POWRat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "73.1 POWR"
  },
  {
    "Coin": "Aragon",
    "Withdrawal Fee": "7.9 ANT",
    "Best in Market": "0.4 ANTat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 12,
    "Minimum Withdrawal Amount": "8 ANT"
  },
  {
    "Coin": "Troy",
    "Withdrawal Fee": "6400 TROY",
    "Best in Market": "1500 TROYat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "6400.1 TROY"
  },
  {
    "Coin": "ForTube",
    "Withdrawal Fee": "960 FOR",
    "Best in Market": "515.56947958 FORat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "960.1 FOR"
  },
  {
    "Coin": "Covalent",
    "Withdrawal Fee": "100 CQT",
    "Best in Market": "8 CQTat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "100.1 CQT"
  },
  {
    "Coin": "NuriFootBall",
    "Withdrawal Fee": "560 NRFB",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "560.1 NRFB"
  },
  {
    "Coin": "Bird.Money",
    "Withdrawal Fee": "0.7 BIRD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.8 BIRD"
  },
  {
    "Coin": "Livepeer",
    "Withdrawal Fee": "1.6 LPT",
    "Best in Market": "0.4 LPTat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 13,
    "Minimum Withdrawal Amount": "1.7 LPT"
  },
  {
    "Coin": "MerchDAO",
    "Withdrawal Fee": "430 MRCH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "430.1 MRCH"
  },
  {
    "Coin": "UniMex Network",
    "Withdrawal Fee": "100 UMX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "100.1 UMX"
  },
  {
    "Coin": "Arcblock",
    "Withdrawal Fee": "210 ABT",
    "Best in Market": "1 ABTat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "210.1 ABT"
  },
  {
    "Coin": "MANTRA DAO",
    "Withdrawal Fee": "450 OM",
    "Best in Market": "15 OMat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "450.1 OM"
  },
  {
    "Coin": "LBK",
    "Withdrawal Fee": "1300 LBK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1300.1 LBK"
  },
  {
    "Coin": "Automata",
    "Withdrawal Fee": "100 ATA",
    "Best in Market": "69 ATAat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "100.1 ATA"
  },
  {
    "Coin": "Keep3rV1",
    "Withdrawal Fee": "0.059 KP3R",
    "Best in Market": "0.0328 KP3Rat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "0.159 KP3R"
  },
  {
    "Coin": "Convergence",
    "Withdrawal Fee": "6600 CONV",
    "Best in Market": "5000 CONVat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "6600.1 CONV"
  },
  {
    "Coin": "MoonieNFT",
    "Withdrawal Fee": "12000 MNY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "12000.1 MNY"
  },
  {
    "Coin": "SSV Network",
    "Withdrawal Fee": "2.4 SSV",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "2.5 SSV"
  },
  {
    "Coin": "UniLend Finance",
    "Withdrawal Fee": "82 UFT",
    "Best in Market": "59 UFTat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "82.1 UFT"
  },
  {
    "Coin": "Opium",
    "Withdrawal Fee": "52 OPIUM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "52.1 OPIUM"
  },
  {
    "Coin": "Bodhi Network",
    "Withdrawal Fee": "4000 NBOT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "4000.1 NBOT"
  },
  {
    "Coin": "DIA",
    "Withdrawal Fee": "39 DIA",
    "Best in Market": "2.5 DIAat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "39.1 DIA"
  },
  {
    "Coin": "StarLink",
    "Withdrawal Fee": "2400000 STARL",
    "Best in Market": "580720.09291521 STARLat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "2400000.1 STARL"
  },
  {
    "Coin": "Akita Inu",
    "Withdrawal Fee": "45000000 AKITA",
    "Best in Market": "30192424.09876543 AKITAat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "45000000.1 AKITA"
  },
  {
    "Coin": "Rubic",
    "Withdrawal Fee": "190 RBC",
    "Best in Market": "0.2 RBCat CREX24",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "190.1 RBC"
  },
  {
    "Coin": "Frontier",
    "Withdrawal Fee": "90 FRONT",
    "Best in Market": "25 FRONTat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "90.1 FRONT"
  },
  {
    "Coin": "Splyt",
    "Withdrawal Fee": "250 SHOPX",
    "Best in Market": "200 SHOPXat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "250.1 SHOPX"
  },
  {
    "Coin": "Life Crypto",
    "Withdrawal Fee": "19000 LIFE",
    "Best in Market": "1974 LIFEat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "19000.1 LIFE"
  },
  {
    "Coin": "Evanesco Network",
    "Withdrawal Fee": "4800 EVA",
    "Best in Market": "1 EVAat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "4800.1 EVA"
  },
  {
    "Coin": "GraphLinq Protocol",
    "Withdrawal Fee": "2900 GLQ",
    "Best in Market": "1000 GLQat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2900.1 GLQ"
  },
  {
    "Coin": "Forest Knight",
    "Withdrawal Fee": "250 KNIGHT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "250.1 KNIGHT"
  },
  {
    "Coin": "0x",
    "Withdrawal Fee": "68 ZRX",
    "Best in Market": "2 ZRXat OKCoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 23,
    "Minimum Withdrawal Amount": "68.1 ZRX"
  },
  {
    "Coin": "BlockBank",
    "Withdrawal Fee": "1100 BBANK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1100.1 BBANK"
  },
  {
    "Coin": "HashCoin",
    "Withdrawal Fee": "1700000 HSC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1700000.1 HSC"
  },
  {
    "Coin": "The Graph",
    "Withdrawal Fee": "100 GRT",
    "Best in Market": "14 GRTat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "100.1 GRT"
  },
  {
    "Coin": "Poolz Finance",
    "Withdrawal Fee": "9.7 POOLZ",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "9.8 POOLZ"
  },
  {
    "Coin": "Lympo",
    "Withdrawal Fee": "8800 LYM",
    "Best in Market": "1500 LYMat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "8800.1 LYM"
  },
  {
    "Coin": "Onston",
    "Withdrawal Fee": "840 ONSTON",
    "Best in Market": "130 ONSTONat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "840.1 ONSTON"
  },
  {
    "Coin": "xMARK",
    "Withdrawal Fee": "1500 XMARK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1500.1 XMARK"
  },
  {
    "Coin": "BEPRO Network",
    "Withdrawal Fee": "12000 BEPRO",
    "Best in Market": "2500 BEPROat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "12000.1 BEPRO"
  },
  {
    "Coin": "Standard Protocol",
    "Withdrawal Fee": "170 STND",
    "Best in Market": "60 STNDat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "170.1 STND"
  },
  {
    "Coin": "Anyswap",
    "Withdrawal Fee": "2.5 ANY",
    "Best in Market": "0.012 ANYat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "2.6 ANY"
  },
  {
    "Coin": "Oddz",
    "Withdrawal Fee": "260 ODDZ",
    "Best in Market": "70 ODDZat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "260.1 ODDZ"
  },
  {
    "Coin": "Newscrypto Coin",
    "Withdrawal Fee": "170 NWC",
    "Best in Market": "3 NWCat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "170.1 NWC"
  },
  {
    "Coin": "Axis DeFi",
    "Withdrawal Fee": "410 AXIS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "410.1 AXIS"
  },
  {
    "Coin": "MultiVAC",
    "Withdrawal Fee": "4400 MTV",
    "Best in Market": "1200 MTVat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "4400.1 MTV"
  },
  {
    "Coin": "NAOS Finance",
    "Withdrawal Fee": "200 NAOS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "200.1 NAOS"
  },
  {
    "Coin": "Unmarshal",
    "Withdrawal Fee": "170 MARSH",
    "Best in Market": "10 MARSHat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "170.1 MARSH"
  },
  {
    "Coin": "yearn.finance",
    "Withdrawal Fee": "0.0018 YFI",
    "Best in Market": "0.000639 YFIat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "0.1018 YFI"
  },
  {
    "Coin": "Sekuritance",
    "Withdrawal Fee": "8100 SKRT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "8100.1 SKRT"
  },
  {
    "Coin": "Immutable X",
    "Withdrawal Fee": "23 IMX",
    "Best in Market": "4.5 IMXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 12,
    "Minimum Withdrawal Amount": "23.1 IMX"
  },
  {
    "Coin": "Quant",
    "Withdrawal Fee": "0.34 QNT",
    "Best in Market": "0.15 QNTat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "0.44 QNT"
  },
  {
    "Coin": "Gala",
    "Withdrawal Fee": "160 GALA",
    "Best in Market": "1 GALAat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 14,
    "Minimum Withdrawal Amount": "160.1 GALA"
  },
  {
    "Coin": "Ruff",
    "Withdrawal Fee": "11000 RUFF",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "11000.1 RUFF"
  },
  {
    "Coin": "XYO Network",
    "Withdrawal Fee": "2000 XYO",
    "Best in Market": "10 XYOat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "2000.1 XYO"
  },
  {
    "Coin": "DeHive",
    "Withdrawal Fee": "100 DHV",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "100.1 DHV"
  },
  {
    "Coin": "Chromia",
    "Withdrawal Fee": "95 CHR",
    "Best in Market": "30 CHRat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "95.1 CHR"
  },
  {
    "Coin": "Electrify.Asia",
    "Withdrawal Fee": "42000 ELEC",
    "Best in Market": "36470 ELECat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "42000.1 ELEC"
  },
  {
    "Coin": "Formation FI",
    "Withdrawal Fee": "1700 FORM",
    "Best in Market": "180 FORMat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1700.1 FORM"
  },
  {
    "Coin": "Hot Cross",
    "Withdrawal Fee": "160 HOTCROSS",
    "Best in Market": "20 HOTCROSSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "160.1 HOTCROSS"
  },
  {
    "Coin": "Saito",
    "Withdrawal Fee": "1000 SAITO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1000.1 SAITO"
  },
  {
    "Coin": "Adappter Token",
    "Withdrawal Fee": "1200 ADP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1200.1 ADP"
  },
  {
    "Coin": "Prometeus",
    "Withdrawal Fee": "4.5 PROM",
    "Best in Market": "1.5 PROMat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "4.6 PROM"
  },
  {
    "Coin": "Revomon",
    "Withdrawal Fee": "110 REVO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "110.1 REVO"
  },
  {
    "Coin": "Utrust",
    "Withdrawal Fee": "170 UTK",
    "Best in Market": "64.947 UTKat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "170.1 UTK"
  },
  {
    "Coin": "Scry.info",
    "Withdrawal Fee": "21000 DDD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "21000.1 DDD"
  },
  {
    "Coin": "ONBUFF",
    "Withdrawal Fee": "240 ONIT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "240.1 ONIT"
  },
  {
    "Coin": "LooksRare",
    "Withdrawal Fee": "23 LOOKS",
    "Best in Market": "5 LOOKSat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "23.1 LOOKS"
  },
  {
    "Coin": "Paribus",
    "Withdrawal Fee": "3300 PBX",
    "Best in Market": "2000 PBXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "3300.1 PBX"
  },
  {
    "Coin": "Value DeFi",
    "Withdrawal Fee": "82 VALUE",
    "Best in Market": "5.6 VALUEat BW",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "82.1 VALUE"
  },
  {
    "Coin": "Tidal Finance",
    "Withdrawal Fee": "27000 TIDAL",
    "Best in Market": "3500 TIDALat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "27000.1 TIDAL"
  },
  {
    "Coin": "Hifi Finance",
    "Withdrawal Fee": "6300 MFT",
    "Best in Market": "2666 MFTat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "6300.1 MFT"
  },
  {
    "Coin": "Oraichain Token",
    "Withdrawal Fee": "7.2 ORAI",
    "Best in Market": "3 ORAIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "7.3 ORAI"
  },
  {
    "Coin": "SelfKey",
    "Withdrawal Fee": "5500 KEY",
    "Best in Market": "3000 KEYat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "5500.1 KEY"
  },
  {
    "Coin": "Basis Cash",
    "Withdrawal Fee": "1600 BAC",
    "Best in Market": "1080.2952152 BACat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1600.1 BAC"
  },
  {
    "Coin": "Rage.Fan",
    "Withdrawal Fee": "5700 RAGE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5700.1 RAGE"
  },
  {
    "Coin": "Enjin Coin",
    "Withdrawal Fee": "26 ENJ",
    "Best in Market": "0.1 ENJat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 21,
    "Minimum Withdrawal Amount": "26.1 ENJ"
  },
  {
    "Coin": "One Share",
    "Withdrawal Fee": "11 ONS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "11.1 ONS"
  },
  {
    "Coin": "Million",
    "Withdrawal Fee": "5.1 MM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5.2 MM"
  },
  {
    "Coin": "PlayDapp",
    "Withdrawal Fee": "45 PLA",
    "Best in Market": "8 PLAat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "45.1 PLA"
  },
  {
    "Coin": "Tornado Cash",
    "Withdrawal Fee": "1 TORN",
    "Best in Market": "0.01 TORNat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "1.1 TORN"
  },
  {
    "Coin": "Apron",
    "Withdrawal Fee": "2900 APN",
    "Best in Market": "1474.47073761 APNat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2900.1 APN"
  },
  {
    "Coin": "Highstreet",
    "Withdrawal Fee": "8.3 HIGH",
    "Best in Market": "4.98818512 HIGHat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "8.4 HIGH"
  },
  {
    "Coin": "NFTrade",
    "Withdrawal Fee": "110 NFTD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "110.1 NFTD"
  },
  {
    "Coin": "VIDY",
    "Withdrawal Fee": "210000 VIDY",
    "Best in Market": "2.5 VIDYat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "210000.1 VIDY"
  },
  {
    "Coin": "Shiba Inu",
    "Withdrawal Fee": "1500000 SHIB",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 13,
    "Minimum Withdrawal Amount": "51500000 SHIB"
  },
  {
    "Coin": "Moeda Loyalty Points",
    "Withdrawal Fee": "92 MDA",
    "Best in Market": "50.4 MDAat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "92.1 MDA"
  },
  {
    "Coin": "vEmpire DDAO",
    "Withdrawal Fee": "490 VEMP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "490.1 VEMP"
  },
  {
    "Coin": "Cellframe",
    "Withdrawal Fee": "22 CELL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "22.1 CELL"
  },
  {
    "Coin": "DuckDaoDime",
    "Withdrawal Fee": "4 DDIM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "4.1 DDIM"
  },
  {
    "Coin": "SparkPoint",
    "Withdrawal Fee": "29000 SRK",
    "Best in Market": "1249 SRKat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "29000.1 SRK"
  },
  {
    "Coin": "Vent Finance",
    "Withdrawal Fee": "170 VENT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "170.1 VENT"
  },
  {
    "Coin": "Dogelon Mars",
    "Withdrawal Fee": "48000000 ELON",
    "Best in Market": "190000 ELONat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "48000000.1 ELON"
  },
  {
    "Coin": "APYSwap",
    "Withdrawal Fee": "380 APYS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "380.1 APYS"
  },
  {
    "Coin": "RAMP",
    "Withdrawal Fee": "420 RAMP",
    "Best in Market": "241.16 RAMPat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "420.1 RAMP"
  },
  {
    "Coin": "Alpha Finance",
    "Withdrawal Fee": "120 ALPHA",
    "Best in Market": "30 ALPHAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "120.1 ALPHA"
  },
  {
    "Coin": "UFO Gaming",
    "Withdrawal Fee": "3900000 UFO",
    "Best in Market": "0.1 UFOat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "3900000.1 UFO"
  },
  {
    "Coin": "Genesis Shards",
    "Withdrawal Fee": "590 GS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "590.1 GS"
  },
  {
    "Coin": "Orion Money",
    "Withdrawal Fee": "220 ORION",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "220.1 ORION"
  },
  {
    "Coin": "HUMAN Protocol",
    "Withdrawal Fee": "83 HMT",
    "Best in Market": "31.835 HMTat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "83.1 HMT"
  },
  {
    "Coin": "Loon Network",
    "Withdrawal Fee": "7100 LOON",
    "Best in Market": "5736.62791062 LOONat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "7100.1 LOON"
  },
  {
    "Coin": "Qredo",
    "Withdrawal Fee": "15 QRDO",
    "Best in Market": "5.5 QRDOat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "15.1 QRDO"
  },
  {
    "Coin": "Gold Fever Native Gold",
    "Withdrawal Fee": "45 NGL",
    "Best in Market": "5 NGLat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "45.1 NGL"
  },
  {
    "Coin": "Bit Store",
    "Withdrawal Fee": "650 STORE",
    "Best in Market": "302.96893953 STOREat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "650.1 STORE"
  },
  {
    "Coin": "Mask Network",
    "Withdrawal Fee": "8.7 MASK",
    "Best in Market": "at WhiteBit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "8.8 MASK"
  },
  {
    "Coin": "FrogSwap",
    "Withdrawal Fee": "53 FROG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "53.1 FROG"
  },
  {
    "Coin": "Etherparty",
    "Withdrawal Fee": "100000 FUEL",
    "Best in Market": "564 FUELat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "100000.1 FUEL"
  },
  {
    "Coin": "Celsius Network",
    "Withdrawal Fee": "12 CEL",
    "Best in Market": "2.5 CELat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "12.1 CEL"
  },
  {
    "Coin": "Prosper",
    "Withdrawal Fee": "69 PROS",
    "Best in Market": "37.313 PROSat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "69.1 PROS"
  },
  {
    "Coin": "Rarible",
    "Withdrawal Fee": "5.2 RARI",
    "Best in Market": "0.5 RARIat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "5.3 RARI"
  },
  {
    "Coin": "Dvision Network",
    "Withdrawal Fee": "70 DVI",
    "Best in Market": "42.9394387 DVIat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "70.1 DVI"
  },
  {
    "Coin": "ShapeShift FOX Token",
    "Withdrawal Fee": "130 FOX",
    "Best in Market": "47.44006917 FOXat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "130.1 FOX"
  },
  {
    "Coin": "BOSAGORA",
    "Withdrawal Fee": "350 BOA",
    "Best in Market": "120 BOAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "350.1 BOA"
  },
  {
    "Coin": "DAO Maker",
    "Withdrawal Fee": "18 DAO",
    "Best in Market": "5 DAOat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "18.1 DAO"
  },
  {
    "Coin": "Sperax",
    "Withdrawal Fee": "210 SPA",
    "Best in Market": "87.74242395 SPAat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "210.1 SPA"
  },
  {
    "Coin": "Mini",
    "Withdrawal Fee": "1200 MINI",
    "Best in Market": "447 MINIat BW",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1200.1 MINI"
  },
  {
    "Coin": "Lambda",
    "Withdrawal Fee": "9000 LAMB",
    "Best in Market": "2300 LAMBat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "9000.1 LAMB"
  },
  {
    "Coin": "Litentry",
    "Withdrawal Fee": "28 LIT",
    "Best in Market": "8 LITat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "28.1 LIT"
  },
  {
    "Coin": "DeRace",
    "Withdrawal Fee": "21 DERC",
    "Best in Market": "4 DERCat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "21.1 DERC"
  },
  {
    "Coin": "Voyager Token",
    "Withdrawal Fee": "24 VGX",
    "Best in Market": "10 VGXat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "24.1 VGX"
  },
  {
    "Coin": "Sashimi",
    "Withdrawal Fee": "5800 SASHIMI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5800.1 SASHIMI"
  },
  {
    "Coin": "RedFOX Labs",
    "Withdrawal Fee": "740 RFOX",
    "Best in Market": "at Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "740.1 RFOX"
  },
  {
    "Coin": "Fear",
    "Withdrawal Fee": "100 FEAR",
    "Best in Market": "18 FEARat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "100.1 FEAR"
  },
  {
    "Coin": "BlockCDN",
    "Withdrawal Fee": "54000 BCDN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "54000.1 BCDN"
  },
  {
    "Coin": "BaconDAO",
    "Withdrawal Fee": "3700 BACON",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3700.1 BACON"
  },
  {
    "Coin": "Whiteheart",
    "Withdrawal Fee": "0.13 WHITE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.23 WHITE"
  },
  {
    "Coin": "Octopus Network",
    "Withdrawal Fee": "20 OCT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "20.1 OCT"
  },
  {
    "Coin": "ARPA Chain",
    "Withdrawal Fee": "540 ARPA",
    "Best in Market": "200 ARPAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "540.1 ARPA"
  },
  {
    "Coin": "PROXI DeFi",
    "Withdrawal Fee": "1500 CREDIT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1500.1 CREDIT"
  },
  {
    "Coin": "Decentralized Vulnerability Platform",
    "Withdrawal Fee": "27000 DVP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "27000.1 DVP"
  },
  {
    "Coin": "SALT",
    "Withdrawal Fee": "380 SALT",
    "Best in Market": "2 SALTat Bitrue",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "380.1 SALT"
  },
  {
    "Coin": "MAPS",
    "Withdrawal Fee": "58 MAPS",
    "Best in Market": "25 MAPSat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "58.1 MAPS"
  },
  {
    "Coin": "COTI",
    "Withdrawal Fee": "180 COTI",
    "Best in Market": "1 COTIat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "180.1 COTI"
  },
  {
    "Coin": "Wrapped Bitcoin",
    "Withdrawal Fee": "0.001 WBTC",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 16,
    "Minimum Withdrawal Amount": "0.101 WBTC"
  },
  {
    "Coin": "PolySwarm",
    "Withdrawal Fee": "1100 NCT",
    "Best in Market": "398.93119488 NCTat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "1100.1 NCT"
  },
  {
    "Coin": "Vega Protocol",
    "Withdrawal Fee": "7.9 VEGA",
    "Best in Market": "2 VEGAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "8 VEGA"
  },
  {
    "Coin": "Bancor Network Token",
    "Withdrawal Fee": "17 BNT",
    "Best in Market": "2.4 BNTat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 16,
    "Minimum Withdrawal Amount": "17.1 BNT"
  },
  {
    "Coin": "Celer Network",
    "Withdrawal Fee": "1000 CELR",
    "Best in Market": "190 CELRat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "1000.1 CELR"
  },
  {
    "Coin": "Knit Finance",
    "Withdrawal Fee": "400 KFT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "400.1 KFT"
  },
  {
    "Coin": "Bitcoin",
    "Withdrawal Fee": "0.001 BTC",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 37,
    "Minimum Withdrawal Amount": "0.011 BTC"
  },
  {
    "Coin": "Aladdin DAO",
    "Withdrawal Fee": "630 ALD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "630.1 ALD"
  },
  {
    "Coin": "Dai",
    "Withdrawal Fee": "37 DAI",
    "Best in Market": "0.012 DAIat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 16,
    "Minimum Withdrawal Amount": "37.1 DAI"
  },
  {
    "Coin": "RSS3",
    "Withdrawal Fee": "81 RSS3",
    "Best in Market": "45.48063112 RSS3at Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "81.1 RSS3"
  },
  {
    "Coin": "Mimir Token",
    "Withdrawal Fee": "650 MIMIR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "650.1 MIMIR"
  },
  {
    "Coin": "Charged Particles",
    "Withdrawal Fee": "160 IONX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "160.1 IONX"
  },
  {
    "Coin": "Alchemix",
    "Withdrawal Fee": "0.28 ALCX",
    "Best in Market": "0.171 ALCXat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "0.38 ALCX"
  },
  {
    "Coin": "REVV",
    "Withdrawal Fee": "430 REVV",
    "Best in Market": "120 REVVat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "430.1 REVV"
  },
  {
    "Coin": "MobiFi",
    "Withdrawal Fee": "2000 MOFI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2000.1 MOFI"
  },
  {
    "Coin": "SENATE",
    "Withdrawal Fee": "30 SENATE",
    "Best in Market": "20 SENATEat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "30.1 SENATE"
  },
  {
    "Coin": "Drep [new]",
    "Withdrawal Fee": "60 DREP",
    "Best in Market": "39 DREPat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "60.1 DREP"
  },
  {
    "Coin": "Sidus",
    "Withdrawal Fee": "860 SIDUS",
    "Best in Market": "600 SIDUSat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "860.1 SIDUS"
  },
  {
    "Coin": "disBalancer",
    "Withdrawal Fee": "140 DDOS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "140.1 DDOS"
  },
  {
    "Coin": "GAMEE",
    "Withdrawal Fee": "290 GMEE",
    "Best in Market": "78.94 GMEEat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "290.1 GMEE"
  },
  {
    "Coin": "CateCoin",
    "Withdrawal Fee": "27000000 CATE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "27000000.1 CATE"
  },
  {
    "Coin": "Wrapped NXM",
    "Withdrawal Fee": "1.4 WNXM",
    "Best in Market": "0.05 WNXMat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "1.5 WNXM"
  },
  {
    "Coin": "Open Platform",
    "Withdrawal Fee": "20000 OPEN",
    "Best in Market": "7000 OPENat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "20000.1 OPEN"
  },
  {
    "Coin": "Efforce",
    "Withdrawal Fee": "220 WOZX",
    "Best in Market": "126.93953459 WOZXat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "220.1 WOZX"
  },
  {
    "Coin": "Measurable Data Token",
    "Withdrawal Fee": "590 MDT",
    "Best in Market": "329.6 MDTat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "590.1 MDT"
  },
  {
    "Coin": "Golem",
    "Withdrawal Fee": "120 GLM",
    "Best in Market": "30 GLMat BW",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "120.1 GLM"
  },
  {
    "Coin": "Domi",
    "Withdrawal Fee": "190 DOMI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "190.1 DOMI"
  },
  {
    "Coin": "Essentia",
    "Withdrawal Fee": "32000 ESS",
    "Best in Market": "100 ESSat BitForex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "32000.1 ESS"
  },
  {
    "Coin": "Kuma Inu",
    "Withdrawal Fee": "320000000 KUMA",
    "Best in Market": "at OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "320000000.1 KUMA"
  },
  {
    "Coin": "Civic",
    "Withdrawal Fee": "160 CVC",
    "Best in Market": "72.26496436 CVCat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "160.1 CVC"
  },
  {
    "Coin": "CoinBurp",
    "Withdrawal Fee": "1500 BURP",
    "Best in Market": "450 BURPat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1500.1 BURP"
  },
  {
    "Coin": "LABS Group",
    "Withdrawal Fee": "11000 LABS",
    "Best in Market": "3000 LABSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "11000.1 LABS"
  },
  {
    "Coin": "Kine Protocol",
    "Withdrawal Fee": "120 KINE",
    "Best in Market": "0.004 KINEat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "120.1 KINE"
  },
  {
    "Coin": "dotmoovs",
    "Withdrawal Fee": "4600 MOOV",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "4600.1 MOOV"
  },
  {
    "Coin": "GuildFi",
    "Withdrawal Fee": "20 GF",
    "Best in Market": "10 GFat Bitkub",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "20.1 GF"
  },
  {
    "Coin": "Envelop (Niftsy)",
    "Withdrawal Fee": "3800 NIFTSY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3800.1 NIFTSY"
  },
  {
    "Coin": "Empty Set Dollar",
    "Withdrawal Fee": "3800 ESD",
    "Best in Market": "2037.98862667 ESDat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "3800.1 ESD"
  },
  {
    "Coin": "CyberFi",
    "Withdrawal Fee": "16 CFI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "16.1 CFI"
  },
  {
    "Coin": "Unit Protocol New",
    "Withdrawal Fee": "3600 DUCK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3600.1 DUCK"
  },
  {
    "Coin": "Ankr",
    "Withdrawal Fee": "610 ANKR",
    "Best in Market": "10 ANKRat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "610.1 ANKR"
  },
  {
    "Coin": "Theos",
    "Withdrawal Fee": "12000 THEOS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "12000.1 THEOS"
  },
  {
    "Coin": "Ampleforth Governance Token",
    "Withdrawal Fee": "6.8 FORTH",
    "Best in Market": "1.5 FORTHat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "6.9 FORTH"
  },
  {
    "Coin": "Axie Infinity",
    "Withdrawal Fee": "0.77 AXS",
    "Best in Market": "0.15 AXSat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 18,
    "Minimum Withdrawal Amount": "0.87 AXS"
  },
  {
    "Coin": "Basis Share",
    "Withdrawal Fee": "40 BAS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "40.1 BAS"
  },
  {
    "Coin": "Stone Token",
    "Withdrawal Fee": "530 STN",
    "Best in Market": "264.42682598 STNat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "530.1 STN"
  },
  {
    "Coin": "SENSO",
    "Withdrawal Fee": "55 SENSO",
    "Best in Market": "22 SENSOat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "55.1 SENSO"
  },
  {
    "Coin": "Decentraland",
    "Withdrawal Fee": "15 MANA",
    "Best in Market": "5 MANAat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 21,
    "Minimum Withdrawal Amount": "15.1 MANA"
  },
  {
    "Coin": "Polkastarter",
    "Withdrawal Fee": "28 POLS",
    "Best in Market": "5 POLSat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "28.1 POLS"
  },
  {
    "Coin": "DinoX",
    "Withdrawal Fee": "470 DNXC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "470.1 DNXC"
  },
  {
    "Coin": "Aurora",
    "Withdrawal Fee": "4.1 AURORA",
    "Best in Market": "2.18603563 AURORAat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "4.2 AURORA"
  },
  {
    "Coin": "Xend Finance",
    "Withdrawal Fee": "430 XEND",
    "Best in Market": "300 XENDat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "430.1 XEND"
  },
  {
    "Coin": "Marlin",
    "Withdrawal Fee": "1200 POND",
    "Best in Market": "350 PONDat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "1200.1 POND"
  },
  {
    "Coin": "True PNL",
    "Withdrawal Fee": "530 PNL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "530.1 PNL"
  },
  {
    "Coin": "Vee Finance",
    "Withdrawal Fee": "25000 VEE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "25000.1 VEE"
  },
  {
    "Coin": "Acent",
    "Withdrawal Fee": "1300 ACE",
    "Best in Market": "300 ACEat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1300.1 ACE"
  },
  {
    "Coin": "99Starz",
    "Withdrawal Fee": "130 STZ",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "130.1 STZ"
  },
  {
    "Coin": "Sylo",
    "Withdrawal Fee": "8000 SYLO",
    "Best in Market": "6000 SYLOat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "8000.1 SYLO"
  },
  {
    "Coin": "DUSK Network",
    "Withdrawal Fee": "110 DUSK",
    "Best in Market": "39.752 DUSKat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "110.1 DUSK"
  },
  {
    "Coin": "Roobee",
    "Withdrawal Fee": "13000 ROOBEE",
    "Best in Market": "2.5 ROOBEEat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "13000.1 ROOBEE"
  },
  {
    "Coin": "The Crypto Prophecies",
    "Withdrawal Fee": "920 TCP",
    "Best in Market": "150 TCPat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "920.1 TCP"
  },
  {
    "Coin": "Chiliz",
    "Withdrawal Fee": "220 CHZ",
    "Best in Market": "3 CHZat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "220.1 CHZ"
  },
  {
    "Coin": "Baked Token",
    "Withdrawal Fee": "4300 BAKED",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "4300.1 BAKED"
  },
  {
    "Coin": "Orbs",
    "Withdrawal Fee": "600 ORBS",
    "Best in Market": "2.5 ORBSat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "600.1 ORBS"
  },
  {
    "Coin": "Shopping.io",
    "Withdrawal Fee": "3.9 SPI",
    "Best in Market": "0.6 SPIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "4 SPI"
  },
  {
    "Coin": "Paralink Network",
    "Withdrawal Fee": "5400 PARA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5400.1 PARA"
  },
  {
    "Coin": "Kylin Network",
    "Withdrawal Fee": "580 KYL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "580.1 KYL"
  },
  {
    "Coin": "OctoFi",
    "Withdrawal Fee": "11 OCTO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "11.1 OCTO"
  },
  {
    "Coin": "IHT Real Estate Protocol",
    "Withdrawal Fee": "94000 IHT",
    "Best in Market": "200 IHTat CoinTiger",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "94000.1 IHT"
  },
  {
    "Coin": "OnX Finance",
    "Withdrawal Fee": "130 ONX",
    "Best in Market": "2.5 ONXat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "130.1 ONX"
  },
  {
    "Coin": "Dfyn Network",
    "Withdrawal Fee": "380 DFYN",
    "Best in Market": "60 DFYNat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "380.1 DFYN"
  },
  {
    "Coin": "Dogs Of Elon",
    "Withdrawal Fee": "1100 DOE",
    "Best in Market": "669.06240787 DOEat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1100.1 DOE"
  },
  {
    "Coin": "ETHA Lend",
    "Withdrawal Fee": "700 ETHA",
    "Best in Market": "534 ETHAat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "700.1 ETHA"
  },
  {
    "Coin": "Bounce",
    "Withdrawal Fee": "3 AUCTION",
    "Best in Market": "0.0003 AUCTIONat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "3.1 AUCTION"
  },
  {
    "Coin": "Ethereum Name Service",
    "Withdrawal Fee": "2.7 ENS",
    "Best in Market": "0.5 ENSat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 14,
    "Minimum Withdrawal Amount": "2.8 ENS"
  },
  {
    "Coin": "Idavoll DAO",
    "Withdrawal Fee": "4000 IDV",
    "Best in Market": "2486.7408041 IDVat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "4000.1 IDV"
  },
  {
    "Coin": "Blind Boxes",
    "Withdrawal Fee": "1300 BLES",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1300.1 BLES"
  },
  {
    "Coin": "EDEN",
    "Withdrawal Fee": "110 EDEN",
    "Best in Market": "55.06510659 EDENat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "110.1 EDEN"
  },
  {
    "Coin": "handle.fi",
    "Withdrawal Fee": "560 FOREX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "560.1 FOREX"
  },
  {
    "Coin": "Medicalchain",
    "Withdrawal Fee": "6200 MTN",
    "Best in Market": "2.5 MTNat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "6200.1 MTN"
  },
  {
    "Coin": "DOS Network",
    "Withdrawal Fee": "5000 DOS",
    "Best in Market": "3000 DOSat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "5000.1 DOS"
  },
  {
    "Coin": "Ares Protocol",
    "Withdrawal Fee": "2700 ARES",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2700.1 ARES"
  },
  {
    "Coin": "Delphi",
    "Withdrawal Fee": "1700 ADEL",
    "Best in Market": "877.93786552 ADELat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1700.1 ADEL"
  },
  {
    "Coin": "iExec RLC",
    "Withdrawal Fee": "24 RLC",
    "Best in Market": "4 RLCat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "24.1 RLC"
  },
  {
    "Coin": "delta.theta",
    "Withdrawal Fee": "980 DLTA",
    "Best in Market": "66 DLTAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "980.1 DLTA"
  },
  {
    "Coin": "WHALE",
    "Withdrawal Fee": "5.8 WHALE",
    "Best in Market": "1.92424 WHALEat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "5.9 WHALE"
  },
  {
    "Coin": "DPRating",
    "Withdrawal Fee": "180000 RATING",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "180000.1 RATING"
  },
  {
    "Coin": "Carbon",
    "Withdrawal Fee": "660 CRBN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "660.1 CRBN"
  },
  {
    "Coin": "Bridge Mutual",
    "Withdrawal Fee": "410 BMI",
    "Best in Market": "150.64 BMIat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "410.1 BMI"
  },
  {
    "Coin": "MatrixETF",
    "Withdrawal Fee": "4100 MDF",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "4100.1 MDF"
  },
  {
    "Coin": "Dynamic Set Dollar",
    "Withdrawal Fee": "6500 DSD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "6500.1 DSD"
  },
  {
    "Coin": "SWFTCOIN",
    "Withdrawal Fee": "16000 SWFTC",
    "Best in Market": "7005.79205014 SWFTCat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "16000.1 SWFTC"
  },
  {
    "Coin": "KSM Starter",
    "Withdrawal Fee": "700 KST",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "700.1 KST"
  },
  {
    "Coin": "Niftify",
    "Withdrawal Fee": "550 NIFT",
    "Best in Market": "523 NIFTat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "550.1 NIFT"
  },
  {
    "Coin": "Hypersign Identity Token",
    "Withdrawal Fee": "820 HID",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "820.1 HID"
  },
  {
    "Coin": "Cudos",
    "Withdrawal Fee": "1600 CUDOS",
    "Best in Market": "500 CUDOSat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "1600.1 CUDOS"
  },
  {
    "Coin": "Franklin",
    "Withdrawal Fee": "6800 FLY",
    "Best in Market": "800 FLYat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "6800.1 FLY"
  },
  {
    "Coin": "IOI Token",
    "Withdrawal Fee": "58 IOI",
    "Best in Market": "15 IOIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "58.1 IOI"
  },
  {
    "Coin": "Vesper Finance",
    "Withdrawal Fee": "16 VSP",
    "Best in Market": "7.15836192 VSPat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "16.1 VSP"
  },
  {
    "Coin": "Swipe",
    "Withdrawal Fee": "32 SXP",
    "Best in Market": "8.34 SXPat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "32.1 SXP"
  },
  {
    "Coin": "Zelwin",
    "Withdrawal Fee": "34 ZLW",
    "Best in Market": "10.9 ZLWat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "34.1 ZLW"
  },
  {
    "Coin": "SakeToken",
    "Withdrawal Fee": "3500 SAKE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3500.1 SAKE"
  },
  {
    "Coin": "Bifrost",
    "Withdrawal Fee": "260 BFC",
    "Best in Market": "2.5 BFCat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "260.1 BFC"
  },
  {
    "Coin": "Yield Optimization Platform & Protocol",
    "Withdrawal Fee": "190 YOP",
    "Best in Market": "80 YOPat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "190.1 YOP"
  },
  {
    "Coin": "DeFi Yield Protocol",
    "Withdrawal Fee": "180 DYP",
    "Best in Market": "70 DYPat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "180.1 DYP"
  },
  {
    "Coin": "Alpaca City",
    "Withdrawal Fee": "340 ALPA",
    "Best in Market": "at Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "340.1 ALPA"
  },
  {
    "Coin": "Syntropy",
    "Withdrawal Fee": "320 NOIA",
    "Best in Market": "100 NOIAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "320.1 NOIA"
  },
  {
    "Coin": "Swash",
    "Withdrawal Fee": "890 SWASH",
    "Best in Market": "120 SWASHat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "890.1 SWASH"
  },
  {
    "Coin": "Orbit Chain",
    "Withdrawal Fee": "140 ORC",
    "Best in Market": "50 ORCat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "140.1 ORC"
  },
  {
    "Coin": "ZeroSwap",
    "Withdrawal Fee": "250 ZEE",
    "Best in Market": "200 ZEEat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "250.1 ZEE"
  },
  {
    "Coin": "Chainlink",
    "Withdrawal Fee": "2.8 LINK",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 25,
    "Minimum Withdrawal Amount": "2.9 LINK"
  },
  {
    "Coin": "My Neighbor Alice",
    "Withdrawal Fee": "5.9 ALICE",
    "Best in Market": "1.1 ALICEat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "6 ALICE"
  },
  {
    "Coin": "Bao Finance",
    "Withdrawal Fee": "290000 BAO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "290000.1 BAO"
  },
  {
    "Coin": "Vera",
    "Withdrawal Fee": "310 VERA",
    "Best in Market": "300 VERAat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "310.1 VERA"
  },
  {
    "Coin": "EpiK Protocol",
    "Withdrawal Fee": "360 EPK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "360.1 EPK"
  },
  {
    "Coin": "Unistake",
    "Withdrawal Fee": "3100 UNISTAKE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3100.1 UNISTAKE"
  },
  {
    "Coin": "SuperFarm",
    "Withdrawal Fee": "53 SUPER",
    "Best in Market": "0.2 SUPERat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "53.1 SUPER"
  },
  {
    "Coin": "Throne",
    "Withdrawal Fee": "590 THN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "590.1 THN"
  },
  {
    "Coin": "Assemble Protocol",
    "Withdrawal Fee": "830 ASM",
    "Best in Market": "491.04729729 ASMat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "830.1 ASM"
  },
  {
    "Coin": "EasyFi V2",
    "Withdrawal Fee": "18 EZ",
    "Best in Market": "12 EZat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "18.1 EZ"
  },
  {
    "Coin": "SUKU",
    "Withdrawal Fee": "140 SUKU",
    "Best in Market": "45 SUKUat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "140.1 SUKU"
  },
  {
    "Coin": "dForce Token",
    "Withdrawal Fee": "480 DF",
    "Best in Market": "245.44021445 DFat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "480.1 DF"
  },
  {
    "Coin": "FTX Token",
    "Withdrawal Fee": "0.96 FTT",
    "Best in Market": "at Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 14,
    "Minimum Withdrawal Amount": "1.06 FTT"
  },
  {
    "Coin": "Props Token",
    "Withdrawal Fee": "8400 PROPS",
    "Best in Market": "4000 PROPSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "8400.1 PROPS"
  },
  {
    "Coin": "CoinFi",
    "Withdrawal Fee": "16000 COFI",
    "Best in Market": "7500 COFIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "16000.1 COFI"
  },
  {
    "Coin": "Loopring",
    "Withdrawal Fee": "51 LRC",
    "Best in Market": "10 LRCat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 19,
    "Minimum Withdrawal Amount": "51.1 LRC"
  },
  {
    "Coin": "MixMarvel",
    "Withdrawal Fee": "4000 MIX",
    "Best in Market": "3000 MIXat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "4000.1 MIX"
  },
  {
    "Coin": "KeeperDAO",
    "Withdrawal Fee": "0.45 ROOK",
    "Best in Market": "0.27173182 ROOKat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "0.55 ROOK"
  },
  {
    "Coin": "Chicken",
    "Withdrawal Fee": "2 KFC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2.1 KFC"
  },
  {
    "Coin": "League of Kingdoms",
    "Withdrawal Fee": "25 LOKA",
    "Best in Market": "15 LOKAat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "25.1 LOKA"
  },
  {
    "Coin": "Compound",
    "Withdrawal Fee": "0.36 COMP",
    "Best in Market": "0.03 COMPat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 20,
    "Minimum Withdrawal Amount": "0.46 COMP"
  },
  {
    "Coin": "Zignaly",
    "Withdrawal Fee": "790 ZIG",
    "Best in Market": "383.30466448 ZIGat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "790.1 ZIG"
  },
  {
    "Coin": "Uno Re",
    "Withdrawal Fee": "210 UNO",
    "Best in Market": "80 UNOat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "210.1 UNO"
  },
  {
    "Coin": "PARSIQ",
    "Withdrawal Fee": "130 PRQ",
    "Best in Market": "45 PRQat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "130.1 PRQ"
  },
  {
    "Coin": "Coin98",
    "Withdrawal Fee": "29 C98",
    "Best in Market": "0.3 C98at AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "29.1 C98"
  },
  {
    "Coin": "Nord Finance",
    "Withdrawal Fee": "33 NORD",
    "Best in Market": "7 NORDat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "33.1 NORD"
  },
  {
    "Coin": "Ribbon Finance",
    "Withdrawal Fee": "27 RBN",
    "Best in Market": "16.71156297 RBNat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "27.1 RBN"
  },
  {
    "Coin": "Opulous",
    "Withdrawal Fee": "71 OPUL",
    "Best in Market": "12 OPULat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "71.1 OPUL"
  },
  {
    "Coin": "Golff",
    "Withdrawal Fee": "350 GOF",
    "Best in Market": "169.74044817 GOFat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "350.1 GOF"
  },
  {
    "Coin": "Ooki",
    "Withdrawal Fee": "2700 OOKI",
    "Best in Market": "0.01 OOKIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "2700.1 OOKI"
  },
  {
    "Coin": "Moss Carbon Credit",
    "Withdrawal Fee": "3.6 MCO2",
    "Best in Market": "1.14 MCO2at Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "3.7 MCO2"
  },
  {
    "Coin": "Lithium Finance",
    "Withdrawal Fee": "6400 LITH",
    "Best in Market": "27 LITHat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "6400.1 LITH"
  },
  {
    "Coin": "Governor DAO",
    "Withdrawal Fee": "75 GDAO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "75.1 GDAO"
  },
  {
    "Coin": "ShoeFy",
    "Withdrawal Fee": "490 SHOE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "490.1 SHOE"
  },
  {
    "Coin": "Gamestarter",
    "Withdrawal Fee": "69 GAME",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "69.1 GAME"
  },
  {
    "Coin": "Umbrella Network",
    "Withdrawal Fee": "290 UMB",
    "Best in Market": "60 UMBat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "290.1 UMB"
  },
  {
    "Coin": "Deri Protocol",
    "Withdrawal Fee": "330 DERI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "330.1 DERI"
  },
  {
    "Coin": "GoWithMi",
    "Withdrawal Fee": "250000 GMAT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "250000.1 GMAT"
  },
  {
    "Coin": "Fodl Finance",
    "Withdrawal Fee": "210 FODL",
    "Best in Market": "51.8134715 FODLat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "210.1 FODL"
  },
  {
    "Coin": "Alphr",
    "Withdrawal Fee": "790 ALPHR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "790.1 ALPHR"
  },
  {
    "Coin": "BarnBridge",
    "Withdrawal Fee": "4.6 BOND",
    "Best in Market": "0.4 BONDat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "4.7 BOND"
  },
  {
    "Coin": "Juggernaut",
    "Withdrawal Fee": "330 JGN",
    "Best in Market": "199 JGNat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "330.1 JGN"
  },
  {
    "Coin": "Ispolink",
    "Withdrawal Fee": "13000 ISP",
    "Best in Market": "3000 ISPat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "13000.1 ISP"
  },
  {
    "Coin": "Furucombo",
    "Withdrawal Fee": "260 COMBO",
    "Best in Market": "167.09959926 COMBOat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "260.1 COMBO"
  },
  {
    "Coin": "Merit Circle",
    "Withdrawal Fee": "17 MC",
    "Best in Market": "8.881 MCat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "17.1 MC"
  },
  {
    "Coin": "UniCrypt",
    "Withdrawal Fee": "0.085 UNCX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.185 UNCX"
  },
  {
    "Coin": "Raze Network",
    "Withdrawal Fee": "1400 RAZE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1400.1 RAZE"
  },
  {
    "Coin": "Razor Network",
    "Withdrawal Fee": "2700 RAZOR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2700.1 RAZOR"
  },
  {
    "Coin": "BambooDeFi",
    "Withdrawal Fee": "280 BAMBOO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "280.1 BAMBOO"
  },
  {
    "Coin": "Skrumble Network",
    "Withdrawal Fee": "20000 SKM",
    "Best in Market": "10 SKMat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "20000.1 SKM"
  },
  {
    "Coin": "Clover Finance",
    "Withdrawal Fee": "120 CLV",
    "Best in Market": "27 CLVat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "120.1 CLV"
  },
  {
    "Coin": "A2DAO",
    "Withdrawal Fee": "38 ATD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "38.1 ATD"
  },
  {
    "Coin": "DTravel",
    "Withdrawal Fee": "250 TRVL",
    "Best in Market": "55 TRVLat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "250.1 TRVL"
  },
  {
    "Coin": "Bella Protocol",
    "Withdrawal Fee": "52 BEL",
    "Best in Market": "3.59509 BELat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "52.1 BEL"
  },
  {
    "Coin": "Divergence Protocol",
    "Withdrawal Fee": "850 DIVER",
    "Best in Market": "700 DIVERat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "850.1 DIVER"
  },
  {
    "Coin": "Cratos",
    "Withdrawal Fee": "11000 CRTS",
    "Best in Market": "9992 CRTSat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "11000.1 CRTS"
  },
  {
    "Coin": "DeSpace Protocol",
    "Withdrawal Fee": "650 DES",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "650.1 DES"
  },
  {
    "Coin": "TenX",
    "Withdrawal Fee": "1100 PAY",
    "Best in Market": "566.97547449 PAYat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "1100.1 PAY"
  },
  {
    "Coin": "KRYLL",
    "Withdrawal Fee": "53 KRL",
    "Best in Market": "2.5 KRLat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "53.1 KRL"
  },
  {
    "Coin": "Aleph.im",
    "Withdrawal Fee": "97 ALEPH",
    "Best in Market": "80 ALEPHat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "97.1 ALEPH"
  },
  {
    "Coin": "XDEFI",
    "Withdrawal Fee": "49 XDEFI",
    "Best in Market": "29.66504191 XDEFIat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "49.1 XDEFI"
  },
  {
    "Coin": "PolkaFoundry",
    "Withdrawal Fee": "54 PKF",
    "Best in Market": "40 PKFat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "54.1 PKF"
  },
  {
    "Coin": "Frax",
    "Withdrawal Fee": "39 FRAX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "39.1 FRAX"
  },
  {
    "Coin": "Polytrade",
    "Withdrawal Fee": "120 TRADE",
    "Best in Market": "2 TRADEat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "120.1 TRADE"
  },
  {
    "Coin": "Cardstarter",
    "Withdrawal Fee": "19 CARDS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "19.1 CARDS"
  },
  {
    "Coin": "Polkarare",
    "Withdrawal Fee": "2100 PRARE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2100.1 PRARE"
  },
  {
    "Coin": "NOA PLAY",
    "Withdrawal Fee": "7000 NOA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "7000.1 NOA"
  },
  {
    "Coin": "Orion Protocol",
    "Withdrawal Fee": "12 ORN",
    "Best in Market": "4 ORNat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "12.1 ORN"
  },
  {
    "Coin": "Phuture",
    "Withdrawal Fee": "320 PHTR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "320.1 PHTR"
  },
  {
    "Coin": "Odyssey",
    "Withdrawal Fee": "170000 OCN",
    "Best in Market": "800 OCNat CoinTiger",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "170000.1 OCN"
  },
  {
    "Coin": "Dimitra",
    "Withdrawal Fee": "83 DMTR",
    "Best in Market": "20 DMTRat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "83.1 DMTR"
  },
  {
    "Coin": "Yield Protocol",
    "Withdrawal Fee": "3000 YIELD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3000.1 YIELD"
  },
  {
    "Coin": "Zam.io",
    "Withdrawal Fee": "420 ZAM",
    "Best in Market": "77.4336 ZAMat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "420.1 ZAM"
  },
  {
    "Coin": "Crafting Finance",
    "Withdrawal Fee": "1500 CRF",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1500.1 CRF"
  },
  {
    "Coin": "Sukhavati Network",
    "Withdrawal Fee": "1100 SKT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1100.1 SKT"
  },
  {
    "Coin": "Staker Token",
    "Withdrawal Fee": "1700 STR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1700.1 STR"
  },
  {
    "Coin": "Nsure Network",
    "Withdrawal Fee": "820 NSURE",
    "Best in Market": "376.56052625 NSUREat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "820.1 NSURE"
  },
  {
    "Coin": "Envoy",
    "Withdrawal Fee": "320 ENV",
    "Best in Market": "4 ENVat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "320.1 ENV"
  },
  {
    "Coin": "Gourmet Galaxy",
    "Withdrawal Fee": "320 GUM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "320.1 GUM"
  },
  {
    "Coin": "Strips Finance",
    "Withdrawal Fee": "22 STRP",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "22.1 STRP"
  },
  {
    "Coin": "Taraxa",
    "Withdrawal Fee": "8000 TARA",
    "Best in Market": "2000 TARAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "8000.1 TARA"
  },
  {
    "Coin": "Enzyme",
    "Withdrawal Fee": "0.74 MLN",
    "Best in Market": "0.008 MLNat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "0.84 MLN"
  },
  {
    "Coin": "ANGLE",
    "Withdrawal Fee": "130 ANGLE",
    "Best in Market": "54.34636338 ANGLEat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "130.1 ANGLE"
  },
  {
    "Coin": "Trace Network Labs",
    "Withdrawal Fee": "89 TRACE",
    "Best in Market": "47.06082505 TRACEat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "89.1 TRACE"
  },
  {
    "Coin": "Velas",
    "Withdrawal Fee": "160 VLX",
    "Best in Market": "0.00001 VLXat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "160.1 VLX"
  },
  {
    "Coin": "Alchemy Pay",
    "Withdrawal Fee": "780 ACH",
    "Best in Market": "347.65568494 ACHat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "780.1 ACH"
  },
  {
    "Coin": "MahaDAO",
    "Withdrawal Fee": "13 MAHA",
    "Best in Market": "8 MAHAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "13.1 MAHA"
  },
  {
    "Coin": "Brokoli",
    "Withdrawal Fee": "380 BRKL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "380.1 BRKL"
  },
  {
    "Coin": "Spellfire",
    "Withdrawal Fee": "1100 SPELLFIRE",
    "Best in Market": "554.59448426 SPELLFIREat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1100.1 SPELLFIRE"
  },
  {
    "Coin": "Blocery",
    "Withdrawal Fee": "2000 BLY",
    "Best in Market": "1230.80448238 BLYat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2000.1 BLY"
  },
  {
    "Coin": "AirSwap",
    "Withdrawal Fee": "290 AST",
    "Best in Market": "142.4 ASTat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "290.1 AST"
  },
  {
    "Coin": "Bondly",
    "Withdrawal Fee": "790 BONDLY",
    "Best in Market": "200 BONDLYat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "790.1 BONDLY"
  },
  {
    "Coin": "Router Protocol",
    "Withdrawal Fee": "15 ROUTE",
    "Best in Market": "9 ROUTEat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "15.1 ROUTE"
  },
  {
    "Coin": "Tokemak",
    "Withdrawal Fee": "1.3 TOKE",
    "Best in Market": "0.59648448 TOKEat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1.4 TOKE"
  },
  {
    "Coin": "Goldfinch",
    "Withdrawal Fee": "16 GFI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "16.1 GFI"
  },
  {
    "Coin": "Symbiosis Finance",
    "Withdrawal Fee": "16 SIS",
    "Best in Market": "10.67676623 SISat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "16.1 SIS"
  },
  {
    "Coin": "Unizen",
    "Withdrawal Fee": "36 ZCX",
    "Best in Market": "8 ZCXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "36.1 ZCX"
  },
  {
    "Coin": "UniLayer",
    "Withdrawal Fee": "240 LAYER",
    "Best in Market": "50 LAYERat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "240.1 LAYER"
  },
  {
    "Coin": "Balancer",
    "Withdrawal Fee": "3.3 BAL",
    "Best in Market": "0.05 BALat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 17,
    "Minimum Withdrawal Amount": "3.4 BAL"
  },
  {
    "Coin": "NiiFi",
    "Withdrawal Fee": "1800 NIIFI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1800.1 NIIFI"
  },
  {
    "Coin": "Boba Network",
    "Withdrawal Fee": "29 BOBA",
    "Best in Market": "0.44 BOBAat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "29.1 BOBA"
  },
  {
    "Coin": "Suterusu",
    "Withdrawal Fee": "14000 SUTER",
    "Best in Market": "5200 SUTERat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "14000.1 SUTER"
  },
  {
    "Coin": "Origin Protocol",
    "Withdrawal Fee": "140 OGN",
    "Best in Market": "25 OGNat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "140.1 OGN"
  },
  {
    "Coin": "Spherium",
    "Withdrawal Fee": "510 SPHRI",
    "Best in Market": "70 SPHRIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "510.1 SPHRI"
  },
  {
    "Coin": "Radicle",
    "Withdrawal Fee": "7.8 RAD",
    "Best in Market": "2.9655 RADat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "7.9 RAD"
  },
  {
    "Coin": "Hord",
    "Withdrawal Fee": "730 HORD",
    "Best in Market": "150 HORDat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "730.1 HORD"
  },
  {
    "Coin": "Perion",
    "Withdrawal Fee": "63 PERC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "63.1 PERC"
  },
  {
    "Coin": "Threshold Network Token",
    "Withdrawal Fee": "350 T",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "350.1 T"
  },
  {
    "Coin": "Doge Killer",
    "Withdrawal Fee": "0.036 LEASH",
    "Best in Market": "0.005 LEASHat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "0.136 LEASH"
  },
  {
    "Coin": "MATH",
    "Withdrawal Fee": "270 MATH",
    "Best in Market": "10 MATHat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "270.1 MATH"
  },
  {
    "Coin": "Rally",
    "Withdrawal Fee": "170 RLY",
    "Best in Market": "18 RLYat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "170.1 RLY"
  },
  {
    "Coin": "Sakura",
    "Withdrawal Fee": "450 SKU",
    "Best in Market": "100 SKUat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "450.1 SKU"
  },
  {
    "Coin": "Request",
    "Withdrawal Fee": "180 REQ",
    "Best in Market": "63.243 REQat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "180.1 REQ"
  },
  {
    "Coin": "Launchpool",
    "Withdrawal Fee": "37 LPOOL",
    "Best in Market": "10 LPOOLat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "37.1 LPOOL"
  },
  {
    "Coin": "Media Licensing Token",
    "Withdrawal Fee": "270 MLT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "270.1 MLT"
  },
  {
    "Coin": "Oxygen",
    "Withdrawal Fee": "91 OXY",
    "Best in Market": "at Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "91.1 OXY"
  },
  {
    "Coin": "PoolTogether",
    "Withdrawal Fee": "15 POOL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "15.1 POOL"
  },
  {
    "Coin": "pBTC35A",
    "Withdrawal Fee": "0.63 PBTC35A",
    "Best in Market": "0.3488705 PBTC35Aat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.73 PBTC35A"
  },
  {
    "Coin": "Polkamarkets",
    "Withdrawal Fee": "190 POLK",
    "Best in Market": "30 POLKat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "190.1 POLK"
  },
  {
    "Coin": "SpaceY 2025",
    "Withdrawal Fee": "9.4 SPAY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "9.5 SPAY"
  },
  {
    "Coin": "CNNS",
    "Withdrawal Fee": "40000 CNNS",
    "Best in Market": "22440.9879838 CNNSat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "40000.1 CNNS"
  },
  {
    "Coin": "Snowswap",
    "Withdrawal Fee": "27 SNOW",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "27.1 SNOW"
  },
  {
    "Coin": "Ampleforth",
    "Withdrawal Fee": "45 AMPL",
    "Best in Market": "15.75 AMPLat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "45.1 AMPL"
  },
  {
    "Coin": "Quickswap",
    "Withdrawal Fee": "0.24 QUICK",
    "Best in Market": "0.09 QUICKat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "0.34 QUICK"
  },
  {
    "Coin": "Dent",
    "Withdrawal Fee": "17000 DENT",
    "Best in Market": "2.5 DENTat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "17000.1 DENT"
  },
  {
    "Coin": "Drops Ownership Power",
    "Withdrawal Fee": "26 DOP",
    "Best in Market": "6 DOPat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "26.1 DOP"
  },
  {
    "Coin": "Snetwork",
    "Withdrawal Fee": "7900 SNET",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "7900.1 SNET"
  },
  {
    "Coin": "Ideaology",
    "Withdrawal Fee": "330 IDEA",
    "Best in Market": "100 IDEAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "330.1 IDEA"
  },
  {
    "Coin": "KIRA Network",
    "Withdrawal Fee": "160 KEX",
    "Best in Market": "100 KEXat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "160.1 KEX"
  },
  {
    "Coin": "Mochi Market",
    "Withdrawal Fee": "1400 MOMA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1400.1 MOMA"
  },
  {
    "Coin": "Fringe Finance",
    "Withdrawal Fee": "3600 FRIN",
    "Best in Market": "3000 FRINat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "3600.1 FRIN"
  },
  {
    "Coin": "Base Protocol",
    "Withdrawal Fee": "150 BASE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "150.1 BASE"
  },
  {
    "Coin": "Tether",
    "Withdrawal Fee": "40 USDT",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 29,
    "Minimum Withdrawal Amount": "50 USDT"
  },
  {
    "Coin": "CryptoArt.Ai",
    "Withdrawal Fee": "560 CART",
    "Best in Market": "400 CARTat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "560.1 CART"
  },
  {
    "Coin": "OKB",
    "Withdrawal Fee": "2.2 OKB",
    "Best in Market": "0.0004 OKBat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "2.3 OKB"
  },
  {
    "Coin": "Stratos",
    "Withdrawal Fee": "27 STOS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "27.1 STOS"
  },
  {
    "Coin": "Olyseum",
    "Withdrawal Fee": "15000 OLY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "15000.1 OLY"
  },
  {
    "Coin": "Terra Virtua Kolect",
    "Withdrawal Fee": "400 TVK",
    "Best in Market": "110 TVKat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "400.1 TVK"
  },
  {
    "Coin": "Ultra",
    "Withdrawal Fee": "35 UOS",
    "Best in Market": "12.168 UOSat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "35.1 UOS"
  },
  {
    "Coin": "Curate",
    "Withdrawal Fee": "23 XCUR",
    "Best in Market": "5 XCURat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "23.1 XCUR"
  },
  {
    "Coin": "Pacific",
    "Withdrawal Fee": "3600 PAF",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3600.1 PAF"
  },
  {
    "Coin": "12Ships",
    "Withdrawal Fee": "170000 TSHP",
    "Best in Market": "97055 TSHPat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "170000.1 TSHP"
  },
  {
    "Coin": "Aergo",
    "Withdrawal Fee": "240 AERGO",
    "Best in Market": "115 AERGOat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "240.1 AERGO"
  },
  {
    "Coin": "Exeedme",
    "Withdrawal Fee": "170 XED",
    "Best in Market": "50 XEDat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "170.1 XED"
  },
  {
    "Coin": "ParaSwap",
    "Withdrawal Fee": "360 PSP",
    "Best in Market": "174.68473943 PSPat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "360.1 PSP"
  },
  {
    "Coin": "Busy DAO",
    "Withdrawal Fee": "4400 BUSY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "4400.1 BUSY"
  },
  {
    "Coin": "LemoChain",
    "Withdrawal Fee": "59000 LEMO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "59000.1 LEMO"
  },
  {
    "Coin": "iMe Lab",
    "Withdrawal Fee": "1600 LIME",
    "Best in Market": "800 LIMEat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1600.1 LIME"
  },
  {
    "Coin": "DeHorizon",
    "Withdrawal Fee": "53 DEVT",
    "Best in Market": "39.33165027 DEVTat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "53.1 DEVT"
  },
  {
    "Coin": "Quantstamp",
    "Withdrawal Fee": "810 QSP",
    "Best in Market": "431.06920534 QSPat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "810.1 QSP"
  },
  {
    "Coin": "Hyve",
    "Withdrawal Fee": "310 HYVE",
    "Best in Market": "75 HYVEat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "310.1 HYVE"
  },
  {
    "Coin": "Holo",
    "Withdrawal Fee": "9600 HOT",
    "Best in Market": "100 HOTat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "9600.1 HOT"
  },
  {
    "Coin": "DeFiner",
    "Withdrawal Fee": "440 FIN",
    "Best in Market": "300 FINat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "440.1 FIN"
  },
  {
    "Coin": "dFund",
    "Withdrawal Fee": "23000 DFND",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "23000.1 DFND"
  },
  {
    "Coin": "Function X",
    "Withdrawal Fee": "80 FX",
    "Best in Market": "30 FXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "80.1 FX"
  },
  {
    "Coin": "Aluna",
    "Withdrawal Fee": "2200 ALN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2200.1 ALN"
  },
  {
    "Coin": "Synapse",
    "Withdrawal Fee": "19 SYN",
    "Best in Market": "8.24 SYNat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "19.1 SYN"
  },
  {
    "Coin": "Tribe",
    "Withdrawal Fee": "65 TRIBE",
    "Best in Market": "35.6077 TRIBEat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "65.1 TRIBE"
  },
  {
    "Coin": "StormX",
    "Withdrawal Fee": "3400 STMX",
    "Best in Market": "1200 STMXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "3400.1 STMX"
  },
  {
    "Coin": "LTO Network",
    "Withdrawal Fee": "230 LTO",
    "Best in Market": "11.15 LTOat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "230.1 LTO"
  },
  {
    "Coin": "Maple",
    "Withdrawal Fee": "1.9 MPL",
    "Best in Market": "1.07704541 MPLat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "2 MPL"
  },
  {
    "Coin": "Blockchain Cuties Universe Governance",
    "Withdrawal Fee": "72 BCUG",
    "Best in Market": "53.53 BCUGat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "72.1 BCUG"
  },
  {
    "Coin": "RioDeFi",
    "Withdrawal Fee": "1200 RFUEL",
    "Best in Market": "20 RFUELat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "1200.1 RFUEL"
  },
  {
    "Coin": "Muse DAO",
    "Withdrawal Fee": "1.9 MUSE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2 MUSE"
  },
  {
    "Coin": "Farmland Protocol",
    "Withdrawal Fee": "2100 FAR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2100.1 FAR"
  },
  {
    "Coin": "Reserve Rights Token",
    "Withdrawal Fee": "3100 RSR",
    "Best in Market": "2.5 RSRat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 12,
    "Minimum Withdrawal Amount": "3100.1 RSR"
  },
  {
    "Coin": "Marnotaur",
    "Withdrawal Fee": "460 TAUR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "460.1 TAUR"
  },
  {
    "Coin": "Evrynet",
    "Withdrawal Fee": "280 EVRY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "280.1 EVRY"
  },
  {
    "Coin": "Fei USD",
    "Withdrawal Fee": "41 FEI",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "41.1 FEI"
  },
  {
    "Coin": "Vader Protocol",
    "Withdrawal Fee": "1800 VADER",
    "Best in Market": "788.89907771 VADERat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1800.1 VADER"
  },
  {
    "Coin": "HUSD",
    "Withdrawal Fee": "41 HUSD",
    "Best in Market": "22.2451164 HUSDat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "41.1 HUSD"
  },
  {
    "Coin": "tBTC",
    "Withdrawal Fee": "0.0011 TBTC",
    "Best in Market": "0.00015 TBTCat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.1011 TBTC"
  },
  {
    "Coin": "SuperRare",
    "Withdrawal Fee": "80 RARE",
    "Best in Market": "45 RAREat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "80.1 RARE"
  },
  {
    "Coin": "Gelato",
    "Withdrawal Fee": "52 GEL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "52.1 GEL"
  },
  {
    "Coin": "Darwinia Commitment Token",
    "Withdrawal Fee": "0.96 KTON",
    "Best in Market": "0.48436679 KTONat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1.06 KTON"
  },
  {
    "Coin": "PixelVerse",
    "Withdrawal Fee": "5600 PIXEL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5600.1 PIXEL"
  },
  {
    "Coin": "HAPI",
    "Withdrawal Fee": "1.6 HAPI",
    "Best in Market": "0.45 HAPIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1.7 HAPI"
  },
  {
    "Coin": "Talken",
    "Withdrawal Fee": "120 TALK",
    "Best in Market": "56.6033896 TALKat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "120.1 TALK"
  },
  {
    "Coin": "OIN Finance",
    "Withdrawal Fee": "320 OIN",
    "Best in Market": "200 OINat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "320.1 OIN"
  },
  {
    "Coin": "Frontrow",
    "Withdrawal Fee": "210 FRR",
    "Best in Market": "200 FRRat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "210.1 FRR"
  },
  {
    "Coin": "Pundi X",
    "Withdrawal Fee": "57 PUNDIX",
    "Best in Market": "20 PUNDIXat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "57.1 PUNDIX"
  },
  {
    "Coin": "Clearpool",
    "Withdrawal Fee": "170 CPOOL",
    "Best in Market": "33 CPOOLat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "170.1 CPOOL"
  },
  {
    "Coin": "Skyrim Finance",
    "Withdrawal Fee": "7600 SKYRIM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "7600.1 SKYRIM"
  },
  {
    "Coin": "YAM",
    "Withdrawal Fee": "170 YAM",
    "Best in Market": "85.78681368 YAMat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "170.1 YAM"
  },
  {
    "Coin": "ARC Governance",
    "Withdrawal Fee": "230 ARCX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "230.1 ARCX"
  },
  {
    "Coin": "SafeMoon [OLD]",
    "Withdrawal Fee": "33000000 SAFEMOON",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "33000000.1 SAFEMOON"
  },
  {
    "Coin": "Victoria VR",
    "Withdrawal Fee": "180 VR",
    "Best in Market": "60 VRat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "180.1 VR"
  },
  {
    "Coin": "Epik Prime",
    "Withdrawal Fee": "390 EPIK",
    "Best in Market": "70 EPIKat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "390.1 EPIK"
  },
  {
    "Coin": "Chain Guardians",
    "Withdrawal Fee": "73 CGG",
    "Best in Market": "18 CGGat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "73.1 CGG"
  },
  {
    "Coin": "DeFIL",
    "Withdrawal Fee": "230 DFL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "230.1 DFL"
  },
  {
    "Coin": "HitChain",
    "Withdrawal Fee": "1700000 HIT",
    "Best in Market": "502900.8252872 HITat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1700000.1 HIT"
  },
  {
    "Coin": "Crypterium",
    "Withdrawal Fee": "260 CRPT",
    "Best in Market": "2.5 CRPTat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "260.1 CRPT"
  },
  {
    "Coin": "DIGG",
    "Withdrawal Fee": "0.0013 DIGG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.1013 DIGG"
  },
  {
    "Coin": "Pera Finance",
    "Withdrawal Fee": "1800 PERA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1800.1 PERA"
  },
  {
    "Coin": "Audius",
    "Withdrawal Fee": "52 AUDIO",
    "Best in Market": "12 AUDIOat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "52.1 AUDIO"
  },
  {
    "Coin": "Pendle",
    "Withdrawal Fee": "190 PENDLE",
    "Best in Market": "80 PENDLEat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "190.1 PENDLE"
  },
  {
    "Coin": "Lepricon",
    "Withdrawal Fee": "14000 L3P",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "14000.1 L3P"
  },
  {
    "Coin": "Every Game",
    "Withdrawal Fee": "19000 EGAME",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "19000.1 EGAME"
  },
  {
    "Coin": "Uniswap",
    "Withdrawal Fee": "4.9 UNI",
    "Best in Market": "0.0003 UNIat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 21,
    "Minimum Withdrawal Amount": "5 UNI"
  },
  {
    "Coin": "Tranche Finance",
    "Withdrawal Fee": "100 SLICE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "100.1 SLICE"
  },
  {
    "Coin": "Float Protocol",
    "Withdrawal Fee": "2.1 BANK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2.2 BANK"
  },
  {
    "Coin": "Lemond",
    "Withdrawal Fee": "20000 LEMD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "20000.1 LEMD"
  },
  {
    "Coin": "Braintrust",
    "Withdrawal Fee": "14 BTRST",
    "Best in Market": "12 BTRSTat CoinEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "14.1 BTRST"
  },
  {
    "Coin": "BnkToTheFuture",
    "Withdrawal Fee": "3700 BFT",
    "Best in Market": "1102.2 BFTat Bitfinex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "3700.1 BFT"
  },
  {
    "Coin": "Morpheus Network",
    "Withdrawal Fee": "47 MNW",
    "Best in Market": "8 MNWat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "47.1 MNW"
  },
  {
    "Coin": "Circuits of Value",
    "Withdrawal Fee": "830 COVAL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "830.1 COVAL"
  },
  {
    "Coin": "Aegis",
    "Withdrawal Fee": "3900 AGS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3900.1 AGS"
  },
  {
    "Coin": "Metronome",
    "Withdrawal Fee": "19 MET",
    "Best in Market": "16 METat Bittrex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "19.1 MET"
  },
  {
    "Coin": "PolkaBridge",
    "Withdrawal Fee": "160 PBR",
    "Best in Market": "11 PBRat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "160.1 PBR"
  },
  {
    "Coin": "DSLA Protocol",
    "Withdrawal Fee": "14000 DSLA",
    "Best in Market": "4000 DSLAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "14000.1 DSLA"
  },
  {
    "Coin": "Unido",
    "Withdrawal Fee": "680 UDO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "680.1 UDO"
  },
  {
    "Coin": "Render Token",
    "Withdrawal Fee": "18 RNDR",
    "Best in Market": "6 RNDRat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "18.1 RNDR"
  },
  {
    "Coin": "Chronicle",
    "Withdrawal Fee": "240 XNL",
    "Best in Market": "40 XNLat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "240.1 XNL"
  },
  {
    "Coin": "Stobox",
    "Withdrawal Fee": "3400 STBU",
    "Best in Market": "121.4 STBUat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "3400.1 STBU"
  },
  {
    "Coin": "Cream",
    "Withdrawal Fee": "1.3 CREAM",
    "Best in Market": "0.1 CREAMat BW",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "1.4 CREAM"
  },
  {
    "Coin": "Smoothy",
    "Withdrawal Fee": "1000 SMTY",
    "Best in Market": "600 SMTYat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1000.1 SMTY"
  },
  {
    "Coin": "ADAPad",
    "Withdrawal Fee": "780 ADAPAD",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "780.1 ADAPAD"
  },
  {
    "Coin": "Trustswap",
    "Withdrawal Fee": "64 SWAP",
    "Best in Market": "1 SWAPat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "64.1 SWAP"
  },
  {
    "Coin": "FINXFLO",
    "Withdrawal Fee": "420 FXF",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "420.1 FXF"
  },
  {
    "Coin": "Iagon",
    "Withdrawal Fee": "3000 IAG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3000.1 IAG"
  },
  {
    "Coin": "Tether Gold",
    "Withdrawal Fee": "0.023 XAUT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "0.123 XAUT"
  },
  {
    "Coin": "MetaGaming Guild",
    "Withdrawal Fee": "700 MGG",
    "Best in Market": "279.29386082 MGGat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "700.1 MGG"
  },
  {
    "Coin": "Unifty",
    "Withdrawal Fee": "4.7 NIF",
    "Best in Market": "0.7 NIFat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "4.8 NIF"
  },
  {
    "Coin": "Chain Games",
    "Withdrawal Fee": "540 CHAIN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "540.1 CHAIN"
  },
  {
    "Coin": "YIELD App",
    "Withdrawal Fee": "170 YLD",
    "Best in Market": "100 YLDat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "170.1 YLD"
  },
  {
    "Coin": "MODA DAO",
    "Withdrawal Fee": "18 MODA",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "18.1 MODA"
  },
  {
    "Coin": "STAKE",
    "Withdrawal Fee": "4.1 STAKE",
    "Best in Market": "1.979 STAKEat BTSE",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "4.2 STAKE"
  },
  {
    "Coin": "Coinweb",
    "Withdrawal Fee": "1900 CWEB",
    "Best in Market": "120 CWEBat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1900.1 CWEB"
  },
  {
    "Coin": "DeFine",
    "Withdrawal Fee": "42 DFA",
    "Best in Market": "23.90735505 DFAat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "42.1 DFA"
  },
  {
    "Coin": "Alpha Quark Token",
    "Withdrawal Fee": "19 AQT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "19.1 AQT"
  },
  {
    "Coin": "Sovryn",
    "Withdrawal Fee": "12 SOV",
    "Best in Market": "0.05 SOVat CREX24",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "12.1 SOV"
  },
  {
    "Coin": "BeyondFi",
    "Withdrawal Fee": "260 BYN",
    "Best in Market": "200 BYNat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "260.1 BYN"
  },
  {
    "Coin": "Illuvium",
    "Withdrawal Fee": "0.083 ILV",
    "Best in Market": "0.026 ILVat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "0.183 ILV"
  },
  {
    "Coin": "Gather",
    "Withdrawal Fee": "1000 GTH",
    "Best in Market": "600 GTHat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1000.1 GTH"
  },
  {
    "Coin": "Thorstarter",
    "Withdrawal Fee": "560 XRUNE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "560.1 XRUNE"
  },
  {
    "Coin": "Sienna [ERC-20]",
    "Withdrawal Fee": "8.1 WSIENNA",
    "Best in Market": "0.8 WSIENNAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "8.2 WSIENNA"
  },
  {
    "Coin": "Vulcan Forged",
    "Withdrawal Fee": "4.4 PYR",
    "Best in Market": "0.1 PYRat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "4.5 PYR"
  },
  {
    "Coin": "BlackHole Protocol",
    "Withdrawal Fee": "4100 BLACK",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "4100.1 BLACK"
  },
  {
    "Coin": "renBTC",
    "Withdrawal Fee": "0.0012 RENBTC",
    "Best in Market": "0.00027302 RENBTCat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "0.1012 RENBTC"
  },
  {
    "Coin": "DEAPCOIN",
    "Withdrawal Fee": "1400 DEP",
    "Best in Market": "922.14953274 DEPat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1400.1 DEP"
  },
  {
    "Coin": "Rari Governance Token",
    "Withdrawal Fee": "2.7 RGT",
    "Best in Market": "1.56 RGTat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "2.8 RGT"
  },
  {
    "Coin": "Reserve",
    "Withdrawal Fee": "45 RSV",
    "Best in Market": "2.5 RSVat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "45.1 RSV"
  },
  {
    "Coin": "ClearDAO",
    "Withdrawal Fee": "640 CLH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "640.1 CLH"
  },
  {
    "Coin": "Wilder World",
    "Withdrawal Fee": "28 WILD",
    "Best in Market": "5 WILDat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "28.1 WILD"
  },
  {
    "Coin": "Flurry Finance",
    "Withdrawal Fee": "83000 FLURRY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "83000.1 FLURRY"
  },
  {
    "Coin": "Biconomy",
    "Withdrawal Fee": "34 BICO",
    "Best in Market": "8.5 BICOat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "34.1 BICO"
  },
  {
    "Coin": "BitDAO",
    "Withdrawal Fee": "32 BIT",
    "Best in Market": "16.54524758 BITat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "32.1 BIT"
  },
  {
    "Coin": "Catgirl",
    "Withdrawal Fee": "33000000000 CATGIRL",
    "Best in Market": "2602230 CATGIRLat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "33000000000.1 CATGIRL"
  },
  {
    "Coin": "ClinTex CTi",
    "Withdrawal Fee": "2000 CTI",
    "Best in Market": "500 CTIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "2000.1 CTI"
  },
  {
    "Coin": "Seascape Crowns",
    "Withdrawal Fee": "12 CWS",
    "Best in Market": "0.5 CWSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "12.1 CWS"
  },
  {
    "Coin": "Spores Network",
    "Withdrawal Fee": "15000 SPO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "15000.1 SPO"
  },
  {
    "Coin": "ORAO Network",
    "Withdrawal Fee": "5200 ORAO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5200.1 ORAO"
  },
  {
    "Coin": "Humans.ai",
    "Withdrawal Fee": "340 HEART",
    "Best in Market": "200 HEARTat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "340.1 HEART"
  },
  {
    "Coin": "WOM Protocol",
    "Withdrawal Fee": "480 WOM",
    "Best in Market": "2.5 WOMat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "480.1 WOM"
  },
  {
    "Coin": "Euro Tether",
    "Withdrawal Fee": "41 EURT",
    "Best in Market": "22 EURTat WhiteBit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "41.1 EURT"
  },
  {
    "Coin": "AAG Ventures",
    "Withdrawal Fee": "400 AAG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "400.1 AAG"
  },
  {
    "Coin": "Bitgert",
    "Withdrawal Fee": "63000000 BRISE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "63000000.1 BRISE"
  },
  {
    "Coin": "Sator",
    "Withdrawal Fee": "470 SAO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "470.1 SAO"
  },
  {
    "Coin": "Lossless",
    "Withdrawal Fee": "89 LSS",
    "Best in Market": "25 LSSat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "89.1 LSS"
  },
  {
    "Coin": "Filecoin Standard Full Hashrate",
    "Withdrawal Fee": "14 SFIL",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "14.1 SFIL"
  },
  {
    "Coin": "TotemFi",
    "Withdrawal Fee": "420 TOTM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "420.1 TOTM"
  },
  {
    "Coin": "Ethermon",
    "Withdrawal Fee": "1300 EMON",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1300.1 EMON"
  },
  {
    "Coin": "Saitama Inu",
    "Withdrawal Fee": "2900000000 SAITAMA",
    "Best in Market": "500000000 SAITAMAat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "2900000000.1 SAITAMA"
  },
  {
    "Coin": "Blockchain Monster Hunt",
    "Withdrawal Fee": "260 BCMC",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "260.1 BCMC"
  },
  {
    "Coin": "SingularityDAO",
    "Withdrawal Fee": "61 SDAO",
    "Best in Market": "14 SDAOat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "61.1 SDAO"
  },
  {
    "Coin": "UNION Protocol Governance Token",
    "Withdrawal Fee": "24000 UNN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "24000.1 UNN"
  },
  {
    "Coin": "Kattana",
    "Withdrawal Fee": "17 KTN",
    "Best in Market": "9 KTNat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "17.1 KTN"
  },
  {
    "Coin": "Shadows",
    "Withdrawal Fee": "780 DOWS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "780.1 DOWS"
  },
  {
    "Coin": "Polkacity",
    "Withdrawal Fee": "160 POLC",
    "Best in Market": "1 POLCat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "160.1 POLC"
  },
  {
    "Coin": "Creditcoin",
    "Withdrawal Fee": "43 CTC",
    "Best in Market": "14 CTCat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "43.1 CTC"
  },
  {
    "Coin": "Vaiot",
    "Withdrawal Fee": "820 VAI",
    "Best in Market": "50 VAIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "820.1 VAI"
  },
  {
    "Coin": "Ethereum Push Notification Service - EPNS",
    "Withdrawal Fee": "41 PUSH",
    "Best in Market": "8 PUSHat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "41.1 PUSH"
  },
  {
    "Coin": "pNetwork",
    "Withdrawal Fee": "87 PNT",
    "Best in Market": "44 PNTat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "87.1 PNT"
  },
  {
    "Coin": "Unifi Protocol DAO",
    "Withdrawal Fee": "11 UNFI",
    "Best in Market": "2.12 UNFIat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 7,
    "Minimum Withdrawal Amount": "11.1 UNFI"
  },
  {
    "Coin": "Binance USD",
    "Withdrawal Fee": "50 BUSD",
    "Best in Market": "at FixedFloat",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "50.1 BUSD"
  },
  {
    "Coin": "Deeper Network",
    "Withdrawal Fee": "530 DPR",
    "Best in Market": "20 DPRat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "530.1 DPR"
  },
  {
    "Coin": "InsurAce",
    "Withdrawal Fee": "99 INSUR",
    "Best in Market": "45.416 INSURat HitBTC",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "99.1 INSUR"
  },
  {
    "Coin": "Akropolis",
    "Withdrawal Fee": "4500 AKRO",
    "Best in Market": "1200 AKROat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "4500.1 AKRO"
  },
  {
    "Coin": "Augur",
    "Withdrawal Fee": "3.7 REP",
    "Best in Market": "0.25 REPat CoinTiger",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 14,
    "Minimum Withdrawal Amount": "3.8 REP"
  },
  {
    "Coin": "FEG Token",
    "Withdrawal Fee": "14000000000 FEG",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "14000000000.1 FEG"
  },
  {
    "Coin": "Lido Staked Ether",
    "Withdrawal Fee": "0.02 STETH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.12 STETH"
  },
  {
    "Coin": "Verasity",
    "Withdrawal Fee": "2500 VRA",
    "Best in Market": "600 VRAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "2500.1 VRA"
  },
  {
    "Coin": "O3 Swap",
    "Withdrawal Fee": "140 O3",
    "Best in Market": "81.60378198 O3at Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "140.1 O3"
  },
  {
    "Coin": "Polkalokr",
    "Withdrawal Fee": "920 LKR",
    "Best in Market": "0.1 LKRat CREX24",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "920.1 LKR"
  },
  {
    "Coin": "Playcent",
    "Withdrawal Fee": "1600 PCNT",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1600.1 PCNT"
  },
  {
    "Coin": "Numbers Protocol",
    "Withdrawal Fee": "170 NUM",
    "Best in Market": "2 NUMat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "170.1 NUM"
  },
  {
    "Coin": "Safemars",
    "Withdrawal Fee": "2000000000 SAFEMARS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2000000000.1 SAFEMARS"
  },
  {
    "Coin": "Ocean Protocol",
    "Withdrawal Fee": "120 OCEAN",
    "Best in Market": "14 OCEANat Bitkub",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 12,
    "Minimum Withdrawal Amount": "120.1 OCEAN"
  },
  {
    "Coin": "Creaticles",
    "Withdrawal Fee": "3200 CRE8",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "3200.1 CRE8"
  },
  {
    "Coin": "Nest Protocol",
    "Withdrawal Fee": "2400 NEST",
    "Best in Market": "1118.07692307 NESTat Coinone",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "2400.1 NEST"
  },
  {
    "Coin": "Morpher",
    "Withdrawal Fee": "2900 MPH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2900.1 MPH"
  },
  {
    "Coin": "LUKSO Token",
    "Withdrawal Fee": "4.5 LYXE",
    "Best in Market": "1.5 LYXEat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "4.6 LYXE"
  },
  {
    "Coin": "Internet of Energy Network",
    "Withdrawal Fee": "2400 IOEN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2400.1 IOEN"
  },
  {
    "Coin": "Futureswap",
    "Withdrawal Fee": "20 FST",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "20.1 FST"
  },
  {
    "Coin": "Linear",
    "Withdrawal Fee": "2900 LINA",
    "Best in Market": "900 LINAat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "2900.1 LINA"
  },
  {
    "Coin": "Galaxy Heroes Coin",
    "Withdrawal Fee": "6500000000 GHC",
    "Best in Market": "505415162 GHCat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "6500000000.1 GHC"
  },
  {
    "Coin": "Artem",
    "Withdrawal Fee": "1300 ARTEM",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1300.1 ARTEM"
  },
  {
    "Coin": "ShareToken",
    "Withdrawal Fee": "5700 SHR",
    "Best in Market": "400 SHRat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "5700.1 SHR"
  },
  {
    "Coin": "Lien",
    "Withdrawal Fee": "52 LIEN",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "52.1 LIEN"
  },
  {
    "Coin": "GM",
    "Withdrawal Fee": "1800000 GM",
    "Best in Market": "0.1 GMat CREX24",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "1800000.1 GM"
  },
  {
    "Coin": "Sonar",
    "Withdrawal Fee": "29000 PING",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "29000.1 PING"
  },
  {
    "Coin": "dKargo",
    "Withdrawal Fee": "780 DKA",
    "Best in Market": "530.45003667 DKAat Huobi Global",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "780.1 DKA"
  },
  {
    "Coin": "Dego Finance",
    "Withdrawal Fee": "23 DEGO",
    "Best in Market": "8.69 DEGOat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "23.1 DEGO"
  },
  {
    "Coin": "UMA",
    "Withdrawal Fee": "13 UMA",
    "Best in Market": "1.8 UMAat BW",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 12,
    "Minimum Withdrawal Amount": "13.1 UMA"
  },
  {
    "Coin": "Remme",
    "Withdrawal Fee": "140000 REM",
    "Best in Market": "20000 REMat Tidex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "140000.1 REM"
  },
  {
    "Coin": "EHash",
    "Withdrawal Fee": "1100 EHASH",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1100.1 EHASH"
  },
  {
    "Coin": "Synthetix Network Token",
    "Withdrawal Fee": "18 SNX",
    "Best in Market": "1.41 SNXat Bitkub",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 20,
    "Minimum Withdrawal Amount": "18.1 SNX"
  },
  {
    "Coin": "SKALE",
    "Withdrawal Fee": "560 SKL",
    "Best in Market": "150 SKLat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 10,
    "Minimum Withdrawal Amount": "560.1 SKL"
  },
  {
    "Coin": "Tellor",
    "Withdrawal Fee": "4 TRB",
    "Best in Market": "0.6 TRBat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "4.1 TRB"
  },
  {
    "Coin": "Tenset",
    "Withdrawal Fee": "33 10SET",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "33.1 10SET"
  },
  {
    "Coin": "PERI Finance",
    "Withdrawal Fee": "130 PERI",
    "Best in Market": "2.5 PERIat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "130.1 PERI"
  },
  {
    "Coin": "DeXe",
    "Withdrawal Fee": "11 DEXE",
    "Best in Market": "2 DEXEat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "11.1 DEXE"
  },
  {
    "Coin": "Status",
    "Withdrawal Fee": "1500 SNT",
    "Best in Market": "80 SNTat CoinTiger",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 13,
    "Minimum Withdrawal Amount": "1500.1 SNT"
  },
  {
    "Coin": "Bounty0x",
    "Withdrawal Fee": "94000 BNTY",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "94000.1 BNTY"
  },
  {
    "Coin": "district0x",
    "Withdrawal Fee": "1100 DNT",
    "Best in Market": "237 DNTat Bitrue",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 6,
    "Minimum Withdrawal Amount": "1100.1 DNT"
  },
  {
    "Coin": "Scallop",
    "Withdrawal Fee": "120 SCLP",
    "Best in Market": "1 SCLPat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "120.1 SCLP"
  },
  {
    "Coin": "Kleros",
    "Withdrawal Fee": "1000 PNK",
    "Best in Market": "0.01 PNKat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 5,
    "Minimum Withdrawal Amount": "1000.1 PNK"
  },
  {
    "Coin": "Refereum",
    "Withdrawal Fee": "9400 RFR",
    "Best in Market": "200 RFRat BitMart",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "9400.1 RFR"
  },
  {
    "Coin": "sUSD",
    "Withdrawal Fee": "81 SUSD",
    "Best in Market": "15 SUSDat Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "81.1 SUSD"
  },
  {
    "Coin": "Genaro Network",
    "Withdrawal Fee": "5200 GNX",
    "Best in Market": "1849.1955971 GNXat OKEx",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 4,
    "Minimum Withdrawal Amount": "5200.1 GNX"
  },
  {
    "Coin": "Frax Share",
    "Withdrawal Fee": "4.4 FXS",
    "Best in Market": "0.05 FXSat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "4.5 FXS"
  },
  {
    "Coin": "Hoge Finance",
    "Withdrawal Fee": "1100000 HOGE",
    "Best in Market": "654346 HOGEat WhiteBit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "1100000.1 HOGE"
  },
  {
    "Coin": "Integral",
    "Withdrawal Fee": "1400 ITGR",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "1400.1 ITGR"
  },
  {
    "Coin": "King Shiba",
    "Withdrawal Fee": "5900 KINGSHIB",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "5900.1 KINGSHIB"
  },
  {
    "Coin": "Peanut",
    "Withdrawal Fee": "840 NUX",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "840.1 NUX"
  },
  {
    "Coin": "OLYMPUS token",
    "Withdrawal Fee": "130000000 OLYMPUS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "130000000.1 OLYMPUS"
  },
  {
    "Coin": "Aavegotchi",
    "Withdrawal Fee": "46 GHST",
    "Best in Market": "5 GHSTat Crypto.com Exchange",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 9,
    "Minimum Withdrawal Amount": "46.1 GHST"
  },
  {
    "Coin": "HOPR",
    "Withdrawal Fee": "390 HOPR",
    "Best in Market": "100 HOPRat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "390.1 HOPR"
  },
  {
    "Coin": "Badger DAO",
    "Withdrawal Fee": "11 BADGER",
    "Best in Market": "0.8 BADGERat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 11,
    "Minimum Withdrawal Amount": "11.1 BADGER"
  },
  {
    "Coin": "NFTX",
    "Withdrawal Fee": "1.1 NFTX",
    "Best in Market": "0.8275882 NFTXat Poloniex",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "1.2 NFTX"
  },
  {
    "Coin": "cVault.finance",
    "Withdrawal Fee": "0.012 CORE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "0.112 CORE"
  },
  {
    "Coin": "Amp",
    "Withdrawal Fee": "3600 AMP",
    "Best in Market": "700 AMPat Kucoin",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 8,
    "Minimum Withdrawal Amount": "3600.1 AMP"
  },
  {
    "Coin": "Decentralized Social",
    "Withdrawal Fee": "2 DESO",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "2.1 DESO"
  },
  {
    "Coin": "Nahmii",
    "Withdrawal Fee": "37000 NII",
    "Best in Market": "2.5 NIIat Liquid",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "37000.1 NII"
  },
  {
    "Coin": "Taboo Token",
    "Withdrawal Fee": "27000 TABOO",
    "Best in Market": "2500 TABOOat WhiteBit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "27000.1 TABOO"
  },
  {
    "Coin": "Fire Protocol",
    "Withdrawal Fee": "4000 FIRE",
    "Best in Market": "2000 FIREat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "4000.1 FIRE"
  },
  {
    "Coin": "SafeMoon",
    "Withdrawal Fee": "110000 SFM",
    "Best in Market": "at Binance",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "110000.1 SFM"
  },
  {
    "Coin": "dYdX",
    "Withdrawal Fee": "24 DYDX",
    "Best in Market": "2 DYDXat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 14,
    "Minimum Withdrawal Amount": "24.1 DYDX"
  },
  {
    "Coin": "Seigniorage Shares",
    "Withdrawal Fee": "7900 SHARE",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "7900.1 SHARE"
  },
  {
    "Coin": "Aave",
    "Withdrawal Fee": "1.1 AAVE",
    "Best in Market": "0.05 AAVEat Kraken",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 19,
    "Minimum Withdrawal Amount": "1.2 AAVE"
  },
  {
    "Coin": "Empire Token",
    "Withdrawal Fee": "15000 EMPIRE",
    "Best in Market": "1550 EMPIREat WhiteBit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "15000.1 EMPIRE"
  },
  {
    "Coin": "Robonomics Network",
    "Withdrawal Fee": "20 XRT",
    "Best in Market": "1.9 XRTat Coinsbit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "20.1 XRT"
  },
  {
    "Coin": "Luffy",
    "Withdrawal Fee": "610000000000 LUFFY",
    "Best in Market": "214080768295 LUFFYat WhiteBit",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 2,
    "Minimum Withdrawal Amount": "610000000000.1 LUFFY"
  },
  {
    "Coin": "Floki Inu",
    "Withdrawal Fee": "60000000 FLOKI",
    "Best in Market": "799999.9999999999 FLOKIat AscendEX",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 3,
    "Minimum Withdrawal Amount": "60000000.1 FLOKI"
  },
  {
    "Coin": "Aurox Token",
    "Withdrawal Fee": "59 URUS",
    "Best in Market": "✅",
    "Market Average": "",
    "Market Median": "",
    "Exchanges Compared": 1,
    "Minimum Withdrawal Amount": "59.1 URUS"
  }
]
gateIOFees = new Map(gateIOFees.map(token => [token[coinKey], token[withdrawalKey] ? token[withdrawalKey].split(' ')[0] : 0]))

module.exports.gateIOFees = gateIOFees


