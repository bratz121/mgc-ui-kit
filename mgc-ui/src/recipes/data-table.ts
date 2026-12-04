import { parts } from "./parts"

/* Рецепт dataTable — общие классы DataTable в React (src/components/mgc/data-table.tsx) и Vue (packages/ui-vue/…/data-table). */
export const dataTable = parts({
  /** Подвал: «1–10 из 134», размер страницы, листание; в виртуальной прокрутке — число строк. */
  footer: "flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t px-4 py-3 text-sm",
  /** Строки, пока сервер грузит следующую страницу: видны, но приглушены и не нажимаются. */
  busy: "pointer-events-none opacity-60 transition-opacity duration-150",
  /** Пустой отступ виртуальной прокрутки — держит высоту невидимых строк. */
  spacer: "border-0 p-0 hover:bg-transparent",
  /** «Показать ещё» под карточками в виртуальной прокрутке. */
  more: "flex justify-center border-t p-3",
})
