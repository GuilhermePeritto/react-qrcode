import type { ErrorCorrectionLevel, QRCodeCoreResult } from "./types";
export interface ThirdpartyEngineOptions {
    value: string;
    level: ErrorCorrectionLevel;
    /**
     * Versão fixa (1–40). Se 0 ou undefined, o third-party escolherá a menor possível.
     */
    version?: number;
}
export declare function generateWithThirdparty(options: ThirdpartyEngineOptions): QRCodeCoreResult;
