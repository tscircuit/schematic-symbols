import type { INode } from "svgson"
import { svgPathToPoints } from "./svgPathToPoints"

export function getBoundsOfSvgJson(svgJson: INode): {
  minX: number
  maxX: number
  minY: number
  maxY: number
  width: number
  height: number
  centerX: number
  centerY: number
} {
  let minX = Number.POSITIVE_INFINITY
  let maxX = Number.NEGATIVE_INFINITY
  let minY = Number.POSITIVE_INFINITY
  let maxY = Number.NEGATIVE_INFINITY

  function includePoint(x: number, y: number) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) return
    minX = Math.min(minX, x)
    maxX = Math.max(maxX, x)
    minY = Math.min(minY, y)
    maxY = Math.max(maxY, y)
  }

  function processNode(node: INode) {
    if (node.name === "path" && node.attributes.d) {
      const points = svgPathToPoints(node.attributes.d)

      for (const point of points) {
        includePoint(point.x, point.y)
      }
    }

    if (
      node.name === "circle" &&
      node.attributes.cx &&
      node.attributes.cy &&
      node.attributes.r
    ) {
      const cx = Number.parseFloat(node.attributes.cx)
      const cy = Number.parseFloat(node.attributes.cy)
      const r = Number.parseFloat(node.attributes.r)
      if (Number.isFinite(cx) && Number.isFinite(cy) && Number.isFinite(r)) {
        const radius = Math.abs(r)
        includePoint(cx - radius, cy - radius)
        includePoint(cx + radius, cy + radius)
      }
    }

    if (
      node.name === "rect" &&
      node.attributes.x &&
      node.attributes.y &&
      node.attributes.width &&
      node.attributes.height
    ) {
      const x = Number.parseFloat(node.attributes.x)
      const y = Number.parseFloat(node.attributes.y)
      const width = Number.parseFloat(node.attributes.width)
      const height = Number.parseFloat(node.attributes.height)
      if (
        Number.isFinite(x) &&
        Number.isFinite(y) &&
        Number.isFinite(width) &&
        Number.isFinite(height)
      ) {
        includePoint(x, y)
        includePoint(x + width, y + height)
      }
    }

    if (node.name === "text" && node.attributes.x && node.attributes.y) {
      const x = Number.parseFloat(node.attributes.x)
      const y = Number.parseFloat(node.attributes.y)

      includePoint(x, y)
    }

    if (node.children) {
      node.children.forEach(processNode)
    }
  }

  processNode(svgJson)

  if (!Number.isFinite(minX)) {
    return {
      minX: 0,
      maxX: 0,
      minY: 0,
      maxY: 0,
      width: 0,
      height: 0,
      centerX: 0,
      centerY: 0,
    }
  }

  const width = Math.abs(maxX - minX)
  const height = Math.abs(maxY - minY)
  const centerX = (minX + maxX) / 2
  const centerY = (minY + maxY) / 2

  return { minX, maxX, minY, maxY, width, height, centerX, centerY }
}
