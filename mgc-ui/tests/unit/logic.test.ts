import { describe, expect, it } from "vitest"

import {
  addFiles,
  cleanNumber,
  cleanTime,
  finishedTime,
  formatBytes,
  meterParts,
  normalizeTime,
  parseNumber,
  rangeError,
  stepNumber,
  stepTime,
  treeKey,
  treeRows,
  zoomTo,
  type TreeNode,
} from "@/components/mgc/logic"

describe("числа", () => {
  it("cleanNumber: точка становится запятой, лишние знаки после запятой не принимаются", () => {
    expect(cleanNumber("12.5", 2, false)).toBe("12,5")
    expect(cleanNumber("1 234", 0, false)).toBe("1234")
    expect(cleanNumber("12,345", 2, false)).toBeNull()
    expect(cleanNumber("-5", 0, false)).toBeNull()
    expect(cleanNumber("−5", 0, true)).toBe("-5")
  })

  it("cleanNumber: два разделителя не угадываем", () => {
    expect(cleanNumber("1.234,5", 2, false)).toBeNull()
  })

  it("parseNumber: пусто — null, незаконченный ввод — undefined", () => {
    expect(parseNumber("")).toBeNull()
    expect(parseNumber("-")).toBeUndefined()
    expect(parseNumber(",")).toBeUndefined()
    expect(parseNumber("-12,5")).toBe(-12.5)
  })

  it("stepNumber: без ошибок округления и в пределах", () => {
    expect(stepNumber(0.1, 0.2)).toBe(0.3)
    expect(stepNumber(null, 1)).toBe(1)
    expect(stepNumber(9, 5, 0, 10)).toBe(10)
    expect(stepNumber(1, -5, 0, 10)).toBe(0)
  })

  it("rangeError: значение не подменяется, только текст ошибки", () => {
    expect(rangeError(5, 0, 10)).toBeNull()
    expect(rangeError(null, 0, 10)).toBeNull()
    expect(rangeError(11, 0, 10, "°C")).toBe("Допустимо от 0 до 10 °C")
    expect(rangeError(-1, 0)).toBe("Не меньше 0")
    expect(rangeError(1500, undefined, 1000)).toMatch(/^Не больше 1\s000$/)
  })
})

describe("время", () => {
  it("normalizeTime понимает «805», «8:05», «8»", () => {
    expect(normalizeTime("805")).toBe("08:05")
    expect(normalizeTime("8:05")).toBe("08:05")
    expect(normalizeTime("0805")).toBe("08:05")
    expect(normalizeTime("8")).toBe("08:00")
    expect(normalizeTime("")).toBe("")
    expect(normalizeTime("24:00")).toBeNull()
    expect(normalizeTime("12:60")).toBeNull()
  })

  it("finishedTime: пока не введены четыре цифры — пусто", () => {
    expect(finishedTime("08")).toBe("")
    expect(finishedTime("0805")).toBe("08:05")
    expect(finishedTime("08:05")).toBe("08:05")
  })

  it("stepTime переходит через полночь в обе стороны", () => {
    expect(stepTime("23:50", 15)).toBe("00:05")
    expect(stepTime("00:05", -15)).toBe("23:50")
    expect(stepTime("", 30)).toBe("00:30")
  })

  it("cleanTime убирает лишнее и режет до 5 символов", () => {
    expect(cleanTime("ab12:345")).toBe("12:34")
  })
})

describe("файлы", () => {
  const file = (name: string, size = 10, type = "") => new File([new Uint8Array(size)], name, { type, lastModified: 1 })

  it("formatBytes", () => {
    expect(formatBytes(512)).toBe("512 Б")
    expect(formatBytes(2048)).toBe("2 КБ")
    expect(formatBytes(1.5 * 1024 * 1024)).toBe("1,5 МБ")
  })

  it("addFiles проверяет accept у перетащенных файлов", () => {
    const { files, errors } = addFiles([], [file("a.pdf", 10, "application/pdf"), file("b.exe")], { accept: ".pdf", multiple: true })
    expect(files.map((f) => f.name)).toEqual(["a.pdf"])
    expect(errors).toEqual(["«b.exe»: такой тип файла не подходит"])
  })

  it("addFiles: image/* , размер, дубли и лимит", () => {
    const a = file("a.png", 10, "image/png")
    const r = addFiles([a], [a, file("big.png", 5000, "image/png"), file("c.jpg", 10, "image/jpeg"), file("d.jpg", 10, "image/jpeg")], {
      accept: "image/*",
      multiple: true,
      maxSize: 1024,
      maxFiles: 2,
    })
    expect(r.files.map((f) => f.name)).toEqual(["a.png", "c.jpg"])
    expect(r.errors).toEqual(["«a.png» уже добавлен", "«big.png»: больше 1 КБ", "«d.jpg»: не больше 2 файлов"])
  })

  it("addFiles без multiple заменяет файл и отклоняет второй", () => {
    const r = addFiles([file("old.txt")], [file("x.txt"), file("y.txt")], {})
    expect(r.files.map((f) => f.name)).toEqual(["x.txt"])
    expect(r.errors).toEqual(["«y.txt»: можно добавить только один файл"])
  })
})

describe("дерево", () => {
  const nodes: TreeNode[] = [
    { id: "plant", label: "Завод", children: [{ id: "line1", label: "Линия 1", children: [{ id: "press", label: "Пресс" }] }, { id: "line2", label: "Линия 2" }] },
    { id: "store", label: "Склад" },
  ]

  it("показывает только раскрытые ветки", () => {
    expect(treeRows(nodes, new Set()).map((r) => r.node.id)).toEqual(["plant", "store"])
    expect(treeRows(nodes, new Set(["plant"])).map((r) => [r.node.id, r.level])).toEqual([
      ["plant", 1],
      ["line1", 2],
      ["line2", 2],
      ["store", 1],
    ])
  })

  it("поиск оставляет путь к совпадению и раскрывает его", () => {
    const rows = treeRows(nodes, new Set(), "пресс")
    expect(rows.map((r) => r.node.id)).toEqual(["plant", "line1", "press"])
    expect(rows.every((r) => !r.branch || r.open)).toBe(true)
  })

  it("клавиши WAI-ARIA", () => {
    const rows = treeRows(nodes, new Set(["plant"]))
    expect(treeKey(rows, "plant", "ArrowDown")).toEqual({ focus: "line1" })
    expect(treeKey(rows, "line1", "ArrowRight")).toEqual({ toggle: "line1" })
    expect(treeKey(rows, "plant", "ArrowRight")).toEqual({ focus: "line1" })
    expect(treeKey(rows, "line2", "ArrowLeft")).toEqual({ focus: "plant" })
    expect(treeKey(rows, "plant", "ArrowLeft")).toEqual({ toggle: "plant" })
    expect(treeKey(rows, "store", "End")).toEqual({ focus: "store" })
    expect(treeKey(rows, "store", "Enter")).toEqual({ select: "store" })
    expect(treeKey(rows, "store", "x")).toBeNull()
    expect(treeKey(rows, "нет", "Enter")).toBeNull()
  })
})

describe("доли и масштаб", () => {
  it("meterParts: от total или от суммы, маленькие доли — «< 1%»", () => {
    const parts = meterParts([{ id: "a", label: "A", value: 1 }, { id: "b", label: "B", value: 199 }], 200)
    expect(parts.map((p) => p.percent)).toEqual(["< 1%", "100%"])
    expect(parts[0].color).toBe("var(--chart-1)")
    expect(meterParts([{ id: "a", label: "A", value: 30 }], 10)[0].share).toBe(100)
    expect(meterParts([{ id: "a", label: "A", value: -5 }])[0].share).toBe(0)
  })

  it("zoomTo в пределах 1–4", () => {
    expect(zoomTo(4, 0.5)).toBe(4)
    expect(zoomTo(1, -0.5)).toBe(1)
    expect(zoomTo(2, 0.5)).toBe(2.5)
  })
})
