import type { QRCodeGenerateOptions, QRCodeCoreResult } from "./types";
import { QRCodeCoreError } from "./errors";
import { generateWithThirdparty } from "./thirdpartyEngine";

export function generateQRCodeMatrix(
  value: string,
  options: QRCodeGenerateOptions = {},
): QRCodeCoreResult {
  const allowEmpty = options.allowEmpty ?? false;
  if (!allowEmpty && !value) {
    throw new QRCodeCoreError("INVALID_VALUE", "QRCode value não pode ser vazio.");
  }
  const maxInputLength = options.maxInputLength ?? 4096;
  if (value.length > maxInputLength) {
    throw new QRCodeCoreError(
      "INPUT_TOO_LONG",
      `QRCode value excede o limite configurado (${maxInputLength} caracteres).`,
    );
  }

  const level = options.level ?? "M";
  const version = options.version;

  return generateWithThirdparty({
    value,
    level,
    version,
  });
}

