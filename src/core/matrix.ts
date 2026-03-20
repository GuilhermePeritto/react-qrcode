import type { ErrorCorrectionLevel } from "./types";
import { buildQRCodeMatrixV1 } from "./matrixBuilder";

export interface BuildMatrixOptions {
  version: number;
  level: ErrorCorrectionLevel;
  dataBits: number[];
}

export function buildMatrix(options: BuildMatrixOptions): boolean[][] {
  const { version } = options;

  if (version === 1) {
    return buildQRCodeMatrixV1({
      level: options.level,
      dataBits: options.dataBits,
    });
  }

  throw new Error(`Versão ${version} ainda não suportada pela engine própria.`);
}

