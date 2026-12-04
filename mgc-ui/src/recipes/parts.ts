/**
 * Классы частей компонента: `card.header`, `card.footer`. Варианты — через cva().
 *
 * Возвращает объект как есть. Обёртка нужна сборке Vue: scripts/isolate.mjs считает классами
 * значения в parts(…) и cva(…) и добавляет им приставку mgc:, а в простом объекте строк — нет.
 * Рецепты общие для React (src/components) и Vue (packages/ui-vue, через @kit) — docs/03-components.md.
 */
export function parts<const T extends Record<string, string>>(classes: T): T {
  return classes
}
