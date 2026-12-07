import { describe, expect, it } from "vitest"

import { checkLayout, compact, firstFree, overlaps, place, toCode, type Block } from "@/showcase/screen-builder/grid"

const blk = (id: string, kind: Block["kind"], x: number, y: number, w: number, h: number): Block => ({ id, kind, x, y, w, h })

const noOverlaps = (bs: Block[]) => bs.every((a, i) => bs.every((b, j) => i === j || !overlaps(a, b)))

describe("сетка конструктора экрана", () => {
  it("поджимает блоки вверх", () => {
    const res = compact([blk("a", "card", 0, 5, 4, 2), blk("b", "card", 0, 9, 4, 2)])
    expect(res.map((b) => b.y)).toEqual([0, 2])
  })

  it("поставленный блок раздвигает соседей и ничего не перекрывается", () => {
    const start = [blk("h", "page-header", 0, 0, 12, 2), blk("t", "table", 0, 2, 12, 6)]
    const res = place(start, blk("k", "kpi", 0, 2, 3, 2))
    expect(noOverlaps(res)).toBe(true)
    expect(res.find((b) => b.id === "k")).toMatchObject({ x: 0, y: 2 })
    expect(res.find((b) => b.id === "t")!.y).toBe(4)
  })

  it("не выпускает блок за 12 колонок", () => {
    const res = place([], blk("k", "kpi", 11, 0, 3, 2))
    expect(res[0]).toMatchObject({ x: 9, w: 3 })
  })

  it("находит первое свободное место", () => {
    expect(firstFree([blk("a", "card", 0, 0, 8, 2)], 4, 2)).toEqual({ x: 8, y: 0 })
    expect(firstFree([blk("a", "card", 0, 0, 12, 2)], 4, 2)).toEqual({ x: 0, y: 2 })
  })

  it("проверяет правила расположения", () => {
    const ok = checkLayout([blk("h", "page-header", 0, 0, 10, 2), blk("p", "primary", 10, 0, 2, 1), blk("f", "toolbar", 0, 2, 12, 1), blk("t", "table", 0, 3, 12, 6)])
    expect(ok).toEqual([{ tone: "ok", text: "Расположение соответствует правилам платформы." }])

    const bad = checkLayout([
      blk("t", "table", 0, 0, 6, 6),
      blk("h", "page-header", 6, 1, 6, 2),
      blk("f", "toolbar", 0, 6, 12, 1),
      blk("p1", "primary", 6, 3, 2, 1),
      blk("p2", "primary", 8, 3, 2, 1),
    ]).map((f) => f.text)
    expect(bad).toContain("Заголовок страницы — первым сверху, над всем контентом.")
    expect(bad).toContain("Главная кнопка одна на экран — сейчас 2.")
    expect(bad).toContain("Поиск и фильтры — над таблицей, а не под ней.")
    expect(bad.some((t) => t.startsWith("Таблице — почти всю ширину"))).toBe(true)
  })

  it("выдаёт код раскладки в порядке чтения", () => {
    const code = toCode([blk("t", "table", 0, 2, 12, 6), blk("h", "page-header", 0, 0, 12, 2)])
    expect(code.indexOf("PageHeader")).toBeLessThan(code.indexOf("DataTable"))
    expect(code).toContain('className="col-span-12 col-start-1 row-start-3 row-span-6"')
  })
})
