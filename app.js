const http = require("http");
const fs = require("fs");
const path = require("path");
const {
  getAccountCount,
  getTotalBalance
} = require("./utils");

// Чтение данных из JSON-файла (один раз при запуске)
const accounts = JSON.parse(
  fs.readFileSync(
    path.join(__dirname, "data", "accounts.json"),
    "utf-8"
  )
);

console.log("Версия Node.js:", process.version);
console.log("Количество счетов:", getAccountCount(accounts));
console.log("Общий баланс:", getTotalBalance(accounts));

// Отправка JSON-ответа
function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    ...extraHeaders
  });

  res.end(JSON.stringify(payload));
}

const server = http.createServer((req, res) => {
  // Берём только путь без строки запроса (?a=1)
  let pathname;

  try {
    pathname = new URL(req.url, "http://localhost").pathname;
  } catch {
    sendJson(res, 400, { error: "Некорректный адрес" });
    return;
  }

  // GET / : проверка работы сервера
  if (req.method === "GET" && pathname === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8"
    });
    res.end("Сервер Node.js работает! Версия 2.0");
    return;
  }

  // /api/accounts : список счетов
  if (pathname === "/api/accounts") {
    if (req.method === "GET") {
      sendJson(res, 200, accounts);
      return;
    }

    // Адрес существует, но метод не поддерживается
    sendJson(res, 405, { error: "Метод не поддерживается" }, { Allow: "GET" });
    return;
  }

  // Все остальные маршруты
  sendJson(res, 404, { error: "Маршрут не найден" });
});

const port = process.env.PORT || 3000;

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Порт ${port} уже занят. Остановите другую программу или задайте другой PORT.`);
  } else {
    console.error("Ошибка сервера:", error.message);
  }
  process.exit(1);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Сервер запущен на порту ${port}`);
});

// Корректная остановка (Docker и Render посылают SIGTERM при остановке и обновлении)
process.on("SIGTERM", () => {
  console.log("Получен SIGTERM, останавливаем сервер");
  server.close(() => process.exit(0));
});