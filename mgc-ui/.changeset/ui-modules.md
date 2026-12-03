---
"@mgc/ui": minor
---

JS пакета разложен по модулям (`dist/lib/index.js`, `dist/components/…`) — сборщик проекта берёт только импортированное.
Картинки платформы (плитки и логотипы модулей) — отдельные файлы `dist/assets/platform` вместо base64 в JS (−330 КБ).
Новый токен `--tile-placeholder` (утилита `bg-tile-placeholder`) — фон плитки модуля без иконки.
Файлы токенов (`tokens.css`, `fonts.css`, `vuetify`, `tailwind-preset`, `figma-tokens.json`) теперь копии `@mgc/tokens`; импорты прежние.
