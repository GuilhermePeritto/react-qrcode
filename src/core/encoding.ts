import { BitBuffer } from "./bitBuffer";
import { chooseMode, encodeDataToBits, type QRMode } from "./modes";

export interface EncodedData {
  mode: QRMode;
  bitBuffer: BitBuffer;
}

export function encodeValueToBitBuffer(
  value: string,
  capacityBits: number,
): EncodedData {
  const mode = chooseMode(value);
  const bitBuffer = new BitBuffer();

  const modeIndicator =
    mode === "numeric" ? 0b0001 : mode === "alphanumeric" ? 0b0010 : 0b0100;
  bitBuffer.addBits(modeIndicator, 4);

  const textEncoder = new TextEncoder();
  const bytes = mode === "byte" ? textEncoder.encode(value) : undefined;

  let charCount = 0;
  let countBits = 0;
  switch (mode) {
    case "numeric":
      charCount = value.length;
      countBits = 10;
      break;
    case "alphanumeric":
      charCount = value.length;
      countBits = 9;
      break;
    case "byte":
    default:
      charCount = bytes!.length;
      countBits = 8;
      break;
  }
  bitBuffer.addBits(charCount, countBits);

  encodeDataToBits(value, bitBuffer, mode);

  if (bitBuffer.length > capacityBits) {
    throw new Error("Dados muito longos para a capacidade da versão.");
  }

  return { mode, bitBuffer };
}

