import { error, warn } from "cc";

/** 当前请求地址集合 */
var urls: any = {};
/** 请求参数 */
var reqparams: any = {};

type HttpCallback = (ret: HttpReturn) => void;

/** 请求事件 */
export enum HttpEvent {
    /** 断网 */
    NO_NETWORK = "http_request_no_network",
    /** 未知错误 */
    UNKNOWN_ERROR = "http_request_unknown_error",
    /** 请求超时 */
    TIMEOUT = "http_request_timout"
}

/**
 * HTTP请求返回值
 */
export class HttpReturn {
    /** 是否请求成功 */
    isSucc: boolean = false;
    /** 请求返回数据 */
    res?: any;
    /** 请求错误数据 */
    err?: any;
}

enum HttpMethod {
    GET = "GET",
    POST = "POST",
    PUT = "PUT",
}

/** HTTP请求 */
export class HttpRequest {
    /** 服务器地址 */
    server: string = "";
    /** 请求超时时间 */
    timeout: number = 10000;
    /** 自定义请求头信息 */
    private header: Map<string, string> = new Map<string, string>();

    /**
     * 添加自定义请求头信息
     * @param name  信息名
     * @param value 信息值
     */
    addHeader(name: string, value: string) {
        this.header.set(name, value);
    }
    private formData: FormData
    setFormData(data: FormData) {
        this.formData = data
    }

    /**
     * HTTP GET请求
     * @param name                  协议名
     * @param onComplete            请求完整回调方法
     * @param params                查询参数
     * @example
    var param = '{"uid":12345}'
    var complete = (ret: HttpReturn) => {
        console.log(ret.res);
    }
    oops.http.getWithParams(name, complete, param);
     */
    get(name: string, onComplete: HttpCallback, params: any = null) {
        this.sendRequest(name, params, HttpMethod.GET, onComplete)
    }

    /**
     * HTTP GET请求
     * @param name                  协议名
     * @param params                查询参数
     * @example 
    var txt = await oops.http.getAsync(name);
    if (txt.isSucc) {
        console.log(txt.res);
    }
     */
    getAsync(name: string, params: any = null): Promise<HttpReturn> {
        return new Promise((resolve, reject) => {
            this.sendRequest(name, params, HttpMethod.GET, (ret: HttpReturn) => {
                resolve(ret);
            })
        });
    }

    /**
     * HTTP GET请求非文本格式数据
     * @param name                  协议名
     * @param onComplete            请求完整回调方法
     * @param params                查询参数
     */
    getByArraybuffer(name: string, onComplete: HttpCallback, params: any = null) {
        this.sendRequest(name, params, HttpMethod.GET, onComplete, 'arraybuffer', false);
    }

    /**
     * HTTP GET请求非文本格式数据
     * @param name                  协议名
     * @param params                查询参数
     * @returns Promise<any>
     */
    getAsyncByArraybuffer(name: string, params: any = null): Promise<HttpReturn> {
        return new Promise((resolve, reject) => {
            this.sendRequest(name, params, HttpMethod.GET, (ret: HttpReturn) => {
                resolve(ret);
            }, 'arraybuffer', false);
        });
    }

    /**
     * HTTP POST请求
     * @param name                  协议名
     * @param params                查询参数
     * @param onComplete      请求完整回调方法
     * @example
    var param = '{"LoginCode":"donggang_dev","Password":"e10adc3949ba59abbe56e057f20f883e"}'
    var complete = (ret: HttpReturn) => {
        console.log(ret.res);
    }
    oops.http.post(name, complete, param);
     */
    post(name: string, onComplete: HttpCallback, params: any = null) {
        this.sendRequest(name, params, HttpMethod.POST, onComplete);
    }

    /**
     * HTTP POST请求
     * @param name                  协议名
     * @param params                查询参数
     */
    postAsync(name: string, params: any = null): Promise<HttpReturn> {
        return new Promise((resolve, reject) => {
            this.sendRequest(name, params, HttpMethod.POST, (ret: HttpReturn) => {
                resolve(ret);
            });
        });
    }

    put(name: string, onComplete: HttpCallback) {
        this.sendRequest(name, null, HttpMethod.PUT, onComplete)
    }

    /**
     * 取消请求中的请求
     * @param name     协议名
     */
    abort(name: string) {
        var xhr = urls[this.server + name];
        if (xhr) {
            xhr.abort();
        }
    }

    /**
     * 获得字符串形式的参数
     * @param params 参数对象
     * @returns 参数字符串
     */
    private getParamString(params: any) {
        var result = "";
        for (var name in params) {
            let data = params[name];
            if (data instanceof Object) {
                for (var key in data)
                    result += `${key}=${data[key]}&`;
            }
            else {
                result += `${name}=${data}&`;
            }
        }
        return result.substring(0, result.length - 1);
    }

    /**
     * Http请求
     * @param name(string)              请求地址
     * @param params(JSON)              请求参数
     * @param method(string)            是否为POST方式
     * @param callback(function)        请求成功回调
     * @param responseType(string)      响应类型
     * @param isOpenTimeout(boolean)    是否触发请求超时错误
     */
    private sendRequest(name: string,
        params: any,
        method: string,
        onComplete: HttpCallback,
        responseType?: string,
        isOpenTimeout: boolean = true) {
        if (name == null || name == '') {
            error("请求地址不能为空");
            return;
        }

        var url: string, newUrl: string, paramsStr: string = "";
        if (name.toLocaleLowerCase().indexOf("http") == 0) {
            url = name;
        }
        else {
            url = this.server + name;
        }

        if (params) {
            paramsStr = this.getParamString(params);
            if (url.indexOf("?") > -1)
                newUrl = url + "&" + paramsStr;
            else
                newUrl = url + "?" + paramsStr;
        }
        else {
            newUrl = url;
        }

        if (urls[newUrl] != null && reqparams[newUrl] == paramsStr) {
            warn(`地址【${url}】已正在请求中，不能重复请求`);
            return;
        }

        var xhr = new XMLHttpRequest();

        // 防重复请求功能
        urls[newUrl] = xhr;
        reqparams[newUrl] = paramsStr;

        if (method == HttpMethod.GET) {
            xhr.open("GET", newUrl)
        }
        else if (method == HttpMethod.POST) {
            xhr.open("POST", url)
        } else {
            xhr.open(method, url)
        }

        // 添加自定义请求头信息
        for (const [key, value] of this.header) {
            xhr.setRequestHeader(key, value);
        }
        // xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded;charset=utf-8");
        // xhr.setRequestHeader("Content-Type", "application/json; charset=utf-8");

        var data: any = {};
        data.url = url;
        data.params = params;

        // 请求超时
        if (isOpenTimeout) {
            xhr.timeout = this.timeout;
            xhr.ontimeout = () => {
                this.deleteCache(newUrl);

                ret.isSucc = false;
                ret.err = HttpEvent.TIMEOUT;                // 超时
                onComplete(ret);
            }
        }

        // 响应结果
        var ret: HttpReturn = new HttpReturn();

        xhr.onloadend = () => {
            if (xhr.status == 500) {
                this.deleteCache(newUrl);

                ret.isSucc = false;
                ret.err = HttpEvent.NO_NETWORK;             // 断网
                onComplete(ret);
            }
        }

        xhr.onerror = () => {
            this.deleteCache(newUrl);

            ret.isSucc = false;
            if (xhr.readyState == 0 || xhr.readyState == 1 || xhr.status == 0) {
                ret.err = HttpEvent.NO_NETWORK;             // 断网
                if (typeof window !== "undefined" && window.location) {
                    warn(`[HttpRequest] NO_NETWORK origin=${window.location.origin} url=${newUrl}`);
                }
            }
            else {
                ret.err = HttpEvent.UNKNOWN_ERROR;          // 未知错误
            }

            onComplete(ret);
        };

        xhr.onreadystatechange = () => {
            if (xhr.readyState != 4) return;

            this.deleteCache(newUrl);

            if (xhr.status == 200 && onComplete) {
                ret.isSucc = true;
                if (responseType == 'arraybuffer') {
                    xhr.responseType = responseType;        // 加载非文本格式
                    ret.res = xhr.response;
                }
                else {
                    ret.res = JSON.parse(xhr.response);
                }
                onComplete(ret);
            }
        };

        // 发送请求（GET 参数已在 URL 上，不可再 send body；部分手机 WebView 对 GET+body 会直接失败）
        if (method == HttpMethod.GET) {
            xhr.send();
        } else if (this.formData != null) {
            xhr.send(this.formData)
        } else if (params == null || params == "") {
            xhr.send();
        } else {
            xhr.send(paramsStr);
        }
    }

    private deleteCache(url: string) {
        delete urls[url];
        delete reqparams[url];
    }
}