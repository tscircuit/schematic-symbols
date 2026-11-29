import { expect, test } from "bun:test"
import { defineSymbol } from "../drawing/defineSymbol"
import { resizeSymbol } from "../drawing/resizeSymbol"

test("handles zero-width symbols without NaN and bounds circle radius under non-uniform resize", () => {
  const verticalLead = defineSymbol({
    primitives: [
      {
        type: "path",
        points: [
          { x: 0, y: -1 },
          { x: 0, y: 1 },
        ],
        color: "primary",
      },
    ],
    center: { x: 0, y: 0 },
    ports: [
      { x: 0, y: -1, labels: ["1"] },
      { x: 0, y: 1, labels: ["2"] },
    ],
  })

  const resizedLead = resizeSymbol(verticalLead, { width: 0, height: 4 })
  expect(resizedLead.center).toEqual({ x: 0, y: 0 })
  expect(resizedLead.size).toEqual({ width: 0, height: 4 })
  expect(resizedLead.ports).toEqual([
    { x: 0, y: -2, labels: ["1"] },
    { x: 0, y: 2, labels: ["2"] },
  ])

  const circleSymbol = defineSymbol({
    primitives: [
      { type: "circle", x: 0, y: 0, radius: 5, fill: false, color: "primary" },
      { type: "text", x: 0, y: 0, text: "A", fontSize: 0, anchor: "center" },
    ],
    center: { x: 0, y: 0 },
    ports: [],
  })

  const nonUniform = resizeSymbol(circleSymbol, { width: 20, height: 5 })
  expect(nonUniform.size).toEqual({ width: 20, height: 5 })
  expect(nonUniform.primitives[0]).toMatchObject({ radius: 2.5 })
  expect(nonUniform.primitives[1]).toMatchObject({ fontSize: 0 })
})
