/*
 * Блокировка блока на время загрузки: карточка или таблица под полупрозрачным слоем со спиннером.
 * Образец — LoadingOverlay (Mantine), BlockUI (PrimeVue), v-loading (Element Plus).
 * Пока loading, содержимое недоступно (inert): не нажать и не попасть фокусом. Для экрана целиком — ModuleLoader.
 * Спецификация: docs/03-components.md → LoadingOverlay.
 */
import * as React from "react"
import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

import { loadingOverlay } from "@/recipes/loading-overlay"

export type LoadingOverlayProps = {
  loading: boolean
  /** Что происходит: «Сохраняем…». Читается скринридером. */
  label?: string
  children: React.ReactNode
  className?: string
}

export function LoadingOverlay({ loading, label = "Загрузка…", children, className }: LoadingOverlayProps) {
  return (
    <div data-slot="loading-overlay" aria-busy={loading} className={cn("relative", className)}>
      <div inert={loading} className={cn("transition-opacity", loading && "opacity-60")}>{children}</div>
      {loading && (
        <div role="status" className={loadingOverlay.root}>
          <Loader2Icon aria-hidden className={loadingOverlay.spinner} />
          <span className="text-sm font-medium">{label}</span>
        </div>
      )}
    </div>
  )
}
