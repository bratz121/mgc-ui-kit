/* Запуск примеров в основной витрине (режим «Vue 2»): собирает scripts/build-vue-examples.mjs. */
import Vue from "vue2"
import { Toaster } from "@mgc/ui-vue2"

Vue.config.productionTip = false
const modules = import.meta.glob("../../ui-vue/examples/*/*.vue")
let toaster

/** Запустить пример в элементе; возвращает функцию остановки. */
export async function mount(id, el) {
  const load = modules[`../../ui-vue/examples/${id}.vue`]
  if (!load) throw new Error(`Нет примера ${id}`)
  const { default: example } = await load()
  if (!toaster) toaster = new Vue({ render: (h) => h(Toaster) }).$mount(document.body.appendChild(document.createElement("div")))
  // Vue 2 заменяет элемент, в который монтируется, — поэтому даём ему вложенный
  const app = new Vue({ render: (h) => h(example) }).$mount(el.appendChild(document.createElement("div")))
  return () => {
    app.$destroy()
    el.replaceChildren()
  }
}
