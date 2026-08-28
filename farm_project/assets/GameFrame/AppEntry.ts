import { _decorator, assetManager, BufferAsset } from 'cc';
import { UIDef, oops, ModelMgr, NetEvt, InterEvt } from "db://assets/GameFrame";
import { GameUILayers, GameUILayerNames } from "./UILayer";
import { ServerAddressModel } from "./Models/ServerAddressModel";
import { FarmEnterPreloader } from "./Loader/FarmEnterPreloader";
import { LoadingDotsLabel } from "./Component/LoadingDotsLabel";
import { VersionLabel } from "./Component/VersionLabel";
import { Root } from "./Root";

const { ccclass } = _decorator;
const COMMON_BUNDLE = "common";

/**
 * 关注UICanvas上，通过InitStart.ts中加载UICanvas，并实例化
 */
@ccclass('AppEntry')
export class AppEntry extends Root {
    /**
     * 派生类可以重写此方法，在 config.json 加载完成后执行初始化逻辑
     */
    protected override onInit() {
        this.initUISystem();
        this.initBusinessLogic();
    }

    /**
     * 初始化 UI 系统
     */
    private initUISystem() {
        oops.ui.setup(this.node, GameUILayers.NUM, GameUILayerNames);
        VersionLabel.ensureOnCanvas(this.node); // 确保版本号标签在 overlay 层居底、距左 50px
    }

    /**
     * 初始化业务逻辑
     */
    private initBusinessLogic() {
        // 加载网络协议并启动业务流程
        this.loadNetworkProtocols();
    }

    /**
      * 加载网络协议并启动业务流程
      */
    private loadNetworkProtocols() {
        // 加载公用的 bundle
        assetManager.loadBundle(COMMON_BUNDLE, null, (err, bundle) => {
            oops.log.logBusiness(`module:<${COMMON_BUNDLE}>loaded.`);
            let protos: string[] = ["c2s", "s2c"];
            bundle.load(protos, (err, data: BufferAsset[]) => {
                if (err) {
                    oops.log.logBusiness(err);
                    return;
                }
                oops.log.logBusiness("init network and models.");
                this.initNetworkAndModels(data);
            });
        });
    }

    /**
     * 初始化网络和模型
     */
    private initNetworkAndModels(data: BufferAsset[]) {
        // 加载协议
        let c2s_arr = new Uint8Array(data[0].buffer());
        let s2c_arr = new Uint8Array(data[1].buffer());
        oops.net.init(c2s_arr, s2c_arr);
        ModelMgr.init(oops.net);

        // 释放协议缓存
        assetManager.releaseAsset(data[0]);
        assetManager.releaseAsset(data[1]);

        this.startBusinessFlow();
    }

    /**
     * 启动业务流程
     */
    private startBusinessFlow() {
        // 与登录/登录页展示并行预加载农场首屏资源（阶段 A）
        FarmEnterPreloader.startEarlyPreload();

        // 宿主注入 account_id + token 则自动登录，否则显示测试登录页
        if (oops.login.isThirdLogin()) {
            this.handleAutoLogin();
        } else {
            this.showLoginUI();
        }
    }

    /**
     * 处理自动登录：先 HTTP 拉取 WebSocket 地址，再连接并登录
     */
    private handleAutoLogin() {
        LoadingDotsLabel.setPrompt("loading_fetch_server");

        ServerAddressModel.inst.fetchAndApply(false, () => {
            oops.message.on(NetEvt.c2s_login, this.C2SLogin, this);
            oops.message.on(InterEvt.login_failed, this.onAutoLoginFailed, this);
            LoadingDotsLabel.setPrompt("loading_login");
            oops.login.gameApiLogin(oops.login.account_id, oops.login.token);
        });
    }

    private onAutoLoginFailed() {
        this.cleanupAutoLoginListeners();
        LoadingDotsLabel.hide();
    }

    private cleanupAutoLoginListeners() {
        oops.message.off(NetEvt.c2s_login, this.C2SLogin, this);
        oops.message.off(InterEvt.login_failed, this.onAutoLoginFailed, this);
    }

    /**
     * 处理登录响应
     * @param evt 
     * @param args 
     */
    private C2SLogin(evt, args: any) {
        if (oops.net.checkErrorCodeOK(args.error_code)) {
            oops.log.logView("C2SLogin")
            this.cleanupAutoLoginListeners();
            LoadingDotsLabel.hide();
            oops.ui.showUI(UIDef.UILoading)
        }
    }

    /**
     * 显示登录界面
     */
    private showLoginUI() {
        LoadingDotsLabel.hide();
        oops.ui.showUI(UIDef.UILogin, { is_auto_login: true, is_show_notice: true });
    }
}


