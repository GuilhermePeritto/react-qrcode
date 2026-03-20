import { describe, it, expect } from "vitest";
import { generateQRCodeMatrix } from "../generator";

function expectedSize(version: number): number {
  return 17 + 4 * version; // ver1 => 21
}

function alignmentCenters(version: number): number[] {
  if (version === 1) return [];
  const size = expectedSize(version);
  const first = 6;
  const last = size - first - 1; // size-7
  const distance = last - first;
  const count = Math.ceil(distance / 28);
  let interval = Math.floor(distance / count);
  if (interval % 2) interval += 1;
  else if ((distance % count) * 2 >= count) interval += 2;

  const res = [first];
  for (let m = 1; m < count; m += 1) {
    res.push(last - (count - m) * interval);
  }
  res.push(last);
  return res;
}

describe("matrix structural checks (multi-version)", () => {
  const versionsToCheck = [1, 2, 3, 7, 10, 20, 40];

  for (const version of versionsToCheck) {
    it(`gera matriz válida para version=${version}`, () => {
      const result = generateQRCodeMatrix("HELLO", { level: "M", version });
      const size = expectedSize(version);

      expect(result.size).toBe(size);
      expect(result.matrix.length).toBe(size);
      expect(result.matrix.every((row) => row.length === size)).toBe(true);

      // Dark module: (x=8, y=4*version+9)
      expect(result.matrix[4 * version + 9][8]).toBe(true);

      // Timing patterns (constantes reservadas):
      expect(result.matrix[6][8]).toBe(true);
      expect(result.matrix[6][9]).toBe(false);
      expect(result.matrix[8][6]).toBe(true);

      // Finder pattern sanity (top-left):
      expect(result.matrix[0][0]).toBe(true);
      expect(result.matrix[1][1]).toBe(false);
      expect(result.matrix[3][3]).toBe(true);

      if (version >= 2) {
        const centers = alignmentCenters(version);
        for (const c of centers) {
          expect(result.matrix[c][c]).toBe(true);
        }
      }
    });
  }
});

