import {
  logoPkMarkDark as pkMarkDark,
  logoPkMarkWhite as pkMarkWhite,
} from "./assets"
import * as React from "react"
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  LogOutIcon,
  MonitorIcon,
  MoonIcon,
  PanelLeftIcon,
  SunIcon,
} from "lucide-react"
import { cn } from "cn"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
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
} from "@/components/ui/sidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { PLATFORM_MODULES, type PlatformModuleKey } from "./modules"
import { VersionBadge, type VersionInfo } from "./version-badge"

/*
 * Боковое меню платформы «Производственный контур».
 * Структура — как в SideBar.vue текущих проектов:
 *   знак ПК + название → площадка → плитки модулей →
 *   у текущего модуля раскрываются его разделы → пользователь, сессия, выход.
 *
 * Вид (0.6): графитовая плавающая панель в обеих темах; разделы — дерево с линиями-связками,
 * активный раздел — подложка и нейтральный наклонный «слеш»; счётчики-пилюли;
 * свёрнутое меню — рельс из плиток с подсказками, разделы открываются окном сбоку;
 * внизу — переключатель темы и карточка пользователя.
 * Спецификация: docs/04-patterns.md → «Каркас приложения».
 */

export type PlatformPage = {
  id: string
  title: string
  /** Необязательная группа: разделы с одной группой сворачиваются в ветку дерева. */
  group?: string
  /** Счётчик справа: открытые заявки, непрочитанное и т. п. */
  badge?: number | string
  /** attention — светлая нейтральная заливка; overdue — красный, только для просроченного. */
  badgeTone?: "default" | "attention" | "overdue"
}

export type PlatformTheme = "light" | "dark" | "system"

export type PlatformSidebarProps = {
  platformTitle?: string
  locationName: string
  /** Модули площадки в порядке показа; пустой url — модуль скрыт (кроме текущего). badge — счётчик модуля. */
  modules: { key: PlatformModuleKey; url?: string; badge?: number | string; badgeTone?: PlatformPage["badgeTone"] }[]
  currentModule: PlatformModuleKey
  pages: PlatformPage[]
  activePageId: string
  onNavigate: (pageId: string) => void
  onHome?: () => void
  /**
   * Пользователь — всегда внизу меню (одно место на всех экранах, см. «Макеты»).
   * name — ФИО для показа (иначе логин), role — роль в системе: «Мастер участка», «Технолог».
   */
  user: { login: string; name?: string; role?: string; sessionRemaining?: string | null }
  onLogout?: () => void
  /** icon — сворачивается в рельс из плиток (по умолчанию), offcanvas — прячется целиком, none — всегда открыто (превью, рамка приложения). */
  collapsible?: "icon" | "offcanvas" | "none"
  /** Переключатель темы внизу меню — показывается, если передан onThemeChange. */
  theme?: PlatformTheme
  onThemeChange?: (theme: PlatformTheme) => void
  /** Версия приложения — последняя строка меню, под пользователем. Единственное место версии на экране. */
  version?: VersionInfo
}

/** Плитка модуля: иконка из pc_ui_kit или (если её нет) серый квадрат с цветным «слешем» логотипа. */
export function ModuleTile({
  moduleKey,
  className,
}: {
  moduleKey: PlatformModuleKey
  className?: string
}) {
  const m = PLATFORM_MODULES[moduleKey]
  if (!m.icon) {
    return (
      <span
        aria-hidden
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#dee2e6] dark:bg-[#495057]",
          className
        )}
      >
        <svg viewBox="0 0 16 16" className="size-4">
          <path d="M10 2h4L6 14H2z" fill={m.accent} />
        </svg>
      </span>
    )
  }
  return (
    <span
      className={cn(
        "flex size-8 shrink-0 items-center justify-center",
        className
      )}
    >
      <img src={m.icon} alt="" className="size-8 dark:hidden" />
      <img src={m.iconDark} alt="" className="hidden size-8 dark:block" />
    </span>
  )
}

function initialsOf(login: string) {
  const parts = login.split(/[\s._-]+/).filter(Boolean)
  if (!parts.length) return "ПК"
  return parts
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase()
}

/** Счётчик-пилюля. В свёрнутом меню превращается в точку на плитке. */
function CountPill({
  value,
  tone = "default",
  className,
}: {
  value: number | string
  tone?: "default" | "attention" | "overdue"
  className?: string
}) {
  const text = typeof value === "number" ? value.toLocaleString("ru-RU") : value
  return (
    <span
      className={cn(
        "inline-flex h-5 min-w-6 shrink-0 items-center justify-center rounded-md px-1.5 text-xs font-medium tabular-nums",
        tone === "overdue"
          ? "bg-destructive text-destructive-foreground"
          : tone === "attention"
            ? "bg-sidebar-primary text-sidebar-primary-foreground"
            : "text-sidebar-foreground/80 ring-1 ring-sidebar-border ring-inset",
        className
      )}
    >
      {text}
      {tone === "overdue" && <span className="sr-only"> просрочено</span>}
    </span>
  )
}

/* ── Дерево разделов ──────────────────────────────────────────────────────── */

type TreeNode =
  | { kind: "page"; page: PlatformPage }
  | { kind: "group"; title: string; pages: PlatformPage[] }

function buildTree(pages: PlatformPage[]): TreeNode[] {
  const out: TreeNode[] = []
  for (const page of pages) {
    if (!page.group) {
      out.push({ kind: "page", page })
      continue
    }
    const last = out[out.length - 1]
    if (last?.kind === "group" && last.title === page.group)
      last.pages.push(page)
    else out.push({ kind: "group", title: page.group, pages: [page] })
  }
  return out
}

/**
 * Связка ветки: «локоть» от ствола к пункту, у непоследнего пункта ствол продолжается вниз.
 * Высота локтя — до середины первой строки пункта (h-4.5 = половина строки 36px).
 */
function Branch({ last }: { last: boolean }) {
  return (
    <>
      <span
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 h-4.5 w-3 rounded-bl-[7px] border-b border-l border-sidebar-foreground/15"
      />
      {!last && (
        <span
          aria-hidden
          className="pointer-events-none absolute top-4.5 bottom-0 left-0 border-l border-sidebar-foreground/15"
        />
      )}
    </>
  )
}

function PageLink({
  page,
  active,
  onNavigate,
}: {
  page: PlatformPage
  active: boolean
  onNavigate: (id: string) => void
}) {
  return (
    <a
      href={`#${page.id}`}
      aria-current={active ? "page" : undefined}
      data-active={active || undefined}
      onClick={(e) => {
        e.preventDefault()
        onNavigate(page.id)
      }}
      className={cn(
        "group/page relative flex min-h-9 items-center pointer-coarse:min-h-11 gap-2 rounded-lg py-1.5 pr-2 pl-3 text-[14px] text-sidebar-foreground/65 transition-colors outline-none",
        "hover:bg-sidebar-foreground/[0.06] hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        "data-active:bg-sidebar-foreground/10 data-active:font-medium data-active:text-sidebar-foreground",
        // наклонный «слеш» у активного раздела — нейтральный
        "before:absolute before:inset-y-2 before:left-1 before:w-[3px] before:-skew-x-[14deg] before:rounded-[1px] before:bg-module-accent before:opacity-0 before:transition-opacity data-active:before:opacity-100"
      )}
    >
      <span className="min-w-0 flex-1 truncate">{page.title}</span>
      {page.badge !== undefined && (
        <CountPill value={page.badge} tone={page.badgeTone} />
      )}
    </a>
  )
}

function PageTree({
  pages,
  activePageId,
  onNavigate,
  openGroups,
  toggleGroup,
}: {
  pages: PlatformPage[]
  activePageId: string
  onNavigate: (id: string) => void
  openGroups: Set<string>
  toggleGroup: (g: string) => void
}) {
  const tree = buildTree(pages)
  return (
    <ul className="relative flex flex-col">
      {tree.map((node, i) => {
        const last = i === tree.length - 1
        if (node.kind === "page") {
          return (
            <li key={node.page.id} className="relative pl-3.5">
              <Branch last={last} />
              <PageLink
                page={node.page}
                active={node.page.id === activePageId}
                onNavigate={onNavigate}
              />
            </li>
          )
        }
        const open = openGroups.has(node.title)
        const hasActive = node.pages.some((p) => p.id === activePageId)
        const total = node.pages.reduce(
          (s, p) => s + (typeof p.badge === "number" ? p.badge : 0),
          0
        )
        return (
          <li key={`g-${node.title}`} className="relative pl-3.5">
            <Branch last={last} />
            <button
              type="button"
              aria-expanded={open}
              onClick={() => toggleGroup(node.title)}
              className={cn(
                "flex min-h-9 w-full items-center gap-2 rounded-lg py-1.5 pr-2 pl-3 text-left pointer-coarse:min-h-11 text-[14px] text-sidebar-foreground/65 transition-colors outline-none hover:bg-sidebar-foreground/[0.06] hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring",
                hasActive && !open && "text-sidebar-foreground"
              )}
            >
              <span className="min-w-0 flex-1 truncate">{node.title}</span>
              {!open && (
                <span className="text-xs text-sidebar-foreground/50 tabular-nums">
                  {total > 0
                    ? total.toLocaleString("ru-RU")
                    : node.pages.length}
                </span>
              )}
              <ChevronDownIcon
                className={cn(
                  "size-3.5 shrink-0 text-sidebar-foreground/50 transition-transform duration-200",
                  open && "rotate-180"
                )}
              />
            </button>
            {open && (
              <ul className="relative ml-4 flex animate-in flex-col duration-200 fade-in slide-in-from-top-1">
                {node.pages.map((p, j) => (
                  <li key={p.id} className="relative pl-3.5">
                    <Branch last={j === node.pages.length - 1} />
                    <PageLink
                      page={p}
                      active={p.id === activePageId}
                      onNavigate={onNavigate}
                    />
                  </li>
                ))}
              </ul>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/* ── Переключатель темы ───────────────────────────────────────────────────── */

const THEMES: { value: PlatformTheme; label: string; icon: React.ReactNode }[] =
  [
    { value: "light", label: "Светлая", icon: <SunIcon /> },
    { value: "dark", label: "Тёмная", icon: <MoonIcon /> },
    { value: "system", label: "Авто", icon: <MonitorIcon /> },
  ]

function ThemeSwitch({
  theme,
  onChange,
  collapsed,
}: {
  theme: PlatformTheme
  onChange: (t: PlatformTheme) => void
  collapsed: boolean
}) {
  if (collapsed) {
    const current = THEMES.find((t) => t.value === theme) ?? THEMES[2]
    const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length]
    return (
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              variant="ghost"
              size="icon-lg"
              className="mx-auto rounded-full text-sidebar-foreground/70 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
              aria-label={`Тема: ${current.label.toLowerCase()}. Переключить на «${next.label}»`}
              onClick={() => onChange(next.value)}
            />
          }
        >
          {current.icon}
        </TooltipTrigger>
        <TooltipContent side="right">
          Тема: {current.label.toLowerCase()}
        </TooltipContent>
      </Tooltip>
    )
  }
  return (
    <div
      role="radiogroup"
      aria-label="Тема интерфейса"
      className="grid grid-cols-3 gap-0.5 rounded-xl bg-sidebar-foreground/[0.06] p-0.5"
    >
      {THEMES.map((t) => {
        const on = t.value === theme
        return (
          <button
            key={t.value}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(t.value)}
            className={cn(
              "flex h-8 items-center justify-center gap-1.5 rounded-[10px] text-[13px] text-sidebar-foreground/60 transition-[background-color,color,box-shadow] duration-200 outline-none hover:text-sidebar-foreground focus-visible:ring-2 focus-visible:ring-sidebar-ring [&_svg]:size-3.5",
              on &&
                "bg-sidebar-accent text-sidebar-foreground shadow-xs ring-1 ring-sidebar-border"
            )}
          >
            {t.icon}
            {t.label}
          </button>
        )
      })}
    </div>
  )
}

/* ── Меню ─────────────────────────────────────────────────────────────────── */

export function PlatformSidebar({
  platformTitle = "Производственный контур",
  locationName,
  modules,
  currentModule,
  pages,
  activePageId,
  onNavigate,
  onHome,
  user,
  onLogout,
  collapsible = "icon",
  theme = "system",
  onThemeChange,
  version,
}: PlatformSidebarProps) {
  const { toggleSidebar, state, isMobile } = useSidebar()
  const collapsed = state === "collapsed" && !isMobile
  const [pagesOpen, setPagesOpen] = React.useState(true)
  const [flyoutOpen, setFlyoutOpen] = React.useState(false)

  // Группы разделов сворачиваются; группа активной страницы всегда раскрыта.
  const activeGroup = pages.find((p) => p.id === activePageId)?.group
  const [openGroups, setOpenGroups] = React.useState<Set<string>>(
    () => new Set(activeGroup ? [activeGroup] : [])
  )
  const [prevActiveGroup, setPrevActiveGroup] = React.useState(activeGroup)
  if (activeGroup !== prevActiveGroup) {
    setPrevActiveGroup(activeGroup)
    if (activeGroup && !openGroups.has(activeGroup))
      setOpenGroups(new Set(openGroups).add(activeGroup))
  }
  const toggleGroup = (g: string) =>
    setOpenGroups((s) => {
      const n = new Set(s)
      if (n.has(g)) n.delete(g)
      else n.add(g)
      return n
    })

  const visible = modules.filter((m) => m.key === currentModule || m.url)
  const current = PLATFORM_MODULES[currentModule]
  const { badge: currentBadge, badgeTone: currentBadgeTone } = modules.find((m) => m.key === currentModule) ?? {}

  // Кнопка модуля в рельсе: плитка по центру, счётчик — точкой в углу
  // В рельсе: плитка + короткая подпись под ней — модуль понятен без подсказки
  const railButton =
    "group-data-[collapsible=icon]:mx-auto group-data-[collapsible=icon]:h-auto! group-data-[collapsible=icon]:w-full! group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:gap-1 group-data-[collapsible=icon]:px-0.5! group-data-[collapsible=icon]:py-1.5!"
  const railLabel = "hidden w-full truncate text-center text-[11px] leading-tight group-data-[collapsible=icon]:block"

  // Тема «Графит»: меню всегда в тёмной схеме — плитки и знак «ПК» берут тёмные варианты
  return (
    <Sidebar
      variant="floating"
      collapsible={collapsible}
      className="dark text-sidebar-foreground"
    >
      <SidebarHeader className="h-16 flex-row items-center gap-2 px-3 py-0 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
        {collapsed ? (
          // В рельсе знак «ПК» разворачивает меню; при наведении — иконка панели
          <Tooltip>
            <TooltipTrigger
              render={
                <button
                  type="button"
                  onClick={toggleSidebar}
                  className="group/expand relative flex size-10 items-center justify-center rounded-lg outline-none hover:bg-sidebar-foreground/10 focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                />
              }
            >
              <img
                src={pkMarkWhite}
                alt=""
                className="size-8 transition-opacity group-hover/expand:opacity-0 group-focus-visible/expand:opacity-0"
              />
              <PanelLeftIcon className="absolute size-5 opacity-0 transition-opacity group-hover/expand:opacity-100 group-focus-visible/expand:opacity-100" />
              <span className="sr-only">Развернуть меню</span>
            </TooltipTrigger>
            <TooltipContent side="right">Развернуть меню</TooltipContent>
          </Tooltip>
        ) : (
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault()
              onHome?.()
            }}
            className="flex min-w-0 flex-1 items-center gap-2.5 rounded-lg text-sidebar-foreground outline-none group-data-[collapsible=icon]:flex-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
            title="На начальную страницу"
          >
            <img
              src={pkMarkDark}
              alt="ПК"
              className="size-8 shrink-0 dark:hidden"
            />
            <img
              src={pkMarkWhite}
              alt="ПК"
              className="hidden size-8 shrink-0 dark:block"
            />
            <span className="truncate text-[17px] leading-tight font-medium tracking-tight group-data-[collapsible=icon]:hidden">
              {platformTitle}
            </span>
          </a>
        )}
        {collapsible !== "none" && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-sidebar-foreground/60 group-data-[collapsible=icon]:hidden hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
                  onClick={toggleSidebar}
                />
              }
            >
              <PanelLeftIcon />
              <span className="sr-only">Свернуть меню</span>
            </TooltipTrigger>
            <TooltipContent side="right">Свернуть меню</TooltipContent>
          </Tooltip>
        )}
      </SidebarHeader>

      <div
        aria-hidden
        className="mx-3 h-px bg-sidebar-border group-data-[collapsible=icon]:mx-2"
      />

      <SidebarContent className="px-2 py-3">
        <SidebarGroup className="p-0">
          <div className="flex items-baseline justify-between px-2 pb-2 group-data-[collapsible=icon]:hidden">
            <span className="truncate text-[11px] font-semibold tracking-[0.08em] text-sidebar-foreground/55 uppercase">
              {locationName}
            </span>
            <span className="text-[11px] text-sidebar-foreground/40 tabular-nums">
              {visible.length}
            </span>
          </div>
          <SidebarMenu className="gap-1">
            {visible.map(({ key, url, badge, badgeTone }) => {
              const m = PLATFORM_MODULES[key]

              if (key !== currentModule) {
                return (
                  <SidebarMenuItem key={key}>
                    <SidebarMenuButton
                      tooltip={
                        badge !== undefined ? `${m.name} · ${badge}${badgeTone === "overdue" ? " просрочено" : ""}` : m.name
                      }
                      className={cn(
                        "group/module relative h-auto min-h-11 gap-3 rounded-lg py-1.5 text-[15px] text-sidebar-foreground/70 hover:bg-sidebar-foreground/[0.06] hover:text-sidebar-foreground",
                        railButton
                      )}
                      render={
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      <span className="relative">
                        <ModuleTile moduleKey={key} />
                        {badge !== undefined && (
                          <span
                            aria-hidden
                            className={cn("absolute -top-0.5 -right-0.5 hidden size-2.5 rounded-full ring-2 ring-sidebar group-data-[collapsible=icon]:block", badgeTone === "overdue" ? "bg-destructive" : "bg-sidebar-primary")}
                          />
                        )}
                      </span>
                      {/* имя кнопки = видимый текст; в рельсе полное название остаётся для скринридера */}
                      <span className="min-w-0 flex-1 truncate group-data-[collapsible=icon]:sr-only">
                        {m.name}
                      </span>
                      <span aria-hidden className={railLabel}>
                        {m.short}
                      </span>
                      {badge !== undefined && (
                        <CountPill
                          value={badge}
                          tone={badgeTone}
                          className="transition-transform duration-200 group-hover/module:-translate-x-5 group-focus-visible/module:-translate-x-5 group-data-[collapsible=icon]:hidden"
                        />
                      )}
                      <span className="sr-only">(откроется в новой вкладке)</span>
                      <ArrowUpRightIcon
                        aria-hidden
                        className="absolute right-2.5 size-3.5! shrink-0 text-sidebar-foreground/40 opacity-0 transition-opacity group-hover/module:opacity-100 group-focus-visible/module:opacity-100 group-data-[collapsible=icon]:hidden"
                      />
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              }

              // Текущий модуль в рельсе: плитка открывает окно с разделами сбоку
              if (collapsed) {
                return (
                  <SidebarMenuItem key={key}>
                    <Popover open={flyoutOpen} onOpenChange={setFlyoutOpen}>
                      <PopoverTrigger
                        render={
                          <SidebarMenuButton
                            isActive
                            aria-label={`${m.name}: разделы`}
                            className={cn(
                              "relative bg-sidebar-foreground/10 ring-1 ring-sidebar-border",
                              railButton
                            )}
                          />
                        }
                      >
                        <ModuleTile moduleKey={key} />
                        <span aria-hidden className={railLabel}>
                          {m.short}
                        </span>
                      </PopoverTrigger>
                      <PopoverContent
                        // при открытии — прокрутить к активному разделу
                        ref={(el: HTMLDivElement | null) => {
                          el?.querySelector(
                            "[aria-current=page]"
                          )?.scrollIntoView({ block: "nearest" })
                        }}
                        side="right"
                        align="start"
                        sideOffset={14}
                        className="dark max-h-[min(36rem,calc(100svh-2rem))] w-72 gap-0 overflow-y-auto rounded-xl border-sidebar-border bg-sidebar p-2 text-sidebar-foreground"
                      >
                        <div className="flex items-center gap-2.5 px-2 pt-1 pb-2.5">
                          <ModuleTile
                            moduleKey={key}
                            className="size-7 [&_img]:size-7"
                          />
                          <span className="min-w-0 flex-1 truncate text-[15px] font-medium">
                            {m.name}
                          </span>
                        </div>
                        <div className="pl-3">
                          <PageTree
                            pages={pages}
                            activePageId={activePageId}
                            onNavigate={(id) => {
                              onNavigate(id)
                              setFlyoutOpen(false)
                            }}
                            openGroups={openGroups}
                            toggleGroup={toggleGroup}
                          />
                        </div>
                      </PopoverContent>
                    </Popover>
                  </SidebarMenuItem>
                )
              }

              // Текущий модуль: карточка, под ней дерево разделов
              return (
                <SidebarMenuItem
                  key={key}
                  className="my-1 rounded-xl bg-sidebar-accent/70 ring-1 ring-sidebar-border"
                >
                  <div className="flex items-center gap-1 pr-1.5">
                    <SidebarMenuButton
                      className="h-auto min-h-12 flex-1 gap-3 rounded-xl py-2 text-[15px] font-medium hover:bg-transparent"
                      onClick={() => onHome?.()}
                    >
                      <ModuleTile moduleKey={key} />
                      <span className="min-w-0 flex-1 truncate">
                        {current.name}
                      </span>
                      {currentBadge !== undefined && (
                        <CountPill value={currentBadge} tone={currentBadgeTone} />
                      )}
                    </SidebarMenuButton>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-sidebar-foreground/60 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
                      aria-expanded={pagesOpen}
                      onClick={() => setPagesOpen((v) => !v)}
                    >
                      <ChevronDownIcon
                        className={cn(
                          "transition-transform duration-200",
                          pagesOpen && "rotate-180"
                        )}
                      />
                      <span className="sr-only">
                        {pagesOpen ? "Свернуть разделы" : "Показать разделы"}
                      </span>
                    </Button>
                  </div>
                  {pagesOpen && (
                    <div className="animate-in pr-1.5 pb-2 pl-6 duration-200 fade-in">
                      <PageTree
                        pages={pages}
                        activePageId={activePageId}
                        onNavigate={onNavigate}
                        openGroups={openGroups}
                        toggleGroup={toggleGroup}
                      />
                    </div>
                  )}
                </SidebarMenuItem>
              )
            })}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="gap-2 p-2 pb-3 group-data-[collapsible=icon]:items-center">
        {onThemeChange && (
          <ThemeSwitch
            theme={theme}
            onChange={onThemeChange}
            collapsed={collapsed}
          />
        )}

        {collapsed ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <button
                  type="button"
                  className="rounded-full outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring"
                  aria-label={`Пользователь ${user.name ?? user.login}${user.role ? `, ${user.role}` : ""}`}
                />
              }
            >
              <Avatar className="size-10">
                <AvatarFallback className="bg-muted text-sm font-semibold text-foreground">
                  {initialsOf(user.name ?? user.login)}
                </AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              side="right"
              align="end"
              sideOffset={14}
              className="w-56"
            >
              <DropdownMenuGroup>
                <DropdownMenuLabel className="flex flex-col gap-0.5">
                  <span className="truncate text-sm text-foreground">
                    {user.name ?? (user.login || "Пользователь")}
                  </span>
                  {user.role && <span className="font-normal">{user.role}</span>}
                  {user.sessionRemaining && (
                    <span className="font-normal tabular-nums">
                      Сессия: {user.sessionRemaining}
                    </span>
                  )}
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={onLogout}>
                  <LogOutIcon />
                  Выйти из аккаунта
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="flex items-center gap-2.5 rounded-xl bg-sidebar-accent/70 p-2 ring-1 ring-sidebar-border">
            <Avatar className="size-10">
              <AvatarFallback className="bg-muted text-sm font-semibold text-foreground">
                {initialsOf(user.name ?? user.login)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 leading-snug">
              <div className="truncate text-sm font-medium" title={user.login}>
                {user.name ?? (user.login || "Пользователь")}
              </div>
              {(user.role || user.sessionRemaining) && (
                <div className="truncate text-[13px] text-sidebar-foreground/60">
                  {user.role}
                  {user.role && user.sessionRemaining && " · "}
                  {user.sessionRemaining && <span className="tabular-nums">сессия {user.sessionRemaining}</span>}
                </div>
              )}
            </div>
            <Tooltip>
              <TooltipTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-lg"
                    className="text-sidebar-foreground/70 hover:bg-sidebar-foreground/10 hover:text-sidebar-foreground"
                    onClick={onLogout}
                  />
                }
              >
                <LogOutIcon />
                <span className="sr-only">Выйти из аккаунта</span>
              </TooltipTrigger>
              <TooltipContent>Выйти из аккаунта</TooltipContent>
            </Tooltip>
          </div>
        )}

        {version && (
          <VersionBadge
            {...version}
            compact={collapsed}
            side={collapsed ? "right" : "top"}
            className={collapsed ? "w-full" : "-mb-1.5 self-center"}
          />
        )}
      </SidebarFooter>
    </Sidebar>
  )
}
