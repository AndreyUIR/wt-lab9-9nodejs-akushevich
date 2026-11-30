// Количество счетов
function getAccountCount(accounts) {
  return accounts.length;
}

// Общая сумма на всех счетах
function getTotalBalance(accounts) {
  return accounts.reduce((sum, account) => sum + account.balance, 0);
}

module.exports = {
  getAccountCount,
  getTotalBalance
};