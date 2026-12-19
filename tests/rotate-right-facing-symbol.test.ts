import { expect, test } from "bun:test"
import { rotateRightFacingSymbol } from "drawing/rotateSymbol"
import type { SchSymbol } from "drawing/types"

const makeSymbol = (): SchSymbol => ({
  center: { x: 0, y: 0 },
  size: { width: 4, height: 2 },
  ports: [
    { x: -2, y: 0, labels: ["1"] },
    { x: 2, y: 0, labels: ["2"] },
  ],
  primitives: [
    {
      type: "box",
      x: 0,
      y: 0,
      width: 4,
      height: 2,
      anchor: "center",
    },
    {
      type: "text",
      text: "MT",
      x: 0,
      y: 1,
      anchor: "middle_top",
    },
    {
      type: "text",
      text: "ML",
      x: -2,
      y: 0,
      anchor: "middle_left",
    },
  ],
})

const getAnchor = (symbol: SchSymbol, text: string) => {
  const prim = symbol.primitives.find(
    (p) => p.type === "text" && p.text === text,
  )
  return prim?.type === "text" ? prim.anchor : undefined
}

const getBox = (symbol: SchSymbol) => {
  const prim = symbol.primitives.find((p) => p.type === "box")
  return prim?.type === "box" ? prim : undefined
}

test("rotateRightFacingSymbol preserves box dimensions for right/left and swaps only for up/down", () => {
  const base = makeSymbol()

  const right = rotateRightFacingSymbol(base, { newOrientation: "right" })
  expect(getBox(right)?.width).toBe(4)
  expect(getBox(right)?.height).toBe(2)

  const left = rotateRightFacingSymbol(base, { newOrientation: "left" })
  expect(getBox(left)?.width).toBe(4)
  expect(getBox(left)?.height).toBe(2)

  const up = rotateRightFacingSymbol(base, { newOrientation: "up" })
  expect(getBox(up)?.width).toBe(2)
  expect(getBox(up)?.height).toBe(4)

  const down = rotateRightFacingSymbol(base, { newOrientation: "down" })
  expect(getBox(down)?.width).toBe(2)
  expect(getBox(down)?.height).toBe(4)
})

test("rotateRightFacingSymbol default omitted orientation rotates both geometry and text anchors to up", () => {
  const base = makeSymbol()

  const explicitUp = rotateRightFacingSymbol(base, { newOrientation: "up" })
  const defaultUp = rotateRightFacingSymbol(base, {})
  expect(getAnchor(defaultUp, "MT")).toBe("middle_left")
  expect(getAnchor(defaultUp, "ML")).toBe("middle_top")
  expect(getBox(defaultUp)?.width).toBe(2)
  expect(getBox(defaultUp)?.height).toBe(4)
  expect(defaultUp).toEqual(explicitUp)
})
