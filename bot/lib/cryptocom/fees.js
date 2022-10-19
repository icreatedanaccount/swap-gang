const coinKey = "Coin"
const networkKey = "Network"
const withdrawalKey = "Withdrawal Fee"
let cryptoComFees = [
    {
        "Coin": "1INCH",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "14",
        "Withdrawal Fee": "7"
    },
    {
        "Coin": "1INCH",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "AAVE",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.3",
        "Withdrawal Fee": "0.15"
    },
    {
        "Coin": "AAVE",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.004",
        "Withdrawal Fee": "0.002"
    },
    {
        "Coin": "ACA",
        "Network": "ACA",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3",
        "Withdrawal Fee": "1.5"
    },
    {
        "Coin": "ACA",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.6",
        "Withdrawal Fee": "0.3"
    },
    {
        "Coin": "ACH",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1600",
        "Withdrawal Fee": "800"
    },
    {
        "Coin": "ACH",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.16",
        "Withdrawal Fee": "0.08"
    },
    {
        "Coin": "ACH",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "16",
        "Withdrawal Fee": "8"
    },
    {
        "Coin": "ADA",
        "Network": "ADA",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.5",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "ADA",
        "Network": "Crypto.org",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0002",
        "Withdrawal Fee": "0.0001"
    },
    {
        "Coin": "ADA",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.36",
        "Withdrawal Fee": "0.18"
    },
    {
        "Coin": "AERGO",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "180",
        "Withdrawal Fee": "90"
    },
    {
        "Coin": "AGLD",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "10",
        "Withdrawal Fee": "5"
    },
    {
        "Coin": "AGLD",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "AIOZ",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "AKT",
        "Network": "AKT",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "AKT",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "ALGO",
        "Network": "ALGO",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "ALGO",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.6",
        "Withdrawal Fee": "0.3"
    },
    {
        "Coin": "ALI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1100",
        "Withdrawal Fee": "550"
    },
    {
        "Coin": "ALI",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "11",
        "Withdrawal Fee": "5.5"
    },
    {
        "Coin": "ALICE",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2.2",
        "Withdrawal Fee": "1.1"
    },
    {
        "Coin": "ALICE",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.06",
        "Withdrawal Fee": "0.03"
    },
    {
        "Coin": "ALPHA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "160",
        "Withdrawal Fee": "80"
    },
    {
        "Coin": "ALPHA",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.4",
        "Withdrawal Fee": "0.7"
    },
    {
        "Coin": "AMP",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4200",
        "Withdrawal Fee": "2100"
    },
    {
        "Coin": "ANC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": ""
    },
    {
        "Coin": "ANKR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "500",
        "Withdrawal Fee": "250"
    },
    {
        "Coin": "ANKR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "5",
        "Withdrawal Fee": "2.5"
    },
    {
        "Coin": "ANY",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "APE",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "5",
        "Withdrawal Fee": "2.5"
    },
    {
        "Coin": "APE",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "API3",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "16",
        "Withdrawal Fee": "8"
    },
    {
        "Coin": "API3",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.1",
        "Withdrawal Fee": "0.05"
    },
    {
        "Coin": "AR",
        "Network": "AR",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.06",
        "Withdrawal Fee": "0.03"
    },
    {
        "Coin": "AR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "ARPA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "800",
        "Withdrawal Fee": "400"
    },
    {
        "Coin": "ASTR",
        "Network": "ASTR EVM",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.002",
        "Withdrawal Fee": "0.001"
    },
    {
        "Coin": "ATOM",
        "Network": "Cosmos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "ATOM",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.04",
        "Withdrawal Fee": "0.02"
    },
    {
        "Coin": "AUDIO",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "18",
        "Withdrawal Fee": "12"
    },
    {
        "Coin": "AURORA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "AURORA",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "AUTO",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.00094",
        "Withdrawal Fee": "0.00047"
    },
    {
        "Coin": "AVAX",
        "Network": "AVAX",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.08",
        "Withdrawal Fee": "0.005"
    },
    {
        "Coin": "AVAX",
        "Network": "AVAXC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.01",
        "Withdrawal Fee": "0.005"
    },
    {
        "Coin": "AVAX",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.01",
        "Withdrawal Fee": "0.005"
    },
    {
        "Coin": "AXS",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.5",
        "Withdrawal Fee": "0.25"
    },
    {
        "Coin": "AXS",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.01",
        "Withdrawal Fee": "0.005"
    },
    {
        "Coin": "BADGER",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "6",
        "Withdrawal Fee": "3"
    },
    {
        "Coin": "BAL",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.5",
        "Withdrawal Fee": "0.41"
    },
    {
        "Coin": "BAND",
        "Network": "BAND",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "BAT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "14"
    },
    {
        "Coin": "BAT",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.6",
        "Withdrawal Fee": "0.3"
    },
    {
        "Coin": "BCH",
        "Network": "BCH",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.001"
    },
    {
        "Coin": "BCH",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.002",
        "Withdrawal Fee": "0.001"
    },
    {
        "Coin": "BICO",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "17",
        "Withdrawal Fee": "8.5"
    },
    {
        "Coin": "BIFI",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0003",
        "Withdrawal Fee": "0.00015"
    },
    {
        "Coin": "BNT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "8",
        "Withdrawal Fee": "2.4"
    },
    {
        "Coin": "BOBA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "50",
        "Withdrawal Fee": "25"
    },
    {
        "Coin": "BOND",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "BOSON",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "BOSON",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "BRZ",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "320",
        "Withdrawal Fee": "160"
    },
    {
        "Coin": "BTC",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0002",
        "Withdrawal Fee": "0.0001"
    },
    {
        "Coin": "BTC",
        "Network": "BTC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.001",
        "Withdrawal Fee": "0.0005"
    },
    {
        "Coin": "BUSD",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "BUSD",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "BUSD",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "10",
        "Withdrawal Fee": "5"
    },
    {
        "Coin": "C98",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "CELR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2000",
        "Withdrawal Fee": "1000"
    },
    {
        "Coin": "CELR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "7",
        "Withdrawal Fee": "3.5"
    },
    {
        "Coin": "CHESS",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "CHESS",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "CHR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "100",
        "Withdrawal Fee": "50"
    },
    {
        "Coin": "CHR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.8",
        "Withdrawal Fee": "0.4"
    },
    {
        "Coin": "CHZ",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "320",
        "Withdrawal Fee": "160"
    },
    {
        "Coin": "CHZ",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "CKB",
        "Network": "CKB",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "63",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "CKB",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "COMP",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.5",
        "Withdrawal Fee": "0.25"
    },
    {
        "Coin": "COMP",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.01",
        "Withdrawal Fee": "0.005"
    },
    {
        "Coin": "COTI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "280",
        "Withdrawal Fee": "140"
    },
    {
        "Coin": "CQT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "16",
        "Withdrawal Fee": "8"
    },
    {
        "Coin": "CRO",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "140",
        "Withdrawal Fee": "70"
    },
    {
        "Coin": "CRO",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "CRO",
        "Network": "Crypto.org",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.001"
    },
    {
        "Coin": "CRPT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "80",
        "Withdrawal Fee": "40"
    },
    {
        "Coin": "CRV",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "CRV",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.16",
        "Withdrawal Fee": "0.08"
    },
    {
        "Coin": "CSPR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "5",
        "Withdrawal Fee": "2.5"
    },
    {
        "Coin": "CSPR",
        "Network": "CSPR",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2.8",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "CTSI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "60",
        "Withdrawal Fee": "30"
    },
    {
        "Coin": "CUDOS",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3000",
        "Withdrawal Fee": "1500"
    },
    {
        "Coin": "CVX",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.8",
        "Withdrawal Fee": "0.9"
    },
    {
        "Coin": "DAI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "DAI",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.2",
        "Withdrawal Fee": "0.6"
    },
    {
        "Coin": "DAR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "DAR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "DAR",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "DERC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "8",
        "Withdrawal Fee": "4"
    },
    {
        "Coin": "DERC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "DGB",
        "Network": "DGB",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.3",
        "Withdrawal Fee": "0.15"
    },
    {
        "Coin": "DIA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "5",
        "Withdrawal Fee": "3"
    },
    {
        "Coin": "DOGE",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2.8",
        "Withdrawal Fee": "1.4"
    },
    {
        "Coin": "DOGE",
        "Network": "DOGE",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "12",
        "Withdrawal Fee": "6"
    },
    {
        "Coin": "DOT",
        "Network": "Crypto.org",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0002",
        "Withdrawal Fee": "0.0001"
    },
    {
        "Coin": "DOT",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.018",
        "Withdrawal Fee": "0.009"
    },
    {
        "Coin": "DOT",
        "Network": "DOT",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2.5",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "DYDX",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "24",
        "Withdrawal Fee": "12"
    },
    {
        "Coin": "DYDX",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.08",
        "Withdrawal Fee": "0.04"
    },
    {
        "Coin": "EFI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "140",
        "Withdrawal Fee": "70"
    },
    {
        "Coin": "EFI",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.8",
        "Withdrawal Fee": "0.4"
    },
    {
        "Coin": "EGLD",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.002",
        "Withdrawal Fee": "0.001"
    },
    {
        "Coin": "EGLD",
        "Network": "EGLD",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "ELON",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "50000000",
        "Withdrawal Fee": "25000000"
    },
    {
        "Coin": "ELON",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "380000",
        "Withdrawal Fee": "190000"
    },
    {
        "Coin": "ENJ",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "50",
        "Withdrawal Fee": "25"
    },
    {
        "Coin": "ENJ",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "ENS",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3.2",
        "Withdrawal Fee": "1.6"
    },
    {
        "Coin": "ENS",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.04",
        "Withdrawal Fee": "0.02"
    },
    {
        "Coin": "EOS",
        "Network": "Crypto.org",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0002",
        "Withdrawal Fee": "0.0001"
    },
    {
        "Coin": "EOS",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.16",
        "Withdrawal Fee": "0.08"
    },
    {
        "Coin": "EOS",
        "Network": "EOS",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3",
        "Withdrawal Fee": "0.3"
    },
    {
        "Coin": "EPS",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3",
        "Withdrawal Fee": "1.5"
    },
    {
        "Coin": "EPX",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "280",
        "Withdrawal Fee": "140"
    },
    {
        "Coin": "EPX",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "160",
        "Withdrawal Fee": "80"
    },
    {
        "Coin": "ERN",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "9",
        "Withdrawal Fee": "4.5"
    },
    {
        "Coin": "ETC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.01",
        "Withdrawal Fee": "0.005"
    },
    {
        "Coin": "ETC",
        "Network": "ETC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.012",
        "Withdrawal Fee": "0.006"
    },
    {
        "Coin": "ETH",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.008",
        "Withdrawal Fee": "0.004"
    },
    {
        "Coin": "ETH",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.001",
        "Withdrawal Fee": "0.0005"
    },
    {
        "Coin": "ETH",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0002",
        "Withdrawal Fee": "0.0001"
    },
    {
        "Coin": "ETH",
        "Network": "Arbitrum",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.002",
        "Withdrawal Fee": "0.001"
    },
    {
        "Coin": "ETH",
        "Network": "Polygon",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0002",
        "Withdrawal Fee": "0.0001"
    },
    {
        "Coin": "ETH",
        "Network": "OP",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0008",
        "Withdrawal Fee": "0.0004"
    },
    {
        "Coin": "ETHW",
        "Network": "ETHW",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0002",
        "Withdrawal Fee": "0.0001"
    },
    {
        "Coin": "FARM",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "FER",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "80",
        "Withdrawal Fee": "40"
    },
    {
        "Coin": "FER",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "FET",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "60",
        "Withdrawal Fee": "30"
    },
    {
        "Coin": "FIL",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "FIL",
        "Network": "FIL",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.03",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "FITFI",
        "Network": "AVAXC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "FITFI",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.8",
        "Withdrawal Fee": "0.4"
    },
    {
        "Coin": "FLOW",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.06",
        "Withdrawal Fee": "0.03"
    },
    {
        "Coin": "FLOW",
        "Network": "FLOW",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "FLUX",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.3",
        "Withdrawal Fee": "0.15"
    },
    {
        "Coin": "FORTH",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.6",
        "Withdrawal Fee": "1.5"
    },
    {
        "Coin": "FTM",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "100",
        "Withdrawal Fee": "50"
    },
    {
        "Coin": "FTM",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "FTM",
        "Network": "FTM",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "FXS",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "5.2",
        "Withdrawal Fee": "2.6"
    },
    {
        "Coin": "GAL",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "GAL",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.04",
        "Withdrawal Fee": "0.02"
    },
    {
        "Coin": "GALA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "460",
        "Withdrawal Fee": "230"
    },
    {
        "Coin": "GALA",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "GALA",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "GARI",
        "Network": "SOL",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "6",
        "Withdrawal Fee": "3"
    },
    {
        "Coin": "GHST",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "10",
        "Withdrawal Fee": "5"
    },
    {
        "Coin": "GLM",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "120",
        "Withdrawal Fee": "60"
    },
    {
        "Coin": "GLMR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.16",
        "Withdrawal Fee": "0.08"
    },
    {
        "Coin": "GLMR",
        "Network": "GLMR",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.8",
        "Withdrawal Fee": "0.4"
    },
    {
        "Coin": "GMT",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.3",
        "Withdrawal Fee": "0.15"
    },
    {
        "Coin": "GMX",
        "Network": "Arbitrum",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "GMX",
        "Network": "AVAXC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "GODS",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "14",
        "Withdrawal Fee": "7"
    },
    {
        "Coin": "GODS",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "GRT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "240",
        "Withdrawal Fee": "120"
    },
    {
        "Coin": "GRT",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "GTC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.7"
    },
    {
        "Coin": "GUSD",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "HBAR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "HBAR",
        "Network": "HBAR",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.6",
        "Withdrawal Fee": "0.8"
    },
    {
        "Coin": "HERO",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "HIGH",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "8",
        "Withdrawal Fee": "4"
    },
    {
        "Coin": "HNT",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "HNT",
        "Network": "HNT",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "HOD",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "10",
        "Withdrawal Fee": "5"
    },
    {
        "Coin": "HOD",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "HOT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "12000",
        "Withdrawal Fee": "6000"
    },
    {
        "Coin": "HOT",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "70",
        "Withdrawal Fee": "35"
    },
    {
        "Coin": "ICP",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.03",
        "Withdrawal Fee": "0.015"
    },
    {
        "Coin": "ICP",
        "Network": "ICP",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0005",
        "Withdrawal Fee": "0.000025"
    },
    {
        "Coin": "ICX",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.6",
        "Withdrawal Fee": "0.3"
    },
    {
        "Coin": "ICX",
        "Network": "ICX",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "5",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "ILV",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.08",
        "Withdrawal Fee": "0.04"
    },
    {
        "Coin": "IMX",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "16",
        "Withdrawal Fee": "8"
    },
    {
        "Coin": "IMX",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "INJ",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3",
        "Withdrawal Fee": "1.5"
    },
    {
        "Coin": "INJ",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.1",
        "Withdrawal Fee": "0.05"
    },
    {
        "Coin": "IOTX",
        "Network": "IOTX",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.16",
        "Withdrawal Fee": "0.08"
    },
    {
        "Coin": "IQ",
        "Network": "EOS",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "80",
        "Withdrawal Fee": "40"
    },
    {
        "Coin": "JASMY",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3000",
        "Withdrawal Fee": "1500"
    },
    {
        "Coin": "JASMY",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "16",
        "Withdrawal Fee": "8"
    },
    {
        "Coin": "JOE",
        "Network": "AVAXC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "KAVA",
        "Network": "KAVA",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.1",
        "Withdrawal Fee": "0.02"
    },
    {
        "Coin": "KEEP",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "80",
        "Withdrawal Fee": "40"
    },
    {
        "Coin": "KLAY",
        "Network": "KLAY",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.01",
        "Withdrawal Fee": "0.005"
    },
    {
        "Coin": "KNC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "KNC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.08",
        "Withdrawal Fee": "0.04"
    },
    {
        "Coin": "KP3R",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.04",
        "Withdrawal Fee": "0.02"
    },
    {
        "Coin": "KRL",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "50",
        "Withdrawal Fee": "25"
    },
    {
        "Coin": "KRL",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "KSM",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.004",
        "Withdrawal Fee": "0.002"
    },
    {
        "Coin": "KSM",
        "Network": "KSM",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "LDO",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "18",
        "Withdrawal Fee": "9"
    },
    {
        "Coin": "LDO",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.12",
        "Withdrawal Fee": "0.06"
    },
    {
        "Coin": "LINK",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2.6",
        "Withdrawal Fee": "1.3"
    },
    {
        "Coin": "LINK",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.026",
        "Withdrawal Fee": "0.013"
    },
    {
        "Coin": "LOKA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "LOKA",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "LPT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.8",
        "Withdrawal Fee": "0.4"
    },
    {
        "Coin": "LRC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "76",
        "Withdrawal Fee": "38"
    },
    {
        "Coin": "LRC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "LSK",
        "Network": "LSK",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "LTC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.004",
        "Withdrawal Fee": "0.002"
    },
    {
        "Coin": "LTC",
        "Network": "LTC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.002",
        "Withdrawal Fee": "0.001"
    },
    {
        "Coin": "LUNA2",
        "Network": "LUNA2",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.1",
        "Withdrawal Fee": "0.05"
    },
    {
        "Coin": "LUNC",
        "Network": "LUNC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2 + 2.4% (incl. tax)"
    },
    {
        "Coin": "MANA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "40",
        "Withdrawal Fee": "20"
    },
    {
        "Coin": "MANA",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.18",
        "Withdrawal Fee": "0.09"
    },
    {
        "Coin": "MASK",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "6",
        "Withdrawal Fee": "3"
    },
    {
        "Coin": "MATIC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "50",
        "Withdrawal Fee": "25"
    },
    {
        "Coin": "MATIC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "MATIC",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.6",
        "Withdrawal Fee": "0.8"
    },
    {
        "Coin": "MATIC",
        "Network": "Polygon",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "MBL",
        "Network": "ONT",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "MC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "MC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.16",
        "Withdrawal Fee": "0.08"
    },
    {
        "Coin": "MCO",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "MDT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "800",
        "Withdrawal Fee": "400"
    },
    {
        "Coin": "METIS",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "MINA",
        "Network": "Mina",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2.2",
        "Withdrawal Fee": "1.1"
    },
    {
        "Coin": "MIR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "MIR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "MKR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.01",
        "Withdrawal Fee": "0.004"
    },
    {
        "Coin": "MKR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0004",
        "Withdrawal Fee": "0.0002"
    },
    {
        "Coin": "MLN",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.08",
        "Withdrawal Fee": "0.04"
    },
    {
        "Coin": "MMF",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "MOVR",
        "Network": "MOVR",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.006",
        "Withdrawal Fee": "0.003"
    },
    {
        "Coin": "MTD",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "MTD",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3",
        "Withdrawal Fee": "1.5"
    },
    {
        "Coin": "MULTI",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.03",
        "Withdrawal Fee": "0.015"
    },
    {
        "Coin": "MXC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "410",
        "Withdrawal Fee": "205"
    },
    {
        "Coin": "MXC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.4",
        "Withdrawal Fee": "0.7"
    },
    {
        "Coin": "NANO",
        "Network": "NANO",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.016",
        "Withdrawal Fee": "0.008"
    },
    {
        "Coin": "NEAR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.04",
        "Withdrawal Fee": "0.02"
    },
    {
        "Coin": "NEAR",
        "Network": "NEAR",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "NEO",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "NEO",
        "Network": "NEO",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0"
    },
    {
        "Coin": "NKN",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "60",
        "Withdrawal Fee": "40"
    },
    {
        "Coin": "NMR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.54",
        "Withdrawal Fee": "0.77"
    },
    {
        "Coin": "NU",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "50",
        "Withdrawal Fee": "25"
    },
    {
        "Coin": "OCEAN",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "70",
        "Withdrawal Fee": "35"
    },
    {
        "Coin": "OGN",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "60",
        "Withdrawal Fee": "30"
    },
    {
        "Coin": "OGN",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "OGV",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "700",
        "Withdrawal Fee": "350"
    },
    {
        "Coin": "OLE",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "180",
        "Withdrawal Fee": "90"
    },
    {
        "Coin": "OLE",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3",
        "Withdrawal Fee": "1.5"
    },
    {
        "Coin": "OMG",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2.5"
    },
    {
        "Coin": "OMG",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.08",
        "Withdrawal Fee": "0.04"
    },
    {
        "Coin": "ONE",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "ONE",
        "Network": "ONE",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "50",
        "Withdrawal Fee": "0.0008"
    },
    {
        "Coin": "ONT",
        "Network": "ONT",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "OP",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "OP",
        "Network": "OP",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.5",
        "Withdrawal Fee": "0.75"
    },
    {
        "Coin": "OXT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "140",
        "Withdrawal Fee": "70"
    },
    {
        "Coin": "PAX",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "PAXG",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.016",
        "Withdrawal Fee": "0.008"
    },
    {
        "Coin": "PAXG",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0004",
        "Withdrawal Fee": "0.0002"
    },
    {
        "Coin": "PENDLE",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "500",
        "Withdrawal Fee": "250"
    },
    {
        "Coin": "PENDLE",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.6",
        "Withdrawal Fee": "0.8"
    },
    {
        "Coin": "PERP",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "8",
        "Withdrawal Fee": "4"
    },
    {
        "Coin": "PLA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "24",
        "Withdrawal Fee": "12"
    },
    {
        "Coin": "PLA",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "POLS",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "10",
        "Withdrawal Fee": "5"
    },
    {
        "Coin": "POLY",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "30",
        "Withdrawal Fee": "15"
    },
    {
        "Coin": "POND",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1600",
        "Withdrawal Fee": "800"
    },
    {
        "Coin": "POND",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "12",
        "Withdrawal Fee": "6"
    },
    {
        "Coin": "POWR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "110",
        "Withdrawal Fee": "55"
    },
    {
        "Coin": "PRQ",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "172",
        "Withdrawal Fee": "86"
    },
    {
        "Coin": "PRQ",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "PYR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "QI",
        "Network": "AVAXC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "14",
        "Withdrawal Fee": "7"
    },
    {
        "Coin": "QNT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.1",
        "Withdrawal Fee": "0.05"
    },
    {
        "Coin": "QNT",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.004",
        "Withdrawal Fee": "0.002"
    },
    {
        "Coin": "QRDO",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "11",
        "Withdrawal Fee": "5.5"
    },
    {
        "Coin": "QRDO",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "QTUM",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.06",
        "Withdrawal Fee": "0.03"
    },
    {
        "Coin": "QTUM",
        "Network": "QTUM",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "QUICK",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.3",
        "Withdrawal Fee": "0.15"
    },
    {
        "Coin": "RAD",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "7",
        "Withdrawal Fee": "3.5"
    },
    {
        "Coin": "RADAR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2000",
        "Withdrawal Fee": "1000"
    },
    {
        "Coin": "RADAR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "16",
        "Withdrawal Fee": "8"
    },
    {
        "Coin": "RARE",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "70",
        "Withdrawal Fee": "35"
    },
    {
        "Coin": "RARE",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.2",
        "Withdrawal Fee": "0.6"
    },
    {
        "Coin": "RARI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1.3"
    },
    {
        "Coin": "RAY",
        "Network": "SOL",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.5",
        "Withdrawal Fee": "0.25"
    },
    {
        "Coin": "REEF",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4400",
        "Withdrawal Fee": "2200"
    },
    {
        "Coin": "REN",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "100",
        "Withdrawal Fee": "26"
    },
    {
        "Coin": "REN",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "REP",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2.4",
        "Withdrawal Fee": "1.2"
    },
    {
        "Coin": "REP",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "REQ",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "170",
        "Withdrawal Fee": "85"
    },
    {
        "Coin": "RGT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "RLC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "8",
        "Withdrawal Fee": "4"
    },
    {
        "Coin": "RLY",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "25",
        "Withdrawal Fee": "18"
    },
    {
        "Coin": "RNDR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "12",
        "Withdrawal Fee": "6"
    },
    {
        "Coin": "RNDR",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.3",
        "Withdrawal Fee": "0.15"
    },
    {
        "Coin": "RSR",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "7000",
        "Withdrawal Fee": "3500"
    },
    {
        "Coin": "RUNE",
        "Network": "BEP2",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.5",
        "Withdrawal Fee": "0.025"
    },
    {
        "Coin": "RUNE",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.04",
        "Withdrawal Fee": "0.02"
    },
    {
        "Coin": "RUNE",
        "Network": "RUNE",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "SAND",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "16",
        "Withdrawal Fee": "8"
    },
    {
        "Coin": "SAND",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.14",
        "Withdrawal Fee": "0.07"
    },
    {
        "Coin": "SC",
        "Network": "SC",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.16",
        "Withdrawal Fee": "0.08"
    },
    {
        "Coin": "SDN",
        "Network": "SDN",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "SGB",
        "Network": "SGB",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.06",
        "Withdrawal Fee": "0.03"
    },
    {
        "Coin": "SHIB",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2400000",
        "Withdrawal Fee": "1200000"
    },
    {
        "Coin": "SHIB",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "14000",
        "Withdrawal Fee": "7000"
    },
    {
        "Coin": "SHIB",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "16000",
        "Withdrawal Fee": "8000"
    },
    {
        "Coin": "SKL",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "400",
        "Withdrawal Fee": "200"
    },
    {
        "Coin": "SLP",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1960",
        "Withdrawal Fee": "980"
    },
    {
        "Coin": "SLP",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "22",
        "Withdrawal Fee": "11"
    },
    {
        "Coin": "SNT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "800",
        "Withdrawal Fee": "400"
    },
    {
        "Coin": "SNT",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "5",
        "Withdrawal Fee": "2.5"
    },
    {
        "Coin": "SNX",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "14",
        "Withdrawal Fee": "7"
    },
    {
        "Coin": "SNX",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.1",
        "Withdrawal Fee": "0.05"
    },
    {
        "Coin": "SOL",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.006",
        "Withdrawal Fee": "0.003"
    },
    {
        "Coin": "SOL",
        "Network": "SOL",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0025",
        "Withdrawal Fee": "0.0005"
    },
    {
        "Coin": "SPELL",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "8000",
        "Withdrawal Fee": "4000"
    },
    {
        "Coin": "SPELL",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "100",
        "Withdrawal Fee": "50"
    },
    {
        "Coin": "SPS",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "6",
        "Withdrawal Fee": "3"
    },
    {
        "Coin": "SPS",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3",
        "Withdrawal Fee": "1.5"
    },
    {
        "Coin": "SRM",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "SRM",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.14",
        "Withdrawal Fee": "0.07"
    },
    {
        "Coin": "SRM",
        "Network": "SOL",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "STORJ",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "10",
        "Withdrawal Fee": "26"
    },
    {
        "Coin": "STRAX",
        "Network": "STRAX",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.1",
        "Withdrawal Fee": "0.05"
    },
    {
        "Coin": "STX",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "STX",
        "Network": "STX",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "10",
        "Withdrawal Fee": "0.6"
    },
    {
        "Coin": "SUPER",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "70",
        "Withdrawal Fee": "35"
    },
    {
        "Coin": "SUPER",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.4",
        "Withdrawal Fee": "0.2"
    },
    {
        "Coin": "SUPER",
        "Network": "Polygon",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "SUSHI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "SUSHI",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.1",
        "Withdrawal Fee": "0.05"
    },
    {
        "Coin": "T",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "300",
        "Withdrawal Fee": "150"
    },
    {
        "Coin": "TFUEL",
        "Network": "THETA",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "5",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "THETA",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.14",
        "Withdrawal Fee": "0.07"
    },
    {
        "Coin": "THETA",
        "Network": "THETA",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "TONIC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1000000",
        "Withdrawal Fee": "500000"
    },
    {
        "Coin": "TRB",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3",
        "Withdrawal Fee": "1.5"
    },
    {
        "Coin": "TRIBE",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "100",
        "Withdrawal Fee": "50"
    },
    {
        "Coin": "TRU",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "270",
        "Withdrawal Fee": "135"
    },
    {
        "Coin": "TUSD",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "TUSD",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1",
        "Withdrawal Fee": "0.5"
    },
    {
        "Coin": "TUSD",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "3",
        "Withdrawal Fee": "1.5"
    },
    {
        "Coin": "UMA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "26",
        "Withdrawal Fee": "13"
    },
    {
        "Coin": "UMA",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.06",
        "Withdrawal Fee": "0.03"
    },
    {
        "Coin": "UNFI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2.38",
        "Withdrawal Fee": "1.19"
    },
    {
        "Coin": "UNFI",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "UNFI",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.024",
        "Withdrawal Fee": "0.012"
    },
    {
        "Coin": "UNI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "6",
        "Withdrawal Fee": "3"
    },
    {
        "Coin": "UNI",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.04",
        "Withdrawal Fee": "0.02"
    },
    {
        "Coin": "USDC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "USDC",
        "Network": "AVAXC USDC.e",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "USDC",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "USDC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.6",
        "Withdrawal Fee": "0.8"
    },
    {
        "Coin": "USDC",
        "Network": "Arbitrum",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "USDC",
        "Network": "Polygon",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.6",
        "Withdrawal Fee": "0.8"
    },
    {
        "Coin": "USDC",
        "Network": "SOL",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.8",
        "Withdrawal Fee": "0.9"
    },
    {
        "Coin": "USDT",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "USDT",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.6",
        "Withdrawal Fee": "0.8"
    },
    {
        "Coin": "USDT",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.6",
        "Withdrawal Fee": "0.8"
    },
    {
        "Coin": "USDT",
        "Network": "Polygon",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.6",
        "Withdrawal Fee": "0.8"
    },
    {
        "Coin": "USDT",
        "Network": "SOL",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "VELO",
        "Network": "BEP20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "20",
        "Withdrawal Fee": "10"
    },
    {
        "Coin": "VET",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "6",
        "Withdrawal Fee": "3"
    },
    {
        "Coin": "VET",
        "Network": "VeChain",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.1",
        "Withdrawal Fee": "0.05"
    },
    {
        "Coin": "VOXEL",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.6",
        "Withdrawal Fee": "0.3"
    },
    {
        "Coin": "VOXEL",
        "Network": "Polygon",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "VRA",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4000",
        "Withdrawal Fee": "2000"
    },
    {
        "Coin": "VTHO",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "90",
        "Withdrawal Fee": "45"
    },
    {
        "Coin": "VTHO",
        "Network": "VET",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "350",
        "Withdrawal Fee": "180"
    },
    {
        "Coin": "VVS",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "800000",
        "Withdrawal Fee": "400000"
    },
    {
        "Coin": "VVS",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "12000",
        "Withdrawal Fee": "6000"
    },
    {
        "Coin": "WAVES",
        "Network": "WAVES",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.05"
    },
    {
        "Coin": "WAXP",
        "Network": "WAX",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2",
        "Withdrawal Fee": "1"
    },
    {
        "Coin": "WBTC",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.001",
        "Withdrawal Fee": "0.0005"
    },
    {
        "Coin": "WBTC",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.00002",
        "Withdrawal Fee": "0.00001"
    },
    {
        "Coin": "WEMIX",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.04",
        "Withdrawal Fee": "0.02"
    },
    {
        "Coin": "WEMIX",
        "Network": "KLAY",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.02",
        "Withdrawal Fee": "0.01"
    },
    {
        "Coin": "WOO",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "140",
        "Withdrawal Fee": "70"
    },
    {
        "Coin": "WOO",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.2",
        "Withdrawal Fee": "0.6"
    },
    {
        "Coin": "XLM",
        "Network": "Crypto.org",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.002",
        "Withdrawal Fee": "0.001"
    },
    {
        "Coin": "XLM",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "1.78",
        "Withdrawal Fee": "0.89"
    },
    {
        "Coin": "XLM",
        "Network": "XLM",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "200",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "XNO",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.16",
        "Withdrawal Fee": "0.08"
    },
    {
        "Coin": "XNO",
        "Network": "NANO",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.016",
        "Withdrawal Fee": "0.008"
    },
    {
        "Coin": "XRP",
        "Network": "XRP",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.5",
        "Withdrawal Fee": "0.25"
    },
    {
        "Coin": "XTZ",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.12",
        "Withdrawal Fee": "0.06"
    },
    {
        "Coin": "XTZ",
        "Network": "XTZ",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.5",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "XYO",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "2300",
        "Withdrawal Fee": "1150"
    },
    {
        "Coin": "XYO",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.14",
        "Withdrawal Fee": "0.07"
    },
    {
        "Coin": "YFI",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.0018",
        "Withdrawal Fee": "0.0009"
    },
    {
        "Coin": "YFI",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.00004",
        "Withdrawal Fee": "0.00002"
    },
    {
        "Coin": "YGG",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "6",
        "Withdrawal Fee": "3"
    },
    {
        "Coin": "YGG",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.2",
        "Withdrawal Fee": "0.1"
    },
    {
        "Coin": "ZBC",
        "Network": "SOL",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "12",
        "Withdrawal Fee": "6"
    },
    {
        "Coin": "ZED",
        "Network": "Polygon",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.6",
        "Withdrawal Fee": "0.3"
    },
    {
        "Coin": "ZIL",
        "Network": "Cronos",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "4",
        "Withdrawal Fee": "2"
    },
    {
        "Coin": "ZIL",
        "Network": "ZIL",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "0.8",
        "Withdrawal Fee": "0.4"
    },
    {
        "Coin": "ZRX",
        "Network": "ERC20",
        "Deposit Fee": "Free",
        "Minimum Withdrawal": "13",
        "Withdrawal Fee": "11"
    }
]
cryptoComFees = new Map(cryptoComFees.map(token => [
    `${token[coinKey]}-${token[networkKey]}`,
    (token[withdrawalKey] ? (token[withdrawalKey] == 'Free'? 0 : token[withdrawalKey]): 0)
]))

module.exports.cryptoComFees = cryptoComFees