import type { SchSymbol } from "./types"

export function resizeSymbol(
  symbol: SchSymbol,
  newSize: { width?: number; height?: number },
): SchSymbol {
  const { width: oldWidth, height: oldHeight } = symbol.size
  let scaleX = 1
  let scaleY = 1

  if (newSize.width !== undefined && newSize.height !== undefined) {
    scaleX =
      oldWidth !== 0 ? newSize.width / oldWidth : newSize.width === 0 ? 0 : 1
    scaleY =
      oldHeight !== 0
        ? newSize.height / oldHeight
        : newSize.height === 0
          ? 0
          : 1
  } else if (newSize.width !== undefined) {
    scaleX = scaleY =
      oldWidth !== 0 ? newSize.width / oldWidth : newSize.width === 0 ? 0 : 1
  } else if (newSize.height !== undefined) {
    scaleX = scaleY =
      oldHeight !== 0
        ? newSize.height / oldHeight
        : newSize.height === 0
          ? 0
          : 1
  }

  const uniformScale = Math.min(Math.abs(scaleX), Math.abs(scaleY))
  const resizedPrimitives = symbol.primitives.map((primitive) => {
    switch (primitive.type) {
      case "path":
        return {
          ...primitive,
          points: primitive.points.map((point) => ({
            x: point.x * scaleX,
            y: point.y * scaleY,
          })),
        }
      case "text":
        return {
          ...primitive,
          x: primitive.x * scaleX,
          y: primitive.y * scaleY,
          fontSize:
            primitive.fontSize !== undefined
              ? primitive.fontSize * uniformScale
              : undefined,
        }
      case "circle":
        return {
          ...primitive,
          x: primitive.x * scaleX,
          y: primitive.y * scaleY,
          radius: primitive.radius * uniformScale,
        }
      case "box":
        return {
          ...primitive,
          x: primitive.x * scaleX,
          y: primitive.y * scaleY,
          width: primitive.width * scaleX,
          height: primitive.height * scaleY,
        }
      default:
        return primitive
    }
  })

  return {
    ...symbol,
    primitives: resizedPrimitives,
    center: {
      x: symbol.center.x * scaleX,
      y: symbol.center.y * scaleY,
    },
    ports: symbol.ports.map((port) => ({
      ...port,
      x: port.x * scaleX,
      y: port.y * scaleY,
    })),
    size: {
      width: newSize.width !== undefined ? newSize.width : oldWidth * scaleX,
      height:
        newSize.height !== undefined ? newSize.height : oldHeight * scaleY,
    },
  }
}
