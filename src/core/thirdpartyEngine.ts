import type { ErrorCorrectionLevel, QRCodeCoreResult } from "./types";
import { QRCodeCoreError } from "./errors";
import { qrcode } from "./thirdparty/kazuhiko-qrcode";
import { stringToBytes as utf8StringToBytes } from "./thirdparty/kazuhiko-qrcode-utf8";
import { stringToBytes as sjisStringToBytes } from "./thirdparty/kazuhiko-qrcode-sjis";

type ThirdpartyMode = "Numeric" | "Alphanumeric" | "Byte" | "Kanji";

const ALPHANUMERIC_CHARSET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";

function isNumericChar(c: string): boolean {
  return /^[0-9]$/.test(c);
}

function isAlphanumericChar(c: string): boolean {
  return ALPHANUMERIC_CHARSET.includes(c);
}

function canEncodeKanjiChar(c: string): boolean {
  try {
    const bytes: number[] = sjisStringToBytes(c);
    if (!Array.isArray(bytes) || bytes.length !== 2) return false;
    const code = (bytes[0] << 8) | bytes[1];
    return (0x8140 <= code && code <= 0x9ffc) || (0xe040 <= code && code <= 0xebbf);
  } catch {
    return false;
  }
}

function charMode(c: string): ThirdpartyMode {
  if (isNumericChar(c)) return "Numeric";
  if (isAlphanumericChar(c)) return "Alphanumeric";
  if (canEncodeKanjiChar(c)) return "Kanji";
  return "Byte";
}

export interface ThirdpartyEngineOptions {
  value: string;
  level: ErrorCorrectionLevel;
  /**
   * Versão fixa (1–40). Se 0 ou undefined, o third-party escolherá a menor possível.
   */
  version?: number;
}

export function generateWithThirdparty(options: ThirdpartyEngineOptions): QRCodeCoreResult {
  const { value, level } = options;
  const typeNumber = options.version ?? 0;

  try {
    const qr = qrcode(typeNumber, level) as any;

    const segments: Array<{ mode: ThirdpartyMode; text: string }> = [];
    if (value.length > 0) {
      let currentMode: ThirdpartyMode = charMode(value[0]);
      let currentText = value[0];
      for (let i = 1; i < value.length; i += 1) {
        const m = charMode(value[i]);
        if (m === currentMode) {
          currentText += value[i];
          continue;
        }
        segments.push({ mode: currentMode, text: currentText });
        currentMode = m;
        currentText = value[i];
      }
      segments.push({ mode: currentMode, text: currentText });
    }

    for (const seg of segments) {
      if (seg.mode === "Kanji") {
        qr.stringToBytes = sjisStringToBytes;
        qr.addData(seg.text, "Kanji");
      } else if (seg.mode === "Byte") {
        qr.stringToBytes = utf8StringToBytes;
        qr.addData(seg.text, "Byte");
      } else {
        qr.addData(seg.text, seg.mode);
      }
    }

    qr.make();

    const moduleCount = qr.getModuleCount();
    const version = (moduleCount - 17) / 4;
    if (!Number.isInteger(version) || version < 1 || version > 40) {
      throw new QRCodeCoreError(
        "UNSUPPORTED_VERSION",
        `Versão inválida calculada a partir de moduleCount=${moduleCount}.`,
      );
    }

    const matrix: boolean[][] = Array.from({ length: moduleCount }, () =>
      new Array<boolean>(moduleCount).fill(false),
    );

    for (let y = 0; y < moduleCount; y += 1) {
      for (let x = 0; x < moduleCount; x += 1) {
        matrix[y][x] = qr.isDark(y, x);
      }
    }

    return {
      matrix,
      version,
      size: moduleCount,
      level,
    };
  } catch (err) {
    if (err instanceof QRCodeCoreError) {
      throw err;
    }
    const message = err instanceof Error ? err.message : String(err);
    throw new QRCodeCoreError("UNSUPPORTED_VERSION", message);
  }
}

