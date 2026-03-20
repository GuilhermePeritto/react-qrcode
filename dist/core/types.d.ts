export type ErrorCorrectionLevel = "L" | "M" | "Q" | "H";
export interface QRCodeGenerateOptions {
    /**
     * Nível de correção de erro. Default: "M".
     */
    level?: ErrorCorrectionLevel;
    /**
     * Versão fixa do QRCode (1–40). Se omitida, a menor versão possível será escolhida.
     */
    version?: number;
    /**
     * Limite de tamanho (em caracteres) para entrada.
     * Se excedido, a geração lança erro antes de processar o payload.
     */
    maxInputLength?: number;
    /**
     * Quando true, permite `value` vazio (string vazia) sem lançar erro.
     * Útil para cenários onde o chamador prefere tratar o fallback manualmente.
     * Default: false.
     */
    allowEmpty?: boolean;
}
export interface QRCodeCoreResult {
    /**
     * Matriz booleana do QRCode. true = módulo preenchido, false = vazio.
     */
    matrix: boolean[][];
    /**
     * Versão efetivamente utilizada (1–40).
     */
    version: number;
    /**
     * Tamanho da matriz (número de módulos por lado).
     */
    size: number;
    /**
     * Nível de correção de erro utilizado.
     */
    level: ErrorCorrectionLevel;
}
