export type QrErrorCode = "INVALID_VALUE" | "INPUT_TOO_LONG" | "UNSUPPORTED_VERSION";
export declare class QRCodeCoreError extends Error {
    readonly code: QrErrorCode;
    constructor(code: QrErrorCode, message: string);
}
export declare class InvalidQRCodeValueError extends Error {
    constructor(message?: string);
}
export declare class UnsupportedVersionError extends Error {
    constructor(message?: string);
}
