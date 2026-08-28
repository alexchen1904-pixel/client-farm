import { oops } from "../Oops";

/** 字符串工具 */
export class StringUtil {
    /** 获取一个唯一标识的字符串 */
    static guid() {
        let guid: string = "";
        for (let i = 1; i <= 32; i++) {
            let n = Math.floor(Math.random() * 16.0).toString(16);
            guid += n;
            if ((i == 8) || (i == 12) || (i == 16) || (i == 20))
                guid += "-";
        }
        return guid;
    }

    /**
     * 转美式计数字符串
     * @param value 数字
     * @example
     * 123456789 = 123,456,789
     */
    static numberTotPermil(value: number): string {
        return value.toLocaleString();
    }

    /** 
     * 转英文单位计数
     * @param value 数字
     * @param fixed 保留小数位数
     * @example
     * 12345 = 12.35K
     */
    static numberToThousand(value: number, fixed: number = 2): string {
        var k = 1000;
        let isNegative = false;
        if (value < 0) {
            value = -value;
            isNegative = true;
        }
        var sizes = ['', 'K', 'M', 'B'];
        if (value < k) {
            // return value.toString();
            if (isNegative) {
                if (Number.isInteger(value)) {
                    return "-" + value.toString();
                }
                else {
                    return "-" + value.toFixed(fixed);
                }
            }
            else {
                if (Number.isInteger(value)) {
                    return value.toString();
                }
                else {
                    return value.toFixed(fixed);
                }
            }
        }
        else {
            var i = Math.floor(Math.log(value) / Math.log(k));
            if (i > sizes.length - 1)
                i = sizes.length - 1;
            var r = (value / Math.pow(k, i));
            if (isNegative) {
                if (Number.isInteger(r))
                    return "-" + r.toString() + sizes[i];
                else
                    return "-" + r.toFixed(fixed) + sizes[i];
            }
            else {
                if (Number.isInteger(r))
                    return r.toString() + sizes[i];
                else
                    return r.toFixed(fixed) + sizes[i];
            }
        }
    }

    /** 
     * 转中文单位计数
     * @param value 数字
     * @param fixed 保留小数位数
     * @example
     * 12345 = 1.23万
     */
    static numberToTenThousand(value: number, fixed: number = 2): string {
        var k = 10000;
        let isNegative = false;
        if (value < 0) {
            value = -value;
            isNegative = true;
        }
        var sizes = ['', '万', '亿', '万亿'];
        if (value < k) {
            // const result = value.toFixed(fixed);
            // if (result.match(/\.0+$/)) {
            //     return Math.floor(num / 1_000_000).toString();
            // }
            if (isNegative) {
                if (Number.isInteger(value)) {
                    return "-" + value.toString();
                }
                else {
                    return "-" + value.toFixed(fixed);
                }
            }
            else {
                if (Number.isInteger(value)) {
                    return value.toString();
                }
                else {
                    return value.toFixed(fixed);
                }
            }
        }
        else {
            var i = Math.floor(Math.log(value) / Math.log(k));
            if (i > sizes.length - 1)
                i = sizes.length - 1;
            if (isNegative)
                return "-" + ((value / Math.pow(k, i))).toFixed(fixed) + sizes[i];
            return ((value / Math.pow(k, i))).toFixed(fixed) + sizes[i];
        }
    }

    static numberToUnit(value: number, fixed: number = 2): string {
        if (oops.language.current == "zh")
            return this.numberToTenThousand(value, fixed);
        else
            return this.numberToThousand(value, fixed);
    }

    /**
     * 时间格式化
     * @param date  时间对象
     * @param fmt   格式化字符(yyyy-MM-dd hh:mm:ss S)
     */
    static format(date: Date, fmt: string) {
        var o: any = {
            "M+": date.getMonth() + 1,                   // 月份 
            "d+": date.getDate(),                        // 日 
            "h+": date.getHours(),                       // 小时 
            "m+": date.getMinutes(),                     // 分 
            "s+": date.getSeconds(),                     // 秒 
            "q+": Math.floor((date.getMonth() + 3) / 3), // 季度 
            "S": date.getMilliseconds()                  // 毫秒 
        };
        if (/(y+)/.test(fmt)) {
            fmt = fmt.replace(RegExp.$1, (date.getFullYear() + "").substr(4 - RegExp.$1.length));
        }
        for (var k in o) {
            if (new RegExp("(" + k + ")").test(fmt)) {
                fmt = fmt.replace(RegExp.$1, (RegExp.$1.length == 1) ? (o[k]) : (("00" + o[k]).substr(("" + o[k]).length)));
            }
        }
        return fmt;
    }

    /**
     * "," 分割字符串成数组
     * @param str 字符串
     */
    static stringToArray1(str: string) {
        if (str == "") {
            return [];
        }
        return str.split(",");
    }

    /** 
     * "|" 分割字符串成数组 
     * @param str 字符串
     */
    static stringToArray2(str: string) {
        if (str == "") {
            return [];
        }
        return str.split("|");
    }

    /** 
     * ":" 分割字符串成数组
     * @param str 字符串
     */
    static stringToArray3(str: string) {
        if (str == "") {
            return [];
        }
        return str.split(":");
    }

    /** 
     * ";" 分割字符串成数组 
     * @param str 字符串
     */
    static stringToArray4(str: string) {
        if (str == "") {
            return [];
        }
        return str.split(";");
    }

    /**
     * 字符串截取
     * @param str     字符串
     * @param n       截取长度
     * @param showdot 是否把截取的部分用省略号代替
     */
    static sub(str: string, n: number, showdot: boolean = false) {
        var r = /[^\x00-\xff]/g;
        if (str.replace(r, "mm").length <= n) { return str; }
        var m = Math.floor(n / 2);
        for (var i = m; i < str.length; i++) {
            if (str.substr(0, i).replace(r, "mm").length >= n) {
                if (showdot) {
                    return str.substr(0, i) + "...";
                } else {
                    return str.substr(0, i);
                }
            }
        }
        return str;
    }

    /**
     * 计算字符串长度，中文算两个字节
     * @param str 字符串
     */
    static stringLen(str: string) {
        var realLength = 0, len = str.length, charCode = -1;
        for (var i = 0; i < len; i++) {
            charCode = str.charCodeAt(i);
            if (charCode >= 0 && charCode <= 128)
                realLength += 1;
            else
                realLength += 2;
        }
        return realLength;
    }

    /*
    *let str:string = StringUtil.stringFormat("我是{0},{1},{2}","1","2","3");
    */
    static stringFormat(str: string, ...args: Array<any>) {
        return str.replace(/{(\d+)}/gm, function (ms, p1) {
            return typeof (args[p1]) == 'undefined' ? ms : args[p1]
        });
    }


    /**
 * 字符串截取
 * @param str     字符串
 * @param start   截取开始
 * @param end     截取结束
 * @param omit    代替截取的部分
 */
    static subOmitShow(str: string, start: number, end: number, omit: string) {
        var r = /[^\x00-\xff]/g;
        if (str.replace(r, "mm").length <= start) { return str; }
        if (str.replace(r, "mm").length <= end) { return str; }
        if (end - start < 1) { return str; }
        for (var i = start; i < str.length; i++) {
            if (str.substr(0, i).replace(r, "mm").length >= start) {
                if (str.substr(0, i).replace(r, "mm").length <= end) {
                    var endstr = str.substr(0, i) + omit + str.charAt(str.length - 1)
                    return endstr;
                } else {
                    var endstr = str.substr(0, i) + omit
                    return endstr;
                }
            }
        }
        return str;
    }

    static encodeNickName(nickname: string) {
        let str_len = StringUtil.stringLen(nickname)
        if (str_len <= 1) {
            return nickname + "*"
        }
        let start = 1
        let end = str_len - 1
        let omit = "*"
        return StringUtil.subOmitShow(nickname, start, end, omit)
    }

    //str 需要截断的字符串
    //maxChars 保留的汉字长度
    //suffix 添加的后缀 （注意，如果后缀不为null或者'' ，则要占用一个汉字的位置,具体看下方的示例代码)
    static strClamp(str, maxChars, suffix) {
        var toCodePoint = function (unicodeSurrogates) {
            var r = [], c = 0, p = 0, i = 0;
            while (i < unicodeSurrogates.length) {
                var pos = i;
                c = unicodeSurrogates.charCodeAt(i++);//返回位置的字符的 Unicode 编码 
                if (c == 0xfe0f) {
                    continue;
                }
                if (p) {
                    var value = (0x10000 + ((p - 0xD800) << 10) + (c - 0xDC00));
                    r.push({
                        v: value,
                        pos: pos,
                    }); //计算4字节的unicode
                    p = 0;
                } else if (0xD800 <= c && c <= 0xDBFF) {
                    p = c; //如果unicode编码在oxD800-0xDBff之间，则需要与后一个字符放在一起
                } else {
                    r.push({
                        v: c,
                        pos: pos
                    }); //如果是2字节，直接将码点转为对应的十六进制形式
                }
            }
            return r;
        }

        suffix = suffix == null ? '...' : suffix;
        maxChars *= 2;

        var codeArr = toCodePoint(str);
        var numChar = 0;
        var index = 0;
        for (var i = 0; i < codeArr.length; ++i) {
            var code = codeArr[i].v;
            var add = 1;
            if (code >= 128) {
                add = 2;
            }
            //如果超过了限制，则按上一个为准
            if (numChar + add > maxChars) {
                break;
            }
            index = i;
            //累加
            numChar += add;
        }
        if (codeArr.length - 1 == index) {
            return str;
        }
        var more = suffix ? 1 : 0;
        return str.substring(0, codeArr[index - more].pos + 1) + suffix;
    }

    static parseUrl(url) {
        let u = url.split("?");
        if (typeof (u[1]) == "string") {
            u = u[1].split("&");
            let get: any = {};
            for (let i = 0, l = u.length; i < l; ++i) {
                let j = u[i];
                let x = j.indexOf("=");
                if (x < 0) {
                    continue;
                }
                let key = j.substring(0, x);
                let value = j.substring(x + 1);
                get[decodeURIComponent(key)] = value && decodeURIComponent(value);
            }
            return get;
        }
        else {
            return {};
        }
    }

    static startsWith(text: string, prefix: string) {
        return text.slice(0, prefix.length) == prefix
    }
    static endsWith(text: string, suffix: string) {
        return text.slice(-suffix.length) == text
    }
}
