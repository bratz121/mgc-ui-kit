# @mgc/tokens

Дизайн-токены MGC GROUP без компонентов и без зависимостей. Источник — `src/styles/tokens.css` и `modules.css` кита;
файлы пакета генерирует `scripts/build-tokens.mjs`, руками их не правят.

Нужен Vue-проектам (`@mgc/ui-vue`, `@mgc/ui-vue2` ставят его как peer-зависимость) и любому проекту,
которому нужны только цвета, шрифты и темы. React-проектам достаточно `@mgc/ui`: те же файлы лежат и в нём.

| Импорт | Что это |
|---|---|
| `@mgc/tokens/tokens.css` | CSS-переменные: светлая тема в `:root`, тёмная — `.dark`, акценты модулей — `[data-module]` |
| `@mgc/tokens/fonts.css` | IBM Plex Sans и Mono (woff2, латиница и кириллица) |
| `@mgc/tokens/theme.css` | Тема для Tailwind v4: токены, `@theme`, анимации. Классы компонентов не собирает |
| `@mgc/tokens/tailwind-preset` | Пресет для Tailwind v3 (+ подключите `tokens.css`) |
| `@mgc/tokens/vuetify` | Темы Vuetify 2 и 3, цвета акцентов модулей |
| `@mgc/tokens/figma-tokens.json` | Токены для плагина Tokens Studio в Figma |

```css
/* Tailwind v4 */
@import "tailwindcss";
@import "@mgc/tokens/theme.css";
```

```js
// Vuetify 3
import { mgcVuetifyThemes } from "@mgc/tokens/vuetify"
createVuetify({ theme: { defaultTheme: "mgcLight", themes: mgcVuetifyThemes } })
```

Тёмная тема — класс `dark` на `<html>`, акцент модуля — `data-module="andon"` на `<html>` или на блоке.
Спецификация токенов — `docs/02-tokens.md` в репозитории кита.
