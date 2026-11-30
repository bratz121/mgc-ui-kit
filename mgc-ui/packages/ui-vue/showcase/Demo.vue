<script setup lang="ts">
/*
 * Витрина @mgc/ui-vue — каркас платформы и страницы с компонентами.
 * Используется и на showcase/, и в проверке установки (scripts/check-consumer.mjs копирует showcase/ в чистое приложение,
 * а импорт "@mgc/ui-vue" там указывает на установленный архив).
 * Страница — в адресе: #buttons, #forms, #overlays, #display, #table, #navigation.
 */
import { MoonIcon, SearchIcon, SunIcon } from "@lucide/vue"
import { computed, h, onBeforeUnmount, onMounted, ref } from "vue"

import {
  Badge,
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
} from "@mgc/ui-vue"
import ButtonsPage from "./pages/ButtonsPage.vue"
import DisplayPage from "./pages/DisplayPage.vue"
import FormsPage from "./pages/FormsPage.vue"
import NavigationPage from "./pages/NavigationPage.vue"
import OverlaysPage from "./pages/OverlaysPage.vue"
import TablePage from "./pages/TablePage.vue"

const PAGES = [
  { id: "buttons", title: "Кнопки и бейджи", group: "Компоненты", component: ButtonsPage },
  { id: "forms", title: "Формы", group: "Компоненты", component: FormsPage },
  { id: "overlays", title: "Окна и меню", group: "Компоненты", component: OverlaysPage },
  { id: "display", title: "Карточки и статусы", group: "Компоненты", component: DisplayPage },
  { id: "table", title: "Таблица данных", group: "Компоненты", component: TablePage },
  { id: "navigation", title: "Навигация", group: "Компоненты", component: NavigationPage },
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

const dark = ref(document.documentElement.classList.contains("dark"))
const toggleTheme = () => {
  dark.value = !dark.value
  document.documentElement.classList.toggle("dark", dark.value)
  try {
    localStorage.setItem("mgc-ui-vue-theme", dark.value ? "dark" : "light")
  } catch {
    /* хранилище недоступно */
  }
}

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
        location-name="Площадка Липецк"
        current-module="uiKit"
        :modules="[
          { key: 'andon', url: '#' },
          { key: 'maintenance', url: '#' },
          { key: 'plantReport', url: '#' },
          { key: 'qrci', url: '#' },
          { key: 'change', url: '#' },
          { key: 'audits', url: '#' },
          { key: 'uiKit' },
        ]"
        :pages="PAGES"
        :active-page-id="active"
        :user="{ login: 'p.zheludkov', sessionRemaining: '07:42:15' }"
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
            <Badge variant="outline" class="font-mono max-md:hidden">ui-vue</Badge>
            <Button variant="outline" size="icon-lg" @click="toggleTheme">
              <SunIcon v-if="dark" />
              <MoonIcon v-else />
              <span class="sr-only">{{ dark ? "Светлая тема" : "Тёмная тема" }}</span>
            </Button>
          </template>
        </PlatformHeader>

        <main :key="active" class="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-8 md:px-8">
          <component :is="page.component" />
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
