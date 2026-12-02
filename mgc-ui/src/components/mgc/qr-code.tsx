/*
 * QR-код без зависимостей: этикетки и паспорта оборудования, ссылка на заявку. Образец — QRCode (Ant Design), qr-code (Chakra).
 * Кодировщик — qr-encode.ts (общий с Vue): ISO/IEC 18004, UTF-8, коррекция L/M/Q/H, версии 1–40.
 * Код всегда чёрный на белом с полем 4 модуля — так его читает любой сканер, и в тёмной теме тоже.
 * Спецификация: docs/03-components.md → QrCode.
 */
import * as React from "react"

import { cn } from "@/lib/utils"
import { encodeQr, type QrErrorLevel } from "./qr-encode"

export { encodeQr, type QrErrorLevel }

export type QrCodeProps = {
  /** Что зашифровать: ссылка, инвентарный номер, «ПР-114». */
  value: string
  /** Сторона в пикселях вместе с белым полем. */
  size?: number
  /** Запас на повреждение этикетки: L 7%, M 15%, Q 25%, H 30%. */
  errorLevel?: QrErrorLevel
  /** Подпись под кодом: номер оборудования. */
  caption?: React.ReactNode
  /** Доступное имя; по умолчанию — «QR-код: …». */
  "aria-label"?: string
  className?: string
}

export function QrCode({ value, size = 160, errorLevel = "M", caption, className, ...props }: QrCodeProps) {
  const matrix = React.useMemo(() => encodeQr(value, errorLevel), [value, errorLevel])
  const quiet = 4
  const n = matrix.length + quiet * 2
  const path = React.useMemo(() => {
    let d = ""
    matrix.forEach((row, y) => row.forEach((dark, x) => { if (dark) d += `M${x + quiet} ${y + quiet}h1v1h-1z` }))
    return d
  }, [matrix])
  if (!matrix.length) {
    return <p role="alert" className="text-sm text-warning">Текст слишком длинный для QR-кода: сократите его или передайте ссылку.</p>
  }
  return (
    <figure data-slot="qr-code" className={cn("inline-flex flex-col items-center gap-2", className)}>
      <svg
        role="img"
        aria-label={props["aria-label"] ?? `QR-код: ${value}`}
        width={size}
        height={size}
        viewBox={`0 0 ${n} ${n}`}
        shapeRendering="crispEdges"
        className="rounded-md bg-white"
      >
        <path d={path} className="fill-black" />
      </svg>
      {caption && <figcaption className="text-center font-mono text-sm tabular-nums">{caption}</figcaption>}
    </figure>
  )
}
