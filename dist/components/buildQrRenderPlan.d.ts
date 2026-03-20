import type { QRCodeDesign } from "./types";
import type { QrRenderPlan } from "./renderTypes";
export declare function buildQrRenderPlan(args: {
    matrix: boolean[][];
    sizePx: number;
    marginModules: number;
    foregroundColor: string;
    backgroundColor: string;
    design?: QRCodeDesign;
}): QrRenderPlan;
