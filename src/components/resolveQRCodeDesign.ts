import type {
  QRCodeDesign,
  QRCodePresetVariant,
  QRCodeVariantPresets,
  QRCodeVariant,
} from "./types";

const BASE_PRESET: QRCodeDesign = {};

export const QR_CODE_VARIANT_PRESETS: QRCodeVariantPresets = {
  default: BASE_PRESET,
  rounded: {
    shape: { kind: "rounded", radius: { ratio: 0.16 } },
    module: { shape: "rounded", radius: { ratio: 0.35 }, inset: 0.12 },
    finder: { shape: "rounded", radius: { ratio: 0.35 } },
  },
  dots: {
    module: { shape: "dot", dotRadius: 0.86, inset: 0.08 },
    finder: { shape: "rounded", radius: { ratio: 0.32 } },
  },
  circleOutline: {
    shape: { kind: "circle", radius: { ratio: 0.5 }, paddingModules: 0.5 },
    quietZone: {
      modules: 7,
      color: "#ffffff",
      border: { color: "#000000", widthModules: 0.6, radius: { ratio: 0.5 } },
    },
    module: { shape: "square", inset: 0 },
  },
  circleFilled: {
    shape: { kind: "circle", radius: { ratio: 0.5 }, paddingModules: 0.5 },
    quietZone: {
      modules: 7,
      color: "#ffffff",
    },
    module: { shape: "square", inset: 0 },
  },
  circleOutlineInverted: {
    foregroundColor: "#ffffff",
    shape: { kind: "circle", radius: { ratio: 0.5 }, paddingModules: 0.5 },
    quietZone: {
      modules: 7,
      color: "#000000",
      border: { color: "#ffffff", widthModules: 0.6, radius: { ratio: 0.5 } },
    },
    module: { shape: "square", inset: 0 },
  },
  circleFilledInverted: {
    foregroundColor: "#ffffff",
    shape: { kind: "circle", radius: { ratio: 0.5 }, paddingModules: 0.5 },
    quietZone: {
      modules: 7,
      color: "#000000",
    },
    module: { shape: "square", inset: 0 },
  },
  connected: {
    module: { shape: "connectedSquircle", inset: 0.06 },
    // Menos arredondado nos cantos dos finders (evita “100% round”).
    finder: { renderMode: "continuous", shape: "rounded", radius: { ratio: 0.38 } },
  },
  connectedInverted: {
    foregroundColor: "#ffffff",
    backgroundColor: "#000000",
    module: { shape: "connectedSquircle", inset: 0.06 },
    finder: { renderMode: "continuous", shape: "rounded", radius: { ratio: 0.38 } },
  },
  connectedBlob: {
    module: { shape: "connectedBlob", inset: 0.08 },
  },
  frame: {
    module: { shape: "connectedSquircle", inset: 0.06 },
    quietZone: {
      modules: 5,
      cornerFrame: {
        enabled: true,
        color: "#000000",
        widthModules: 0.45,
        lengthModules: 3.2,
        offsetModules: 0.8,
        radius: { ratio: 0.3 },
        style: "solid",
      },
    },
  },
  frameInverted: {
    foregroundColor: "#ffffff",
    backgroundColor: "#000000",
    module: { shape: "connectedSquircle", inset: 0.06 },
    quietZone: {
      modules: 5,
      cornerFrame: {
        enabled: true,
        color: "#ffffff",
        widthModules: 0.45,
        lengthModules: 3.2,
        offsetModules: 0.8,
        radius: { ratio: 0.3 },
        style: "solid",
      },
    },
  },
  scanCornersDashed: {
    module: { shape: "connectedBlob", inset: 0.1 },
    quietZone: {
      modules: 5,
      cornerFrame: {
        enabled: true,
        color: "#000000",
        widthModules: 0.4,
        lengthModules: 3,
        offsetModules: 0.9,
        radius: { ratio: 0.25 },
        style: "dashed",
      },
    },
  },
  scanCornersDashedInverted: {
    foregroundColor: "#ffffff",
    backgroundColor: "#000000",
    module: { shape: "connectedBlob", inset: 0.1 },
    quietZone: {
      modules: 5,
      cornerFrame: {
        enabled: true,
        color: "#ffffff",
        widthModules: 0.4,
        lengthModules: 3,
        offsetModules: 0.9,
        radius: { ratio: 0.25 },
        style: "dashed",
      },
    },
  },
  tightSquares: {
    module: { shape: "square", inset: 0 },
  },
  finderRoundedStrong: {
    module: { shape: "rounded", inset: 0.12, radius: { ratio: 0.25 } },
    finder: { shape: "rounded", inset: 0, radius: { ratio: 0.85 } },
  },
};

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function mergeDesign(
  base: QRCodeDesign,
  override?: QRCodeDesign,
): QRCodeDesign {
  if (!override) return base;

  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(override) as Array<keyof QRCodeDesign>) {
    const nextValue = override[key];
    if (nextValue === undefined) continue;

    const prevValue = out[key as string];
    if (isPlainObject(prevValue) && isPlainObject(nextValue)) {
      out[key as string] = mergeDesign(
        prevValue as QRCodeDesign,
        nextValue as QRCodeDesign,
      );
      continue;
    }

    out[key as string] = nextValue;
  }

  return out as QRCodeDesign;
}

function applyColorToDesign(design: QRCodeDesign, color: string): QRCodeDesign {
  // Mantém o resto do design, mas força todas as partes que dependem do “foreground”
  // a usarem a mesma cor.
  const out: QRCodeDesign = { ...design };

  out.foregroundColor = color;

  if (out.finder) {
    out.finder = { ...out.finder, foregroundColor: color };
  }

  if (out.quietZone?.cornerFrame) {
    out.quietZone = {
      ...out.quietZone,
      cornerFrame: { ...out.quietZone.cornerFrame, color },
    };
  }

  if (out.quietZone?.border) {
    out.quietZone = {
      ...out.quietZone,
      border: { ...out.quietZone.border, color },
    };
  }

  if (out.logo?.border) {
    out.logo = { ...out.logo, border: { ...out.logo.border, color } };
  }

  return out;
}

export function resolveQRCodeDesign(
  variant: QRCodeVariant | undefined,
  design: QRCodeDesign | undefined,
  color?: string,
): QRCodeDesign | undefined {
  if (variant === "custom") {
    if (!design) return design;
    return color ? applyColorToDesign(design, color) : design;
  }

  const presetKey: QRCodePresetVariant = variant ?? "default";
  const preset = QR_CODE_VARIANT_PRESETS[presetKey] ?? BASE_PRESET;
  const merged = mergeDesign(preset, design);
  return color ? applyColorToDesign(merged, color) : merged;
}
