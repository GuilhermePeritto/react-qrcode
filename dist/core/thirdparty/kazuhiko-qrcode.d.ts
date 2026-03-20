/**
 * qrcode
 * @param typeNumber 1 to 40
 * @param errorCorrectionLevel 'L','M','Q','H'
 */
export declare const qrcode: {
    (typeNumber: any, errorCorrectionLevel: any): {};
    stringToBytes(s: any): number[];
    createStringToBytes(unicodeData: any, numChars: any): (s: any) => any[];
};
export default qrcode;
export declare const stringToBytes: (s: any) => number[];
