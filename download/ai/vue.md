# Подключение: Vue 2 и Vue 3

Компоненты пакета написаны на React. Vue-проект берёт из него токены, шрифты и темы, а свои компоненты оформляет
по правилам кита. Структура `SideBar.vue` уже совпадает с китом: площадка → модули → разделы → пользователь.
Сохрани её и обнови вид.

## Токены и шрифты

Точка входа, до стилей приложения:

```js
import "@mgc/ui/tokens.css"
import "@mgc/ui/fonts.css"
```

Старый сборщик (webpack 4, Vue CLI 4) не понимает поле `exports` пакета. В нём используй пути с `dist`:
`@mgc/ui/dist/tokens.css`, `@mgc/ui/dist/fonts.css`, `@mgc/ui/dist/vuetify.js`.

Глобальные стили:

```css
body {
  background: var(--background);
  color: var(--foreground);
  font-family: var(--font-sans-family);
}
```

В `public/index.html` (или `index.html`) поставь `<html lang="ru" data-module="<ключ>">`.

Цвета заданы в `oklch()`: нужны Chrome 111, Safari 16.4, Firefox 113 или новее. Если версии браузеров на терминалах
неизвестны, запиши вопрос в журнал.

## Vuetify

```js
// Vuetify 3
import { createVuetify } from "vuetify"
import { mgcVuetifyThemes } from "@mgc/ui/vuetify"

export default createVuetify({ theme: { defaultTheme: "mgcLight", themes: mgcVuetifyThemes } })
```

```js
// Vuetify 2
import Vuetify from "vuetify/lib"
import { mgcVuetify2Themes } from "@mgc/ui/vuetify"

export default new Vuetify({ theme: { themes: mgcVuetify2Themes } })
```

Темы добавь к существующим настройкам Vuetify: иконки, локаль и `defaults` сохрани.

Тему меняют два переключателя: Vuetify и класс `dark` на `<html>`, от которого зависят токены. Меняй их
в одной функции и вызывай её при загрузке с сохранённым значением.

## Tailwind 3

```js
// tailwind.config.js
module.exports = {
  presets: [require("@mgc/ui/tailwind-preset")],
  content: ["./src/**/*.{vue,js,ts}"],
}
```

Объедини пресет с текущей конфигурацией и оставь проекту его значение `content`. Прозрачность вида `bg-primary/50`
с переменными не работает, поэтому бери токены `*-soft`.

## Компоненты

- Образцом служит витрина: https://bratz121.github.io/mgc-ui-kit/ (страницы «Кнопки», «Таблицы», «Статусы и бейджи»,
  «Навигация»). Таблица замен в `ai/components.md` показывает, какое поведение воспроизвести.
- Цвета, скругления и тени бери только из переменных: `var(--card)`, `var(--border)`, `var(--radius)`,
  `var(--shadow-xs)`, `var(--module-strong)`, `var(--destructive-soft)`.
- Плашку версии сделай одним компонентом `AppVersion.vue` по разделу «Версия приложения» из `ai/layout.md`.
  Номер подставляй при сборке: `define` в Vite или `DefinePlugin` в webpack.
- Статусы собери в один компонент: значок своей формы, цвет и текст.
