import CryptoES from "crypto-es"

export class CryptoWrapper {
    /**
     * Base64 编码
     * @param text 原始字符串
     */
    static base64Encode(text: string): string {
        return CryptoES.enc.Base64.stringify(CryptoES.enc.Utf8.parse(text));
    }

    /**
     * Base64 解码
     * @param text 编码字符串
     */
    static base64Decode(text: string): string {
        return CryptoES.enc.Base64.parse(text).toString(CryptoES.enc.Utf8);
    }

    /**
     * md5
     * @param text 字符串
     */
    static md5(text: string): string {
        return CryptoES.MD5(text).toString();
    }
}