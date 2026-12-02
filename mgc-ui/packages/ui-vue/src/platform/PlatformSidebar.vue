<script setup lang="ts">
import { ArrowUpRightIcon, ChevronDownIcon, LogOutIcon, PanelLeftIcon } from "@lucide/vue"
import { computed, ref, watch } from "vue"

import Button from "@/components/button/Button.vue"
import { Avatar, AvatarFallback } from "@/components/display"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/dropdown-menu"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/popover"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/sidebar"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/tooltip"
import { cn } from "@/lib/utils"
import ModuleTile from "./ModuleTile.vue"
import { logoPkMarkDark, logoPkMarkWhite, PLATFORM_MODULES, type PlatformModuleKey } from "./modules"
import CountPill from "./sidebar/CountPill.vue"
import PageTree from "./sidebar/PageTree.vue"
import ThemeSwitch from "./sidebar/ThemeSwitch.vue"
import type { PlatformPage, PlatformTheme, PlatformUser, VersionInfo } from "./types"
import VersionBadge from "./VersionBadge.vue"

/*
 * Боковое меню платформы «Производственный контур» — Vue-версия PlatformSidebar из React-кита.
 * Структура — как в SideBar.vue текущих проектов: знак ПК + название → площадка → плитки модулей →
 * у текущего модуля раскрываются его разделы → тема → пользователь, сессия, выход → версия.
 * Вид: графитовая плавающая панель в обеих темах; свёрнутое меню — рельс из плиток с подписями.
 * Спецификация: docs/04-patterns.md → «Каркас приложения», docs/09-vue.md.
 */
const props = withDefaults(
  defineProps<{
    platformTitle?: string
    locationName: string
    /** Модули площадки в порядке показа; пустой url — модуль скрыт (кроме текущего). badge — счётчик модуля. */
    modules: { key: PlatformModuleKey; url?: string; badge?: number | string; badgeTone?: PlatformPage["badgeTone"] }[]
    currentModule: PlatformModuleKey
    pages: PlatformPage[]
    activePageId: string
    user: PlatformUser
    /** icon — рельс из плиток (по умолчанию), offcanvas — прячется целиком, none — всегда открыто. */
    collapsible?: "icon" | "offcanvas" | "none"
    /** Версия приложения — последняя строка меню. Единственное место версии на экране. */
    version?: VersionInfo
  }>(),
  { platformTitle: "Производственный контур", collapsible: "icon", version: undefined }
)
/** v-model:theme — переключатель темы внизу меню; не передан — переключателя нет. */
const theme = defineModel<PlatformTheme | undefined>("theme", { default: undefined })
const emit = defineEmits<{ navigate: [pageId: string]; home: []; logout: [] }>()

const { toggleSidebar, state, isMobile } = useSidebar()
const collapsed = computed(() => props.collapsible === "icon" && state.value === "collapsed" && !isMobile.value)
const pagesOpen = ref(true)
const flyoutOpen = ref(false)

// Группы разделов сворачиваются; группа активной страницы всегда раскрыта.
const activeGroup = computed(() => props.pages.find((p) => p.id === props.activePageId)?.group)
const openGroups = ref(new Set<string>(activeGroup.value ? [activeGroup.value] : []))
watch(activeGroup, (g) => {
  if (g && !openGroups.value.has(g)) openGroups.value = new Set(openGroups.value).add(g)
})
const toggleGroup = (g: string) => {
  const n = new Set(openGroups.value)
  if (!n.delete(g)) n.add(g)
  openGroups.value = n
}
const navigateFromFlyout = (id: string) => {
  emit("navigate", id)
  flyoutOpen.value = false
}
/** При открытии окна разделов — прокрутить к активному. */
let flyoutEl: unknown = null
const onFlyout = (el: unknown) => {
  if (el instanceof HTMLElement && el !== flyoutEl) el.querySelector("[aria-current=page]")?.scrollIntoView({ block: "nearest" })
  flyoutEl = el
}

const visible = computed(() => props.modules.filter((m) => m.key === props.currentModule || m.url))
const userName = computed(() => props.user.name ?? (props.user.login || "Пользователь"))
const initials = computed(() => {
  const parts = (props.user.name ?? props.user.login).split(/[\s._-]+/).filter(Boolean)
  return parts.length
    ? parts
        .slice(0, 2)
        .map((p) => p[0])
        .join("")
        .toUpperCase()
    : "ПК"
})

// В рельсе: плитка + короткая подпись под ней — модуль понятен без подсказки
const RAIL_BUTTON =
  "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:h-auto! group-data-[collapsible=icon]:w-full! group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:gap-1 group-data-[collapsible=icon]:px-0.5! group-data-[collapsible=icon]:py-1.5!"
const RAIL_LABEL = "hidden w-full truncate text-center text-[11px] leading-tight group-data-[collapsible=icon]:block"
const GHOST = "text-sidebar-foreground/60 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
</script>

<template>
  <!-- Тема «Графит»: меню всегда в тёмной схеме — плитки и знак «ПК» берут тёмные варианты -->
  <Sidebar variant="floating" :collapsible="props.collapsible" class="dark text-sidebar-foreground">
    <SidebarHeader class="h-16 flex-row items-center gap-2 px-3 py-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
      <!-- В рельсе знак «ПК» разворачивает меню; при наведении — иконка панели -->
      <Tooltip v-if="collapsed">
        <TooltipTrigger as-child>
          <button
            type="button"
            class="group/expand relative flex size-10 items-center justify-center rounded-lg outline-none hover:bg-sidebar-foreground/10 focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            @click="toggleSidebar"
          >
            <img :src="logoPkMarkWhite" alt="" class="size-8 transition-opacity group-hover/expand:opacity-0 group-focus-visible/expand:opacity-0" />
            <PanelLeftIcon class="absolute size-5 opacity-0 transition-opacity group-hover/expand:opacity-100 group-focus-visible/expand:opacity-100" />
            <span class="sr-only">Развернуть меню</span>
          </button>
        </TooltipTrigger>
        <TooltipContent side="right">Развернуть меню</TooltipContent>
      </Tooltip>
      <a
        v-else
        href="#"
        class="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg text-sidebar-foreground outline-none group-data-[collapsible=icon]:flex-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
        title="На начальную страницу"
        @click.prevent="emit('home')"
      >
        <img :src="logoPkMarkDark" alt="ПК" class="size-8 shrink-0 dark:hidden" />
        <img :src="logoPkMarkWhite" alt="ПК" class="hidden size-8 shrink-0 dark:block" />
        <span class="truncate text-[17px] leading-tight font-medium tracking-tight group-data-[collapsible=icon]:hidden">{{ props.platformTitle }}</span>
      </a>
      <Tooltip v-if="props.collapsible !== 'none'">
        <TooltipTrigger as-child>
          <Button variant="ghost" size="icon" :class="cn(GHOST, 'group-data-[collapsible=icon]:hidden')" @click="toggleSidebar">
            <PanelLeftIcon />
            <span class="sr-only">Свернуть меню</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="right">Свернуть меню</TooltipContent>
      </Tooltip>
    </SidebarHeader>

    <div aria-hidden="true" class="mx-3 h-px bg-sidebar-border group-data-[collapsible=icon]:mx-2" />

    <SidebarContent class="px-2 py-3">
      <SidebarGroup class="p-0">
        <div class="flex items-baseline justify-between px-2 pb-2 group-data-[collapsible=icon]:hidden">
          <span class="truncate text-[11px] font-semibold tracking-[0.08em] text-sidebar-foreground/55 uppercase">{{ props.locationName }}</span>
          <span class="text-[11px] text-sidebar-foreground/40 tabular-nums">{{ visible.length }}</span>
        </div>
        <SidebarMenu class="gap-1">
          <template v-for="{ key, url, badge, badgeTone } in visible" :key="key">
            <!-- Другой модуль: ссылка в новой вкладке -->
            <SidebarMenuItem v-if="key !== props.currentModule">
              <SidebarMenuButton
                as="a"
                :href="url"
                target="_blank"
                rel="noopener noreferrer"
                :tooltip="badge !== undefined ? `${PLATFORM_MODULES[key].name} · ${badge}${badgeTone === 'overdue' ? ' просрочено' : ''}` : PLATFORM_MODULES[key].name"
                :class="
                  cn(
                    'group/module relative h-auto min-h-11 gap-3 rounded-lg py-1.5 text-[15px] text-sidebar-foreground/70 hover:bg-sidebar-foreground/[0.06] hover:text-sidebar-foreground',
                    RAIL_BUTTON
                  )
                "
              >
                <span class="relative">
                  <ModuleTile :module-key="key" />
                  <span
                    v-if="badge !== undefined"
                    aria-hidden="true"
                    :class="cn('absolute -top-0.5 -right-0.5 hidden size-2.5 rounded-full ring-2 ring-sidebar group-data-[collapsible=icon]:block', badgeTone === 'overdue' ? 'bg-destructive' : 'bg-sidebar-primary')"
                  />
                </span>
                <!-- имя кнопки = видимый текст; в рельсе полное название остаётся для скринридера -->
                <span class="min-w-0 flex-1 truncate group-data-[collapsible=icon]:sr-only">{{ PLATFORM_MODULES[key].name }}</span>
                <span aria-hidden="true" :class="RAIL_LABEL">{{ PLATFORM_MODULES[key].short }}</span>
                <CountPill
                  v-if="badge !== undefined"
                  :value="badge"
                  :tone="badgeTone"
                  class="transition-transform duration-200 group-hover/module:-translate-x-5 group-focus-visible/module:-translate-x-5 group-data-[collapsible=icon]:hidden"
                />
                <span class="sr-only">(откроется в новой вкладке)</span>
                <ArrowUpRightIcon
                  aria-hidden="true"
                  class="absolute right-2.5 size-3.5! shrink-0 text-sidebar-foreground/40 opacity-0 transition-opacity group-hover/module:opacity-100 group-focus-visible/module:opacity-100 group-data-[collapsible=icon]:hidden"
                />
              </SidebarMenuButton>
            </SidebarMenuItem>

            <!-- Текущий модуль в рельсе: плитка открывает окно с разделами сбоку -->
            <SidebarMenuItem v-else-if="collapsed">
              <Popover v-model:open="flyoutOpen">
                <PopoverTrigger as-child>
                  <SidebarMenuButton
                    is-active
                    :aria-label="`${PLATFORM_MODULES[key].name}: разделы`"
                    :class="cn('relative bg-sidebar-foreground/10 ring-1 ring-sidebar-border', RAIL_BUTTON)"
                  >
                    <ModuleTile :module-key="key" />
                    <span aria-hidden="true" :class="RAIL_LABEL">{{ PLATFORM_MODULES[key].short }}</span>
                  </SidebarMenuButton>
                </PopoverTrigger>
                <PopoverContent
                  side="right"
                  align="start"
                  :side-offset="14"
                  :aria-label="`${PLATFORM_MODULES[key].name}: разделы`"
                  class="dark max-h-[min(36rem,calc(100svh-2rem))] w-72 gap-0 overflow-y-auto rounded-xl border-sidebar-border bg-sidebar p-2 text-sidebar-foreground"
                >
                  <div class="flex items-center gap-2.5 px-2 pt-1 pb-2.5">
                    <ModuleTile :module-key="key" class="size-7 [&_img]:size-7" />
                    <span class="min-w-0 flex-1 truncate text-[15px] font-medium">{{ PLATFORM_MODULES[key].name }}</span>
                  </div>
                  <div :ref="onFlyout" class="pl-3">
                    <PageTree
                      :pages="props.pages"
                      :active-page-id="props.activePageId"
                      :open-groups="openGroups"
                      @navigate="navigateFromFlyout"
                      @toggle-group="toggleGroup"
                    />
                  </div>
                </PopoverContent>
              </Popover>
            </SidebarMenuItem>

            <!-- Текущий модуль: карточка, под ней дерево разделов -->
            <SidebarMenuItem v-else class="my-1 rounded-xl bg-sidebar-accent/70 ring-1 ring-sidebar-border">
              <div class="flex items-center gap-1 pr-1.5">
                <SidebarMenuButton class="h-auto min-h-12 flex-1 gap-3 rounded-xl py-2 text-[15px] font-medium hover:bg-transparent" @click="emit('home')">
                  <ModuleTile :module-key="key" />
                  <span class="min-w-0 flex-1 truncate">{{ PLATFORM_MODULES[key].name }}</span>
                  <CountPill v-if="badge !== undefined" :value="badge" :tone="badgeTone" />
                </SidebarMenuButton>
                <Button variant="ghost" size="icon" :class="GHOST" :aria-expanded="pagesOpen" @click="pagesOpen = !pagesOpen">
                  <ChevronDownIcon :class="cn('transition-transform duration-200', pagesOpen && 'rotate-180')" />
                  <span class="sr-only">{{ pagesOpen ? "Свернуть разделы" : "Показать разделы" }}</span>
                </Button>
              </div>
              <div v-if="pagesOpen" class="animate-in pr-1.5 pb-2 pl-6 duration-200 fade-in">
                <PageTree
                  :pages="props.pages"
                  :active-page-id="props.activePageId"
                  :open-groups="openGroups"
                  @navigate="(id) => emit('navigate', id)"
                  @toggle-group="toggleGroup"
                />
              </div>
            </SidebarMenuItem>
          </template>
        </SidebarMenu>
      </SidebarGroup>
    </SidebarContent>

    <SidebarFooter class="gap-2 p-2 pb-3 group-data-[collapsible=icon]:items-center">
      <ThemeSwitch v-if="theme" :theme="theme" :collapsed="collapsed" @change="(t) => (theme = t)" />

      <DropdownMenu v-if="collapsed">
        <DropdownMenuTrigger as-child>
          <button
            type="button"
            class="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            :aria-label="`Пользователь ${userName}${props.user.role ? `, ${props.user.role}` : ''}`"
          >
            <Avatar class="size-10">
              <AvatarFallback class="bg-muted text-sm font-semibold text-foreground">{{ initials }}</AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent side="right" align="end" :side-offset="14" class="w-56">
          <DropdownMenuLabel class="flex flex-col gap-0.5">
            <span class="truncate text-sm text-foreground">{{ userName }}</span>
            <span v-if="props.user.role" class="font-normal">{{ props.user.role }}</span>
            <span v-if="props.user.sessionRemaining" class="font-normal tabular-nums">Сессия: {{ props.user.sessionRemaining }}</span>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem @select="emit('logout')">
              <LogOutIcon />
              Выйти из аккаунта
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <div v-else class="flex items-center gap-2.5 rounded-xl bg-sidebar-accent/70 p-2 ring-1 ring-sidebar-border">
        <Avatar class="size-10">
          <AvatarFallback class="bg-muted text-sm font-semibold text-foreground">{{ initials }}</AvatarFallback>
        </Avatar>
        <div class="min-w-0 flex-1 leading-snug">
          <div class="truncate text-sm font-medium" :title="props.user.login">{{ userName }}</div>
          <div v-if="props.user.role || props.user.sessionRemaining" class="truncate text-[13px] text-sidebar-foreground/60">
            {{ props.user.role }}{{ props.user.role && props.user.sessionRemaining ? " · " : ""
            }}<span v-if="props.user.sessionRemaining" class="tabular-nums">сессия {{ props.user.sessionRemaining }}</span>
          </div>
        </div>
        <Tooltip>
          <TooltipTrigger as-child>
            <Button
              variant="ghost"
              size="icon-lg"
              class="text-sidebar-foreground/70 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
              @click="emit('logout')"
            >
              <LogOutIcon />
              <span class="sr-only">Выйти из аккаунта</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent>Выйти из аккаунта</TooltipContent>
        </Tooltip>
      </div>

      <VersionBadge
        v-if="props.version"
        v-bind="props.version"
        :compact="collapsed"
        :side="collapsed ? 'right' : 'top'"
        :class="collapsed ? 'w-full' : '-mb-1.5 self-center'"
      />
    </SidebarFooter>
  </Sidebar>
</template>
