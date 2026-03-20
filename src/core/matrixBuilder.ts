import type { ErrorCorrectionLevel } from "./types";

const VERSION_1_SIZE = 21;

type Bit = 0 | 1;

export interface BuildQRCodeMatrixV1Options {
  size?: number;
  level: ErrorCorrectionLevel;
  // Bits finais (data + EC), MSB primeiro, prontos para colocação na matriz.
  dataBits: number[];
}

function createMatrix(size: number, initialValue: boolean): boolean[][] {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => initialValue));
}

function createReservedMask(size: number): boolean[][] {
  return Array.from({ length: size }, () => Array.from({ length: size }, () => false));
}

function setModule(
  matrix: boolean[][],
  reservedMask: boolean[][],
  x: number,
  y: number,
  value: boolean,
): void {
  matrix[y][x] = value;
  reservedMask[y][x] = true;
}

function placeFinderPattern(matrix: boolean[][], reservedMask: boolean[][], x: number, y: number) {
  // 7x7 finder pattern
  const pattern = [
    [1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1],
  ];

  for (let dy = 0; dy < 7; dy += 1) {
    for (let dx = 0; dx < 7; dx += 1) {
      setModule(matrix, reservedMask, x + dx, y + dy, pattern[dy][dx] === 1);
    }
  }
}

function placeSeparatorsV1(matrix: boolean[][], reservedMask: boolean[][], size: number) {
  // Top-left separator (right of finder + below finder): x=7 and y=7, até 7 inclusive
  for (let i = 0; i <= 7; i += 1) {
    setModule(matrix, reservedMask, 7, i, false); // (x=7, y=0..7)
    setModule(matrix, reservedMask, i, 7, false); // (x=0..7, y=7)
  }

  // Top-right separator:
  // - col size-8 => x=13, rows 0..7
  // - row 7 => y=7, cols size-8..size-1
  const topRightX = size - 8;
  for (let i = 0; i <= 7; i += 1) {
    setModule(matrix, reservedMask, topRightX, i, false);
    setModule(matrix, reservedMask, i + topRightX, 7, false);
  }

  // Bottom-left separator:
  // - row size-8 => y=13, cols 0..7
  // - col 7 => x=7, rows size-8..size-1
  const bottomLeftY = size - 8;
  for (let i = 0; i <= 7; i += 1) {
    setModule(matrix, reservedMask, i, bottomLeftY, false);
    setModule(matrix, reservedMask, 7, bottomLeftY + i, false);
  }
}

function placeTimingPatternsV1(matrix: boolean[][], reservedMask: boolean[][], size: number) {
  // Timing patterns em y=6 e x=6 entre os separators (8..size-9)
  for (let i = 8; i <= size - 9; i += 1) {
    const value = i % 2 === 0;
    setModule(matrix, reservedMask, i, 6, value); // (x=i, y=6)
    setModule(matrix, reservedMask, 6, i, value); // (x=6, y=i)
  }
}

function reserveFormatInfoAreasV1(matrix: boolean[][], reservedMask: boolean[][], size: number) {
  // Reserva das 2 cópias (30 módulos no total) para format information.
  // (As coordenadas seguem o mapeamento usado em geradores de referência.)
  const xFormat = 8;

  // Linha y=8: x=0..5
  for (let x = 0; x <= 5; x += 1) setModule(matrix, reservedMask, x, 8, false);
  // Linha y=8: x=7..8
  setModule(matrix, reservedMask, 7, 8, false);
  setModule(matrix, reservedMask, 8, 8, false);

  // Linha y=8: x=size-8..size-1
  for (let x = size - 8; x < size; x += 1) setModule(matrix, reservedMask, x, 8, false);

  // Linha y=7: x=8
  setModule(matrix, reservedMask, xFormat, 7, false);

  // Coluna x=8: y=size-1..size-7
  for (let y = size - 1; y >= size - 7; y -= 1) setModule(matrix, reservedMask, xFormat, y, false);

  // Coluna x=8: y=5..0
  for (let y = 5; y >= 0; y -= 1) setModule(matrix, reservedMask, xFormat, y, false);
}

function placeDarkModuleV1(matrix: boolean[][], reservedMask: boolean[][], size: number) {
  // Dark module: (x=8, y=4*version+9). Para v1: y=13 e x=8.
  setModule(matrix, reservedMask, 8, size - 8, true);
}

function getModuleSequenceV1(
  reservedMask: boolean[][],
): Array<[number, number]> {
  const size = reservedMask.length;
  const sequence: Array<[number, number]> = [];

  // Zig-zag vertical de 2 colunas, pulando a coluna timing (x=6).
  let directionUp = true;
  for (let x = size - 1; x > 0; x -= 2) {
    if (x === 6) x -= 1;

    for (let i = 0; i < size; i += 1) {
      const y = directionUp ? size - 1 - i : i;
      for (let dx = 0; dx < 2; dx += 1) {
        const xx = x - dx;
        if (reservedMask[y][xx]) continue;
        sequence.push([y, xx]);
      }
    }

    directionUp = !directionUp;
  }

  return sequence;
}

function maskBit(mask: number, row: number, column: number): boolean {
  switch (mask) {
    case 0:
      return (row + column) % 2 === 0;
    case 1:
      return row % 2 === 0;
    case 2:
      return column % 3 === 0;
    case 3:
      return (row + column) % 3 === 0;
    case 4:
      return ((Math.floor(row / 2) + Math.floor(column / 3)) % 2) === 0;
    case 5:
      return (((row * column) % 2) + ((row * column) % 3)) === 0;
    case 6:
      return ((((row * column) % 2) + ((row * column) % 3)) % 2) === 0;
    case 7:
      return ((((row + column) % 2) + ((row * column) % 3)) % 2) === 0;
    default:
      return false;
  }
}

export function getFormatBitsV1(level: ErrorCorrectionLevel, mask: number): Bit[] {
  // BCH(15,5) com máscara 101010000010010
  const EDC_ORDER = "MLHQ";

  const errorLevelIndex = EDC_ORDER.indexOf(level);

  const formatPoly = new Array<number>(15).fill(0);
  formatPoly[0] = (errorLevelIndex >> 1) & 1;
  formatPoly[1] = errorLevelIndex & 1;
  formatPoly[2] = (mask >> 2) & 1;
  formatPoly[3] = (mask >> 1) & 1;
  formatPoly[4] = mask & 1;

  const FORMAT_DIVISOR = [1, 0, 1, 0, 0, 1, 1, 0, 1, 1, 1];
  const polyRest = (dividend: number[], divisor: number[]): number[] => {
    const work = dividend.slice();
    for (let i = 0; i <= dividend.length - divisor.length; i += 1) {
      if (work[i] === 1) {
        for (let j = 0; j < divisor.length; j += 1) {
          work[i + j] ^= divisor[j];
        }
      }
    }
    return work.slice(dividend.length - (divisor.length - 1));
  };

  const rest = polyRest(formatPoly, FORMAT_DIVISOR); // 10 bits
  for (let i = 0; i < 10; i += 1) formatPoly[5 + i] = rest[i];

  const FORMAT_MASK = [1, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0];
  const masked = formatPoly.map((bit, idx) => (bit ^ FORMAT_MASK[idx]) as Bit);
  return masked;
}

function placeFormatBitsV1(
  matrix: boolean[][],
  size: number,
  level: ErrorCorrectionLevel,
  mask: number,
): void {
  const bits = getFormatBitsV1(level, mask);

  // Linha y=8
  for (let x = 0; x <= 5; x += 1) matrix[8][x] = bits[x] === 1;
  matrix[8][7] = bits[6] === 1;
  matrix[8][8] = bits[7] === 1;
  for (let i = 7; i < 15; i += 1) {
    const col = size - 8 + (i - 7);
    matrix[8][col] = bits[i] === 1;
  }

  matrix[7][8] = bits[8] === 1;

  // Coluna x=8: y=size-1..size-7 => bits[0..6]
  for (let index = 0; index <= 6; index += 1) {
    matrix[size - index - 1][8] = bits[index] === 1;
  }

  // Coluna x=8: y=5..0 => bits[9..14]
  for (let index = 0; index <= 5; index += 1) {
    matrix[5 - index][8] = bits[9 + index] === 1;
  }
}

function getPenaltyScore(matrix: boolean[][]): number {
  const size = matrix.length;

  const getLinePenalty = (line: boolean[]): number => {
    let penalty = 0;
    let runColor: boolean | null = null;
    let runLength = 0;

    for (const cell of line) {
      if (runColor === null || cell !== runColor) {
        runColor = cell;
        runLength = 1;
        continue;
      }
      runLength += 1;
      if (runLength === 5) penalty += 3;
      else if (runLength > 5) penalty += 1;
    }
    return penalty;
  };

  let totalPenalty = 0;

  // Regra 1: sequências consecutivas
  for (let y = 0; y < size; y += 1) totalPenalty += getLinePenalty(matrix[y]);
  for (let x = 0; x < size; x += 1) {
    const column: boolean[] = [];
    for (let y = 0; y < size; y += 1) column.push(matrix[y][x]);
    totalPenalty += getLinePenalty(column);
  }

  // Regra 2: blocos 2x2
  let blocks = 0;
  for (let y = 0; y < size - 1; y += 1) {
    for (let x = 0; x < size - 1; x += 1) {
      const m = matrix[y][x];
      if (
        matrix[y][x + 1] === m &&
        matrix[y + 1][x] === m &&
        matrix[y + 1][x + 1] === m
      ) {
        blocks += 1;
      }
    }
  }
  totalPenalty += blocks * 3;

  // Regra 3: padrões tipo finder
  const PATTERN: boolean[] = [true, false, true, true, true, false, true, false, false, false, false];
  const PATTERN_REVERSED = [...PATTERN].reverse();

  const matches = (line: boolean[], start: number, pattern: boolean[]) => {
    for (let i = 0; i < pattern.length; i += 1) {
      if (line[start + i] !== pattern[i]) return false;
    }
    return true;
  };

  let patterns = 0;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size - 10; x += 1) {
      if (matches(matrix[y], x, PATTERN) || matches(matrix[y], x, PATTERN_REVERSED)) patterns += 1;
    }
  }
  for (let x = 0; x < size; x += 1) {
    for (let y = 0; y < size - 10; y += 1) {
      const column: boolean[] = [];
      for (let k = 0; k < size; k += 1) column.push(matrix[k][x]);
      if (matches(column, y, PATTERN) || matches(column, y, PATTERN_REVERSED)) patterns += 1;
    }
  }
  totalPenalty += patterns * 40;

  // Regra 4: porcentagem de módulos escuros
  let darkModules = 0;
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      if (matrix[y][x]) darkModules += 1;
    }
  }

  const totalModules = size * size;
  const percentage = (darkModules * 100) / totalModules;
  const roundedPercentage =
    percentage > 50 ? Math.floor(percentage / 5) * 5 : Math.ceil(percentage / 5) * 5;
  totalPenalty += Math.abs(roundedPercentage - 50) * 2;

  return totalPenalty;
}

function cloneMatrix(matrix: boolean[][]): boolean[][] {
  return matrix.map((row) => row.slice());
}

export function buildQRCodeMatrixV1(options: BuildQRCodeMatrixV1Options): boolean[][] {
  const size = options.size ?? VERSION_1_SIZE;
  if (size !== VERSION_1_SIZE) {
    throw new Error("buildQRCodeMatrixV1 suporta apenas size 21.");
  }

  const matrixBase = createMatrix(size, false);
  const reservedMask = createReservedMask(size);

  // Finder patterns (7x7)
  placeFinderPattern(matrixBase, reservedMask, 0, 0);
  placeFinderPattern(matrixBase, reservedMask, size - 7, 0);
  placeFinderPattern(matrixBase, reservedMask, 0, size - 7);

  // Separators (1 módulo de largura, brancos)
  placeSeparatorsV1(matrixBase, reservedMask, size);

  // Timing patterns (linha/coluna x/y=6)
  placeTimingPatternsV1(matrixBase, reservedMask, size);

  // Reservas de format information
  reserveFormatInfoAreasV1(matrixBase, reservedMask, size);

  // Dark module
  placeDarkModuleV1(matrixBase, reservedMask, size);

  const sequence = getModuleSequenceV1(reservedMask);
  const expectedBits = options.dataBits.length;
  if (sequence.length !== expectedBits) {
    // Versão 1: 26 codewords * 8 bits = 208 bits
    throw new Error(
      `Bitstream incompatível: esperava ${sequence.length} bits para posicionamento, mas recebi ${expectedBits}.`,
    );
  }

  let bestScore = Number.POSITIVE_INFINITY;
  let bestMatrix: boolean[][] = matrixBase;

  for (let mask = 0; mask < 8; mask += 1) {
    const matrix = cloneMatrix(matrixBase);

    // Coloca bits (proto-QR sem máscara ainda)
    for (let i = 0; i < sequence.length; i += 1) {
      const [row, col] = sequence[i];
      matrix[row][col] = options.dataBits[i] === 1;
    }

    // Aplica máscara somente em módulos de dados (a sequência já filtra reserved)
    for (let i = 0; i < sequence.length; i += 1) {
      const [row, col] = sequence[i];
      if (maskBit(mask, row, col)) matrix[row][col] = !matrix[row][col];
    }

    // Coloca format information para o par (level, mask)
    placeFormatBitsV1(matrix, size, options.level, mask);

    const score = getPenaltyScore(matrix);
    if (score < bestScore) {
      bestScore = score;
      bestMatrix = matrix;
    }
  }

  return bestMatrix;
}

