import type { SchSymbol } from "./types"

export const withoutBjtEnclosure = (symbol: SchSymbol) => ({
  ...symbol,
  primitives: symbol.primitives.filter(
    (primitive): boolean => primitive.type !== "circle",
  ),
})
