---
"@mgc/ui": patch
"@mgc/ui-vue": patch
"@mgc/ui-vue2": patch
---

DataTable: фильтры колонок, подписи плашек, подгонка колонок под ширину, карточка строки и счётчик страницы — в общем ядре `table-core.ts`, React и Vue ведут себя одинаково. Фасет тулбара в React находит колонку и по `accessorKey`.
