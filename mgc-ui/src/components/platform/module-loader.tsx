/*
 * Фирменный лоадер модуля. Образец — JssGlobalLoader из «Управления изменениями» (change-management).
 * Логотип модуля «раздвигается» слева направо — сначала «ПК», затем название — вместе с прогрессом загрузки.
 * Без progress (неизвестно, сколько осталось) логотип раздвигается по кругу, полоса бежит.
 * Вид как в образце: светлое стекло, чёрный логотип на светлой сцене, пятна и полоса «цвет модуля → сланец».
 * В тёмной теме — графитовая сцена с белым логотипом (в образце — logoTheme="light"). У платформы полоса графитовая, не красная.
 * При «уменьшении движения» в ОС логотип показан целиком, без анимации.
 * Спецификация: docs/04-patterns.md → «Лоадер».
 */
import * as React from "react"

import { cn } from "@/lib/utils"
import { PLATFORM_MODULES, type PlatformModuleKey } from "./modules"

export type ModuleLoaderProps = {
  /** Модуль: логотип и цвет. */
  moduleKey: PlatformModuleKey
  /** Что происходит: «Загрузка заявок…». */
  title?: string
  /** Пояснение под заголовком. */
  subtitle?: string
  /** 0–100. Без значения — неопределённая загрузка. */
  progress?: number
  /** По умолчанию — поверх всего экрана (fixed). Для встраивания в блок передайте className с absolute. */
  className?: string
}

/** «Уменьшить движение» в настройках ОС. */
function useReducedMotion() {
  const query = "(prefers-reduced-motion: reduce)"
  return React.useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query)
      media.addEventListener("change", notify)
      return () => media.removeEventListener("change", notify)
    },
    () => window.matchMedia(query).matches,
    () => false
  )
}

export function ModuleLoader({ moduleKey, title = "Загрузка…", subtitle, progress, className }: ModuleLoaderProps) {
  const id = React.useId()
  const module = PLATFORM_MODULES[moduleKey]
  const logo = module.logo ?? PLATFORM_MODULES.platform.logo
  const logoInk = module.logoInk ?? PLATFORM_MODULES.platform.logoInk
  const known = typeof progress === "number" && Number.isFinite(progress)
  const value = known ? Math.min(100, Math.max(0, Math.round(progress))) : undefined
  const reducedMotion = useReducedMotion()
  // при «уменьшении движения» логотип целиком и без анимации
  const reveal = reducedMotion ? 1 : value === undefined ? undefined : value / 100
  // у платформы цвет модуля — фирменный красный: полоса графитовая, чтобы не читалась как авария
  const fill = moduleKey === "platform"
    ? "bg-module-accent"
    : "bg-linear-to-r from-module-mark from-0% via-[color-mix(in_oklch,var(--module-mark)_82%,white)] via-38% to-[var(--mgc-slate)] to-100%"
  const glow = "shadow-[0_0_24px_color-mix(in_oklch,var(--module-mark)_28%,transparent)]"

  return (
    <div
      data-module={moduleKey}
      data-slot="module-loader"
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-labelledby={`${id}-title`}
      className={cn("fixed inset-0 z-[100] flex items-center justify-center overflow-hidden p-4 md:p-6", className)}
    >
      {/* размытие страницы: светлая дымка и два слабых пятна по углам, как в образце */}
      <div
        aria-hidden
        className="absolute inset-0 bg-white/15 backdrop-blur-[30px] backdrop-saturate-[1.2] [background-image:radial-gradient(circle_at_top_left,color-mix(in_oklch,var(--module-mark)_10%,transparent),transparent_36%),radial-gradient(circle_at_bottom_right,color-mix(in_oklch,var(--mgc-slate)_8%,transparent),transparent_32%)] dark:bg-black/30"
      />

      <div className="relative w-full max-w-[47.5rem] overflow-hidden rounded-[10px] border border-white/35 bg-white/20 p-[22px] shadow-[0_28px_80px_oklch(0.2_0.02_250/0.12),inset_0_1px_0_oklch(1_0_0/0.4)] md:p-8 dark:border-white/10 dark:bg-black/25">
        {/* пятна: цвет модуля справа сверху, сланец слева снизу */}
        <div aria-hidden className="absolute -top-[18px] right-16 size-[180px] rounded-full bg-[color-mix(in_oklch,var(--module-mark)_20%,transparent)] opacity-80 blur-[18px]" />
        <div aria-hidden className="absolute -bottom-[46px] left-6 size-[220px] rounded-full bg-[color-mix(in_oklch,var(--mgc-slate)_15%,transparent)] opacity-80 blur-[18px]" />

        <div className="relative flex flex-col gap-6">
          <div className="flex min-h-22 items-center justify-center overflow-hidden rounded-[10px] border border-white/30 bg-white/30 px-4 py-3 shadow-[inset_0_1px_0_oklch(1_0_0/0.34)] md:min-h-28 dark:border-white/10 dark:bg-[oklch(0.3_0_0/0.9)] dark:shadow-none">
            <div
              className={cn("max-w-full", reveal === undefined && "animate-logo-reveal")}
              style={reveal === undefined ? undefined : {
                clipPath: `inset(0 ${((1 - reveal) * 100).toFixed(1)}% 0 0)`,
                opacity: 0.35 + reveal * 0.65,
                transform: `translateX(${((1 - reveal) * -18).toFixed(1)}px)`,
                transition: "clip-path 160ms linear, opacity 160ms linear, transform 160ms linear",
              }}
            >
              {/* логотипы — PNG малого размера: не растягиваем, крупные только ужимаем */}
              {logoInk && <img src={logoInk} alt={module.name} className="block h-auto w-auto max-w-[min(100%,22.5rem)] object-contain dark:hidden" />}
              {logo && <img src={logo} alt={module.name} className="hidden h-auto w-auto max-w-[min(100%,22.5rem)] object-contain dark:block" />}
            </div>
          </div>

          <div className="flex flex-col items-center gap-2 text-center">
            <p id={`${id}-title`} className="text-[1.05rem] font-bold tracking-[0.02em] md:text-[1.3rem]">{title}</p>
            {subtitle && <p className="max-w-[34rem] text-[0.88rem] leading-[1.45] text-pretty text-foreground/75 md:text-[0.95rem]">{subtitle}</p>}
          </div>

          <div className="flex flex-col gap-2.5">
            <div
              role="progressbar"
              aria-label={title}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={value}
              className="relative h-2.5 overflow-hidden rounded-full border border-white/20 bg-foreground/10"
            >
              {value === undefined ? (
                <div className={cn("absolute inset-y-0 left-0 w-2/5 animate-progress-indeterminate rounded-full", fill, glow)} />
              ) : (
                <div className={cn("h-full rounded-full transition-[width] duration-300 ease-out", fill, glow)} style={{ width: `${value}%` }} />
              )}
            </div>
            {value !== undefined && (
              <span aria-hidden className="text-[0.82rem] font-bold tracking-[0.08em] text-foreground/65 uppercase tabular-nums">{value}%</span>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
