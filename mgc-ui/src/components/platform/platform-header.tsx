import * as React from "react"
import { ArrowLeftIcon, PanelLeftIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useSidebar } from "@/components/ui/sidebar"

import { platformHeader } from "@/recipes/platform-header"

/*
 * Шапка рабочей области — 64px, как AppBar.vue в текущих проектах.
 * Меню свёрнуто → слева кнопка его раскрытия. На внутренних страницах —
 * «На главную» + разделитель + заголовок. Справа — общее для системы (поиск, уведомления, лаунчер, помощь).
 * Версии здесь нет: её место — последняя строка бокового меню (PlatformSidebar, проп version).
 */
export function PlatformHeader({
  title,
  onBack,
  actions,
}: {
  title: React.ReactNode
  onBack?: () => void
  actions?: React.ReactNode
}) {
  const { open, isMobile, toggleSidebar } = useSidebar()
  const showMenuButton = !open || isMobile

  return (
    <header className={platformHeader.root}>
      {showMenuButton && (
        // Одна кнопка меню на состояние: на десктопе свёрнутое меню — рельс, его разворачивает знак «ПК»,
        // поэтому здесь кнопка только когда меню спрятано целиком (offcanvas) или на телефоне
        <Button
          variant="outline"
          size="icon-lg"
          className="lg:group-has-[[data-collapsible=icon]]/sidebar-wrapper:hidden"
          onClick={toggleSidebar}
        >
          <PanelLeftIcon />
          <span className="sr-only">Развернуть меню</span>
        </Button>
      )}
      {onBack && (
        <>
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeftIcon data-icon="inline-start" />
            <span className="max-sm:sr-only">На главную</span>
          </Button>
          <Separator orientation="vertical" className="h-6 self-center!" />
        </>
      )}
      {/* Строка — заголовок страницы (h1). Узел (хлебные крошки, <nav>) — не заголовок: h1 тогда у самой страницы */}
      {typeof title === "string" ? (
        <h1 className={platformHeader.title}>{title}</h1>
      ) : (
        <div className={platformHeader.title}>{title}</div>
      )}
      <div className={platformHeader.actions}>{actions}</div>
    </header>
  )
}
