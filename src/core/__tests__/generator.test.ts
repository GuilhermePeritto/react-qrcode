import { describe, it, expect } from "vitest";
import { generateQRCodeMatrix } from "../../core/generator";
import { QRCodeCoreError } from "../../core/errors";
import { getFormatBitsV1 } from "../../core/matrixBuilder";

describe("generateQRCodeMatrix", () => {
  it("gera uma matriz para um valor simples", () => {
    const result = generateQRCodeMatrix("HELLO", { level: "M" });
    expect(result.matrix.length).toBeGreaterThan(0);
    expect(result.size).toBe(result.matrix.length);
  });

  it("gera matriz v1 (21x21) sem null e com dark module correto", () => {
    const { matrix } = generateQRCodeMatrix("HELLO", { level: "M" });

    expect(matrix.length).toBe(21);
    expect(matrix.every((row) => row.length === 21)).toBe(true);
    expect(matrix.flat().every((cell) => typeof cell === "boolean")).toBe(true);

    // Dark module: (x=8, y=13) para v1
    expect(matrix[13][8]).toBe(true);

    // Timing pattern (linha y=6): x=8 deve ser escuro, x=9 claro
    expect(matrix[6][8]).toBe(true);
    expect(matrix[6][9]).toBe(false);
  });

  it("lança QRCodeCoreError INVALID_VALUE para value vazio por padrão", () => {
    expect(() => generateQRCodeMatrix("")).toThrow(QRCodeCoreError);
    try {
      generateQRCodeMatrix("");
    } catch (err) {
      const e = err as QRCodeCoreError;
      expect(e.code).toBe("INVALID_VALUE");
    }
  });

  it("permite value vazio quando allowEmpty = true", () => {
    const result = generateQRCodeMatrix("", { allowEmpty: true });
    expect(Array.isArray(result.matrix)).toBe(true);
  });

  it("respeita maxInputLength e lança INPUT_TOO_LONG", () => {
    const longValue = "X".repeat(10);
    expect(() =>
      generateQRCodeMatrix(longValue, { maxInputLength: 5 }),
    ).toThrow(QRCodeCoreError);
    try {
      generateQRCodeMatrix(longValue, { maxInputLength: 5 });
    } catch (err) {
      const e = err as QRCodeCoreError;
      expect(e.code).toBe("INPUT_TOO_LONG");
    }
  });

});

describe("format information (v1)", () => {
  const bitsToString = (bits: Array<number>) => bits.join("");

  it("getFormatBitsV1 retorna valores esperados (tabela de referência)", () => {
    // Exemplos da tabela:
    // M + mask 0 => 101010000010010
    expect(bitsToString(getFormatBitsV1("M", 0))).toBe("101010000010010");

    // L + mask 4 => 110011000101111
    expect(bitsToString(getFormatBitsV1("L", 4))).toBe("110011000101111");

    // Q + mask 7 => 010101111101101
    expect(bitsToString(getFormatBitsV1("Q", 7))).toBe("010101111101101");
  });
});

