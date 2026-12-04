import { cn } from "cn"

import { slash } from "@/recipes/slash"

/*
 * «Слеш» — фирменный мотив логотипов платформы (наклонная плашка).
 * В интерфейсе: метка заголовка страницы, полоса активного пункта меню.
 * Цвет нейтральный: это знак бренда в заголовках, а не «где я». Цвет модуля — у логотипа, маркера и активного раздела меню.
 * Декоративный: смысл всегда несёт текст рядом (aria-hidden).
 */
export function BrandSlash({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 10 16"
      className={cn(slash.root, className)}
    >
      <path d="M5 0h5L5 16H0z" fill="currentColor" />
    </svg>
  )
}
