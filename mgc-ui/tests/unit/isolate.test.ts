import { describe, expect, it } from "vitest"

// @ts-expect-error — скрипт сборки на JS без типов
import { isolateJs } from "../../packages/ui-vue/scripts/isolate.mjs"

const bundle = (comment: string) => `import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
${comment}
function cn(...inputs) {
\treturn twMerge(clsx(inputs));
}
export const box = cn("flex px-3");
`

describe("isolate.mjs: cn() с приставкой mgc:", () => {
  const names = new Set(["flex", "px-3"])

  it("подменяет twMerge в коде и переименовывает классы", () => {
    const { code } = isolateJs(bundle(""), names)
    expect(code).toContain('const mergeIsolated = /* @__PURE__ */ extendTailwindMerge({ prefix: "mgc" })')
    expect(code).toContain("return mergeIsolated(clsx(inputs))")
    expect(code).toContain('cn("mgc:flex mgc:px-3")')
    expect(code).not.toMatch(/\btwMerge\(/)
  })

  it("parts() из рецептов: значения — классы, ключи и имена частей не трогает", () => {
    const { code } = isolateJs(bundle('const card = parts({ root: "flex px-3", flex: "flex" });'), names)
    expect(code).toContain('card = /* @__PURE__ */ parts({ root: "mgc:flex mgc:px-3", flex: "mgc:flex" })')
  })

  it("комментарий с twMerge(clsx(…)) перед cn() не мешает подмене", () => {
    const { code } = isolateJs(bundle("/** isolate.mjs ищет в сборке `twMerge(clsx(…))` */"), names)
    expect(code).toContain("return mergeIsolated(clsx(inputs))")
    expect(code).not.toMatch(/\btwMerge\(/)
  })
})
