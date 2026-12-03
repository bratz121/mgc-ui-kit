import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Склейка классов Tailwind (как `cn` в React-ките).
 * Пакет `cn` здесь не подходит: scripts/isolate.mjs ищет в сборке `twMerge(clsx(…))` и подменяет
 * его на tailwind-merge с приставкой `mgc:` — для @mgc/ui-vue/isolated и @mgc/ui-vue2.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
