---
"@mgc/ui": patch
"@mgc/ui-vue": patch
"@mgc/ui-vue2": patch
---

Рецепты классов: классы частей и вариантов всех компонентов (`ui/`, `platform/`, `mgc/`, `brand/`, `mobile/`) — в общих рецептах `src/recipes`, React и Vue берут их оттуда. Вид не изменился (эталонные скриншоты совпали). Исправлена сборка `@mgc/ui-vue/isolated` и `@mgc/ui-vue2`: `twMerge` снова подменяется в коде, а не в комментарии.
