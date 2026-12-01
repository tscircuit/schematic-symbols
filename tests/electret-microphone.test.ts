import { expect, test } from "bun:test"
import { getBoundsOfPrimitives } from "../drawing/utils/getBoundsOfPrimitives"
import symbols from "../generated/symbols-index"

const variants = {
  right: symbols.electret_microphone_right,
  left: symbols.electret_microphone_left,
  up: symbols.electret_microphone_up,
  down: symbols.electret_microphone_down,
}

test("all microphone artwork fits in each orientation's viewport", () => {
  for (const symbol of Object.values(variants)) {
    const { minX, maxX, minY, maxY } = getBoundsOfPrimitives(symbol.primitives)
    expect(symbol.center.x - symbol.size.width / 2).toBeCloseTo(minX)
    expect(symbol.center.x + symbol.size.width / 2).toBeCloseTo(maxX)
    expect(symbol.center.y - symbol.size.height / 2).toBeCloseTo(minY)
    expect(symbol.center.y + symbol.size.height / 2).toBeCloseTo(maxY)
  }
})

test("the microphone output and case return stay connected when rotated", () => {
  for (const [direction, symbol] of Object.entries(variants)) {
    const output = symbol.ports.find((port) => port.labels.includes("1"))!
    const ground = symbol.ports.find((port) => port.labels.includes("2"))!
    expect(symbol.ports).toHaveLength(2)
    expect(output.labels).toContain("pos")
    expect(output.labels).toContain("out")
    expect(ground.labels).toContain("neg")
    expect(ground.labels).toContain("gnd")

    const tips = symbol.primitives.flatMap((primitive) =>
      primitive.type === "path"
        ? [primitive.points[0], primitive.points[primitive.points.length - 1]]
        : [],
    )
    for (const port of [output, ground]) {
      expect(
        tips.some(({ x, y }) => Math.hypot(x - port.x, y - port.y) < 1e-6),
      ).toBe(true)
    }

    if (direction === "right" || direction === "left") {
      expect(output.x).toBeCloseTo(ground.x)
      expect(
        (output.y - ground.y) * (direction === "right" ? 1 : -1),
      ).toBeGreaterThan(0)
    } else {
      expect(output.y).toBeCloseTo(ground.y)
      expect(
        (output.x - ground.x) * (direction === "up" ? -1 : 1),
      ).toBeGreaterThan(0)
    }
  }
})
