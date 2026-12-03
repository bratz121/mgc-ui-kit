---
"@mgc/ui-vue": minor
"@mgc/ui-vue2": minor
---

Токены, шрифты и темы теперь берутся из нового пакета `@mgc/tokens` (без зависимостей) вместо `@mgc/ui`:
Vue-проекты больше не ставят React-зависимости кита. Миграция: `npm i @mgc/tokens`, `@mgc/ui` можно удалить;
импорты `@mgc/ui/vuetify`, `@mgc/ui/tokens.css`, `@mgc/ui/tailwind-preset` замените на `@mgc/tokens/…`.
