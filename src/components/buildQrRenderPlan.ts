import type {
  QRCodeDesign,
  QRCodeLogoDesign,
  QRCodeModuleDesign,
  QRCodeLogoSafeShape,
  QRCodeModuleShape,
  QRCodeRadius,
} from "./types";
import type {
  QrCornerFrameInstruction,
  QrFinderRingInstruction,
  QrFrameInstruction,
  QrLogoInstruction,
  QrModuleInstruction,
  QrRenderPlan,
} from "./renderTypes";

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, n));
}

function getRadiusRatio(radius?: QRCodeRadius): number {
  if (!radius) return 0.35;
  if (typeof radius.ratio !== "number") return 0.35;
  return clamp(radius.ratio, 0, 1);
}

function normalizeModuleDesign(module?: QRCodeModuleDesign): {
  shape: QRCodeModuleShape;
  inset: number;
  radiusRatio: number;
  dotRadius: number;
} {
  const inset = clamp(module?.inset ?? 0, 0, 0.5);
  const radiusRatio = getRadiusRatio(module?.radius);
  // Se não informado, use padrão: dot ~ 0.35 e circle ~ 0.7 (ajustado conforme shape).
  const dotRadius = clamp(
    module?.dotRadius ?? (module?.shape === "circle" ? 0.7 : 0.35),
    0,
    1,
  );
  const inputShape: QRCodeModuleShape = module?.shape ?? "square";
  // “square” padrão deve virar malha conectada sem arredondar cantos.
  const shape: QRCodeModuleShape = inputShape === "square" ? "connectedSquare" : inputShape;
  return {
    shape,
    inset,
    radiusRatio,
    dotRadius,
  };
}

function logoToInstruction(args: {
  logo: QRCodeLogoDesign;
  moduleCount: number;
  quietZoneModules: number;
  backgroundColorDefault: string;
}): QrLogoInstruction {
  const { logo, moduleCount, quietZoneModules, backgroundColorDefault } = args;
  const safeZone = logo.safeZone;
  if (!safeZone) {
    throw new Error("design.logo.safeZone é obrigatório quando logo estiver definido.");
  }

  const holePadding = safeZone.paddingModules ?? 0;
  const holeSize = safeZone.sizeModules + holePadding * 2;
  const holeShape: QRCodeLogoSafeShape = safeZone.shape ?? "rounded";
  const holeRadiusRatio = getRadiusRatio(logo.radius);

  const cx = quietZoneModules + moduleCount / 2;
  const cy = quietZoneModules + moduleCount / 2;

  const holeRadius =
    holeShape === "circle" ? holeSize / 2 : Math.min(holeSize / 2, holeSize * holeRadiusRatio);

  const imageSize = logo.widthModules ?? safeZone.sizeModules;
  const imageX = cx - imageSize / 2;
  const imageY = cy - imageSize / 2;

  return {
    src: logo.src,
    alt: logo.alt,
    cx,
    cy,
    holeShape,
    holeSize,
    holePadding,
    holeRadius,
    backgroundColor: logo.backgroundColor ?? backgroundColorDefault,
    border: logo.border,
    imageSize,
    imageX,
    imageY,
  };
}

function isRemoteUrl(src: string): boolean {
  return /^https?:\/\//i.test(src.trim());
}

function isPointInsideLogoHole(args: {
  x: number;
  y: number;
  logo: QrLogoInstruction;
}): boolean {
  const { x, y, logo } = args;
  const dx = x - logo.cx;
  const dy = y - logo.cy;
  const half = logo.holeSize / 2;

  if (logo.holeShape === "circle") {
    return dx * dx + dy * dy <= half * half;
  }

  return Math.abs(dx) <= half && Math.abs(dy) <= half;
}

export function buildQrRenderPlan(args: {
  matrix: boolean[][];
  sizePx: number;
  marginModules: number;
  foregroundColor: string;
  backgroundColor: string;
  design?: QRCodeDesign;
}): QrRenderPlan {
  const { matrix, sizePx, marginModules, foregroundColor, backgroundColor, design } = args;

  const moduleCount = matrix.length;
  const quietZoneModules =
    design?.quietZone?.modules ?? marginModules;
  const totalModules = moduleCount + quietZoneModules * 2;
  const moduleSizePx = totalModules === 0 ? 0 : sizePx / totalModules;

  const effectiveBackgroundColor = design?.backgroundColor ?? design?.quietZone?.color ?? backgroundColor;
  const effectiveForegroundColor = design?.foregroundColor ?? foregroundColor;

  const shapeKind = design?.shape?.kind ?? "square";
  const shapePaddingModules = design?.shape?.paddingModules ?? 0;
  const shapeRadiusRatio = getRadiusRatio(design?.shape?.radius);
  const shapeRadius =
    shapeKind === "circle"
      ? (totalModules - shapePaddingModules * 2) / 2
      : Math.min(totalModules / 2, totalModules * shapeRadiusRatio);

  const moduleDesign = normalizeModuleDesign(design?.module);
  // Aplica overrides específicos para os finder patterns (cantos do QR).
  // Se `design.finder` não existir, cai no mesmo design dos módulos.
  const finderModuleDesign = normalizeModuleDesign({
    ...(design?.module ?? {}),
    ...(design?.finder ?? {}),
  });
  const finderForegroundColor = design?.finder?.foregroundColor ?? effectiveForegroundColor;
  const finderRenderMode = design?.finder?.renderMode ?? "modules";
  const cornerFrame =
    design?.quietZone?.cornerFrame && design.quietZone.cornerFrame.enabled !== false
      ? {
          color: design.quietZone.cornerFrame.color,
          widthModules: design.quietZone.cornerFrame.widthModules,
          lengthModules: design.quietZone.cornerFrame.lengthModules,
          offsetModules: design.quietZone.cornerFrame.offsetModules ?? 0,
          radius: getRadiusRatio(design.quietZone.cornerFrame.radius),
          style: design.quietZone.cornerFrame.style ?? "solid",
        }
      : undefined;
  const logo =
    design?.logo
      ? (() => {
          const allowRemote = design.security?.allowRemoteLogoSrc ?? true;
          if (!allowRemote && isRemoteUrl(design.logo.src)) {
            return undefined;
          }
          return logoToInstruction({
            logo: design.logo,
            moduleCount,
            quietZoneModules,
            backgroundColorDefault: effectiveBackgroundColor,
          });
        })()
      : undefined;

  const modules: QrModuleInstruction[] = [];
  const finderRings: QrFinderRingInstruction[] = [];
  const finderSize = 7;
  const isFinderCell = (x: number, y: number) =>
    (x < finderSize && y < finderSize) ||
    (x >= moduleCount - finderSize && y < finderSize) ||
    (x < finderSize && y >= moduleCount - finderSize);

  const isRenderableDarkCell = (x: number, y: number): boolean => {
    if (x < 0 || y < 0 || x >= moduleCount || y >= moduleCount) return false;
    if (!matrix[y]?.[x]) return false;

    const isFinder = isFinderCell(x, y);
    if (isFinder && finderRenderMode === "continuous") return false;

    if (logo) {
      const gridX = x + quietZoneModules;
      const gridY = y + quietZoneModules;
      const cx = gridX + 0.5;
      const cy = gridY + 0.5;
      if (isPointInsideLogoHole({ x: cx, y: cy, logo })) return false;
    }

    return true;
  };

  if (finderRenderMode === "continuous" && moduleCount >= finderSize) {
    const finderAnchors = [
      { x: 0, y: 0 },
      { x: moduleCount - finderSize, y: 0 },
      { x: 0, y: moduleCount - finderSize },
    ];

    const baseRadius = Math.min(3.5, 7 * finderModuleDesign.radiusRatio);
    const outerRadius = clamp(baseRadius, 0, finderSize / 2);
    const innerSize = 3;
    const innerOffset = 2;
    const innerRadius = clamp(Math.min(innerSize / 2, innerSize * finderModuleDesign.radiusRatio), 0, innerSize / 2);

    for (const anchor of finderAnchors) {
      finderRings.push({
        x: anchor.x + quietZoneModules,
        y: anchor.y + quietZoneModules,
        size: finderSize,
        color: finderForegroundColor,
        outerRadius,
        innerOffset,
        innerSize,
        innerRadius,
      });
    }
  }

  for (let y = 0; y < moduleCount; y += 1) {
    for (let x = 0; x < moduleCount; x += 1) {
      if (!isRenderableDarkCell(x, y)) continue;

      const gridX = x + quietZoneModules;
      const gridY = y + quietZoneModules;

      const isFinder = isFinderCell(x, y);

      const activeDesign = isFinder ? finderModuleDesign : moduleDesign;
      const activeColor = isFinder ? finderForegroundColor : effectiveForegroundColor;

      const inset = activeDesign.inset;
      const w = 1 - inset;
      const cornerRadius =
        activeDesign.shape === "rounded" ? Math.min(w / 2, w * activeDesign.radiusRatio) : 0;
      const r =
        activeDesign.shape === "dot" || activeDesign.shape === "circle"
        ? (w * activeDesign.dotRadius) / 2
        : 0;

      modules.push({
        x: gridX,
        y: gridY,
        color: activeColor,
        shape: activeDesign.shape,
        inset,
        radiusRatio: activeDesign.radiusRatio,
        dotRadius: activeDesign.dotRadius,
        cornerRadius,
        r,
        w,
        n: isRenderableDarkCell(x, y - 1),
        e: isRenderableDarkCell(x + 1, y),
        s: isRenderableDarkCell(x, y + 1),
        wDir: isRenderableDarkCell(x - 1, y),
      });
    }
  }

  const frame =
    design?.quietZone?.border
      ? {
          color: design.quietZone.border.color,
          widthModules: design.quietZone.border.widthModules,
          radius: design.quietZone.border.radius?.ratio,
        }
      : undefined;

  return {
    totalModules,
    quietZoneModules,
    moduleCount,
    sizePx,
    moduleSizePx,
    backgroundColor: effectiveBackgroundColor,
    foregroundColor: effectiveForegroundColor,
    shapeKind,
    shapeRadius,
    shapePaddingModules,
    frame,
    cornerFrame,
    modules,
    finderRings,
    logo,
  };
}

