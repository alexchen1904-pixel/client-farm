import { ResLoader } from "./Loader/ResLoader";
import { StorageManager } from "db://assets/GameFrame/Managers/StorageManager";
import { Config } from "./Config/Config";
import { Logger } from "./Logger";
import { RandomManager } from "./Managers/RandomManager";
import { MessageManager } from "./Event/MessageManager";
import { TimerManager } from "./Managers/TimerManager";
import { AudioManager } from "./Managers/AudioManager";
import { LanguageManager } from "./Language/Language";
import { EffectSingleCase } from "./Animator/Effect/EffectSingleCase";
import { HttpRequest } from "./Net/HttpRequest";

import { DEBUG } from "cc/env";
import type { UIMgr } from "./UI/UIMgr";
import type { NetMgr } from "./Net/NetMgr";
import type { LoginModel } from "./Models/LoginModel";
import type { PingModel } from "./Models/PingModel";
import type { BagModel } from "./Models/BagModel";

/**
 * 框架核心模块访问入口 
 * 所有模块的声明和访问入口
 * 模块初始化在 Root.ts 中进行，这里只定义字段声明
 * 外部通过 oops.xxx 访问，避免直接导入，防止循环引用问题
*/
/**框架核心模块访问入口 */
export class oops {

    // ========== 核心系统模块 ==========
    /** 日志管理（Logger 为静态类，oops.log 指向类本身） */
    static log: Logger;
    /** 游戏配置 */
    static config: Config;
    /** 全局消息 */
    static message: MessageManager;
    /** 随机工具 */
    static random: RandomManager;
    /** 本地存储管理器 */
    static storage: StorageManager;
    /** 资源管理 */
    static res: ResLoader;
    /** 游戏音乐管理（在 Root.ts 中创建组件并赋值） */
    static audio: AudioManager;
    /** 游戏时间管理（在 Root.ts 中创建组件并赋值） */
    static timer: TimerManager;
    /** UI管理器 */
    static ui: UIMgr;
    /** 多语言模块（在 Root.ts 中 new 并赋值） */
    static language: LanguageManager;
    /** 动画特效对象池管理器 */
    static pool: EffectSingleCase;

    // ========== 网络模块 ==========
    /** 网络管理 */
    static net: NetMgr;
    /** HTTP */
    static http: HttpRequest;

    // ========== 业务模型 ==========
    /** 登录模型 */
    static login: LoginModel;
    /** 心跳模型 */
    static ping: PingModel;
    /** 背包模型 */
    static bag: BagModel;

    // ========== 工具和状态 ==========
    /** 统一时间对象（避免到处 new Date()） */
    static date: Date;
}

// 引入oops全局变量以方便调试
if (DEBUG) {
    //@ts-ignore
    window.oops = oops;
}

export { ResolutionAutoFit } from "./UI/ResolutionAutoFit";
export { UIDef } from "./UIDef";
export { UIInfo } from "./UI/UIInfo";