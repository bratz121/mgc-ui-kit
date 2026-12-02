import * as React from "react"
import { cn } from "cn"

import { LOGOS, type LogoVariant } from "./logo-data"

/*
 * Логотип MGC GROUP. Векторы извлечены из брендбука (стр. 2–5).
 * Цвет наследуется от currentColor: задавайте его через text-* утилиты
 * (text-foreground, text-brand, text-white). Спецификация: docs/03-components.md, раздел Logo.
 */
function Logo({
  variant = "horizontal",
  className,
  ...props
}: React.ComponentProps<"svg"> & { variant?: LogoVariant }) {
  const logo = LOGOS[variant]
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={logo.viewBox}
      fill="currentColor"
      role="img"
      aria-label="MGC GROUP"
      data-slot="logo"
      className={cn("h-6 w-auto shrink-0", className)}
      {...props}
    >
      {logo.paths.map((p, i) => (
        <path key={i} d={p.d} fillRule={p.evenOdd ? "evenodd" : "nonzero"} />
      ))}
    </svg>
  )
}

export { Logo, type LogoVariant }
