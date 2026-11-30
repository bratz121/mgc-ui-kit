/*
 * @mgc/ui-vue — UI-кит MGC GROUP для Vue 3 (shadcn-vue на Reka UI + Tailwind v4).
 * Токены и тема — из @mgc/ui (theme.css / styles.css), в этом пакете своих значений цветов нет.
 * Спецификация: mgc-ui/docs/09-vue.md.
 */

/* Каркас платформы */
export { default as PlatformSidebar } from "./platform/PlatformSidebar.vue"
export type { PlatformPage } from "./platform/types"
export { default as PlatformHeader } from "./platform/PlatformHeader.vue"
export { default as ModuleSwitcher } from "./platform/ModuleSwitcher.vue"
export { default as ModuleTile } from "./platform/ModuleTile.vue"
export { ModuleProvider, useModule } from "./platform/module-provider"
export { MODULES_WITH_ACCENT, PLATFORM_MODULES, type PlatformModule, type PlatformModuleKey } from "./platform/modules"
export { SidebarProvider, Sidebar, SidebarInset, useSidebar, type SidebarContext } from "./components/sidebar"
export { default as ModuleLink } from "./platform/ModuleLink.vue"
export { default as RelatedRecords } from "./platform/RelatedRecords.vue"
export { default as BackLink } from "./platform/BackLink.vue"
export { default as RecordPager } from "./platform/RecordPager.vue"

/* Компоненты */
export { default as Button } from "./components/button/Button.vue"
export { buttonVariants, type ButtonVariants } from "./components/button/variants"
export { default as Badge } from "./components/badge/Badge.vue"
export { badgeVariants, type BadgeVariants } from "./components/badge/variants"
export { default as StatusBadge } from "./components/badge/StatusBadge.vue"
export { STATUS, STATUS_LIST, type Status } from "./components/badge/status"
export * from "./components/card"
export { default as Input } from "./components/input/Input.vue"
export { default as Checkbox } from "./components/checkbox/Checkbox.vue"
export * from "./components/select"
export * from "./components/dialog"
export * from "./components/dropdown-menu"
export * from "./components/popover"
export * from "./components/tooltip"
export * from "./components/table"
export { Separator, Skeleton } from "./components/misc"
export * from "./components/form"
export * from "./components/toggle"
export * from "./components/tabs"
export * from "./components/overlay"
export * from "./components/context-menu"
export * from "./components/command"
export { default as Combobox } from "./components/combobox/Combobox.vue"
export type { ComboboxOption } from "./components/combobox/types"
export * from "./components/display"
export { default as DataTable } from "./components/data-table/DataTable.vue"
export { default as DataTableColumnHeader } from "./components/data-table/DataTableColumnHeader.vue"
export { selectColumn, sortableHeader, type Density, type FacetFilter } from "./components/data-table/columns"

/* Компоненты MGC */
export { default as StatCard } from "./mgc/StatCard.vue"
export { default as OkNok } from "./mgc/OkNok.vue"
export { default as TagInput } from "./mgc/TagInput.vue"
export { default as AsyncButton } from "./mgc/AsyncButton.vue"
export { default as HoldButton } from "./mgc/HoldButton.vue"
export { default as Calendar } from "./mgc/Calendar.vue"
export { default as DatePicker } from "./mgc/DatePicker.vue"
export { default as DateRangePicker } from "./mgc/DateRangePicker.vue"
export { default as ShowMoreList } from "./mgc/ShowMoreList.vue"
export { default as ExpandableText } from "./mgc/ExpandableText.vue"
export { default as Toaster } from "./mgc/Toaster.vue"
export { toast } from "vue-sonner"
export { formatDate, formatRange, parseDate, rangePresets, type DateRange } from "./mgc/date"

/* Утилиты */
export { cn } from "./lib/utils"
export { useIsMobile } from "./lib/use-mobile"
