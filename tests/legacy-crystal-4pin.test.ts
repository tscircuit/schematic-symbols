import { expect, test } from "bun:test"
import { getSvg } from "../drawing/getSvg"
import type { SchSymbol } from "../drawing/types"
import symbols from "../generated/symbols-index"

test("four-pin crystals retain their previous artwork for saved circuits", () => {
  for (const direction of ["right", "left", "up", "down"] as const) {
    const symbol: SchSymbol = symbols[`crystal_4pin_${direction}`]
    expect(symbol.legacyVariants).toHaveLength(1)
    const legacy = symbol.legacyVariants![0]!
    for (const pinNumber of ["1", "2", "3", "4"]) {
      expect(
        legacy.ports.filter((port) => port.labels.includes(pinNumber)),
      ).toHaveLength(1)
    }
    expect(
      getSvg(legacy, { width: 300, height: 300, debug: true }),
    ).toMatchSvgSnapshot(import.meta.path, `crystal_4pin_legacy_${direction}`)
  }
})
