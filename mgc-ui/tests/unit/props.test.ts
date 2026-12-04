import { describe, expect, it } from "vitest"

import { extractProps, formatType } from "../../vite.props"

/*
 * Таблица свойств на витрине строится из типов @mgc/ui (vite.props.ts).
 * Здесь — что извлечение видит свои свойства, обязательность, значения по умолчанию, JSDoc и наследование.
 */
describe("свойства компонентов из типов", () => {
  const all = extractProps(process.cwd())

  it("каждый компонент каталога разобран", () => {
    expect(Object.keys(all).length).toBeGreaterThan(400)
  })

  it("свои свойства: тип, обязательность, JSDoc", () => {
    const table = all.DataTable!
    const columns = table.props.find((p) => p.name === "columns")!
    expect(columns.required).toBe(true)
    // обязательные — первыми
    expect(table.props[0]!.required).toBe(true)
    const rowCount = table.props.find((p) => p.name === "rowCount")!
    expect(rowCount).toMatchObject({ required: false, type: "number" })
    expect(rowCount.doc).toMatch(/сервер/i)
  })

  it("значения по умолчанию — из деструктуризации параметров", () => {
    const empty = all.DataTable!.props.find((p) => p.name === "emptyTitle")!
    expect(empty.default).toBe('"Ничего не найдено"')
  })

  it("унаследованное не перечисляется, а подписывается источником", () => {
    expect(all.Button!.props.map((p) => p.name)).toEqual(expect.arrayContaining(["variant", "size"]))
    expect(all.Button!.props.some((p) => p.name === "onClick")).toBe(false)
    expect(all.Button!.inherits).toEqual(expect.arrayContaining(["свойства Base UI"]))
  })

  it("тип для таблицы: без undefined у необязательных и не длиннее 160 знаков", () => {
    expect(formatType("string | undefined", false)).toBe("string")
    expect(formatType("string | undefined", true)).toBe("string | undefined")
    expect(formatType("x".repeat(400), true)).toHaveLength(160)
  })
})
