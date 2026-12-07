import { describe, expect, it } from "vitest"

import { formatElapsed, pressQuantityKey, quantityHint, settleSwipe } from "@/components/mgc/logic"

describe("formatElapsed", () => {
  it("ЧЧ:ММ:СС с ведущими нулями", () => {
    expect(formatElapsed(0)).toBe("00:00:00")
    expect(formatElapsed((18 * 60 + 42) * 1000)).toBe("00:18:42")
    expect(formatElapsed((2 * 3600 + 5 * 60 + 9) * 1000 + 999)).toBe("02:05:09")
  })
  it("часы не обрезаются, отрицательное — ноль", () => {
    expect(formatElapsed(100 * 3600 * 1000)).toBe("100:00:00")
    expect(formatElapsed(-5000)).toBe("00:00:00")
  })
})

describe("pressQuantityKey", () => {
  it("дописывает цифры и «00», ведущий ноль заменяется", () => {
    expect(pressQuantityKey(0, "7")).toBe(7)
    expect(pressQuantityKey(31, "2")).toBe(312)
    expect(pressQuantityKey(4, "00")).toBe(400)
    expect(pressQuantityKey(0, "00")).toBe(0)
  })
  it("стирает последнюю цифру до нуля", () => {
    expect(pressQuantityKey(312, "backspace")).toBe(31)
    expect(pressQuantityKey(3, "backspace")).toBe(0)
    expect(pressQuantityKey(0, "backspace")).toBe(0)
  })
  it("не принимает цифры сверх maxDigits", () => {
    expect(pressQuantityKey(9999, "1", 4)).toBe(9999)
    expect(pressQuantityKey(999, "00", 4)).toBe(999)
  })
})

describe("quantityHint", () => {
  it("без плана подсказки нет", () => expect(quantityHint(5)).toBeNull())
  it("до плана и сверх плана", () => {
    expect(quantityHint(312, 400)).toEqual({ over: false, text: "осталось 88" })
    expect(quantityHint(1460, 400)).toEqual({ over: true, text: `больше плана на ${(1060).toLocaleString("ru-RU")}` })
  })
})

describe("settleSwipe", () => {
  it("открывается дальше половины ширины действий", () => {
    expect(settleSwipe(-100, 152)).toBe(-152)
    expect(settleSwipe(-60, 152)).toBe(0)
    expect(settleSwipe(20, 152)).toBe(0)
  })
})
