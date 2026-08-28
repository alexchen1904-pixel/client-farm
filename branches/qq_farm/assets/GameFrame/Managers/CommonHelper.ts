import { sys } from "cc";
import { oops, UIDef } from "../Oops";
import { BasePanel } from "../UI/UIMgr";
import { UIInfo } from "../UI/UIInfo";
import { NativeHelper } from "db://assets/GameFrame/NativePlatform/NativeHelper";
import { Constant } from "db://assets/GameFrame/Constant";


export class CommonHelper {
    public static showRechargeView(content: string, callback: Function, btnName: string, isShowClose?: boolean, title?: string) {
        let param = { title: title, content: content, leftWord: btnName, needClose: isShowClose, leftFunc: callback };
        oops.ui.showUI(UIDef.RechargePanel, param)
    }

    public static showMessageBoxBtn1(content: string, callback: Function, btnName: string, isShowClose?: boolean, title?: string) {
        let param = { title: title, content: content, leftWord: btnName, needClose: isShowClose, leftFunc: callback };
        oops.ui.showUI(UIDef.Prompt, param)
    }

    public static showMessageBoxBtn2(content: string, callback1: Function, btnName1: string, callback2: Function, btnName2: string, isShowClose?: boolean, title?: string, needDontShowAgain?: boolean) {
        let param = {
            title: title,
            content: content,
            leftWord: btnName1,
            rightWord: btnName2,
            needClose: isShowClose,
            leftFunc: callback1,
            rightFunc: callback2,
            needDontShowAgain: needDontShowAgain
        };
        oops.ui.showUI(UIDef.Prompt, param)
    }

    public static toast(content: string, useI18n: boolean = false, duration: number = 2) {
        let param = { content: content, useI18n: useI18n, duration: duration };
        oops.ui.showUI(UIDef.Toast, param)
    }

    public static hideToast() {
        oops.ui.hideUI(UIDef.Toast)
    }

    public static showWaiting(content: string = "", useI18n: boolean = false, duration: number = 0) {
        let param = { content: content, useI18n: useI18n, duration: duration };
        oops.ui.showUI(UIDef.Waiting, param)
    }

    public static hideWaiting() {
        oops.ui.hideUI(UIDef.Waiting)
    }

    /**
     * 显示 Waiting 并打开 UI；prefab 实例化完成（loadPrefabFinishDeal）后关圈。
     * load 失败时同样关圈，避免转圈一直显示。
     * @param onReady 面板就绪回调（可选），在关圈之后触发
     */
    public static showUIWithWaiting(def: UIInfo, args?: any, onReady?: (panel: BasePanel) => void) {
        CommonHelper.showWaiting()
        oops.ui.showUI(def, args ?? null, (panel: BasePanel) => {
            CommonHelper.hideWaiting()
            onReady?.(panel)
        }, () => {
            CommonHelper.hideWaiting()
        })
    }

    public static showMaintenanceNotice(data: any) {
        oops.ui.showUI(UIDef.Notice, data)
    }

    public static showReward(gold: number = 0, callback: Function = null) {
        let data = {}
        if (gold > 0)
            data["gold"] = gold
        // if (shell > 0)
        //     data["shell"] = shell
        // if (gem > 0)
        //     data["gem"] = gem
        if (callback)
            data["callback"] = callback
        oops.ui.showUI(UIDef.Reward, data)
    }

    public static copyToClipboard(text: string) {
        // oops.log.logView(sys.platform)
        switch (sys.platform) {
            case sys.Platform.EDITOR_PAGE:
                // @ts-ignore
                Editor.Clipboard.write("text", text)
                CommonHelper.toast("copy_success", true)
                break;
            case sys.Platform.DESKTOP_BROWSER:
            case sys.Platform.MOBILE_BROWSER:
                // navigator.clipboard.writeText(text).then(() => {
                //     CommonHelper.toast("copy_success", true)
                // })
                CommonHelper.copyToClipboradInBrowser(text)
                break;
            case sys.Platform.ANDROID:
                break;
            case sys.Platform.IOS:
                break;
        }
    }

    //设置剪切板
    static copyToClipboradInBrowser(text: string) {
        //club
        if (oops.login.account_type == Constant.account_type.club) {
            location.href = "gjavaobjectgclub://copyText2Clipboard?text=" + encodeURIComponent(text)
            CommonHelper.toast("copy_success", true)
            return
        }
        //live
        if (NativeHelper.isApk()) {
            NativeHelper.copyTextToClipboard(text)
            CommonHelper.toast("copy_success", true)
            return
        }
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard
                .writeText(text)
                .then(() => {
                    CommonHelper.toast("copy_success", true)
                })
                .catch(() => {
                });
        } else {
            // 创建text area
            const textArea = document.createElement("textarea");
            textArea.value = text;
            // 使text area不在viewport，同时设置不可见
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            new Promise((resolve, reject) => {
                // 执行复制命令并移除文本框
                document.execCommand("copy") ? resolve(true) : reject(new Error("出错了"));
                textArea.remove();
            }).then(
                () => {
                    CommonHelper.toast("copy_success", true)
                },
                () => {
                }
            );
        }
    }

    public static openUrl(url: string) {
        //club
        if (oops.login.account_type == Constant.account_type.club) {
            location.href = "gjavaobjectgclub://openUrl?url=" + encodeURIComponent(url)
            return
        }
        //live
        if (NativeHelper.isApk()) {
            NativeHelper.openUrl(url)
            return
        }

        sys.openURL(url)

    }
}
