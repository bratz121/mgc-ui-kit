<script setup lang="ts">
import { ref } from "vue"
import { PlatformHeader, PlatformSidebar, SidebarInset, SidebarProvider, type PlatformModuleKey, type PlatformTheme } from "@mgc/ui-vue"

const modules: { key: PlatformModuleKey; url?: string; badge?: number; badgeTone?: "default" | "overdue" }[] = [
  { key: "andon", url: "#navigation", badge: 3, badgeTone: "overdue" },
  { key: "maintenance" },
  { key: "qrci", url: "#navigation" },
]
const pages = [
  { id: "summary", title: "Сводка" },
  { id: "requests", title: "Заявки", group: "Работа", badge: 12 },
  { id: "plan", title: "План ППР", group: "Работа" },
]
const user = { login: "i.ivanov", name: "Иван Иванов", role: "Мастер участка" }
const version = { version: "2.4.1", appName: "Техобслуживание" }
const page = ref("requests")
const theme = ref<PlatformTheme>("light")
</script>

<template>
  <!-- collapsible="none" — меню внутри примера; в приложении этот проп не нужен -->
  <div class="h-[40rem] w-full overflow-hidden rounded-xl border">
    <SidebarProvider class="h-full min-h-0">
      <PlatformSidebar
        v-model:theme="theme"
        collapsible="none"
        location-name="Площадка Липецк"
        current-module="maintenance"
        :modules="modules"
        :pages="pages"
        :active-page-id="page"
        :user="user"
        :version="version"
        @navigate="page = $event"
      />
      <SidebarInset class="max-md:hidden">
        <PlatformHeader title="Техобслуживание" />
        <p class="p-6 text-sm text-muted-foreground">Открыт раздел: {{ page }}</p>
      </SidebarInset>
    </SidebarProvider>
  </div>
</template>
