import { navite_bridge } from "./call_navive.mjs";

export class NativeHelper {
    /** 是否在 App WebView 内（已注入 G_JavaObject4H5） */
    static isApk() {
        return navite_bridge.isInApk()
    }

    /** 打开外链（分享 TG/WA、佣金跳转等） */
    static openUrl(url) {
        return navite_bridge.openUrl(url)
    }

    /** 复制文本到系统剪贴板 */
    static copyTextToClipboard(txt) {
        navite_bridge.copyTextToClipboard(txt)
    }

    /** 保存截图到系统相册（base64） */
    static setSaveScreenshot(pictureName, base64Str) {
        navite_bridge.setSaveScreenshot(pictureName, base64Str)
    }

    /** 跳转 App 原生页面（bind_phone / jump_to_recharge 等） */
    static navigateToPage(eventType: string) {
        navite_bridge.navigateToPage(eventType)
    }
}
