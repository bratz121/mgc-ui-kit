import Vue from "vue"
import "@mgc/tokens/tokens.css"
import "@mgc/ui-vue2/styles.css"

async function start() {
  let vuetify
  if (!location.search.includes("plain")) {
    // Vuetify подключается после стилей кита — худший порядок
    const { default: Vuetify } = await import("vuetify")
    await import("vuetify/dist/vuetify.min.css")
    Vue.use(Vuetify)
    vuetify = new Vuetify()
  }
  const { default: App } = await import("./App.vue")
  new Vue({ vuetify, render: (h) => h(App) }).$mount("#app")
}
start()
