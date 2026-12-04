# @mgc/ui-vue2

UI-кит MGC GROUP для **Vue 2.7.14+**: те же компоненты, что в `@mgc/ui` (React) и `@mgc/ui-vue` (Vue 3).
Работает рядом с Vuetify 2, их стили не влияют друг на друга.

```bash
npm i @mgc/ui @mgc/ui-vue2
```

```js
// main.js
import "@mgc/ui-vue2/styles.css"
```

```vue
<template>
  <Button @click="open = true"><PlusIcon data-icon="inline-start" />Создать</Button>
</template>

<script>
import { Button } from "@mgc/ui-vue2"
import { PlusIcon } from "@mgc/ui-vue2/icons"

export default {
  components: { Button, PlusIcon },
  data: () => ({ open: false }),
}
</script>
```

- Вместо `v-model:open` — `:open.sync`.
- В шаблонах вместо `Switch` и `Line` — `MgcSwitch` и `MgcLine`: эти имена Vue 2 считает тегами SVG.
- Графики — `@mgc/ui-vue2/charts`, значки — `@mgc/ui-vue2/icons`, `h()` для ячеек таблицы — `@mgc/ui-vue2`.

Примеры: https://bratz121.github.io/mgc-ui-kit/, переключатель «Vue 2». Документация: `docs/10-vue2.md` в репозитории кита.
