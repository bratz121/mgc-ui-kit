/*
 * Разбор и сборка текстовых данных — общий код React- и Vue-кита (без UI):
 * CSV для импорта и экспорта, построчное сравнение текста, дети узла JSON.
 */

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

/** Текст CSV для Excel: «;», всё в кавычках, формулы (=, +, @, −) экранируются апострофом. */
export function buildCsv(headers: readonly string[], rows: readonly (readonly string[])[]) {
  const cell = (value: string) => {
    const protectedValue = /^[\t\r\n ]*[=+@-]/.test(value) && !/^-?\d+(?:[.,]\d+)?$/.test(value) ? "'" + value : value
    return '"' + protectedValue.replaceAll('"', '""') + '"'
  }
  return [headers, ...rows].map((row) => headers.map((_, index) => cell(row[index] ?? "")).join(";")).join("\r\n")
}

/** Скачать CSV с BOM — Excel откроет кириллицу без кракозябр. */
export function downloadCsv(headers: readonly string[], rows: readonly (readonly string[])[], fileName: string) {
  const url = URL.createObjectURL(new Blob(["﻿", buildCsv(headers, rows)], { type: "text/csv;charset=utf-8" }))
  const link = document.createElement("a")
  link.href = url
  link.download = fileName
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export type DiffLine = { kind: "same" | "removed" | "added"; text: string; old?: number; next?: number }

/** Построчное сравнение (LCS); на очень больших текстах — по номерам строк, limited = true. */
export function diffLines(before: string, after: string): { rows: DiffLine[]; limited: boolean } {
  const lines = (text: string) => text === "" ? [] : text.replaceAll("\r\n", "\n").split("\n")
  const left = lines(before)
  const right = lines(after)
  const limited = (left.length + 1) * (right.length + 1) > 200_000
  if (limited) {
    const rows: DiffLine[] = []
    for (let index = 0; index < Math.max(left.length, right.length); index++) {
      if (index < left.length && left[index] === right[index]) rows.push({ kind: "same", text: left[index], old: index + 1, next: index + 1 })
      else {
        if (index < left.length) rows.push({ kind: "removed", text: left[index], old: index + 1 })
        if (index < right.length) rows.push({ kind: "added", text: right[index], next: index + 1 })
      }
    }
    return { rows, limited }
  }
  const width = right.length + 1
  const matrix = new Uint32Array((left.length + 1) * width)
  for (let i = left.length - 1; i >= 0; i--) {
    for (let j = right.length - 1; j >= 0; j--) {
      matrix[i * width + j] = left[i] === right[j]
        ? matrix[(i + 1) * width + j + 1] + 1 : Math.max(matrix[(i + 1) * width + j], matrix[i * width + j + 1])
    }
  }
  let i = 0
  let j = 0
  const rows: DiffLine[] = []
  while (i < left.length || j < right.length) {
    if (i < left.length && j < right.length && left[i] === right[j]) rows.push({ kind: "same", text: left[i], old: ++i, next: ++j })
    else if (i < left.length && (j === right.length || matrix[(i + 1) * width + j] >= matrix[i * width + j + 1])) rows.push({ kind: "removed", text: left[i], old: ++i })
    else rows.push({ kind: "added", text: right[j], next: ++j })
  }
  return { rows, limited }
}

export type JsonValue = null | boolean | number | string | readonly JsonValue[] | { readonly [prop: string]: JsonValue }
export type JsonRow = { label: string; value: JsonValue; path: string; depth: number; count: number }

function jsonChildren(value: JsonValue, path: string) {
  if (Array.isArray(value)) return value.map((child: JsonValue, index: number) => ({ label: String(index), value: child, path: `${path}[${index}]` }))
  if (!value || typeof value !== "object") return []
  return Object.entries(value).map(([key, child]) => ({ label: key, value: child, path: /^[a-z_$][a-z\d_$]*$/i.test(key) ? `${path}.${key}` : `${path}[${JSON.stringify(key)}]` }))
}

/** Видимые узлы JSON: раскрытые или подходящие под запрос; до 150 строк. more — есть ещё узлы. */
export function jsonRows(value: JsonValue, expanded: ReadonlySet<string>, query: string): { rows: JsonRow[]; more: boolean } {
  const needle = query.trim().toLocaleLowerCase("ru-RU")
  const rows: JsonRow[] = []
  const stack = [{ label: "Корень", value, path: "$", depth: 0 }]
  let parsed = 0
  while (stack.length && rows.length < 150 && parsed++ < 10_000) {
    const node = stack.pop()!
    const children = jsonChildren(node.value, node.path)
    if (!needle || node.path.toLocaleLowerCase("ru-RU").includes(needle)) rows.push({ ...node, count: children.length })
    if (needle || expanded.has(node.path)) for (let cursor = children.length - 1; cursor >= 0; cursor--) stack.push({ ...children[cursor], depth: node.depth + 1 })
  }
  return { rows, more: stack.length > 0 }
}

/** Краткое описание узла JSON: «Объект · 3» или само значение. */
export function jsonSummary(row: JsonRow) {
  return row.value && typeof row.value === "object" ? `${Array.isArray(row.value) ? "Массив" : "Объект"} · ${row.count}` : JSON.stringify(row.value)
}
