export type QrErrorCode =
  | "INVALID_VALUE"
  | "INPUT_TOO_LONG"
  | "UNSUPPORTED_VERSION";

export class QRCodeCoreError extends Error {
  readonly code: QrErrorCode;

  constructor(code: QrErrorCode, message: string) {
    super(message);
    this.name = "QRCodeCoreError";
    this.code = code;
  }
}

export class InvalidQRCodeValueError extends Error {
  constructor(message = "Valor inválido para QRCode.") {
    super(message);
    this.name = "InvalidQRCodeValueError";
  }
}

export class UnsupportedVersionError extends Error {
  constructor(message = "Versão de QRCode não suportada.") {
    super(message);
    this.name = "UnsupportedVersionError";
  }
}

