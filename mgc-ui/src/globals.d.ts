/** Версия кита из package.json — подставляется Vite (vite.config.ts → define). */
declare const __KIT_VERSION__: string
/** Дата сборки витрины (ISO) — подставляется Vite. */
declare const __BUILD_DATE__: string
/** Версии пакетов @mgc/ui-vue и @mgc/ui-vue2 (vite.config.ts). */
declare const __VUE_VERSIONS__: { vue3: string; vue2: string }
/** Коммит, от которого собрана витрина (vite.config.ts); dirty — есть несохранённые правки. */
declare const __COMMIT__: { hash: string; date: string; dirty: boolean }

declare module "virtual:mgc-catalog" {
  const entries: { name: string; family: string; group: string; vue3: boolean; vue2: boolean }[]
  export default entries
}
