export type SignaturePoint = readonly [x: number, y: number]
export type SignatureValue = { strokes: readonly (readonly SignaturePoint[])[]; typed: string }
export type ColorSwatch = { value: string; label: string }

export const digits = (value: string) => value.replace(/\D/g, "")
export const hexColor = /^#[0-9a-f]{6}$/i

export function displayMask(raw: string, mask: string) {
  let index = 0
  let output = ""
  for (const token of mask) {
    if (index >= raw.length) break
    output += token === "#" ? raw[index++] : token
  }
  return output
}
