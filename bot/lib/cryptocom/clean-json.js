// Generated original JSON file using https://www.convertjson.com/html-table-to-json.htm 
// To capture the contents of https://crypto.com/exchange/document/fees-limits 
// Download the generated file, and place it in the same folder as this script, named `fees.json`

var fs = require('fs')

// Step 0, load file into memory
var stringRecords = fs.readFileSync('fees.json', 'utf8');

// Step 1, strip HTML tags
var cleanedStringRecords = stringRecords.replace(/<(?:.|\n)*?>/gm, '')
// Step 2. convert to JSON
var jsonRecords = JSON.parse(cleanedStringRecords)
var finalJsonRecords = []
// Step 3, split each record for each network
jsonRecords.forEach(record => {
  let coin, depositFees, minWithdrawals, networks, withdrawFees, index
  coin = record['Coin']
  networks = record['Network'].trim().split("  ")
  depositFees = record['Deposit Fee'].trim().split("  ")
  minWithdrawals = record['Minimum Withdrawal'].trim().split("  ")
  withdrawFees = record['Withdrawal Fee'].trim().split("  ")

  // Step 4, store into new array
  for(index = 0; index < networks.length; index++) {
    finalJsonRecords.push({
      "Coin": coin,
      "Network": networks[index],
      "Deposit Fee": depositFees[index],
      "Minimum Withdrawal": minWithdrawals[index],
      "Withdrawal Fee": withdrawFees[index],
    })
  }
})

// Step 5, store file into `fees.json`
fs.writeFileSync('fees.js', JSON.stringify(finalJsonRecords, null, 4))

// Step 6, update the fees.js file to wrap the json object into a variable, map it, and export the variable for use in the app
// Step 6a, optionally, delete the old fees.json file.
