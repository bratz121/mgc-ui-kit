/* Запуск примеров в основной витрине (режим «Vue 3»): собирает scripts/build-vue-examples.mjs. */
import { createApp, h, type App, type Component } from "vue"
import { Toaster } from "@mgc/ui-vue"

const modules = import.meta.glob<{ default: Component }>("./*/*.vue")
let toaster: App | undefined
let apps = 0

/** Запустить пример в элементе; возвращает функцию остановки. */
export async function mount(id: string, el: HTMLElement) {
  const load = modules[`./${id}.vue`]
  if (!load) throw new Error(`Нет примера ${id}`)
  const { default: example } = await load()
  if (!toaster) {
    toaster = createApp({ render: () => h(Toaster) })
    toaster.mount(document.body.appendChild(document.createElement("div")))
  }
  const app = createApp(example)
  // примеров на странице несколько: без префикса useId() даст в них одинаковые id
  app.config.idPrefix = `ex${++apps}`
  app.mount(el)
  return () => app.unmount()
}
