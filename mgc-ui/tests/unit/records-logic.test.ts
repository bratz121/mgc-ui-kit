import { describe, expect, it } from "vitest"

import { allExpanded, compositionParts, expandIds, nextStage, sectionStats, stageBars, stageMeter, toggleId } from "@/components/mgc/logic"

const STEPS = ["Описание", "Сдерживание", "Причины", "План действий"].map((label) => ({ label }))

describe("stageMeter", () => {
  it("пройдено, текущий, впереди и подпись", () => {
    const m = stageMeter(STEPS, 2)
    expect(m.segments.map((s) => s.state)).toEqual(["done", "done", "current", "upcoming"])
    expect(m.count).toBe("3/4")
    expect(m.name).toBe("Причины")
    expect(m.summary).toBe("Этап 3 из 4: Причины")
  })
  it("завершено — все пройдены", () => {
    const m = stageMeter(STEPS, 1, true)
    expect(m.segments.every((s) => s.state === "done")).toBe(true)
    expect(m.count).toBe("4/4")
    expect(m.name).toBe("Завершено")
  })
  it("этап с замечаниями и значение за пределами", () => {
    expect(stageMeter(STEPS, 9, false, [1]).segments.map((s) => s.state)).toEqual(["done", "problem", "done", "current"])
    expect(stageMeter(STEPS, -3).position).toBe(1)
    expect(stageMeter([], 0).count).toBe("0/0")
  })
})

describe("stageBars и nextStage", () => {
  it("высота от самого большого этапа, ненулевой не ниже 8%", () => {
    const bars = stageBars([{ id: "a", label: "А", count: 10 }, { id: "b", label: "Б", count: 0 }, { id: "c", label: "В", count: 0.2 }], "a")
    expect(bars.map((b) => b.height)).toEqual([100, 0, 8])
    expect(bars[0].selected).toBe(true)
    expect(bars[2].number).toBe(3)
  })
  it("все нули — без столбиков", () => {
    expect(stageBars([{ id: "a", label: "А", count: 0 }], null)[0].height).toBe(0)
  })
  it("повторный клик снимает выбор", () => {
    expect(nextStage(null, "a")).toBe("a")
    expect(nextStage("a", "a")).toBe(null)
    expect(nextStage("a", "b")).toBe("b")
  })
})

describe("раскрытие строк", () => {
  it("toggleId не трогает остальные", () => {
    expect(toggleId(["1", "2"], "3")).toEqual(["1", "2", "3"])
    expect(toggleId(["1", "2"], "1")).toEqual(["2"])
  })
  it("развернуть и свернуть все — только строки страницы", () => {
    expect(expandIds(["9"], ["1", "2"], true)).toEqual(["9", "1", "2"])
    expect(expandIds(["9", "1"], ["1", "2"], false)).toEqual(["9"])
    expect(allExpanded(["1", "2", "9"], ["1", "2"])).toBe(true)
    expect(allExpanded(["1"], ["1", "2"])).toBe(false)
    expect(allExpanded([], [])).toBe(false)
  })
})

describe("sectionStats", () => {
  it("считает заполненные, проблема — заполнен", () => {
    const s = sectionStats([{ value: "a", state: "filled" }, { value: "b", state: "empty" }, { value: "c", state: "problem" }, { value: "d" }], true)
    expect(s.text).toBe("3 из 4 заполнено")
    expect(s.visible).toEqual(["a", "c", "d"])
    expect(s.empty).toBe(1)
    expect(sectionStats([{ value: "b", state: "empty" }]).visible).toEqual(["b"])
  })
})

describe("compositionParts", () => {
  it("подпись, доли и не больше трёх частей", () => {
    const c = compositionParts([{ label: "QRCI", value: 5 }, { label: "Кайдзен", value: 3 }])
    expect(c.caption).toBe("QRCI 5 · Кайдзен 3")
    expect(c.label).toBe("Состав: QRCI 5, Кайдзен 3")
    expect(Math.round(c.parts[0].share)).toBe(63)
    expect(c.parts[1].color).toBe("var(--chart-2)")
    expect(compositionParts([1, 2, 3, 4].map((v) => ({ label: String(v), value: v }))).parts).toHaveLength(3)
    expect(compositionParts([{ label: "А", value: 1200 }]).caption).toBe(`А ${(1200).toLocaleString("ru-RU")}`)
  })
})
