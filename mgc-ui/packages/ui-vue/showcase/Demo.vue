<script setup lang="ts">
/*
 * Витрина @mgc/ui-vue — каркас платформы и страницы с компонентами.
 * Используется и на showcase/, и в проверке установки (scripts/check-consumer.mjs копирует showcase/ в чистое приложение,
 * а импорт "@mgc/ui-vue" там указывает на установленный архив).
 * Страница — в адресе: #buttons, #forms, #overlays, #display, #table, #navigation; примеры — #examples/<папка>.
 */
import { SearchIcon } from "@lucide/vue"
import { computed, h, onBeforeUnmount, onMounted, ref, watch, type Component } from "vue"

import {
  Button,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  Kbd,
  KbdGroup,
  ModuleProvider,
  ModuleSwitcher,
  PlatformHeader,
  PlatformSidebar,
  SidebarInset,
  SidebarProvider,
  Toaster,
  useModule,
  type PlatformModuleKey,
  type PlatformTheme,
} from "@mgc/ui-vue"
import ButtonsPage from "./pages/ButtonsPage.vue"
import DisplayPage from "./pages/DisplayPage.vue"
import ExamplesPage from "./pages/ExamplesPage.vue"
import FormsPage from "./pages/FormsPage.vue"
import NavigationPage from "./pages/NavigationPage.vue"
import OverlaysPage from "./pages/OverlaysPage.vue"
import TablePage from "./pages/TablePage.vue"

const FOLDERS = [...new Set(Object.keys(import.meta.glob("../examples/*/*.vue")).map((p) => p.split("/")[2]!))].sort()
const PAGES: { id: string; title: string; group: string; component: Component; folder?: string }[] = [
  { id: "buttons", title: "Кнопки и бейджи", group: "Компоненты", component: ButtonsPage },
  { id: "forms", title: "Формы", group: "Компоненты", component: FormsPage },
  { id: "overlays", title: "Окна и меню", group: "Компоненты", component: OverlaysPage },
  { id: "display", title: "Карточки и статусы", group: "Компоненты", component: DisplayPage },
  { id: "table", title: "Таблица данных", group: "Компоненты", component: TablePage },
  { id: "navigation", title: "Навигация", group: "Компоненты", component: NavigationPage },
  ...FOLDERS.map((folder) => ({ id: `examples/${folder}`, title: `Примеры: ${folder}`, group: "Примеры", component: ExamplesPage, folder })),
]
const readHash = () => (PAGES.some((p) => p.id === location.hash.slice(1)) ? location.hash.slice(1) : "buttons")
const active = ref(readHash())
const page = computed(() => PAGES.find((p) => p.id === active.value)!)
const go = (id: string) => {
  active.value = id
  history.replaceState(null, "", `${location.pathname}${location.search}#${id}`)
  window.scrollTo({ top: 0 })
}
const onHash = () => (active.value = readHash())

// Тему при загрузке ставит index.html (?theme= или localStorage), здесь — только переключение
const theme = ref<PlatformTheme>(document.documentElement.classList.contains("dark") ? "dark" : "light")
watch(theme, (t) => {
  const dark = t === "dark" || (t === "system" && matchMedia("(prefers-color-scheme: dark)").matches)
  document.documentElement.classList.toggle("dark", dark)
  try {
    localStorage.setItem("mgc-ui-vue-theme", dark ? "dark" : "light")
  } catch {
    /* хранилище недоступно */
  }
})

// Поиск по витрине — CommandDialog (Ctrl+K)
const searchOpen = ref(false)
const onKey = (e: KeyboardEvent) => {
  if (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) {
    e.preventDefault()
    searchOpen.value = !searchOpen.value
  }
}
onMounted(() => {
  window.addEventListener("hashchange", onHash)
  window.addEventListener("keydown", onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener("hashchange", onHash)
  window.removeEventListener("keydown", onKey)
})

const ModuleLauncher = {
  setup() {
    const { module, setModule } = useModule()
    return () =>
      h(ModuleSwitcher, {
        current: (module.value === "uiKit" ? "platform" : module.value) as PlatformModuleKey,
        onSelect: setModule,
      })
  },
}
</script>

<template>
  <ModuleProvider storage-key="mgc-ui-vue-module">
    <SidebarProvider>
      <PlatformSidebar
        v-model:theme="theme"
        location-name="Площадка Липецк"
        current-module="uiKit"
        :modules="[
          { key: 'andon', url: '#', badge: 3, badgeTone: 'overdue' },
          { key: 'maintenance', url: '#' },
          { key: 'plantReport', url: '#' },
          { key: 'qrci', url: '#' },
          { key: 'change', url: '#' },
          { key: 'audits', url: '#' },
          { key: 'uiKit' },
        ]"
        :pages="PAGES"
        :active-page-id="active"
        :user="{ login: 'i.ivanov', name: 'Иван Иванов', role: 'Мастер участка', sessionRemaining: '07:42:15' }"
        :version="{ version: '0.3.0', appName: 'UI-кит MGC для Vue', environment: 'development' }"
        @navigate="go"
        @home="go('buttons')"
      />
      <SidebarInset>
        <PlatformHeader :title="page.title">
          <template #actions>
            <Button variant="outline" class="w-56 justify-between text-muted-foreground max-lg:hidden" @click="searchOpen = true">
              <span class="flex items-center gap-2"><SearchIcon />Поиск по киту</span>
              <KbdGroup><Kbd>Ctrl</Kbd><Kbd>K</Kbd></KbdGroup>
            </Button>
            <component :is="ModuleLauncher" />
          </template>
        </PlatformHeader>

        <main :key="active" class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 md:px-8">
          <component :is="page.component" v-bind="page.folder ? { folder: page.folder } : {}" />
        </main>
      </SidebarInset>
    </SidebarProvider>

    <CommandDialog v-model:open="searchOpen" title="Поиск по киту" description="Найдите страницу витрины">
      <CommandInput placeholder="Страница или компонент…" />
      <CommandList>
        <CommandEmpty>Ничего не найдено</CommandEmpty>
        <CommandGroup heading="Страницы">
          <CommandItem v-for="p in PAGES" :key="p.id" :value="p.title" :keywords="[p.id]" @select="(go(p.id), (searchOpen = false))">{{ p.title }}</CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
    <Toaster />
  </ModuleProvider>
</template>
