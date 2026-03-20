export interface CornerFrameLayout {
  totalModules: number;
  offsetModules: number;
  lengthModules: number;
  radius: number;
}

export function getCornerFrameSegments(layout: CornerFrameLayout) {
  const { totalModules, offsetModules: o, lengthModules: l, radius: r } = layout;
  return {
    topLeft: {
      h: { x1: o + l, y1: o, x2: o + r, y2: o },
      v: { x1: o, y1: o + l, x2: o, y2: o + r },
    },
    topRight: {
      h: { x1: totalModules - o - l, y1: o, x2: totalModules - o - r, y2: o },
      v: { x1: totalModules - o, y1: o + l, x2: totalModules - o, y2: o + r },
    },
    bottomLeft: {
      h: { x1: o + l, y1: totalModules - o, x2: o + r, y2: totalModules - o },
      v: { x1: o, y1: totalModules - o - l, x2: o, y2: totalModules - o - r },
    },
    bottomRight: {
      h: {
        x1: totalModules - o - l,
        y1: totalModules - o,
        x2: totalModules - o - r,
        y2: totalModules - o,
      },
      v: {
        x1: totalModules - o,
        y1: totalModules - o - l,
        x2: totalModules - o,
        y2: totalModules - o - r,
      },
    },
  };
}

export function getDashedPattern(widthModules: number): string {
  return `${Math.max(1, widthModules * 2)} ${Math.max(1, widthModules * 1.5)}`;
}

