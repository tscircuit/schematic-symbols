import { describe, expect, test } from "bun:test"
import { parseSVG } from "svg-path-parser"
import { pathToSvgD } from "../drawing/pathToSvgD"
import { isSvgData } from "../drawing/typeguards"
import { getBoundsOfSvgJson } from "../scripts/lib/getBoundsOfSvgJson"
import { serializeSvgPathCommands } from "../scripts/lib/serializeSvgPathCommands"
import { svgPathToPoints } from "../scripts/lib/svgPathToPoints"

describe("serializeSvgPathCommands", () => {
  test("serializes smooth cubic S and s commands using x2,y2 instead of undefined", () => {
    const absCommands = parseSVG("M 0 0 S 10 20 30 40")
    expect(serializeSvgPathCommands(absCommands)).toBe("M0,0 S10,20 30,40")

    const relCommands = parseSVG("m 0 0 s 5 6 7 8")
    expect(serializeSvgPathCommands(relCommands)).toBe("M0,0 s5,6 7,8")
  })
})

describe("svgPathToPoints", () => {
  test("includes actual control points for S (x2,y2) and Q (x1,y1) commands", () => {
    expect(svgPathToPoints("M 0 0 S 10 20 30 40")).toContainEqual({
      x: 10,
      y: 20,
    })
    expect(svgPathToPoints("M 0 0 Q 15 25 30 0")).toContainEqual({
      x: 15,
      y: 25,
    })
  })
})

describe("getBoundsOfSvgJson", () => {
  test("returns zero bounds for empty SVG and ignores non-finite attribute values", () => {
    const empty = getBoundsOfSvgJson({
      name: "svg",
      type: "element",
      value: "",
      attributes: {},
      children: [],
    })
    expect(empty).toEqual({
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
      width: 0,
      height: 0,
      centerX: 0,
      centerY: 0,
    })

    const withInvalidAndValid = getBoundsOfSvgJson({
      name: "svg",
      type: "element",
      value: "",
      attributes: {},
      children: [
        {
          name: "circle",
          type: "element",
          value: "",
          attributes: { cx: "not-a-number", cy: "0", r: "5" },
          children: [],
        },
        {
          name: "rect",
          type: "element",
          value: "",
          attributes: { x: "10", y: "20", width: "-4", height: "6" },
          children: [],
        },
      ],
    })
    expect(withInvalidAndValid).toEqual({
      minX: 6,
      maxX: 10,
      minY: 20,
      maxY: 26,
      width: 4,
      height: 6,
      centerX: 8,
      centerY: 23,
    })
  })
})

describe("isSvgData", () => {
  test("returns false instead of throwing TypeError when nested maps are null", () => {
    const validBounds = {
      minX: 0,
      maxX: 10,
      minY: 0,
      maxY: 10,
      width: 10,
      height: 10,
      centerX: 5,
      centerY: 5,
    }
    expect(
      isSvgData({
        paths: null,
        texts: {},
        refblocks: {},
        circles: {},
        bounds: validBounds,
      }),
    ).toBe(false)
    expect(
      isSvgData({
        paths: {},
        texts: null,
        refblocks: {},
        circles: {},
        bounds: validBounds,
      }),
    ).toBe(false)
    expect(
      isSvgData({
        paths: {},
        texts: {},
        refblocks: null,
        circles: {},
        bounds: validBounds,
      }),
    ).toBe(false)
    expect(
      isSvgData({
        paths: {},
        texts: {},
        refblocks: {},
        circles: null,
        bounds: validBounds,
      }),
    ).toBe(false)
  })
})

describe("pathToSvgD", () => {
  test("returns empty string for empty points even when closed is true", () => {
    expect(pathToSvgD([], { closed: true })).toBe("")
    expect(pathToSvgD([], { closed: false })).toBe("")
  })
})
