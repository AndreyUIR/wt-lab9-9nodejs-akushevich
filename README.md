# WT-9. Основы Node.js

Лабораторная работа № 9 по дисциплине «Web-технологии».

**Автор:** Акушевич Андрей Сергеевич, группа УИР-1

## Описание

HTTP-сервер на Node.js без Express. Сервер читает данные банковских
счетов из JSON-файла и отдаёт их через API. Модули: встроенные `http`,
`fs`, `path` и собственный `utils.js`.

Версии при разработке: Node.js v26.13.1, npm 11.20.0.

## Структура проекта

```
wt-lab9-9nodejs-akushevich/
├── data/accounts.json
├── app.js
├── utils.js
├── package.json
├── package-lock.json
├── Dockerfile
└── README.md
```

## Маршруты

| Метод | URL | Ответ |
|---|---|---|
| GET | `/` | текст «Сервер Node.js работает!» (200) |
| GET | `/api/accounts` | JSON-массив счетов (200) |
| любой другой метод | `/api/accounts` | `{"error":"Метод не поддерживается"}` (405) |
| любой | неизвестный адрес | `{"error":"Маршрут не найден"}` (404) |

## Запуск

Нужен Node.js версии 20 или новее.

```bash
npm start
```

Сервер слушает порт из переменной `PORT` (по умолчанию 3000)
на адресе `0.0.0.0`. Проверка: http://localhost:3000/api/accounts

## Запуск в Docker

```bash
docker build -t wt-lab9-9nodejs-akushevich .
docker run --rm -p 10000:10000 wt-lab9-9nodejs-akushevich
```

Приложение будет доступно по адресу http://localhost:10000

## Публикация на Render

Приложение публикуется как Web Service. Вариант Node: команда сборки
`npm install`, команда запуска `npm start`. Вариант Docker: сборка по
`Dockerfile` (Node.js 26). Дополнительные переменные окружения
не требуются.

## Ссылки

GitHub:
https://github.com/AndreyUIR/wt-lab9-9nodejs-akushevich

Render:
https://wt-lab9-9nodejs-akushevich.onrender.com