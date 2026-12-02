/*
 * QR-код без зависимостей: этикетки и паспорта оборудования, ссылка на заявку. Образец — QRCode (Ant Design), qr-code (Chakra).
 * Кодировщик — по ISO/IEC 18004: байтовый режим (UTF-8, кириллица работает), коррекция Рида–Соломона L/M/Q/H, версии 1–40.
 * Код всегда чёрный на белом с полем 4 модуля — так его читает любой сканер, и в тёмной теме тоже.
 * Спецификация: docs/03-components.md → QrCode.
 */
import * as React from "react"

import { cn } from "@/lib/utils"

export type QrErrorLevel = "L" | "M" | "Q" | "H"

/* ── Таблицы стандарта: [уровень L,M,Q,H][версия 1–40] ── */
const ECC_PER_BLOCK = [
  [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
  [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
  [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
]
const ECC_BLOCKS = [
  [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
  [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
  [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
  [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81],
]
const LEVEL = { L: 0, M: 1, Q: 2, H: 3 } as const
const FORMAT_BITS = { L: 1, M: 0, Q: 3, H: 2 } as const

const bit = (x: number, i: number) => ((x >>> i) & 1) !== 0

function rawDataModules(ver: number) {
  let result = (16 * ver + 128) * ver + 64
  if (ver >= 2) {
    const align = Math.floor(ver / 7) + 2
    result -= (25 * align - 10) * align - 55
    if (ver >= 7) result -= 36
  }
  return result
}
const dataCodewords = (ver: number, level: number) =>
  Math.floor(rawDataModules(ver) / 8) - ECC_PER_BLOCK[level][ver] * ECC_BLOCKS[level][ver]

/* ── Рида–Соломона над GF(2^8), многочлен 0x11D ── */
function gfMul(x: number, y: number) {
  let z = 0
  for (let i = 7; i >= 0; i--) {
    z = (z << 1) ^ ((z >>> 7) * 0x11d)
    z ^= ((y >>> i) & 1) * x
  }
  return z
}
function rsDivisor(degree: number) {
  const result = new Array<number>(degree).fill(0)
  result[degree - 1] = 1
  let root = 1
  for (let i = 0; i < degree; i++) {
    for (let j = 0; j < degree; j++) {
      result[j] = gfMul(result[j], root)
      if (j + 1 < degree) result[j] ^= result[j + 1]
    }
    root = gfMul(root, 0x02)
  }
  return result
}
function rsRemainder(data: number[], divisor: number[]) {
  const result = new Array<number>(divisor.length).fill(0)
  for (const b of data) {
    const factor = b ^ (result.shift() as number)
    result.push(0)
    divisor.forEach((coef, i) => { result[i] ^= gfMul(coef, factor) })
  }
  return result
}

/** Матрица QR-кода: true — тёмный модуль. Пустой массив, если текст не помещается даже в версию 40. */
export function encodeQr(text: string, errorLevel: QrErrorLevel = "M"): boolean[][] {
  const bytes = Array.from(new TextEncoder().encode(text))
  const level = LEVEL[errorLevel]
  let ver = 1
  for (; ver <= 40; ver++) {
    const countBits = ver < 10 ? 8 : 16
    if (4 + countBits + bytes.length * 8 <= dataCodewords(ver, level) * 8) break
  }
  if (ver > 40) return []

  // данные: режим «байты», длина, байты, терминатор, выравнивание, заполнители 0xEC 0x11
  const bits: number[] = []
  const put = (val: number, len: number) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1) }
  put(0b0100, 4)
  put(bytes.length, ver < 10 ? 8 : 16)
  bytes.forEach((b) => put(b, 8))
  const capacity = dataCodewords(ver, level) * 8
  put(0, Math.min(4, capacity - bits.length))
  put(0, (8 - (bits.length % 8)) % 8)
  for (let pad = 0xec; bits.length < capacity; pad ^= 0xec ^ 0x11) put(pad, 8)
  const data: number[] = []
  for (let i = 0; i < bits.length; i += 8) data.push(bits.slice(i, i + 8).reduce((acc, b) => (acc << 1) | b, 0))

  // коррекция ошибок по блокам и чередование
  const numBlocks = ECC_BLOCKS[level][ver]
  const eccLen = ECC_PER_BLOCK[level][ver]
  const raw = Math.floor(rawDataModules(ver) / 8)
  const numShort = numBlocks - (raw % numBlocks)
  const shortLen = Math.floor(raw / numBlocks)
  const divisor = rsDivisor(eccLen)
  const blocks: number[][] = []
  for (let i = 0, k = 0; i < numBlocks; i++) {
    const dat = data.slice(k, k + shortLen - eccLen + (i < numShort ? 0 : 1))
    k += dat.length
    const ecc = rsRemainder(dat, divisor)
    if (i < numShort) dat.push(0)
    blocks.push(dat.concat(ecc))
  }
  const codewords: number[] = []
  for (let i = 0; i < blocks[0].length; i++) {
    blocks.forEach((block, j) => { if (i !== shortLen - eccLen || j >= numShort) codewords.push(block[i]) })
  }

  // матрица: служебные узоры
  const size = ver * 4 + 17
  const modules = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))
  const fixed = Array.from({ length: size }, () => new Array<boolean>(size).fill(false))
  const set = (x: number, y: number, dark: boolean) => { modules[y][x] = dark; fixed[y][x] = true }
  for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0) }
  const finder = (cx: number, cy: number) => {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const x = cx + dx, y = cy + dy
      const dist = Math.max(Math.abs(dx), Math.abs(dy))
      if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, dist !== 2 && dist !== 4)
    }
  }
  finder(3, 3); finder(size - 4, 3); finder(3, size - 4)
  if (ver > 1) {
    const numAlign = Math.floor(ver / 7) + 2
    const step = ver === 32 ? 26 : Math.ceil((ver * 4 + 4) / (numAlign * 2 - 2)) * 2
    const pos = [6]
    for (let p = size - 7; pos.length < numAlign; p -= step) pos.splice(1, 0, p)
    pos.forEach((y, i) => pos.forEach((x, j) => {
      if ((i === 0 && j === 0) || (i === 0 && j === numAlign - 1) || (i === numAlign - 1 && j === 0)) return
      for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1)
    }))
  }
  const drawFormat = (mask: number) => {
    const value = (FORMAT_BITS[errorLevel] << 3) | mask
    let rem = value
    for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537)
    const f = ((value << 10) | rem) ^ 0x5412
    for (let i = 0; i <= 5; i++) set(8, i, bit(f, i))
    set(8, 7, bit(f, 6)); set(8, 8, bit(f, 7)); set(7, 8, bit(f, 8))
    for (let i = 9; i < 15; i++) set(14 - i, 8, bit(f, i))
    for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(f, i))
    for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(f, i))
    set(8, size - 8, true)
  }
  drawFormat(0)
  if (ver >= 7) {
    let rem = ver
    for (let i = 0; i < 12; i++) rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25)
    const v = (ver << 12) | rem
    for (let i = 0; i < 18; i++) {
      const a = size - 11 + (i % 3), b = Math.floor(i / 3)
      set(a, b, bit(v, i)); set(b, a, bit(v, i))
    }
  }

  // данные змейкой снизу вверх парами столбцов
  let i = 0
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5
    for (let vert = 0; vert < size; vert++) for (let j = 0; j < 2; j++) {
      const x = right - j
      const y = ((right + 1) & 2) === 0 ? size - 1 - vert : vert
      if (!fixed[y][x] && i < codewords.length * 8) { modules[y][x] = bit(codewords[i >>> 3], 7 - (i & 7)); i++ }
    }
  }

  // маска с наименьшим штрафом
  const MASKS = [
    (x: number, y: number) => (x + y) % 2 === 0,
    (_x: number, y: number) => y % 2 === 0,
    (x: number) => x % 3 === 0,
    (x: number, y: number) => (x + y) % 3 === 0,
    (x: number, y: number) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
    (x: number, y: number) => ((x * y) % 2) + ((x * y) % 3) === 0,
    (x: number, y: number) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
    (x: number, y: number) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
  ]
  const applyMask = (m: number) => {
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!fixed[y][x] && MASKS[m](x, y)) modules[y][x] = !modules[y][x]
  }
  const penalty = () => {
    let score = 0, dark = 0
    for (let a = 0; a < size; a++) {
      let rowRun = 1, colRun = 1
      for (let b = 0; b < size; b++) {
        if (modules[a][b]) dark++
        if (b > 0) {
          if (modules[a][b] === modules[a][b - 1]) { rowRun++; if (rowRun === 5) score += 3; else if (rowRun > 5) score++ } else rowRun = 1
          if (modules[b][a] === modules[b - 1][a]) { colRun++; if (colRun === 5) score += 3; else if (colRun > 5) score++ } else colRun = 1
        }
        if (a > 0 && b > 0 && modules[a][b] === modules[a - 1][b] && modules[a][b] === modules[a][b - 1] && modules[a][b] === modules[a - 1][b - 1]) score += 3
      }
    }
    const total = size * size
    return score + Math.floor(Math.abs(dark * 20 - total * 10) / total) * 10
  }
  let best = 0, bestScore = Infinity
  for (let m = 0; m < 8; m++) {
    applyMask(m); drawFormat(m)
    const s = penalty()
    if (s < bestScore) { bestScore = s; best = m }
    applyMask(m)
  }
  applyMask(best); drawFormat(best)
  return modules
}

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
