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

/** Пользователь внизу меню: name — ФИО для показа (иначе логин), role — «Мастер участка», «Технолог». */
export type PlatformUser = { login: string; name?: string; role?: string; sessionRemaining?: string | null }

export type AppEnvironment = "production" | "test" | "development"

export type VersionInfo = {
  /** Версия из package.json без «v»: «2.4.1». Руками не пишется — подставляется при сборке. */
  version: string
  /** Название приложения — в окне и в тексте для поддержки. */
  appName?: string
  /** Среда. production — без метки. */
  environment?: AppEnvironment
  /** Дата сборки, ISO: new Date().toISOString() в момент сборки. */
  buildDate?: string
  /** Короткий хеш коммита. */
  commit?: string
  /** Ссылка на список изменений — «Что нового». */
  changelogUrl?: string
}
