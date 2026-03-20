export class BitBuffer {
  private bits: number[] = [];

  get length(): number {
    return this.bits.length;
  }

  addBit(bit: 0 | 1): void {
    this.bits.push(bit);
  }

  addBits(value: number, length: number): void {
    for (let i = length - 1; i >= 0; i -= 1) {
      const bit = ((value >>> i) & 1) as 0 | 1;
      this.addBit(bit);
    }
  }

  toBytes(): number[] {
    const bytes: number[] = [];
    for (let i = 0; i < this.bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8 && i + j < this.bits.length; j += 1) {
        byte = (byte << 1) | this.bits[i + j];
      }
      bytes.push(byte);
    }
    return bytes;
  }
}

