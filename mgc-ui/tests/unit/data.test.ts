import { describe, expect, it } from "vitest"

import { buildCsv, diffLines, jsonRows, jsonSummary, parseDelimitedText } from "@/components/mgc/data-text"
import { encodeQr } from "@/components/mgc/qr-encode"
import { occurrenceToRule, timeBandErrors } from "@/components/mgc/studio-flow"

describe("CSV", () => {
  it("разбирает кавычки, переводы строк и BOM", () => {
    const t = parseDelimitedText('﻿Код;Название\r\n1;"Пресс; ""большой"""\n2;"две\nстроки"\n', ";")
    expect(t).toEqual({ headers: ["Код", "Название"], rows: [["1", 'Пресс; "большой"'], ["2", "две\nстроки"]] })
  })

  it("ошибки: кавычки, число полей, заголовки", () => {
    expect(parseDelimitedText('a;b\n"1;2', ";").error).toBe("Закройте кавычки в последней записи.")
    expect(parseDelimitedText("a;b\n1;2;3", ";").error).toBe("У записи 1 число полей не совпадает с заголовком.")
    expect(parseDelimitedText("a;a\n1;2", ";").error).toBe("Заголовки колонок должны быть непустыми и уникальными.")
    expect(parseDelimitedText("   ", ";")).toEqual({ headers: [], rows: [] })
  })

  it("buildCsv экранирует формулы, но не отрицательные числа", () => {
    expect(buildCsv(["A", "B"], [["=SUM(1)", "-12,5"], ['say "hi"']])).toBe('"A";"B"\r\n"\'=SUM(1)";"-12,5"\r\n"say ""hi""";""')
  })

  it("разбор → сборка → разбор не теряет данные", () => {
    const headers = ["Код", "Текст"]
    const rows = [["1", 'с "кавычками"; и разделителем']]
    expect(parseDelimitedText(buildCsv(headers, rows), ";")).toEqual({ headers, rows })
  })
})

describe("diffLines", () => {
  it("находит удалённые и добавленные строки", () => {
    const { rows, limited } = diffLines("a\nb\nc", "a\nc\nd")
    expect(limited).toBe(false)
    expect(rows.map((r) => `${r.kind}:${r.text}`)).toEqual(["same:a", "removed:b", "same:c", "added:d"])
  })

  it("одинаковые тексты с разными переводами строк — без изменений", () => {
    expect(diffLines("a\r\nb", "a\nb").rows.every((r) => r.kind === "same")).toBe(true)
  })

  it("на очень больших текстах — построчно, limited", () => {
    const big = Array.from({ length: 600 }, (_, i) => `строка ${i}`).join("\n")
    expect(diffLines(big, big.replace("строка 5\n", "")).limited).toBe(true)
  })
})

describe("JSON", () => {
  const value = { line: { id: 7, "bad key": [true, null] } }

  it("показывает раскрытые узлы и пути", () => {
    const { rows } = jsonRows(value, new Set(["$", "$.line"]), "")
    expect(rows.map((r) => r.path)).toEqual(["$", "$.line", "$.line.id", '$.line["bad key"]'])
    expect(jsonSummary(rows[1])).toBe("Объект · 2")
    expect(jsonSummary(rows[2])).toBe("7")
  })

  it("поиск по пути находит вложенные узлы без раскрытия", () => {
    // путь детей содержит путь родителя — они тоже подходят
    expect(jsonRows(value, new Set(), "bad").rows.map((r) => r.path)).toEqual(['$.line["bad key"]', '$.line["bad key"][0]', '$.line["bad key"][1]'])
    expect(jsonRows(value, new Set(), "id").rows.map((r) => r.path)).toEqual(["$.line.id"])
  })
})

describe("QR", () => {
  const finder = (m: boolean[][], r: number, c: number) =>
    Array.from({ length: 7 }, (_, i) => Array.from({ length: 7 }, (_, j) => m[r + i][c + j]))
  const FINDER = Array.from({ length: 7 }, (_, i) =>
    Array.from({ length: 7 }, (_, j) => i === 0 || i === 6 || j === 0 || j === 6 || (i >= 2 && i <= 4 && j >= 2 && j <= 4))
  )

  it("короткий текст — версия 1 (21×21) с тремя поисковыми узорами", () => {
    const m = encodeQr("MGC")
    expect(m).toHaveLength(21)
    expect(m.every((row) => row.length === 21)).toBe(true)
    expect(finder(m, 0, 0)).toEqual(FINDER)
    expect(finder(m, 0, 14)).toEqual(FINDER)
    expect(finder(m, 14, 0)).toEqual(FINDER)
  })

  it("синхронизирующая полоса чередуется", () => {
    const m = encodeQr("https://example.com/andon/line/1")
    for (let i = 8; i < m.length - 8; i++) {
      expect(m[6][i]).toBe(i % 2 === 0)
      expect(m[i][6]).toBe(i % 2 === 0)
    }
  })

  it("кириллица кодируется байтами UTF-8, уровень H увеличивает версию", () => {
    expect(encodeQr("Линия 1").length).toBeGreaterThanOrEqual(21)
    expect(encodeQr("Производственный контур", "H").length).toBeGreaterThan(encodeQr("Производственный контур", "L").length)
  })

  it("результат детерминирован, слишком длинный текст — пусто", () => {
    expect(encodeQr("abc")).toEqual(encodeQr("abc"))
    expect(encodeQr("x".repeat(4000))).toEqual([])
  })
})

describe("студия форм", () => {
  it("occurrenceToRule собирает RRULE", () => {
    expect(occurrenceToRule({ frequency: "daily", interval: 2, days: [] })).toBe("FREQ=DAILY;INTERVAL=2")
    expect(occurrenceToRule({ frequency: "weekly", interval: 1, days: [5, 1] })).toBe("FREQ=WEEKLY;INTERVAL=1;BYDAY=MO,FR")
    expect(occurrenceToRule({ frequency: "weekly", interval: 1, days: [] })).toBeNull()
    expect(occurrenceToRule({ frequency: "daily", interval: 53, days: [] })).toBeNull()
    expect(occurrenceToRule({ frequency: "once", interval: 1, days: [] })).toBeNull()
  })

  it("timeBandErrors: пусто, обратный порядок, пересечения", () => {
    const errors = timeBandErrors([
      { id: "a", label: "A", start: "08:00", end: "10:00" },
      { id: "b", label: "B", start: "09:30", end: "11:00" },
      { id: "c", label: "C", start: "12:00", end: "11:00" },
      { id: "d", label: "D", start: "", end: "13:00" },
      { id: "e", label: "E", start: "11:00", end: "11:30" },
    ])
    expect(Object.fromEntries(errors)).toEqual({
      a: "Интервал пересекается с другим.",
      b: "Интервал пересекается с другим.",
      c: "Окончание должно быть позже начала.",
      d: "Укажите время начала и окончания.",
    })
    expect(errors.has("e")).toBe(false)
  })
})
