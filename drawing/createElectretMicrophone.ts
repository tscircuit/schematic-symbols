import svgJson from "assets/generated/electret_microphone.json"
import { modifySymbol } from "./modify-symbol/modify-symbol"
import type { SchSymbol } from "./types"
import { getBoundsOfPrimitives } from "./utils/getBoundsOfPrimitives"

export function createElectretMicrophone(
  orientation: "right" | "left" | "up" | "down",
): SchSymbol {
  const symbol = modifySymbol(svgJson)
    .labelPort("left1", ["2", "neg", "gnd"])
    .labelPort("left2", ["1", "pos", "out"])
    .changeTextAnchor("{REF}", "middle_bottom")
    .changeTextAnchor("{VAL}", "middle_top")
    .rotateRightFacingSymbol(orientation)
    .build()

  // Both leads leave on one side. Frame the entire capsule in the preview.
  const { minX, minY, maxX, maxY } = getBoundsOfPrimitives(symbol.primitives)
  return { ...symbol, center: { x: (minX + maxX) / 2, y: (minY + maxY) / 2 } }
}
