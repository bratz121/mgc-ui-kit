# @mgc/ui-vue

UI-кит MGC GROUP для **Vue 3.5.22+**: те же компоненты, что в React-пакете `@mgc/ui`. Основа: Reka UI и Tailwind v4.
Для Vue 2.7 — пакет `@mgc/ui-vue2`.

```bash
npm i @mgc/ui @mgc/ui-vue
```

Проект на Tailwind v4:

```css
@import "tailwindcss";
@import "@mgc/ui-vue/theme.css";
```

Без Tailwind и других библиотек стилей:

```js
import "@mgc/ui-vue/styles.css"
```

Рядом с Vuetify, Tailwind 3 или Bootstrap — изолированная сборка. Компоненты тогда импортируются из `@mgc/ui-vue/isolated`:

```js
import "@mgc/ui-vue/isolated.css"
```

```vue
<script setup>
import { Button, ModuleProvider, PlatformSidebar, SidebarInset, SidebarProvider } from "@mgc/ui-vue"
</script>
```

Токены, шрифты и акценты модулей берутся из `@mgc/tokens` (peer-зависимость); своих значений цветов в пакете нет.

Документация: `mgc-ui/docs/09-vue.md` в репозитории кита.
