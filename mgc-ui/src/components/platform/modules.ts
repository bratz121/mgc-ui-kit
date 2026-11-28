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
  /** Точный цвет логотипа (--module-mark). */
  accent: string
  /** Белый логотип модуля — только на тёмном фоне. */
  logo?: string
  icon?: string
  iconDark?: string
  /** Смежные модули — куда чаще всего переходят из этого (навигация «в соседние приложения»). */
  related?: PlatformModuleKey[]
}

export const PLATFORM_MODULES: Record<PlatformModuleKey, PlatformModule> = {
  platform: { key: "platform", name: "Производственный контур", accent: "#ec0000", logo: logoPlatform },
  andon: { key: "andon", name: "Простои и дефекты", accent: "#9ab98c", logo: logoAndon, icon: andon, iconDark: andonDark, related: ["maintenance", "plantReport", "qrci"] },
  maintenance: { key: "maintenance", name: "Техобслуживание", accent: "#5b77aa", logo: logoMaintenance, icon: maintenance, iconDark: maintenanceDark, related: ["andon", "planning", "docs"] },
  plantReport: { key: "plantReport", name: "Производственный отчёт", accent: "#92915d", logo: logoPlantReport, icon: plantReport, iconDark: plantReportDark, related: ["andon", "planning", "qrci"] },
  qrci: { key: "qrci", name: "Постоянные улучшения", accent: "#d9c791", logo: logoQrci, icon: qrci, iconDark: qrciDark, related: ["andon", "claims", "projects"] },
  change: { key: "change", name: "Управление изменениями", accent: "#c19478", logo: logoChange, icon: change, iconDark: changeDark, related: ["drawings", "docs", "projects"] },
  audits: { key: "audits", name: "Аудиты", accent: "#d5cabb", logo: logoAudits, icon: audits, iconDark: auditsDark, related: ["qrci", "docs"] },
  planning: { key: "planning", name: "Оперативное планирование", accent: "#d9c791", logo: logoPlanning, icon: planningTile, iconDark: planningTileDark, related: ["plantReport", "maintenance"] },
  projects: { key: "projects", name: "Развитие проектов", accent: "#d9c791", logo: logoProjects, related: ["change", "quotation"] },
  claims: { key: "claims", name: "Рекламации", accent: "#c19478", logo: logoClaims, related: ["qrci", "andon", "quotation"] },
  quotation: { key: "quotation", name: "Запрос на квотацию", accent: "#c19478", logo: logoQuotation, related: ["projects", "drawings"] },
  docs: { key: "docs", name: "Управление документацией", accent: "#b3814c", logo: logoDocs, icon: docsTile, iconDark: docsTileDark, related: ["drawings", "change", "audits"] },
  drawings: { key: "drawings", name: "Управление чертежами", accent: "#7c6e6c", logo: logoDrawings, related: ["docs", "change"] },
  infoboards: { key: "infoboards", name: "Информационные доски", accent: "#aa9a9a", logo: logoInfoboards, related: ["plantReport", "andon"] },
  uiKit: { key: "uiKit", name: "UI-кит MGC", accent: "#ec0000", icon: uiKit, iconDark: uiKitDark },
}

/** Модули с логотипами — порядок для витрины акцентов. */
export const MODULES_WITH_ACCENT: PlatformModuleKey[] = [
  "platform", "andon", "maintenance", "plantReport", "qrci", "change", "audits",
  "planning", "projects", "claims", "quotation", "docs", "drawings", "infoboards",
]
