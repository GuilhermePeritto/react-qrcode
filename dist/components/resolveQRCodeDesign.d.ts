import type { QRCodeDesign, QRCodeVariantPresets, QRCodeVariant } from "./types";
export declare const QR_CODE_VARIANT_PRESETS: QRCodeVariantPresets;
export declare function resolveQRCodeDesign(variant: QRCodeVariant | undefined, design: QRCodeDesign | undefined, color?: string): QRCodeDesign | undefined;
