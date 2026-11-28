import { cn } from "cn"

/*
 * «Слеш» — фирменный мотив логотипов платформы (наклонная плашка цвета модуля).
 * В интерфейсе: метка заголовка страницы, полоса активного пункта меню.
 * Цвет — акцент текущего модуля (--module-strong), поэтому в каждом модуле свой.
 * Декоративный: смысл всегда несёт текст рядом (aria-hidden).
 */
export function BrandSlash({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 10 16"
      className={cn("inline-block h-[0.8em] w-auto shrink-0 text-module-strong", className)}
    >
      <path d="M5 0h5L5 16H0z" fill="currentColor" />
    </svg>
  )
}
