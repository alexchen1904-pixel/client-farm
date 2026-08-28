/** 数组工具 */
export class ArrayUtil {
    /**
     * 数组去重，并创建一个新数组返回
     * @param arr  源数组
     */
    static noRepeated(arr: any[]) {
        var res = [arr[0]];
        for (var i = 1; i < arr.length; i++) {
            var repeat = false;
            for (var j = 0; j < res.length; j++) {
                if (arr[i] == res[j]) {
                    repeat = true;
                    break;
                }
            }

            if (!repeat) {
                res.push(arr[i]);
            }
        }
        return res;
    }

    static clone(arr: any[]): any[] {
        let res = [];
        if (arr == null)
            return res;
        for (let i = 0; i < arr.length; i++) {
            res.push(arr[i]);
        }
        return res;
    }

    static deepClone(obj: any): any {
        if (obj === null || typeof obj !== 'object') {
            return obj; // 基本数据类型直接返回
        }

        if (obj instanceof Date) {
            return new Date(obj); // 处理日期
        }

        if (Array.isArray(obj)) {
            const newArray: any[] = [];
            obj.forEach(item => {
                newArray.push(this.deepClone(item)); // 递归处理数组
            });
            return newArray;
        }

        const newObj: { [key: string]: any } = {};
        for (const key in obj) {
            if (obj.hasOwnProperty(key)) {
                newObj[key] = this.deepClone(obj[key]); // 递归处理对象
            }
        }
        return newObj;
    }

    /**
     * 复制二维数组
     * @param array 目标数组 
     */
    static copy2DArray(array: any[][]): any[][] {
        let newArray: any[][] = [];
        for (let i = 0; i < array.length; i++) {
            newArray.push(array[i].concat());
        }
        return newArray;
    }

    /**
     * Fisher-Yates Shuffle 随机置乱算法
     * @param array 目标数组
     */
    static fisherYatesShuffle(array: any[]): any[] {
        let count = array.length;
        while (count) {
            let index = Math.floor(Math.random() * count--);
            let temp = array[count];
            array[count] = array[index];
            array[index] = temp;
        }
        return array;
    }

    /**
     * 混淆数组
     * @param array 目标数组
     */
    static confound(array: []): any[] {
        let result = array.slice().sort(() => Math.random() - .5);
        return result;
    }

    /**
     * 数组扁平化
     * @param array 目标数组
     */
    static flattening(array: any[]) {
        for (; array.some(v => Array.isArray(v));) {    // 判断 array 中是否有数组
            array = [].concat.apply([], array); // 压扁数组
        }
        return array;
    }

    /** 删除数组中指定项 */
    static removeItem(array: any[], item: any) {
        var temp = array.concat();
        for (let i = 0; i < temp.length; i++) {
            const value = temp[i];
            if (item == value) {
                array.splice(i, 1);
                break;
            }
        }
    }

    /**
     * 合并数组
     * @param array1 目标数组1
     * @param array2 目标数组2
     */
    static combineArrays(array1: any[], array2: any[]): any[] {
        let newArray = [...array1, ...array2];
        return newArray;
    }

    /**
     * 获取随机数组成员
     * @param array 目标数组
     */
    static getRandomValueInArray(array: any[]): any {
        let newArray = array[Math.floor(Math.random() * array.length)];
        return newArray;
    }

    static arrayToMap(array: any[], key?: any): Map<any, any> {
        let map = new Map();
        if (key == null) {
            for (let i = 0; i < array.length; i++) {
                map.set(array[i], array[i])
            }
        }
        else {
            for (let i = 0; i < array.length; i++) {
                map.set(array[i][key], array[i]);
            }
        }
        return map;
    }

    /**
     * 深拷贝
     * @param source 原数据，可以是原始值、一般对象、数组、Map、Set、Date等
     */
    static deepCopy<T>(source: T): T {
        const cache: WeakMap<any, any> = new WeakMap<any, any>();

        /**
         * 深拷贝数组
         * @param source
         */
        const copyArray = (source: any[]): any[] => {
            const result: any[] = [];
            cache.set(source, result);
            source.forEach((item) => {
                result.push(dfs(item));
            });
            return result;
        };

        /**
         * 深拷贝集合
         * @param source
         */
        const copySet = (source: Set<any>): Set<any> => {
            const result: Set<any> = new Set<any>();
            cache.set(source, result);
            source.forEach((item) => {
                result.add(dfs(item));
            });
            return result;
        };

        /**
         * 深拷贝映射
         * @param source
         */
        const copyMap = (source: Map<any, any>): Map<any, any> => {
            const result: Map<any, any> = new Map<any, any>();
            cache.set(source, result);
            source.forEach((value, key) => {
                result.set(key, dfs(value));
            });
            return result;
        };

        /**
         * 拷贝正则表达式
         * @param source
         */
        const copyRegExp = (source: RegExp): any => {
            const result: RegExp = new RegExp(source.source, source.flags);
            result.lastIndex = source.lastIndex;
            return result;
        }

        /**
         * 深拷贝对象
         * @param source
         */
        const copyObject = (source: any): object => {
            if (source === null) {
                return null;
            }

            const Ctor = source.constructor;
            switch (Ctor) {
                case Array: {
                    return copyArray(source);
                }
                case Map: {
                    return copyMap(source);
                }
                case Set: {
                    return copySet(source);
                }
                case Date:
                case Number:
                case String: {
                    return copyByCtor(Ctor, source);
                }
                case Boolean: {
                    return copyByCtor(Ctor, source.valueOf());
                }
                case RegExp: {
                    return copyRegExp(source);
                }
                default: {
                    break;
                }
            }

            const result: object = Object.create(Reflect.getPrototypeOf(source));
            cache.set(source, result);

            // 拷贝所有属性描述符
            for (const key of Reflect.ownKeys(source)) {
                const descriptor = Reflect.getOwnPropertyDescriptor(source, key);
                const newDescriptor = { ...descriptor };
                if ("value" in descriptor) {
                    newDescriptor.value = dfs(source[key]);
                }
                Reflect.defineProperty(result, key, newDescriptor);
            }

            return result;
        };

        /**
         * 拷贝Date
         * @param Ctor
         * @param source
         */
        const copyByCtor = <T>(Ctor: { new(source: T) }, source: T): T => {
            return new Ctor(source);
        };

        /**
         * 深度优先遍历
         * @param source
         */
        const dfs = (source: any): any => {
            if (typeof source !== "object") {
                return source;
            }

            if (cache.has(source)) {
                return cache.get(source);
            }

            return copyObject(source);
        };

        return dfs(source);
    }
}
