import type { ErrorCorrectionLevel } from "./types";

export interface VersionInfo {
  totalCodewords: number;
  dataCodewords: number;
  ecCodewordsPerBlock: number;
  blocks: number;
}

// Versão 1 (21x21): tabela completa para L/M/Q/H
// (todas com 1 bloco e totalCodewords = 26)
const VERSION_1: Record<ErrorCorrectionLevel, VersionInfo> = {
  L: {
    totalCodewords: 26,
    dataCodewords: 19,
    ecCodewordsPerBlock: 7,
    blocks: 1,
  },
  M: {
    totalCodewords: 26,
    dataCodewords: 16,
    ecCodewordsPerBlock: 10,
    blocks: 1,
  },
  Q: {
    totalCodewords: 26,
    dataCodewords: 13,
    ecCodewordsPerBlock: 13,
    blocks: 1,
  },
  H: {
    totalCodewords: 26,
    dataCodewords: 9,
    ecCodewordsPerBlock: 17,
    blocks: 1,
  },
};

// Galois Field (256) para Reed–Solomon
const GF_SIZE = 256;
const GF_PRIMITIVE = 0x11d;

const EXP_TABLE: number[] = [];
const LOG_TABLE: number[] = [];

function initGaloisField(): void {
  if (EXP_TABLE.length > 0) return;

  // Período do campo: 255 (não 256).
  let x = 1;
  for (let i = 0; i < GF_SIZE - 1; i += 1) {
    EXP_TABLE[i] = x;
    LOG_TABLE[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= GF_PRIMITIVE;
  }

  // Estende EXP_TABLE para evitar módulo no acesso.
  for (let i = GF_SIZE - 1; i < GF_SIZE * 2; i += 1) {
    EXP_TABLE[i] = EXP_TABLE[i - (GF_SIZE - 1)];
  }
}

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return EXP_TABLE[LOG_TABLE[a] + LOG_TABLE[b]];
}

function generateECPolynomial(ecCodewords: number): number[] {
  initGaloisField();

  // g(x) = (x + a^0)(x + a^1)...(x + a^(ecCodewords-1))
  // (em GF(2), o sinal é irrelevante => + e - são iguais)
  let poly = [1];

  const polyMultiply = (p: number[], q: number[]): number[] => {
    const out = new Array(p.length + q.length - 1).fill(0);
    for (let i = 0; i < p.length; i += 1) {
      for (let j = 0; j < q.length; j += 1) {
        out[i + j] ^= gfMul(p[i], q[j]);
      }
    }
    return out;
  };

  for (let i = 0; i < ecCodewords; i += 1) {
    poly = polyMultiply(poly, [1, EXP_TABLE[i]]);
  }

  return poly; // comprimento = ecCodewords + 1
}

export function generateErrorCorrectionBytes(data: number[], ecCodewords: number): number[] {
  initGaloisField();

  const generator = generateECPolynomial(ecCodewords);
  const ec = new Array(ecCodewords).fill(0);

  for (let i = 0; i < data.length; i += 1) {
    const factor = data[i] ^ ec[0];
    ec.shift();
    ec.push(0);

    if (factor !== 0) {
      for (let j = 0; j < ecCodewords; j += 1) {
        // generator tem tamanho ecCodewords + 1; usamos generator[j+1]
        ec[j] ^= gfMul(generator[j + 1], factor);
      }
    }
  }

  return ec;
}

export function getVersion1Info(level: ErrorCorrectionLevel): VersionInfo {
  return VERSION_1[level];
}

export function getVersionInfo(
  version: number,
  level: ErrorCorrectionLevel,
): VersionInfo {
  if (version === 1) {
    return getVersion1Info(level);
  }

  throw new Error(`Versão ${version} ainda não suportada em getVersionInfo.`);
}

