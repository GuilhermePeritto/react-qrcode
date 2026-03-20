import type { QRCodeCoreResult } from "../core/types";
export interface UseQRCodeOptions {
    value: string;
    level?: "L" | "M" | "Q" | "H";
}
export interface UseQRCodeResult extends QRCodeCoreResult {
    error?: Error;
}
export declare function useQRCode({ value, level }: UseQRCodeOptions): UseQRCodeResult;
