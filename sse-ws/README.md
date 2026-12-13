# WebSocket Chat

[![Build](https://github.com/SergeyU32/ajs-homeworks/actions/workflows/deploy.yml/badge.svg)](https://github.com/SergeyU32/ajs-homeworks/actions)

Демо интерфейса: https://sergeyu32.github.io/ajs-homeworks/sse-ws/

## Запуск проекта локально

Для работы чата необходимо запустить backend и frontend в двух отдельных терминалах.

### 1. Запуск backend

Перейти в папку backend:

```bash
cd sse-ws/backend
```

Установить зависимости:

```bash
npm install
```

Запустить сервер:

```bash
npm start
```

Backend запустится на `http://localhost:3000`.

### 2. Запуск frontend

Открыть второй терминал и перейти в папку frontend:

```bash
cd sse-ws
```

Установить зависимости:

```bash
npm install
```

Запустить frontend:

```bash
npm start
```

Открыть в браузере: http://localhost:8080/

## Сборка frontend

Из папки `sse-ws` выполнить:

```bash
npm run build
```