/*
 * Модули платформы, названия, цвета логотипов, плитки меню и логотипы (data-URI) —
 * те же данные, что в React-ките: src/components/platform/modules.ts и assets.ts.
 * Не копируются: при сборке пакета Vite берёт их прямо из исходников кита.
 */
export { MODULES_WITH_ACCENT, PLATFORM_MODULES, type PlatformModule, type PlatformModuleKey } from "@kit/components/platform/modules"
export { logoPkMarkDark, logoPkMarkWhite } from "@kit/components/platform/assets"
