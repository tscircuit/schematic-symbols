// Preserved from schematic-symbols 0.0.248 for previously saved circuits.
import svgJson from "assets/generated/crystal_4pin_legacy.json"
import { modifySymbol } from "drawing/modify-symbol/modify-symbol"

export default modifySymbol(svgJson)
  .labelPort("top1", ["2", "gnd1"])
  .labelPort("bottom1", ["4", "gnd2"])
  .labelPort("left1", ["3"])
  .labelPort("right1", ["1"])
  .changeTextAnchor("{REF}", "bottom_left")
  .changeTextAnchor("{VAL}", "top_left")
  .build()
