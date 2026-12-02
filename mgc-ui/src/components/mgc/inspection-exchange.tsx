import { useMemo, useState } from "react"
import { DownloadIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"

export type DelimitedSeparator = ";" | "," | "\t"
export type DelimitedTable = { headers: string[]; rows: string[][]; error?: string }

export function parseDelimitedText(text: string, separator: DelimitedSeparator): DelimitedTable {
  const empty = { headers: [], rows: [] }
  if (!text.trim()) return empty
  if (text.length > 250_000) return { ...empty, error: "Используйте файл до 250 тысяч символов." }
  const rows: string[][] = []
  let row: string[] = []
  let field = ""
  let quoted = false
  let closed = false
  const add = () => { row.push(field); field = ""; closed = false }
  const end = () => { add(); rows.push(row); row = [] }
  for (let index = 0; index < text.length; index++) {
    const char = text[index]
    if (quoted) {
      if (char !== '"') field += char
      else if (text[index + 1] === '"') { field += '"'; index++ }
      else { quoted = false; closed = true }
    } else if (char === separator) add()
    else if (char === "\r" || char === "\n") {
      end()
      if (char === "\r" && text[index + 1] === "\n") index++
    } else if (char === '"' && !field && !closed) quoted = true
    else if (char === '"' || closed) return { ...empty, error: `Проверьте кавычки в записи ${rows.length + 1}.` }
    else field += char
    if (rows.length > 1_000 || row.length >= 80) return { ...empty, error: "Для предпросмотра допускается до 999 записей и 80 колонок." }
  }
  if (quoted) return { ...empty, error: "Закройте кавычки в последней записи." }
  if (row.length || field || closed) end()
  if (rows.length > 1_000) return { ...empty, error: "Слишком много записей; предел — 999." }
  const [first = [], ...rest] = rows
  const header = first.map((name, index) => (index === 0 ? name.replace(/^\uFEFF/, "") : name).trim())
  if (header.some((name) => !name) || new Set(header).size !== header.length)
    return { ...empty, error: "Заголовки колонок должны быть непустыми и уникальными." }
  const nonempty = rest.filter((record) => record.length > 1 || record[0] !== "")
  const mismatch = nonempty.findIndex((record) => record.length !== header.length)
  if (mismatch !== -1) return { ...empty, error: `У записи ${mismatch + 1} число полей не совпадает с заголовком.` }
  return { headers: header, rows: nonempty }
}

function PreviewTable({ headers, rows, label }: { headers: readonly string[]; rows: readonly (readonly string[])[]; label: string }) {
  return (
    <div role="region" tabIndex={0} aria-label={label} className="min-w-0 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring">
      <table className="w-full min-w-64 text-left text-sm">
        <caption className="sr-only">{label}</caption>
        <thead className="border-b bg-muted"><tr>{headers.map((header) => <th key={header} scope="col" className="p-2.5">{header}</th>)}</tr></thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, index) => <tr key={index}>{headers.map((header, column) => <td key={header} className="max-w-60 break-words whitespace-pre-wrap p-2.5">{row[column] || "—"}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  )
}

export function CsvImportPreview({ value, onValueChange, separator, onSeparatorChange, onImport }: {
  value: string
  onValueChange: (text: string) => void
  separator: DelimitedSeparator
  onSeparatorChange: (separator: DelimitedSeparator) => void
  onImport: (table: DelimitedTable) => void
}) {
  const [fileError, setFileError] = useState("")
  const result = useMemo(() => parseDelimitedText(value, separator), [value, separator])
  return (
    <section aria-label="Импорт CSV" className="grid min-w-0 gap-3">
      <div className="grid items-end gap-2 sm:grid-cols-[minmax(0,1fr)_auto]">
        <div className="grid gap-1"><span className="text-sm font-medium">Файл или текст</span>
          <Input type="file" accept=".csv,.tsv,.txt,text/csv,text/tab-separated-values" aria-label="Файл для импорта" onChange={async (event) => {
            const file = event.currentTarget.files?.[0]
            event.currentTarget.value = ""
            setFileError("")
            if (!file) return
            if (file.size > 750_000) { setFileError("Файл слишком большой. Возьмите фрагмент до 750 КБ."); return }
            try { onValueChange(await file.text()) } catch { setFileError("Файл не прочитан. Попробуйте ещё раз.") }
          }} />
        </div>
        <NativeSelect aria-label="Разделитель CSV" value={separator} onChange={(event) => onSeparatorChange(event.currentTarget.value as DelimitedSeparator)}>
          <NativeSelectOption value=";">Точка с запятой</NativeSelectOption><NativeSelectOption value=",">Запятая</NativeSelectOption><NativeSelectOption value="\t">Табуляция</NativeSelectOption>
        </NativeSelect>
      </div>
      <Textarea aria-label="Текст CSV" value={value} maxLength={250_000} rows={4} aria-invalid={Boolean(result.error) || undefined} onChange={(event) => { setFileError(""); onValueChange(event.currentTarget.value) }} />
      {(result.error || fileError) && <p role="status" className="text-sm text-warning">{fileError || result.error}</p>}
      {result.headers.length > 0 && <PreviewTable headers={result.headers} rows={result.rows.slice(0, 8)} label="Предпросмотр CSV" />}
      <div className="flex flex-wrap items-center gap-2">
        <Button size="sm" disabled={Boolean(fileError) || !result.rows.length} onClick={() => onImport(result)}>Принять данные</Button>
        <span role="status" className="text-sm text-muted-foreground">Готово записей: {result.rows.length}</span>
      </div>
    </section>
  )
}

export type MappingTarget = { id: string; label: string; required?: boolean }

export function FieldMapping({ targets, columns, value, onValueChange }: {
  targets: readonly MappingTarget[]
  columns: readonly string[]
  value: Readonly<Record<string, string | undefined>>
  onValueChange: (value: Record<string, string | undefined>) => void
}) {
  return (
    <fieldset className="min-w-0 rounded-xl border p-3">
      <legend className="px-1 text-sm font-medium">Сопоставление полей</legend>
      <ul className="grid gap-2">
        {targets.map((target) => (
          <li key={target.id} className="grid items-center gap-1 sm:grid-cols-2">
            <span className="text-sm">{target.label}{target.required && <small className="ml-1 text-muted-foreground">обязательно</small>}</span>
            <NativeSelect className="w-full" aria-label={`Колонка для поля «${target.label}»`} value={value[target.id] ?? ""}
              onChange={(event) => onValueChange({ ...value, [target.id]: event.currentTarget.value || undefined })}>
              <NativeSelectOption value="">Не сопоставлено</NativeSelectOption>
              {columns.map((column) => <NativeSelectOption key={column} value={column} disabled={targets.some((item) => item.id !== target.id && value[item.id] === column)}>{column}</NativeSelectOption>)}
            </NativeSelect>
          </li>
        ))}
      </ul>
      <p role="status" className="mt-2 text-sm text-muted-foreground">Сопоставлено обязательных: {targets.filter((item) => item.required && columns.includes(value[item.id] ?? "")).length} из {targets.filter((item) => item.required).length}</p>
    </fieldset>
  )
}

export function CsvExportPanel({ headers, rows, fileName = "выгрузка.csv" }: { headers: readonly string[]; rows: readonly (readonly string[])[]; fileName?: string }) {
  function download() {
    const cell = (value: string) => {
      const protectedValue = /^[\t\r\n ]*[=+@-]/.test(value) && !/^-?\d+(?:[.,]\d+)?$/.test(value) ? "'" + value : value
      return '"' + protectedValue.replaceAll('"', '""') + '"'
    }
    const text = [headers, ...rows].map((row) => headers.map((_, index) => cell(row[index] ?? "")).join(";")).join("\r\n")
    const url = URL.createObjectURL(new Blob(["\uFEFF", text], { type: "text/csv;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = fileName
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }
  return (
    <section aria-label="Экспорт CSV" className="grid min-w-0 gap-2">
      {headers.length > 0 && <PreviewTable headers={headers} rows={rows.slice(0, 6)} label="Предпросмотр экспорта" />}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-muted-foreground">В экспорт попадёт записей: {rows.length}</span>
        <Button size="sm" variant="outline" disabled={!headers.length || !rows.length} onClick={download}><DownloadIcon data-icon="inline-start" />Скачать CSV</Button>
      </div>
    </section>
  )
}
