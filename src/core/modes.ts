import { BitBuffer } from "./bitBuffer";

export type QRMode = "numeric" | "alphanumeric" | "byte";

const ALPHANUMERIC_CHARSET =
  "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:";

export function chooseMode(value: string): QRMode {
  if (/^[0-9]+$/.test(value)) return "numeric";
  if (/^[0-9A-Z $%*+\-./:]+$/.test(value)) return "alphanumeric";
  return "byte";
}

export function encodeDataToBits(value: string, buffer: BitBuffer, mode: QRMode) {
  switch (mode) {
    case "numeric":
      encodeNumeric(value, buffer);
      break;
    case "alphanumeric":
      encodeAlphanumeric(value, buffer);
      break;
    case "byte":
    default:
      encodeBytes(value, buffer);
      break;
  }
}

function encodeNumeric(value: string, buffer: BitBuffer): void {
  for (let i = 0; i < value.length; i += 3) {
    const chunk = value.substring(i, i + 3);
    const num = parseInt(chunk, 10);
    if (chunk.length === 3) {
      buffer.addBits(num, 10);
    } else if (chunk.length === 2) {
      buffer.addBits(num, 7);
    } else {
      buffer.addBits(num, 4);
    }
  }
}

function encodeAlphanumeric(value: string, buffer: BitBuffer): void {
  for (let i = 0; i < value.length; i += 2) {
    const c1 = value.charAt(i);
    const c2 = value.charAt(i + 1);
    const v1 = ALPHANUMERIC_CHARSET.indexOf(c1);

    if (v1 < 0) {
      throw new Error(`Caractere inválido para modo alfanumérico: ${c1}`);
    }

    if (c2 != null) {
      const v2 = ALPHANUMERIC_CHARSET.indexOf(c2);
      if (v2 < 0) {
        throw new Error(`Caractere inválido para modo alfanumérico: ${c2}`);
      }
      buffer.addBits(v1 * 45 + v2, 11);
    } else {
      buffer.addBits(v1, 6);
    }
  }
}

function encodeBytes(value: string, buffer: BitBuffer): void {
  const encoder = new TextEncoder();
  const bytes = encoder.encode(value);
  for (const b of bytes) {
    buffer.addBits(b, 8);
  }
}

