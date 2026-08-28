import { Component, Game, JsonAsset, Node, _decorator, director, game } from "cc";
import { oops } from "./Oops";
import { NetMgr } from "./Net/NetMgr";
import { UIMgr } from "./UI/UIMgr";
import { BuildTimeConstants } from "./Config/BuildTimeConstants";
import { Config } from "./Config/Config";
import { GameConfig } from "./Config/GameConfig";
import { LanguageManager } from "./Language/Language";
import { AudioManager } from "./Managers/AudioManager";
import { TimerManager } from "./Managers/TimerManager";
import { EventMessage } from "db://assets/GameFrame/Event/EventMessage";
import { Logger, LogType } from "./Logger";
import { RandomManager } from "./Managers/RandomManager";
import { ResLoader } from "./Loader/ResLoader";
import { message } from "./Event/MessageManager";
import { GameQueryConfig } from "./Config/GameQueryConfig";
import { StorageManager } from "./Managers/StorageManager";
import { EffectSingleCase } from "./Animator/Effect/EffectSingleCase";
import { HttpRequest } from "./Net/HttpRequest";
import { LoginModel } from "./Models/LoginModel";
import { PingModel } from "./Models/PingModel";
import { BagModel } from "./Models/BagModel";
import { DEBUG } from 'cc/env';
const { ccclass, property } = _decorator;

let isInited = false;
@ccclass("Root")
export class Root extends Component {
    /** 持久根节点 */
    persistRootNode: Node = null!

    onLoad() {
        if (!isInited) {
            isInited = true;
            // 禁止 Root 组件自动激活，避免在非 AppEntry 场景被误用
            this.enabled = false;
            // 先初始化基础模块，再加载配置
            this.initBasicModules();
            this.loadGameConfig();
        } else {
            this.onInit()
        }
    }

    /**
     * 初始化基础模块（在加载配置之前需要的基础模块）
     */
    protected initBasicModules() {
        // 初始化资源管理器（需要最先初始化）
        oops.res = new ResLoader();

        // 初始化配置对象
        oops.config = new Config();

        // 初始化日志系统
        oops.log = Logger.instance;

        // 初始化消息系统
        oops.message = message;

        // 初始化随机工具
        oops.random = RandomManager.instance;

        // 初始化日期工具
        oops.date = new Date();
    }

    /** 加载游戏配置 */
    protected loadGameConfig() {
        const config_name = "config";
        oops.res.load(config_name, JsonAsset, () => {
            // 先开日志标签，再打配置日志（否则 logConfig 会被 tags=0 过滤）
            if (DEBUG) {
                oops.log.setTags(
                    LogType.Net |
                    LogType.Model |
                    LogType.Business |
                    LogType.View |
                    LogType.Config |
                    LogType.Trace
                )
            }

            // 初始化环境常量配置
            oops.config.btc = new BuildTimeConstants();
            // 初始化游戏配置数据
            oops.config.game = new GameConfig(oops.res.get(config_name));
            // 初始化三方参数配置
            oops.config.query = new GameQueryConfig();

            // 在配置准备好后再继续初始化其他模块
            this.initAfterConfigLoaded();

            // 在所有初始化完成后再启用，确保派生类逻辑在框架就绪后运行
            this.enabled = true;

            // 释放 config.json 资源
            oops.res.release(config_name)

            // 首次启动时需要显式触发一次派生类初始化钩子
            //（否则只会在 isInited=true 的后续 Root 实例上触发）
            this.onInit();
        });
    }

    /** config.json 加载完成后，初始化 oops 框架模块 */
    protected initAfterConfigLoaded() {
        this.initOtherModules();
        this.initQueryConfig();
        this.initLifecycle();
    }

    /**
     * 初始化其他 oops 模块
     */
    private initOtherModules() {
        this.initConfig();
        this.initCoreSystems();
        this.initBusinessModules();
        this.initBusinessModels()
        this.initUI();
    }

    /**
     * 初始化配置模块
     */
    private initConfig() {
        // 这里可以设置一些配置相关的默认值，但需要确保 oops.config.game 已初始化
        // 注意：当远程 bundle 未启用时，不能把默认 bundle 切到一个不存在的包名（会导致预览端 404 /assets/<bundle>/index.js 等）
        if (oops.config.game) {
            const enableRemoteBundle = !!(oops.config.game as any).bundleEnable;
            oops.res.defaultBundleName = enableRemoteBundle ? oops.config.game.bundleName : "GameFrame";
        }
    }

    /**
     * 初始化核心系统模块
     */
    private initCoreSystems() {
        // 创建持久根节点
        this.persistRootNode = new Node("PersistRootNode");
        director.addPersistRootNode(this.persistRootNode);

        // 初始化核心系统模块
        oops.storage = new StorageManager();
        oops.storage.init(oops.config.game.localDataKey, oops.config.game.localDataIv);

        // 初始化特效对象池管理器
        oops.pool = EffectSingleCase.instance;

        // 加载音频资源
        oops.audio = this.persistRootNode.addComponent(AudioManager);
        oops.audio.load();

        // 创建时间模块
        oops.timer = this.persistRootNode.addComponent(TimerManager);

        // 加载语言资源
        oops.language = new LanguageManager();
    }

    /**
     * 初始化业务模块
     */
    private initBusinessModules() {
        // 网络模块
        oops.net = NetMgr.inst;

        // HTTP 模块
        oops.http = new HttpRequest();
        oops.http.server = oops.config.game.httpServer;  // Http 服务器地址
        oops.http.timeout = oops.config.game.httpTimeout;
    }

    /**
     * 初始化业务模型
     */
    protected initBusinessModels() {
        // 设置业务模型引用
        oops.login = LoginModel.inst;
        oops.ping = PingModel.inst;
        oops.bag = BagModel.inst;
    }

    /**
     * 初始化 UI 模块
     */
    private initUI() {
        // 游戏界面管理
        oops.ui = UIMgr.inst;
    }

    /**
     * 初始化查询配置
     */
    private initQueryConfig() {
        const webInApp = oops.config.query.getwebInAppConfig();
        // 从网页里面透传过来的account_id
        oops.login.account_id = webInApp?.user_id;
        oops.log.logBusiness("account_id", String(oops.login.account_id));

        //从网页里面透传过来的token
        oops.login.token = webInApp?.token;
        oops.log.logBusiness("token", oops.login.token);

        //从网页里面透传过来的机器码
        oops.login.machine_code = webInApp?.machinecode;
        oops.log.logBusiness("machine_code", oops.login.machine_code);

        //从网页里面透传过来的账号类型
        oops.login.account_type = webInApp?.account_type;
        oops.log.logBusiness("account_type", oops.login.account_type);

        //从网页里面透传过来的渠道好
        const clientType = webInApp?.client_type;
        oops.log.logBusiness("client_type", String(clientType));
        if (clientType != null && clientType > 0) {
            oops.config.game.channel = Number(clientType);
        }
    }

    /**
     * 初始化游戏生命周期管理
     */
    private initLifecycle() {
        game.frameRate = oops.config.game.frameRate;

        game.on(Game.EVENT_SHOW, () => {
            oops.log.logView("【系统】游戏前台显示");
            NetMgr.inst.onEventShow();
            oops.timer.load();
            oops.audio.resumeAll();
            //director.resume();
            // game.resume();
            oops.message.dispatchEvent(EventMessage.GAME_ENTER);
        });

        game.on(Game.EVENT_HIDE, () => {
            oops.log.logView("【系统】游戏后台显示");
            NetMgr.inst.onEventHide();
            oops.timer.save();
            oops.audio.pauseAll();
            //director.pause();
            // game.pause();
            oops.message.dispatchEvent(EventMessage.GAME_EXIT);
        });
    }

    /**
     * 派生类可以重写此方法，在 config.json 加载完成后执行初始化逻辑
     */
    protected onInit() {
        // 默认实现：空方法，派生类可以重写此方法，在 config.json 加载完成后执行初始化
    }
}