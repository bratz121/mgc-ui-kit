# @mgc/ui-vue

UI-кит MGC GROUP для **Vue 3**: каркас платформы «Производственный контур» (боковое меню, шапка,
переключатель модулей, акценты модулей) и базовые компоненты. Основа: shadcn-vue (Reka UI) и Tailwind v4.

```bash
npm i @mgc/ui @mgc/ui-vue
```

Проект на Tailwind v4:

```css
@import "tailwindcss";
@import "@mgc/ui-vue/theme.css";
```

Без Tailwind:

```js
import "@mgc/ui-vue/styles.css"
```

```vue
<script setup>
import { Button, ModuleProvider, PlatformSidebar, SidebarInset, SidebarProvider } from "@mgc/ui-vue"
</script>
```

Токены, шрифты и акценты модулей берутся из `@mgc/ui`; своих значений цветов в пакете нет.

Документация: `mgc-ui/docs/09-vue.md` в репозитории кита.
