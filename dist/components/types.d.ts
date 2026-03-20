import type React from "react";
export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";
export type QRCodeRenderType = "svg" | "canvas";
export type QRCodeModuleShape = "square" | "rounded" | "dot" | "circle" | "connectedSquare" | "connectedSquircle" | "connectedBlob";
export type QRCodeLogoSafeShape = "square" | "rounded" | "circle";
export interface QRCodeRadius {
    /**
     * Raio relativo ao tamanho do módulo (0..1).
     * Ex.: 0.35 => rx/ry ~ 35% do módulo (ou do safe zone).
     */
    ratio: number;
}
export interface QRCodeQuietZoneDesign {
    /** Número de módulos de quiet zone (equivale ao `margin`). */
    modules?: number;
    /** Cor do fundo na área vazia (se não definido, usa `backgroundColor`). */
    color?: string;
    /** Borda externa opcional do QR (inclui quiet zone). */
    border?: {
        color: string;
        /** Largura da borda em módulos. */
        widthModules: number;
        radius?: QRCodeRadius;
    };
    /**
     * Moldura por cantos (estilo scan corners) com controle detalhado.
     * Útil para layouts de scanner ou peças gráficas.
     */
    cornerFrame?: {
        enabled?: boolean;
        color: string;
        widthModules: number;
        lengthModules: number;
        offsetModules?: number;
        radius?: QRCodeRadius;
        style?: "solid" | "dashed";
    };
}
export type QRCodeShapeKind = "square" | "rounded" | "circle";
export interface QRCodeShapeDesign {
    /** Forma global do QRCode (área visível / máscara). */
    kind?: QRCodeShapeKind;
    /** Raio relativo para modos rounded/circle (0..1). */
    radius?: QRCodeRadius;
    /**
     * Padding extra (em módulos) para encolher ligeiramente o QR dentro da forma.
     * Útil para dar “respiro” em círculos.
     */
    paddingModules?: number;
}
export interface QRCodeModuleDesign {
    shape?: QRCodeModuleShape;
    /** Arredondamento para shape="rounded". */
    radius?: QRCodeRadius;
    /**
     * “Inset” do módulo (0..0.5). Encolhe o módulo dentro da sua célula
     * para evitar gaps por causa do arredondamento.
     */
    inset?: number;
    /**
     * Para shape="dot"|"circle": raio relativo ao módulo (0..1).
     * Ex.: 0.45 => bolinha com ~45% do tamanho do módulo (convertido para raio real).
     */
    dotRadius?: number;
}
export type QRCodeFinderDesign = QRCodeModuleDesign & {
    /** Cor dos módulos dos padrões de posição (finders). */
    foregroundColor?: string;
    /**
     * Modo de renderização dos finders:
     * - "modules": usa os módulos individuais (comportamento atual/default)
     * - "continuous": desenha anéis contínuos arredondados
     */
    renderMode?: "modules" | "continuous";
};
export interface QRCodeLogoDesign {
    /** URL ou data URL (serializável). */
    src: string;
    alt?: string;
    /**
     * Tamanho do logo em módulos (pode ser menor/igual ao safe zone).
     * Se omitido, usa `safeZone.sizeModules`.
     */
    widthModules?: number;
    safeZone?: {
        shape?: QRCodeLogoSafeShape;
        /** Largura/diâmetro do safe zone em módulos. */
        sizeModules: number;
        /** Expansão extra (em módulos) ao redor do logo. */
        paddingModules?: number;
    };
    /** Cor do “fundo por baixo” do logo (se não definida, usa `backgroundColor`). */
    backgroundColor?: string;
    /** Arredondamento (para shapes rounded/circle). */
    radius?: QRCodeRadius;
    border?: {
        color: string;
        widthModules: number;
    };
}
export interface QRCodeDesign {
    foregroundColor?: string;
    backgroundColor?: string;
    quietZone?: QRCodeQuietZoneDesign;
    /** Forma global/máscara do QR (quadrado, arredondado, círculo). */
    shape?: QRCodeShapeDesign;
    module?: QRCodeModuleDesign;
    /**
     * Override específico dos padrões de posição (finders):
     * forma, inset, raio e cor apenas dos finders.
     */
    finder?: QRCodeFinderDesign;
    logo?: QRCodeLogoDesign;
    security?: {
        /**
         * Quando false, bloqueia logos com URL remota (http/https).
         * Data URLs e caminhos relativos permanecem permitidos.
         */
        allowRemoteLogoSrc?: boolean;
    };
    moduleScope?: "all" | "dataOnly";
}
export type QRCodeVariant = "default" | "rounded" | "dots" | "connected" | "connectedBlob" | "frame" | "scanCornersDashed" | "circleOutline" | "circleFilled" | "circleOutlineInverted" | "circleFilledInverted" | "connectedInverted" | "frameInverted" | "scanCornersDashedInverted" | "tightSquares" | "finderRoundedStrong" | "custom";
export type QRCodePresetVariant = Exclude<QRCodeVariant, "custom">;
export type QRCodeVariantPresets = Record<QRCodePresetVariant, QRCodeDesign>;
type QRCodeBaseProps = {
    value: string;
    size?: number;
    margin?: number;
    /**
     * Cor principal do QR (foreground: módulos + finders + elementos que usam “cor do traço”).
     * Se informado, tem precedência sobre `foregroundColor`.
     */
    color?: string;
    foregroundColor?: string;
    backgroundColor?: string;
    level?: ErrorCorrectionLevel;
    /**
     * Design serializável para estilização do QR (sem dependências externas).
     * Se definido, pode sobrescrever `foregroundColor/backgroundColor` e `margin`.
     */
    design?: QRCodeDesign;
    className?: string;
    style?: React.CSSProperties;
    /**
     * Tipo de renderização do QRCode.
     * - "svg" (default)
     * - "canvas"
     */
    type?: QRCodeRenderType;
    "aria-label"?: string;
};
export type QRCodePresetProps = QRCodeBaseProps & {
    variant?: QRCodePresetVariant;
    design?: QRCodeDesign;
};
export type QRCodeCustomProps = Omit<QRCodeBaseProps, "design"> & {
    variant: "custom";
    design: QRCodeDesign;
};
export type QRCodeProps = QRCodePresetProps | QRCodeCustomProps;
export {};
