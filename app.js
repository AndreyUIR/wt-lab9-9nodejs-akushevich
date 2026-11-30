const fs = require("fs");
const path = require("path");
const {
  getAccountCount,
  getTotalBalance
} = require("./utils");

console.log("Node.js работает!");

const data = fs.readFileSync(
  path.join(__dirname, "data", "accounts.json"),
  "utf-8"
);

const accounts = JSON.parse(data);

console.log(accounts);

console.log(
  "Количество счетов:",
  getAccountCount(accounts)
);

console.log(
  "Общий баланс:",
  getTotalBalance(accounts)
);