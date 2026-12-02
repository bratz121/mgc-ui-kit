import { useId, useRef, useState, type PointerEvent } from "react"
import { ScanBarcodeIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

const digits = (value: string) => value.replace(/\D/g, "")

function displayMask(raw: string, mask: string) {
  let index = 0
  let output = ""
  for (const token of mask) {
    if (index >= raw.length) break
    output += token === "#" ? raw[index++] : token
  }
  return output
}

export function MaskedInput({ id, label, mask, value, onValueChange, disabled }: {
  id?: string
  label: string
  /** # — цифра; остальные знаки — недесятичные разделители. */
  mask: string
  value: string
  onValueChange: (digits: string) => void
  disabled?: boolean
}) {
  const uid = useId()
  const fieldId = id ?? uid
  const hintId = `${uid}-hint`
  const template = mask.replace(/\d/g, "")
  const limit = [...template].filter((token) => token === "#").length
  const raw = digits(value).slice(0, limit)
  const display = displayMask(raw, template)
  function sync(node: HTMLInputElement, next: string, digitsBefore: number) {
    const clean = digits(next).slice(0, limit)
    const result = displayMask(clean, template)
    let caret = 0
    let counted = 0
    while (caret < result.length && counted < digitsBefore) {
      if (/\d/.test(result[caret])) counted++
      caret++
    }
    node.value = result
    node.setSelectionRange(caret, caret)
    onValueChange(clean)
  }
  return (
    <div data-slot="masked-input" className="grid min-w-0 gap-1.5">
      <label htmlFor={fieldId} className="text-sm font-medium">{label}</label>
      <Input id={fieldId} inputMode="numeric" autoComplete="off" value={display} disabled={disabled || !limit} aria-describedby={hintId}
        onChange={(event) => {
          const input = event.currentTarget
          sync(input, input.value, digits(input.value.slice(0, input.selectionStart ?? input.value.length)).length)
        }}
        onKeyDown={(event) => {
          const field = event.currentTarget
          const caret = field.selectionStart ?? 0
          if (event.key !== "Backspace" || caret === 0 || field.selectionEnd !== caret || /\d/.test(display[caret - 1] ?? "")) return
          const at = digits(display.slice(0, caret)).length - 1
          if (at < 0) return
          event.preventDefault()
          sync(field, raw.slice(0, at) + raw.slice(at + 1), at)
        }} />
      <p id={hintId} className="text-xs text-muted-foreground">Формат: {template.replaceAll("#", "0")}. Введено цифр: {raw.length} из {limit}.</p>
    </div>
  )
}

export function BarcodeInput({ label = "Штрихкод", onScan, disabled }: { label?: string; onScan: (code: string) => void; disabled?: boolean }) {
  const [value, setValue] = useState("")
  const [error, setError] = useState("")
  const ref = useRef<HTMLInputElement>(null)
  const id = useId()
  const message = `${id}-hint`
  const submit = () => {
    const next = value.trim()
    if (disabled || !next) return
    if (!/^[\p{L}\p{N}._/-]{4,48}$/u.test(next)) {
      setError("Введите от 4 до 48 букв или цифр без пробелов. Допустимы знаки . _ / -")
      ref.current?.focus()
      return
    }
    onScan(next)
    setValue("")
    setError("")
    ref.current?.focus()
  }
  return (
    <div data-slot="barcode-input" className="grid min-w-0 gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      <div className="flex min-w-0 flex-wrap items-center gap-2 sm:flex-nowrap">
        <InputGroup className="min-w-36">
          <InputGroupAddon><ScanBarcodeIcon aria-hidden="true" /></InputGroupAddon>
          <InputGroupInput ref={ref} id={id} value={value} disabled={disabled} autoComplete="off" spellCheck={false}
            aria-describedby={message} aria-invalid={!!error || undefined}
            onChange={(event) => { setValue(event.currentTarget.value); setError("") }}
            onKeyDown={(event) => {
              if (event.key !== "Enter" || event.nativeEvent.isComposing || !value.trim()) return
              event.preventDefault()
              event.stopPropagation()
              submit()
            }} />
        </InputGroup>
        <Button type="button" variant="outline" disabled={disabled || !value.trim()} onClick={submit}>Принять код</Button>
      </div>
      <p id={message} className={cn("text-xs", error ? "text-warning" : "text-muted-foreground")} role={error ? "status" : undefined}>
        {error || "Введите код вручную или направьте сюда сканер с вводом клавиатурой. Для приёма нажмите Enter."}
      </p>
    </div>
  )
}

export type SignaturePoint = readonly [x: number, y: number]
export type SignatureValue = { strokes: readonly (readonly SignaturePoint[])[]; typed: string }

const W = 420
const H = 150

function pointerPoint(event: PointerEvent<SVGSVGElement>): SignaturePoint {
  const rect = event.currentTarget.getBoundingClientRect()
  return [
    Math.max(0, Math.min(W, (event.clientX - rect.left) * W / Math.max(1, rect.width))),
    Math.max(0, Math.min(H, (event.clientY - rect.top) * H / Math.max(1, rect.height))),
  ]
}

export function SignaturePad({ value, onValueChange, label = "Подпись", disabled }: {
  value: SignatureValue
  onValueChange: (value: SignatureValue) => void
  label?: string
  disabled?: boolean
}) {
  const [draft, setDraft] = useState<readonly SignaturePoint[]>([])
  const current = useRef<{ id: number; points: SignaturePoint[] } | null>(null)
  const id = useId()
  const strokes = draft.length ? [...value.strokes, draft] : value.strokes
  const finish = (event: PointerEvent<SVGSVGElement>, commit: boolean) => {
    const stroke = current.current
    if (!stroke || stroke.id !== event.pointerId) return
    current.current = null
    setDraft([])
    if (commit) onValueChange({ typed: "", strokes: [...value.strokes, stroke.points] })
  }
  return (
    <fieldset disabled={disabled} className="grid min-w-0 gap-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <svg data-slot="signature-surface" role="img" aria-label="Область рукописной подписи" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none"
        className="h-40 w-full touch-none rounded-xl border bg-muted/40 text-foreground"
        onPointerDown={(event) => {
          if (disabled || current.current || event.pointerType === "mouse" && event.button !== 0) return
          event.currentTarget.setPointerCapture(event.pointerId)
          const point = pointerPoint(event)
          current.current = { id: event.pointerId, points: [point] }
          setDraft([point])
        }}
        onPointerMove={(event) => {
          const stroke = current.current
          if (!stroke || stroke.id !== event.pointerId || stroke.points.length >= 4096) return
          stroke.points.push(pointerPoint(event))
          setDraft([...stroke.points])
        }}
        onPointerUp={(event) => finish(event, true)}
        onPointerCancel={(event) => finish(event, false)}
        onLostPointerCapture={(event) => finish(event, false)}>
        <line x1="16" y1="118" x2="404" y2="118" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="4 4" />
        {strokes.map((stroke, index) => stroke.length === 1
          ? <circle key={index} cx={stroke[0][0]} cy={stroke[0][1]} r="1.4" fill="currentColor" />
          : <polyline key={index} points={stroke.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ")} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="outline" disabled={disabled || !value.strokes.length}
          onClick={() => onValueChange({ ...value, strokes: value.strokes.slice(0, -1) })}>Убрать последний штрих</Button>
        <Button type="button" size="sm" variant="ghost" disabled={disabled || !(value.strokes.length || value.typed)}
          onClick={() => onValueChange({ strokes: [], typed: "" })}>Очистить подпись</Button>
      </div>
      <label htmlFor={id} className="text-sm font-medium">Или введите имя</label>
      <Input id={id} value={value.typed} disabled={disabled} autoComplete="off" maxLength={100}
        onChange={(event) => onValueChange({ typed: event.currentTarget.value, strokes: [] })} />
      <p role="status" className="text-xs text-muted-foreground">{value.typed.trim() ? "Текстовая подпись заполнена." : value.strokes.length ? `Штрихов: ${value.strokes.length}` : "Подпись пока пустая."}</p>
    </fieldset>
  )
}

export type ColorSwatch = { value: string; label: string }
const hexColor = /^#[0-9a-f]{6}$/i

export function ColorPicker({ value, onValueChange, swatches = [], label = "Цвет", disabled }: {
  value: string
  onValueChange: (hex: string) => void
  swatches?: readonly ColorSwatch[]
  label?: string
  disabled?: boolean
}) {
  const [draft, setDraft] = useState<string | null>(null)
  const [error, setError] = useState(false)
  const id = useId()
  const current = hexColor.test(value) ? value.toUpperCase() : "#000000"
  const shown = draft ?? current
  const set = (next: string) => {
    if (!hexColor.test(next)) return
    setDraft(null)
    setError(false)
    onValueChange(next.toUpperCase())
  }
  return (
    <fieldset disabled={disabled} className="grid min-w-0 gap-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        <input type="color" value={current} aria-label={`Выбрать цвет: ${label}`} disabled={disabled}
          className="size-10 rounded-md border bg-card p-1 focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50"
          onChange={(event) => set(event.currentTarget.value)} />
        <Input value={shown} aria-label="Цвет в формате HEX" aria-describedby={error ? id : undefined} aria-invalid={error || undefined} className="max-w-32 font-mono"
          maxLength={7} disabled={disabled} onChange={(event) => { setDraft(event.currentTarget.value); setError(false) }}
          onBlur={() => { if (draft !== null && !hexColor.test(shown)) setError(true) }}
          onKeyDown={(event) => {
            if (event.key === "Enter") { event.preventDefault(); if (hexColor.test(shown)) set(shown); else setError(true) }
            if (event.key === "Escape" && draft !== null) { event.stopPropagation(); setDraft(null); setError(false) }
          }} />
        <Button type="button" variant="outline" size="sm" disabled={disabled || !hexColor.test(shown) || shown.toUpperCase() === current} onClick={() => set(shown)}>Применить цвет</Button>
      </div>
      {error && <p role="status" id={id} className="text-xs text-warning">Введите решётку и шесть шестнадцатеричных знаков.</p>}
      <ul aria-label="Готовые цвета" className="flex flex-wrap gap-2">
        {swatches.filter((swatch) => hexColor.test(swatch.value)).map((swatch) => (
          <li key={swatch.value}>
            <Button type="button" size="sm" variant="outline" aria-pressed={current === swatch.value.toUpperCase()} disabled={disabled}
              onClick={() => set(swatch.value)}><span aria-hidden="true" className="size-3.5 rounded-sm border border-border" style={{ backgroundColor: swatch.value }} />{swatch.label}</Button>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}
