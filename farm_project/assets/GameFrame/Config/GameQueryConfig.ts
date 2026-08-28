import { sys } from "cc";
import { oops } from "../Oops";

/** App WebView / URL 注入的登录参数 */
export interface webInAppConfig {
    user_id: number;
    token: string;
    client_type: number;
    machinecode: string;
    account_type: string;
}

/**
 * 浏览器地址栏参数。
 * 登录字段见 {@link getwebInAppConfig}。
 */
export class GameQueryConfig {
    private _webInAppConfig: webInAppConfig | null = null;

    constructor() {
        if (!sys.isBrowser || typeof window !== "object") {
            return;
        }
        const q = new URLSearchParams(window.location.search);
        const params: Record<string, string> = {};
        q.forEach((value, key) => {
            params[key] = value;
        });
        oops.log.logConfig(params, "查询参数");

        this._webInAppConfig = {
            user_id: Number(q.get("user_id")?.trim()) || 0,
            token: q.get("token") || "",
            client_type: Number(q.get("client_type")?.trim()) || 0,
            machinecode: q.get("machinecode") || "",
            account_type: q.get("account_type") || ""
        };
    }

    /** URL 注入的登录参数；非浏览器环境返回 null */
    getwebInAppConfig(): webInAppConfig | null {
        return this._webInAppConfig;
    }
}
