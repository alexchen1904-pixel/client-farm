/** 格式化工具  **/
import { oops } from "../Oops";

export class FormatUtil {

    private static padLeft(str: string, targetLength: number, padStr: string = "0") {
        const s = String(str);
        const len = Math.max(0, targetLength - s.length);
        if (len === 0) return s;
        let pad = "";
        while (pad.length < len) pad += padStr;
        if (pad.length > len) pad = pad.slice(0, len);
        return pad + s;
    }

    private static padRight(str: string, targetLength: number, padStr: string = "0") {
        const s = String(str);
        const len = Math.max(0, targetLength - s.length);
        if (len === 0) return s;
        let pad = "";
        while (pad.length < len) pad += padStr;
        if (pad.length > len) pad = pad.slice(0, len);
        return s + pad;
    }

    static formatTimesNumber(num: number): string {
        if (num >= 1_000_000_000) {
            return `${this.removeDotZero((num / 1_000_000_000).toFixed(2))}B`;
        } else if (num >= 1_000_000) {
            return `${this.removeDotZero((num / 1_000_000).toFixed(2))}M`;
        } else if (num >= 1_000) {
            return `${this.removeDotZero((num / 1_000).toFixed(2))}K`;
        } else {
            return this.removeDotZero(num.toFixed(2));
        }
    }
    static formatTimesNumberNoDot(num: number): string {
        if (num >= 1_000_000_000) {
            return `${(num / 1_000_000_000).toFixed(0)}B`;
        } else if (num >= 1_000_000) {
            return `${(num / 1_000_000).toFixed(0)}M`;
        } else if (num >= 1_000) {
            return `${(num / 1_000).toFixed(0)}K`;
        } else {
            return num.toString();
        }
    }

    /**
     * 大数缩写显示（K / M），未达阈值时原样格式化。
     * @param num 待格式化的数值
     * @param isDivide 为 true 时对整数部分加千分位逗号（formatThreeDotNumber）；为 false 时直接 toString
     * @param start 缩写阈值指数：≥ 10^start 显示 K（÷1000），≥ 10^(start+3) 显示 M（÷1000000）；默认 10 即 100 亿起 K、10 万亿起 M
     */
    static formatNumberUnit(num: number, isDivide: boolean = true, start: number = 10): string {
        let temp1 = num / Math.pow(10, start + 3)
        let temp2 = num / Math.pow(10, start)
        let unit_num = num
        let unit = ""
        if (temp1 > 1) {
            let temp3 = num / 1_000_000
            unit_num = Math.floor(temp3)
            unit = "M"
        }
        else if (temp2 > 1) {
            let temp3 = num / 1_000
            unit_num = Math.floor(temp3)
            unit = "K"
        }
        if (isDivide) {
            return this.formatThreeDotNumber(unit_num) + unit
        }
        else
            return unit_num.toString() + unit
    }

    // 格式化数字，每隔三位加逗号
    static formatThreeDotNumber(num: number, fixed: number = 0): string {
        if (fixed != 0) {
            return num.toFixed(fixed).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }

    /**
     * 移除小数末尾的0 包括1.00和1.20这样的情况，都会移除非0位后的所有0
     * @param num
     */
    static removeDotZero(num: string): string {
        return num.replace(/\.?0+$/, '');
    }

    static formatNum2(num: number): string {
        if (num < 10) {
            return "0" + num;
        }
        else {
            return "" + num
        }
    }
    static formatTime(second: number): string {
        second = Math.floor(second)
        var H = Math.floor(second / 3600);
        second = second - H * 3600
        var M = Math.floor(second / 60)
        second = second - M * 60
        if (H > 0) {
            return FormatUtil.formatNum2(H) + ":" + FormatUtil.formatNum2(M) + ":" + FormatUtil.formatNum2(second)
        }
        else {
            return FormatUtil.formatNum2(M) + ":" + FormatUtil.formatNum2(second)
        }
    }

    static formatDate(timestamp: any, style: string = "yyyy-MM-dd HH:mm:ss"): string {
        if (timestamp == null)
            return "";
        switch (typeof timestamp) {
            case "string":
                timestamp = new Date(timestamp.replace(/-/g, "/"));
                break;
            case "number":
                timestamp = new Date(timestamp * 1000);
                break;
        }
        if (timestamp instanceof Date) {
            const dict: any = {
                "yyyy": timestamp.getFullYear(),
                "yy": ("0" + (timestamp.getFullYear() % 100)).slice(-2),
                "M": timestamp.getMonth() + 1,
                "d": timestamp.getDate(),
                "H": timestamp.getHours(),
                "m": timestamp.getMinutes(),
                "s": timestamp.getSeconds(),
                "MM": ("0" + (timestamp.getMonth() + 1)).slice(-2),
                "dd": ("0" + timestamp.getDate()).slice(-2),
                "HH": ("0" + timestamp.getHours()).slice(-2),
                "mm": ("0" + timestamp.getMinutes()).slice(-2),
                "ss": ("0" + timestamp.getSeconds()).slice(-2),
            };
            return style.replace(/(yyyy|yy?|MM?|dd?|HH?|ss?|mm?)/g, (str: string) => {
                return dict[str]
            });
        }
    }

    // 获取当前日期0点的时间戳
    static getZeroTimestamp(date?: any) {
        if (date == null) {
            date = new Date();
        }
        else {
            switch (typeof date) {
                case "number":
                    date = new Date(date * 1000)
                    break;
                case "string":
                    date = new Date(date.replace(/-/g, "/"));
                    break;
            }
        }
        date.setHours(0, 0, 0, 0)
        return Math.floor(date.getTime() / 1000)
    }

    // 获取当前日期24点的时间戳
    static getDayEndTimestamp(date?: any) {
        if (date == null) {
            date = new Date();
            // date.setHours(23, 59, 59, 999)// 设置为当天23:59:59:999
        }
        else {
            switch (typeof date) {
                case "number":
                    date = new Date(date * 1000)
                    break;
                case "string":
                    date = new Date(date.replace(/-/g, "/"));
                    break;
            }
            date.setHours(23, 59, 59, 999)// 设置为当天23:59:59:999
        }
        return Math.floor(date.getTime() / 1000);
    }

    /**
     * 获取时区 格式为(GMT+08:00)
     */
    static getTimezoneOffset() {
        const offset = new Date().getTimezoneOffset();
        const hours = Math.abs(Math.floor(offset / 60));
        const minutes = Math.abs(offset % 60);
        const sign = offset > 0 ? '-' : '+';
        return `(GMT${sign}${FormatUtil.padLeft(hours.toString(), 2, "0")}:${FormatUtil.padLeft(minutes.toString(), 2, "0")})`
    }

    static reverseConvertDiamond(num: number): number {
        return Math.floor(num * 1_000_000)
    }

    static convertDiamondByNumber(num: number): number {
        return num / 1_000_000
    }

    /** 服务端金币整型 -> 展示用数值 */
    static convertGoldByNumber(num: number): number {
        return num / 100
    }

    static convertShellByNumber(num: number): number {
        return num / 1_000_000
    }

    static convertDiamond(num: number, isFixed: boolean = true, fixedNum: number = 2): string {
        if (isFixed) {
            const result = (num / 1_000_000).toFixed(fixedNum);
            if (result.match(/\.0+$/)) {
                return Math.floor(num / 1_000_000 + 0.1).toString();
            }
            return result;
        }
        // return (num / 1_000_000).toFixed(2);
        return (num / 1_000_000).toString()
    }

    static reverseConvertShell(num: number): number {
        return Math.floor(num * 1_000_000);
    }

    static convertShell(num: number, isFixed: boolean = true, fixedNum: number = 2): string {
        if (isFixed) {
            const result = (num / 1_000_000).toFixed(fixedNum);
            // 使用正则表达式判断小数点后0的个数
            if (result.match(/\.0+$/)) {
                return Math.floor(num / 1_000_000 + 0.1).toString();
            }
            return result;
        }
        return (num / 1_000_000).toString()
    }

    static convertShellNoDot(num: number, isFixed: boolean = true, dotNum): string {
        if (isFixed) {
            const result = (num / 1_000_000).toFixed(dotNum);
            return result.endsWith(".00") ? Math.floor(num / 1_000_000).toString() : result;
        }
        return (num / 1_000_000).toString()
    }

    /** 服务端金币整型 -> 展示用字符串（除以 100，可选千分位、符号在货币前、货币符号） */
    static convertGold(num: number, withCommas: boolean = false, showPlus: boolean = false, withCurrency: boolean = false): string {
        const value = num / 100
        if (withCurrency) {
            const currency = oops.config.game.currency
            const numberStr = withCommas
                ? FormatUtil.formatWithCommas(Math.abs(value))
                : Math.abs(value).toString()
            if (value > 0 && showPlus) {
                return '+' + currency + numberStr
            }
            if (value < 0) {
                return '-' + currency + numberStr
            }
            return currency + numberStr
        }
        let result = withCommas ? FormatUtil.formatWithCommas(value) : value.toString()
        if (showPlus && value > 0) {
            result = '+' + result
        }
        return result
    }

    static toFixedNum(num: number, power_num: number): number {
        // 1. 入参校验：非数字/负数位数 → 返回原数（或自定义默认值）
        if (typeof num !== 'number' || isNaN(num)) return num;
        const power = Math.max(Math.floor(Number(power_num)), 0); // 确保位数≥0

        // 2. 转为字符串，按小数点拆分，避免浮点数误差
        const numStr = num.toString();
        const [integerPart, decimalPart = ""] = numStr.split(".");

        // 3. 处理小数部分：截取指定长度，不足补0
        const fixedDecimal = FormatUtil.padRight(decimalPart, power, "0").slice(0, power);

        // 4. 拼接结果：整数部分 + 小数点 + 处理后的小数部分
        const resultStr = power === 0
            ? integerPart
            : `${integerPart}.${fixedDecimal}`;

        // 5. 转回数字（确保类型正确）
        return Number(resultStr);
    }

    static formatTimestamp(timestamp): string {
        let date = new Date(timestamp * 1000)
        //月份从0开始
        const month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1
        const day = date.getDate() < 10 ? '0' + (date.getDate()) : date.getDate();
        let hours = date.getHours()
        let minutes = date.getMinutes()
        let seconds = date.getSeconds()
        return date.getFullYear() + "." + month + "." + day + " " + hours + ":" + minutes + ":" + seconds
    }

    static isEmailValid(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    static formatString(str: string, ...args: any[]): string {
        return str.replace(/\{(\d+)\}/g, (match, index) => {
            return typeof args[index] !== "undefined" ? args[index] : match;
        });
    }

    /** 数字千分位格式化，如 1234567.89 -> 1,234,567.89 */
    static formatWithCommas(number: number): string {
        const parts = number.toString().split('.')
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
        return parts.join('.')
    }
    static getShowGoldStr(number: number): string {
        number = number / 100
        return FormatUtil.formatWithCommas(number)
    }
}