<script setup lang="ts">
import { ChevronDownIcon, LogOutIcon, PanelLeftIcon } from "@lucide/vue"
import { computed, ref, watch } from "vue"

import Button from "@/components/button/Button.vue"
import Sidebar from "@/components/sidebar/Sidebar.vue"
import { useSidebar } from "@/components/sidebar/context"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"
import { cn } from "@/lib/utils"
import ModuleTile from "./ModuleTile.vue"
import { logoPkMarkDark, logoPkMarkWhite, PLATFORM_MODULES, type PlatformModuleKey } from "./modules"
import type { PlatformPage } from "./types"

/*
 * Боковое меню платформы «Производственный контур» — Vue-версия PlatformSidebar из React-кита.
 * Повторяет структуру SideBar.vue из текущих проектов:
 *   шапка (знак ПК + название + свернуть) →
 *   площадка (заголовок капсом) → плитки модулей →
 *   у текущего модуля раскрываются его разделы (активный — красная полоса слева) →
 *   внизу пользователь, таймер сессии и выход.
 * Спецификация: docs/04-patterns.md → «Каркас приложения», docs/09-vue.md.
 */

const props = withDefaults(
  defineProps<{
    platformTitle?: string
    locationName: string
    /** Модули площадки в порядке показа; пустой url — модуль скрыт (кроме текущего). */
    modules: { key: PlatformModuleKey; url?: string }[]
    currentModule: PlatformModuleKey
    pages: PlatformPage[]
    activePageId: string
    user: { login: string; sessionRemaining?: string | null }
  }>(),
  { platformTitle: "Производственный контур" }
)
const emit = defineEmits<{ navigate: [pageId: string]; home: []; logout: [] }>()

const { toggleSidebar } = useSidebar()
const pagesOpen = ref(true)

// Группы разделов сворачиваются; группа активной страницы всегда раскрыта.
const activeGroup = computed(() => props.pages.find((p) => p.id === props.activePageId)?.group)
const openGroups = ref(new Set<string>(activeGroup.value ? [activeGroup.value] : []))
watch(activeGroup, (g) => {
  if (g && !openGroups.value.has(g)) openGroups.value = new Set(openGroups.value).add(g)
})
const toggleGroup = (g: string) => {
  const n = new Set(openGroups.value)
  if (n.has(g)) n.delete(g)
  else n.add(g)
  openGroups.value = n
}

const visible = computed(() => props.modules.filter((m) => m.key === props.currentModule || m.url))

const rows = computed(() =>
  props.pages.map((page, i) => ({
    page,
    showGroup: !!page.group && page.group !== props.pages[i - 1]?.group,
    active: page.id === props.activePageId,
    groupOpen: !page.group || openGroups.value.has(page.group),
    groupCount: page.group ? props.pages.filter((p) => p.group === page.group).length : 0,
  }))
)

function initialsOf(login: string) {
  const parts = login.split(/[\s._-]+/).filter(Boolean)
  if (!parts.length) return "ПК"
  return parts
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase()
}

/* Классы пунктов — база SidebarMenuButton / SidebarMenuSubButton из React-кита + правки PlatformSidebar. */
const MENU_BUTTON =
  "peer/menu-button group/menu-button flex w-full items-center overflow-hidden rounded-md p-2 text-left ring-sidebar-ring outline-hidden transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&>span:last-child]:truncate h-auto min-h-[46px] gap-2.5 text-base"
const SUB_BUTTON = cn(
  "flex min-w-0 -translate-x-px items-center gap-2 overflow-hidden text-sidebar-foreground ring-sidebar-ring outline-hidden hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground",
  "relative h-auto rounded-none py-2.5 pr-4 pl-[50px] text-[15px] text-muted-foreground hover:bg-transparent hover:text-sidebar-foreground data-active:bg-transparent data-active:text-sidebar-foreground",
  "data-active:before:absolute data-active:before:inset-y-1.5 data-active:before:left-0.5 data-active:before:w-[5px] data-active:before:-skew-x-[14deg] data-active:before:bg-sidebar-primary"
)
</script>

<template>
  <!-- Тема «Графит»: меню всегда в тёмной схеме — вторичный текст, плитки и знак «ПК» берут тёмные варианты -->
  <Sidebar class="dark border-r-0 text-sidebar-foreground">
    <div data-slot="sidebar-header" class="flex h-16 flex-row items-center justify-between gap-2 border-b border-sidebar-border px-4 py-0">
      <a href="#" class="flex min-w-0 items-center gap-2.5 text-sidebar-foreground" title="На начальную страницу" @click.prevent="emit('home')">
        <img :src="logoPkMarkDark" alt="ПК" class="size-8 dark:hidden" />
        <img :src="logoPkMarkWhite" alt="ПК" class="hidden size-8 dark:block" />
        <span class="truncate text-lg leading-tight">{{ props.platformTitle }}</span>
      </a>
      <Tooltip>
        <TooltipTrigger as-child>
          <Button variant="ghost" size="icon-lg" @click="toggleSidebar">
            <PanelLeftIcon />
            <span class="sr-only">Свернуть меню</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">Свернуть меню</TooltipContent>
      </Tooltip>
    </div>

    <div data-slot="sidebar-content" class="no-scrollbar flex min-h-0 flex-1 flex-col gap-0 overflow-auto px-2 py-3">
      <div data-slot="sidebar-group" class="relative flex w-full min-w-0 flex-col p-0">
        <div data-slot="sidebar-group-label" class="flex shrink-0 items-center rounded-md px-2 pb-1.5 text-xs font-bold tracking-[0.08em] text-muted-foreground uppercase">
          {{ props.locationName }}
        </div>
        <ul data-slot="sidebar-menu" class="flex w-full min-w-0 flex-col gap-0.5">
          <template v-for="{ key, url } in visible" :key="key">
            <li v-if="key !== props.currentModule" data-slot="sidebar-menu-item" class="group/menu-item relative">
              <a :href="url" target="_blank" rel="noopener noreferrer" data-slot="sidebar-menu-button" :class="cn(MENU_BUTTON, 'text-muted-foreground')">
                <ModuleTile :module-key="key" />
                <span>{{ PLATFORM_MODULES[key].name }}</span>
              </a>
            </li>

            <!-- Текущий модуль: подложка + стрелка, под ней разделы. -->
            <li v-else data-slot="sidebar-menu-item" class="group/menu-item relative my-0.5 rounded-lg bg-sidebar-accent">
              <div class="flex items-center">
                <button type="button" data-slot="sidebar-menu-button" :class="cn(MENU_BUTTON, 'flex-1 hover:bg-transparent')" @click="emit('home')">
                  <ModuleTile :module-key="key" />
                  <span>{{ PLATFORM_MODULES[key].name }}</span>
                </button>
                <Button variant="ghost" size="icon" class="mr-1.5 text-muted-foreground" :aria-expanded="pagesOpen" @click="pagesOpen = !pagesOpen">
                  <ChevronDownIcon :class="cn('transition-transform', pagesOpen && 'rotate-180')" />
                  <span class="sr-only">{{ pagesOpen ? "Свернуть разделы" : "Показать разделы" }}</span>
                </Button>
              </div>
              <ul v-if="pagesOpen" data-slot="sidebar-menu-sub" class="flex min-w-0 flex-col gap-0 px-0 pt-0.5 pb-2">
                <template v-for="row in rows" :key="row.page.id">
                  <li v-if="row.showGroup">
                    <button
                      type="button"
                      :aria-expanded="row.groupOpen"
                      class="flex w-full items-center gap-1.5 pt-3 pr-4 pb-1 pl-[50px] text-left text-[11px] font-semibold tracking-[0.08em] text-muted-foreground uppercase outline-none hover:text-sidebar-foreground focus-visible:text-sidebar-foreground"
                      @click="toggleGroup(row.page.group!)"
                    >
                      <span class="flex-1">{{ row.page.group }}</span>
                      <span v-if="!row.groupOpen" class="font-mono text-[11px] font-normal tracking-normal tabular-nums">{{ row.groupCount }}</span>
                      <ChevronDownIcon :class="cn('size-3.5 transition-transform duration-200', row.groupOpen && 'rotate-180')" />
                    </button>
                  </li>
                  <li v-if="row.groupOpen" data-slot="sidebar-menu-sub-item" class="group/menu-sub-item relative">
                    <a
                      :href="`#${row.page.id}`"
                      data-slot="sidebar-menu-sub-button"
                      :data-active="row.active ? '' : undefined"
                      :aria-current="row.active ? 'page' : undefined"
                      :class="SUB_BUTTON"
                      @click.prevent="emit('navigate', row.page.id)"
                    >
                      {{ row.page.title }}
                    </a>
                  </li>
                </template>
              </ul>
            </li>
          </template>
        </ul>
      </div>
    </div>

    <div data-slot="sidebar-footer" class="flex flex-row items-center gap-2.5 border-t border-sidebar-border px-4 py-3.5">
      <span data-slot="avatar" class="relative flex size-10 shrink-0 rounded-full select-none">
        <span data-slot="avatar-fallback" class="flex size-full items-center justify-center rounded-full bg-module-soft text-sm font-semibold text-module-strong">
          {{ initialsOf(props.user.login) }}
        </span>
      </span>
      <div class="min-w-0 flex-1 leading-snug">
        <div class="truncate text-sm">{{ props.user.login || "Пользователь" }}</div>
        <div v-if="props.user.sessionRemaining" class="text-[13px] text-muted-foreground tabular-nums">Сессия: {{ props.user.sessionRemaining }}</div>
      </div>
      <Tooltip>
        <TooltipTrigger as-child>
          <Button variant="outline" size="icon-lg" @click="emit('logout')">
            <LogOutIcon />
            <span class="sr-only">Выйти из аккаунта</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>Выйти из аккаунта</TooltipContent>
      </Tooltip>
    </div>
  </Sidebar>
</template>
