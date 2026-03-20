export type QrModuleInstruction = {
    x: number;
    y: number;
    color: string;
    shape: import("./types").QRCodeModuleShape;
    inset: number;
    radiusRatio: number;
    dotRadius: number;
    cornerRadius: number;
    r: number;
    w: number;
    n?: boolean;
    e?: boolean;
    s?: boolean;
    wDir?: boolean;
};
export type QrLogoInstruction = {
    src: string;
    alt?: string;
    cx: number;
    cy: number;
    holeShape: import("./types").QRCodeLogoSafeShape;
    holeSize: number;
    holePadding: number;
    holeRadius: number;
    backgroundColor: string;
    border?: {
        color: string;
        widthModules: number;
    };
    imageSize: number;
    imageX: number;
    imageY: number;
};
export type QrFrameInstruction = {
    color: string;
    widthModules: number;
    radius?: number;
};
export type QrFinderRingInstruction = {
    x: number;
    y: number;
    size: number;
    color: string;
    outerRadius: number;
    innerOffset: number;
    innerSize: number;
    innerRadius: number;
};
export type QrCornerFrameInstruction = {
    color: string;
    widthModules: number;
    lengthModules: number;
    offsetModules: number;
    radius: number;
    style: "solid" | "dashed";
};
export type QrRenderPlan = {
    totalModules: number;
    quietZoneModules: number;
    moduleCount: number;
    sizePx: number;
    moduleSizePx: number;
    backgroundColor: string;
    foregroundColor: string;
    shapeKind: "square" | "rounded" | "circle";
    shapeRadius?: number;
    shapePaddingModules: number;
    frame?: QrFrameInstruction;
    cornerFrame?: QrCornerFrameInstruction;
    modules: QrModuleInstruction[];
    finderRings: QrFinderRingInstruction[];
    logo?: QrLogoInstruction;
};
