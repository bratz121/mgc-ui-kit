/*
 * @mgc/ui — UI-кит MGC GROUP. Точка входа библиотеки.
 * Стили: import "@mgc/ui/styles.css" (или "@mgc/ui/theme.css" для проектов с Tailwind v4).
 * Сгенерировано scripts/build-lib-entry.py — не править руками.
 */

// CSS не попадает в JS: Vite выносит его в dist/styles.css, потребитель подключает явно.
import "./styles.css"

// Базовые компоненты (shadcn/ui, доработаны под MGC)
export * from "../components/ui/accordion"
export * from "../components/ui/alert-dialog"
export * from "../components/ui/alert"
export * from "../components/ui/aspect-ratio"
export * from "../components/ui/avatar"
export * from "../components/ui/badge"
export * from "../components/ui/breadcrumb"
export * from "../components/ui/button-group"
export * from "../components/ui/button"
export * from "../components/ui/calendar"
export * from "../components/ui/card"
export * from "../components/ui/carousel"
export * from "../components/ui/chart"
export * from "../components/ui/checkbox"
export * from "../components/ui/collapsible"
export * from "../components/ui/combobox"
export * from "../components/ui/command"
export * from "../components/ui/context-menu"
export * from "../components/ui/dialog"
export * from "../components/ui/drawer"
export * from "../components/ui/dropdown-menu"
export * from "../components/ui/empty"
export * from "../components/ui/field"
export * from "../components/ui/hover-card"
export * from "../components/ui/input-group"
export * from "../components/ui/input-otp"
export * from "../components/ui/input"
export * from "../components/ui/item"
export * from "../components/ui/kbd"
export * from "../components/ui/label"
export * from "../components/ui/menubar"
export * from "../components/ui/native-select"
export * from "../components/ui/navigation-menu"
export * from "../components/ui/pagination"
export * from "../components/ui/popover"
export * from "../components/ui/progress"
export * from "../components/ui/radio-group"
export * from "../components/ui/resizable"
export * from "../components/ui/scroll-area"
export * from "../components/ui/select"
export * from "../components/ui/separator"
export * from "../components/ui/sheet"
export * from "../components/ui/sidebar"
export * from "../components/ui/skeleton"
export * from "../components/ui/slider"
export * from "../components/ui/sonner"
export * from "../components/ui/spinner"
export * from "../components/ui/switch"
export * from "../components/ui/table"
export * from "../components/ui/tabs"
export * from "../components/ui/textarea"
export * from "../components/ui/toggle-group"
export * from "../components/ui/toggle"
export * from "../components/ui/tooltip"

// Компоненты MGC
export * from "../components/mgc/action-buttons"
export * from "../components/mgc/chart-card"
export * from "../components/mgc/chart-kit"
export * from "../components/mgc/chart-legend"
export * from "../components/mgc/data-table"
export * from "../components/mgc/date-picker"
export * from "../components/mgc/disclosure"
export * from "../components/mgc/dnd"
export * from "../components/mgc/ok-nok"
export * from "../components/mgc/stat-card"
export * from "../components/mgc/status-badge"
export * from "../components/mgc/tag-input"

// Каркас платформы
export * from "../components/platform/assets"
export * from "../components/platform/cross-nav"
export * from "../components/platform/module-context"
export * from "../components/platform/modules"
export * from "../components/platform/platform-header"
export * from "../components/platform/platform-sidebar"
export * from "../components/platform/version-badge"

// Мобильные
export * from "../components/mobile/mobile"

// Бренд
export * from "../components/brand/logo"
export * from "../components/brand/slash"

// Утилиты
export { useIsMobile } from "../hooks/use-mobile"
export { ThemeProvider, useTheme } from "../components/theme-provider"
export { cn } from "cn"

// Та же копия, что внутри кита: вторая копия sonner уведомления не покажет
export { toast } from "sonner"
export type { ColumnDef } from "@tanstack/react-table"
