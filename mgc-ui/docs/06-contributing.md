# 06. Как развивать кит

## Добавить компонент shadcn

```bash
NODE_USE_ENV_PROXY=1 npx shadcn@latest add <компонент>   # прокси в корпоративной сети
```

Чек-лист:
1. Прочитать добавленный файл: служебные подписи (`sr-only`, `aria-label`) — перевести на русский.
2. Проверить, что нет «сырых» цветов (`bg-blue-500`) — только токены.
3. Добавить раздел в `docs/03-components.md`: назначение, варианты, состояния, правила.
4. Добавить пример на витрину (`src/showcase/pages/*`) с кодом и `Rules`.
5. `npm run build && npm run lint && npm test` — без ошибок.
6. Запись в `CHANGELOG.md` (раздел «В разработке» — его показывает витрина) и changeset: `npx changeset`.

## Добавить вариант существующему компоненту

Через `cva` в файле компонента, с комментарием `// MGC: …` — чтобы при обновлении
из upstream (`npx shadcn@latest add button --diff`) было видно наши правки.

## Изменить или добавить токен

1. `src/styles/tokens.css` — в `:root` **и** в `.dark`.
2. `src/styles/theme.css` — связка `--color-<имя>: var(--<имя>)` в `@theme inline`.
3. `docs/02-tokens.md` — строка в таблице.
4. Проверить контраст: текст ≥ 4.5:1 на своём фоне в обеих темах.

## Продуктовый компонент (`src/components/mgc`)

Создаём, только если паттерн повторяется в 2+ модулях. Собирается из компонентов `ui/`,
без собственных цветов. Обязательно: спецификация в `03-components.md` и пример на витрине.

## Обновление shadcn-компонентов

```bash
npx shadcn@latest add button --diff     # посмотреть, что изменилось в upstream
```
Файлы с пометками `// MGC:` — сливать вручную, не через `--overwrite`.

## Версии и выпуск

Пакетов четыре, у каждого свой номер: `@mgc/tokens`, `@mgc/ui`, `@mgc/ui-vue`, `@mgc/ui-vue2` (`packages/*`).
Номера ведёт [Changesets](https://github.com/changesets/changesets); список пакетов он берёт из `lerna.json`
(сам Lerna не ставится, npm workspaces не нужны — у пакетов Vue свои `node_modules`).

1. **В каждом PR, который меняет пакет**, — запись о выпуске:
   ```bash
   npx changeset   # выбрать пакеты, patch / minor / major и написать, что изменилось — для тех, кто обновляется
   ```
   Появится файл `.changeset/<имя>.md`, его коммитят вместе с изменением. `npx changeset status` покажет, какие версии получатся.
   Пока версия 0.x, несовместимое изменение — `minor`, остальное — `patch`.
2. **Выпуск** (из `main`):
   ```bash
   npx changeset version   # поднимает версии, пишет packages/*/CHANGELOG.md, удаляет файлы .changeset/*.md
   # раздел «В разработке» в CHANGELOG.md переименовать в «## <версия> — ДД.ММ.ГГГГ»
   git commit -am "chore: выпуск" && git push
   npm run release         # сборка всех пакетов и npm publish новых версий в Gitea (нужен .npmrc с write:package)
   git push --follow-tags  # теги вида @mgc/ui@0.15.0 ставит changeset publish
   ```
3. Опубликованную версию не меняют: любая правка — новый номер.

`CHANGELOG.md` в корне — для людей и витрины («Что нового»): что изменилось во всём ките по-русски, с примерами.
`packages/*/CHANGELOG.md` пишет Changesets из записей `.changeset` — по ним видно, что менялось в конкретном пакете.
