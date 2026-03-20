export interface CornerFrameLayout {
    totalModules: number;
    offsetModules: number;
    lengthModules: number;
    radius: number;
}
export declare function getCornerFrameSegments(layout: CornerFrameLayout): {
    topLeft: {
        h: {
            x1: number;
            y1: number;
            x2: number;
            y2: number;
        };
        v: {
            x1: number;
            y1: number;
            x2: number;
            y2: number;
        };
    };
    topRight: {
        h: {
            x1: number;
            y1: number;
            x2: number;
            y2: number;
        };
        v: {
            x1: number;
            y1: number;
            x2: number;
            y2: number;
        };
    };
    bottomLeft: {
        h: {
            x1: number;
            y1: number;
            x2: number;
            y2: number;
        };
        v: {
            x1: number;
            y1: number;
            x2: number;
            y2: number;
        };
    };
    bottomRight: {
        h: {
            x1: number;
            y1: number;
            x2: number;
            y2: number;
        };
        v: {
            x1: number;
            y1: number;
            x2: number;
            y2: number;
        };
    };
};
export declare function getDashedPattern(widthModules: number): string;
