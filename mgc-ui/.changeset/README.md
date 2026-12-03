# Changesets

Здесь лежат записи о будущих выпусках пакетов `@mgc/tokens`, `@mgc/ui`, `@mgc/ui-vue`, `@mgc/ui-vue2`.
Каждое изменение пакета — файл `.changeset/<имя>.md` в том же PR:

```bash
npx changeset          # выбрать пакеты, тип версии и написать, что изменилось
```

Выпуск — `npx changeset version` (поднимает версии, пишет `packages/*/CHANGELOG.md`, удаляет эти файлы),
затем `npm run release`. Подробно — `docs/06-contributing.md`, раздел «Версии и выпуск».
Список пакетов Changesets берёт из `lerna.json` (сам Lerna не нужен).
