import { createApp } from "vue"

import "./style.css"
import App from "./App.vue"

// Тема — ?theme=dark (для автотестов) или сохранённый выбор
const fromUrl = new URLSearchParams(location.search).get("theme")
let theme = fromUrl
try {
  theme ??= localStorage.getItem("mgc-ui-vue-theme")
} catch {
  /* хранилище недоступно */
}
document.documentElement.classList.toggle("dark", theme === "dark")

createApp(App).mount("#app")
