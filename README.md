# The-Eclipse-Network

Простой сайт для приёма заявок в The Network Eclipse.

## Публичный сайт

Сайт опубликован на GitHub Pages:

https://theeclipsenetworkmafia-beep.github.io/The-Eclipse-Network/

## Запуск локально

1. Установите зависимости:

```bash
npm install
```

2. Запустите сервер:

```bash
npm start
```

3. Откройте в браузере:

```bash
http://localhost:3000
```

## О проекте

- `docs/index.html` — публичная версия сайта для GitHub Pages.
- `docs/styles.css` — стили оформления публичной страницы.
- `public/index.html` — локальный сайт заявки.
- `public/styles.css` — локальные стили.
- `public/app.js` — локальная отправка формы на сервер.
- `server.js` — сервер Express для приёма заявок.
- `submissions.json` — файл, в который сохраняются заявки после первого отправления.

## Примечания

- Публичный сайт показывает контакт через Telegram и ссылку на себя.
- Локальный сайт работает на `http://localhost:3000`.
