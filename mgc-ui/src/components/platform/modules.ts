/*
 * Модули платформы «Производственный контур».
 * Плитки меню — из pc_ui_kit (vendor/icons), те же, что в текущих Vue-проектах.
 * Логотипы и акценты — promo/logos_pk.zip (белый логотип + цветной «слеш» модуля).
 * Акцентные токены модуля — src/styles/modules.css, атрибут data-module.
 */
import {
  sidebar0 as andon,
  sidebarDark0 as andonDark,
  sidebar1 as maintenance,
  sidebarDark1 as maintenanceDark,
  sidebar2 as docsTile,
  sidebarDark2 as docsTileDark,
  sidebar3 as qrci,
  sidebarDark3 as qrciDark,
  sidebar4 as plantReport,
  sidebarDark4 as plantReportDark,
  sidebar5 as change,
  sidebarDark5 as changeDark,
  sidebar6 as planningTile,
  sidebarDark6 as planningTileDark,
  sidebar7 as uiKit,
  sidebarDark7 as uiKitDark,
  sidebarTools as audits,
  sidebarDarkTools as auditsDark,
  logoAndon,
  logoAudits,
  logoChange,
  logoClaims,
  logoDocs,
  logoDrawings,
  logoInfoboards,
  logoMaintenance,
  logoPlanning,
  logoPlantReport,
  logoPlatform,
  logoProjects,
  logoQrci,
  logoQuotation,
  logoAndonInk,
  logoAuditsInk,
  logoChangeInk,
  logoClaimsInk,
  logoDocsInk,
  logoDrawingsInk,
  logoInfoboardsInk,
  logoMaintenanceInk,
  logoPlanningInk,
  logoPlantReportInk,
  logoPlatformInk,
  logoProjectsInk,
  logoQrciInk,
  logoQuotationInk,
} from "./assets"

export type PlatformModuleKey =
  | "platform"
  | "andon"
  | "maintenance"
  | "plantReport"
  | "qrci"
  | "change"
  | "audits"
  | "planning"
  | "projects"
  | "claims"
  | "quotation"
  | "docs"
  | "drawings"
  | "infoboards"
  | "uiKit"

export type PlatformModule = {
  key: PlatformModuleKey
  name: string
  /** Короткое название — подпись под плиткой в свёрнутом меню (до 10 букв). */
  short: string
  /** Точный цвет логотипа (--module-mark). */
  accent: string
  /** Белый логотип модуля — только на тёмном фоне. */
  logo?: string
  /** Чёрный логотип с цветным «слешем» — на светлом фоне (окно загрузки). */
  logoInk?: string
  icon?: string
  iconDark?: string
  /** Смежные модули — куда чаще всего переходят из этого (навигация «в соседние приложения»). */
  related?: PlatformModuleKey[]
}

export const PLATFORM_MODULES: Record<PlatformModuleKey, PlatformModule> = {
  platform: { key: "platform", name: "Производственный контур", short: "Контур", accent: "#ec0000", logo: logoPlatform, logoInk: logoPlatformInk },
  andon: { key: "andon", name: "Простои и дефекты", short: "Андон", accent: "#9ab98c", logo: logoAndon, logoInk: logoAndonInk, icon: andon, iconDark: andonDark, related: ["maintenance", "plantReport", "qrci"] },
  maintenance: { key: "maintenance", name: "Техобслуживание", short: "ТОиР", accent: "#5b77aa", logo: logoMaintenance, logoInk: logoMaintenanceInk, icon: maintenance, iconDark: maintenanceDark, related: ["andon", "planning", "docs"] },
  plantReport: { key: "plantReport", name: "Производственный отчёт", short: "Отчёт", accent: "#92915d", logo: logoPlantReport, logoInk: logoPlantReportInk, icon: plantReport, iconDark: plantReportDark, related: ["andon", "planning", "qrci"] },
  qrci: { key: "qrci", name: "Постоянные улучшения", short: "QRCI", accent: "#d9c791", logo: logoQrci, logoInk: logoQrciInk, icon: qrci, iconDark: qrciDark, related: ["andon", "claims", "projects"] },
  change: { key: "change", name: "Управление изменениями", short: "Изменения", accent: "#c19478", logo: logoChange, logoInk: logoChangeInk, icon: change, iconDark: changeDark, related: ["drawings", "docs", "projects"] },
  audits: { key: "audits", name: "Аудиты", short: "Аудиты", accent: "#d5cabb", logo: logoAudits, logoInk: logoAuditsInk, icon: audits, iconDark: auditsDark, related: ["qrci", "docs"] },
  planning: { key: "planning", name: "Оперативное планирование", short: "План", accent: "#d9c791", logo: logoPlanning, logoInk: logoPlanningInk, icon: planningTile, iconDark: planningTileDark, related: ["plantReport", "maintenance"] },
  projects: { key: "projects", name: "Развитие проектов", short: "Проекты", accent: "#d9c791", logo: logoProjects, logoInk: logoProjectsInk, related: ["change", "quotation"] },
  claims: { key: "claims", name: "Рекламации", short: "Рекламации", accent: "#c19478", logo: logoClaims, logoInk: logoClaimsInk, related: ["qrci", "andon", "quotation"] },
  quotation: { key: "quotation", name: "Запрос на квотацию", short: "Квотация", accent: "#c19478", logo: logoQuotation, logoInk: logoQuotationInk, related: ["projects", "drawings"] },
  docs: { key: "docs", name: "Управление документацией", short: "Документы", accent: "#b3814c", logo: logoDocs, logoInk: logoDocsInk, icon: docsTile, iconDark: docsTileDark, related: ["drawings", "change", "audits"] },
  drawings: { key: "drawings", name: "Управление чертежами", short: "Чертежи", accent: "#7c6e6c", logo: logoDrawings, logoInk: logoDrawingsInk, related: ["docs", "change"] },
  infoboards: { key: "infoboards", name: "Информационные доски", short: "Доски", accent: "#aa9a9a", logo: logoInfoboards, logoInk: logoInfoboardsInk, related: ["plantReport", "andon"] },
  uiKit: { key: "uiKit", name: "UI-кит MGC", short: "UI-кит", accent: "#ec0000", icon: uiKit, iconDark: uiKitDark },
}

/** Модули с логотипами — порядок для витрины акцентов. */
export const MODULES_WITH_ACCENT: PlatformModuleKey[] = [
  "platform", "andon", "maintenance", "plantReport", "qrci", "change", "audits",
  "planning", "projects", "claims", "quotation", "docs", "drawings", "infoboards",
]
