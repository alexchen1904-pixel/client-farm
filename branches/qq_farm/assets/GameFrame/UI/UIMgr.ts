import {
    _decorator,
    Animation,
    AssetManager,
    assetManager,
    BlockInputEvents,
    Camera,
    Canvas,
    director,
    error,
    instantiate,
    macro,
    Node,
    NodeEventType,
    Prefab,
    screen,
    sys,
    UITransform,
    view,
    WebView,
    Widget,
} from 'cc';
import { Constant } from '../Constant';
import { GameComponent } from '../Component/GameComponent';
import { LanguageEvent } from '../Language/Language';
import { oops } from '../Oops';
import { Variable } from '../Variable';
import { ResolutionAutoFit } from './ResolutionAutoFit';
import { UIInfo } from './UIInfo';

const { ccclass } = _decorator;

/** showUI 进行中的面板上下文（def.id -> ShowInfo） */
interface ShowInfo {
    def: UIInfo;
    panel?: BasePanel | null;
    bundle?: AssetManager.Bundle | null;
    prefab?: Prefab | null;
    /** hideUI 已调用但 prefab 异步加载尚未完成时为 true */
    is_hide?: boolean;
}

/**
 * UI 管理器（单例）
 *
 * 职责：
 * - 初始化 UICanvas、ui_root、分层节点与安全区适配
 * - 按 UIInfo 加载 bundle / prefab，实例化 BasePanel 并挂载到指定 layer
 * - 面板显示、置顶、隐藏、hideAll，以及 prefab 引用计数（常驻面板除外）
 * - 可选 WebView 容器、PC 宽屏留白、全屏/竖屏策略
 */
export class UIMgr {
    //#region 单例
    private static _inst: UIMgr;

    public static get inst(): UIMgr {
        if (this._inst == null) {
            this._inst = new UIMgr();
        }
        return this._inst;
    }
    //#endregion

    //#region 节点与层级
    private _uiCanvas: Node;
    private _uiRoot: Node;
    private _uiCamera: Camera;

    /** 已实例化面板实例（def.id -> BasePanel），hide 时移除 */
    private _panels: Map<number, BasePanel> = new Map();
    /** 显示流程中的面板上下文 */
    private _showUIDefs: Map<number, ShowInfo> = new Map();
    /** 已完成 loadPrefabFinishDeal 的 def.id 标记 */
    private _showPanels: { [key: number]: UIInfo | null } = {};

    /**
     * @deprecated 历史遗留字段，当前未被读写，保留仅为与旧构建产物字段对齐。
     */
    private layerBlocks: unknown[] = [];

    /** 关闭面板时不 decRef 的 prefab 名（全局提示类） */
    private readonly _persistPrefab: string[] = ['PromptPanel', 'ToastPanel', 'WaitingPanel', 'LoadingPanel'];

    private webviewRoot: Node;
    private webview: WebView;
    //#endregion

    //#region 初始化 setup
    /**
     * 初始化 UI 根节点与分层，仅可调用一次。
     * @param uiCanvas 场景中的 Canvas 节点或 UICanvas 预制
     * @param maxLayers  ui_layer 数量，与 GameUILayers 对应
     * @param layerNames 可选层级名（仅用于节点命名）
     */
    public setup(uiCanvas: Node | Prefab, maxLayers: number, layerNames?: Array<string>) {
        if (this._uiCanvas) {
            return;
        }

        if (!uiCanvas) {
            throw error('uiCanvas must be a Node or Prefab');
        }
        if (uiCanvas instanceof Node) {
            this._uiCanvas = uiCanvas;
        } else {
            this._uiCanvas = instantiate(uiCanvas);
            director.getScene().addChild(this._uiCanvas);
        }

        this._uiCanvas.name = 'UICanvas';
        director.addPersistRootNode(this._uiCanvas);

        const canvas = this._uiCanvas.getComponent(UITransform);
        this._uiCanvas.addComponent(ResolutionAutoFit);
        const canvasComp = this._uiCanvas.getComponent(Canvas);
        this._uiCamera = canvasComp.cameraComponent;

        layerNames ||= [];

        this._uiRoot = this.createFullScreenNode();
        this._uiRoot.name = 'ui_root';
        canvas.node.addChild(this._uiRoot);

        // 安全区统一在 ui_root 做 inset，避免每个弹窗单独适配
        this.applySafeAreaToRoot();
        screen.on('window-resize', () => {
            this.applySafeAreaToRoot();
        });

        this.updatePCWidget(true);

        for (let i = 0; i < maxLayers; ++i) {
            const layerNode = this.createFullScreenNode();
            layerNode.name = 'ui_layer_' + (layerNames[i] ? layerNames[i] : i);
            this._uiRoot.addChild(layerNode);
        }
        this.requestFullScreen();
    }

    /** H5 仅竖屏；移动端尝试全屏 + 竖屏 */
    public requestFullScreen() {
        if (sys.isBrowser) {
            view.setOrientation(macro.ORIENTATION_PORTRAIT);
            return;
        }
        if (sys.isMobile) {
            oops.log.logView(`supportsFullScreen: ${screen.supportsFullScreen}, `);
            view.setOrientation(macro.ORIENTATION_PORTRAIT);
            screen.requestFullScreen();
        }
    }

    /**
     * PC 宽屏（FIXED_HEIGHT）时在 ui_root 左右留白，避免 UI 贴边。
     * @param isAdjust true 时按 canvas 与 design 宽度差计算 offset
     */
    public updatePCWidget(isAdjust: boolean) {
        if (!sys.isMobile) {
            const canvas = this._uiCanvas.getComponent(UITransform);
            const winSize = screen.windowSize;
            const drs = view.getDesignResolutionSize();
            const ratio = winSize.width / winSize.height;
            const drsRatio = drs.width / drs.height;
            if (ratio > drsRatio) {
                oops.log.logView('FIXED_HEIGHT');
                canvas.node.on(NodeEventType.SIZE_CHANGED, () => {
                    oops.log.logView('canvas SIZE_CHANGED');
                    const widget = this._uiRoot.getComponent(Widget);
                    oops.log.logView(`SIZE_CHANGED trans widht:${canvas.width}, height:${canvas.height}`);
                    oops.log.logView(`scaleY:${view.getScaleY()}, scaleX:${view.getScaleX()}, canvas height:${canvas.height},width:${canvas.width}`);
                    oops.log.logView(`drs :${drs.width},${drs.height}`);
                    oops.log.logView(`winSize heigh:${winSize.height}, width:${winSize.width}`);
                    const offset = Math.floor((canvas.width - drs.width) / 2);
                    oops.log.logView(`offset:${offset}`);
                    if (isAdjust) {
                        widget.left = offset;
                        widget.right = offset;
                    } else {
                        widget.left = 0;
                        widget.right = 0;
                    }
                    widget.updateAlignment();
                });
            } else {
                oops.log.logView('FIXED_WIDTH');
            }
        }
    }
    //#endregion

    //#region 安全区与尺寸查询
    /**
     * 计算安全区 Insets（刘海/圆角/底部手势条等）。
     * 引擎不支持 getSafeAreaRect 时回退为 0 inset。
     */
    private getSafeAreaInsets() {
        const visible = view.getVisibleSize();
        const getSafeAreaRect = (view as any).getSafeAreaRect as
            | undefined
            | (() => { x: number; y: number; width: number; height: number });
        if (!getSafeAreaRect) {
            return { left: 0, right: 0, top: 0, bottom: 0, width: visible.width, height: visible.height };
        }
        const r = getSafeAreaRect();
        const left = Math.max(0, r.x);
        const bottom = Math.max(0, r.y);
        const right = Math.max(0, visible.width - (r.x + r.width));
        const top = Math.max(0, visible.height - (r.y + r.height));
        return {
            left,
            right,
            top,
            bottom,
            width: Math.max(0, visible.width - left - right),
            height: Math.max(0, visible.height - top - bottom),
        };
    }

    /** 将安全区 inset 应用到 ui_root 的 Widget */
    private applySafeAreaToRoot() {
        if (!this._uiRoot) {
            return;
        }
        const widget = this._uiRoot.getComponent(Widget);
        if (!widget) {
            return;
        }
        const inset = this.getSafeAreaInsets();
        widget.left = inset.left;
        widget.right = inset.right;
        widget.top = inset.top;
        widget.bottom = inset.bottom;
        widget.updateAlignment();
    }

    /** 创建铺满 UICanvas 的全屏节点（带 Widget 四边对齐） */
    private createFullScreenNode() {
        const canvas = this._uiCanvas.getComponent(UITransform);
        const node = new Node();
        node.layer = this._uiCanvas.layer;
        const uiTransform = node.addComponent(UITransform);
        uiTransform.width = canvas.width;
        uiTransform.height = canvas.height;

        const widget = node.addComponent(Widget);
        widget.isAlignBottom = true;
        widget.isAlignTop = true;
        widget.isAlignLeft = true;
        widget.isAlignRight = true;
        widget.left = 0;
        widget.right = 0;
        widget.top = 0;
        widget.bottom = 0;
        return node;
    }

    public getOrthoHeight() {
        return this._uiCamera.orthoHeight;
    }

    public getCanvasHeight() {
        return this._uiCanvas.getComponent(UITransform).contentSize.height;
    }

    /** 遮罩等需要对齐整屏 Canvas 的节点可设为 Widget.target */
    public getCanvasNode() {
        return this._uiCanvas;
    }

    /** 安全区内可用宽高，供 BasePanel.fitToSafeArea 使用 */
    public getSafeAreaSize() {
        const inset = this.getSafeAreaInsets();
        return { width: inset.width, height: inset.height };
    }

    public getLayerNode(layerIndex: number): Node {
        return this._uiRoot.children[layerIndex] || this._uiRoot;
    }
    //#endregion

    //#region 显示 / 隐藏
    public isShowing(def: UIInfo): boolean {
        return this._showUIDefs.has(def.id);
    }

    public getUI<T extends BasePanel>(def: UIInfo): T {
        const info = this._showUIDefs.get(def.id);
        if (info != null && info.panel != null) {
            return info.panel as unknown as T;
        }
        return null as unknown as T;
    }

    /**
     * 显示 UI：按需 loadBundle → load prefab → 实例化 BasePanel。
     * 已显示时仅置顶 siblingIndex 并回调 cb。
     */
    public showUI(def: UIInfo, args?: any, cb?: Function, errCb?: Function) {
        const bundleName = def.bundleName;
        if (bundleName) {
            let bundle = assetManager.getBundle(bundleName);
            if (!bundle) {
                assetManager.loadBundle(bundleName, null, (err, loadedBundle) => {
                    if (err) {
                        console.error(err);
                        errCb?.();
                        return;
                    }
                    this.showUI(def, args, cb, errCb);
                });
                return;
            }
        }

        let showInfo = this._showUIDefs.get(def.id);
        if (showInfo != null) {
            if (showInfo.panel != null) {
                const uiNode: Node = showInfo.panel.node;
                if (uiNode == null || uiNode.parent == null) {
                    return;
                }
                uiNode.setSiblingIndex(uiNode.parent.children.length);
                if (cb) {
                    cb.apply(args, [showInfo.panel]);
                }
            }
            return;
        }

        showInfo = { def } as ShowInfo;
        this._showUIDefs.set(def.id, showInfo);
        const bundle = assetManager.getBundle(bundleName);
        showInfo.bundle = bundle;

        const cachedPrefab = bundle.get(def.prefab) as Prefab;
        if (cachedPrefab != null) {
            this.loadPrefabFinishDeal(def, cachedPrefab, args, cb);
            return;
        }

        bundle.load(def.prefab, Prefab, (err, prefab) => {
            if (err) {
                oops.log.logView(err);
                this._showUIDefs.delete(def.id);
                errCb?.();
                return;
            }
            this.loadPrefabFinishDeal(def, prefab, args, cb);
        });
    }

    /** prefab 就绪后：实例化、挂层、init；非常驻 prefab addRef */
    private loadPrefabFinishDeal(def: UIInfo, prefab: Prefab, args?: any, cb?: Function) {
        const showInfo = this._showUIDefs.get(def.id);
        if (showInfo == null || showInfo.is_hide || this._showPanels[def.id] != null) {
            return;
        }
        this._showPanels[def.id] = def;

        const node = instantiate(prefab);
        const parent = this.getLayerNode(def.layer);
        const basePanel = node.getComponent(BasePanel);
        // prefab 上可能已有 BlockInputEvents，避免重复 add 报错
        if (def.isBlock && !basePanel.getComponent(BlockInputEvents)) {
            basePanel.addComponent(BlockInputEvents);
        }
        parent.addChild(node);
        this._panels.set(def.id, basePanel);
        basePanel.setInfo(showInfo);
        basePanel.init(args);
        showInfo.panel = basePanel;

        if (this._persistPrefab.indexOf(prefab.name) < 0) {
            prefab.addRef();
        }
        showInfo.prefab = prefab;

        if (cb) {
            cb.apply(args, [basePanel]);
        }

        const animation = basePanel.getComponent(Animation);
        if (animation != null && animation.defaultClip != null && animation.playOnLoad) {
            for (const child of node.children) {
                child.getComponent(Widget)?.updateAlignment();
            }
        }
    }

    /**
     * 隐藏 UI：销毁节点；非常驻 prefab decRef。
     * @param playAnimation 有 clips[1] 时先播关闭动画再 destroy
     */
    public hideUI(def: UIInfo, playAnimation = true) {
        const showInfo = this._showUIDefs.get(def.id);
        this._showUIDefs.delete(def.id);
        this._showPanels[def.id] = null;

        if (showInfo == null) {
            return;
        }
        showInfo.is_hide = true;

        const panel = showInfo.panel;
        if (panel == null) {
            this.releaseUIPrefabNonPersist(showInfo);
            return;
        }

        this._panels.delete(def.id);

        const animation = panel.getComponent(Animation);
        if (playAnimation && animation != null && animation.clips[1] != null) {
            try {
                animation.play(animation.clips[1].name);
                panel.showEmptyTips(false);
                setTimeout(() => {
                    this.safeHidePanel(panel, showInfo, 'animation callback');
                }, 1000 * animation.clips[1].duration);
                return;
            } catch (e) {
                console.error('hideUI animation play error', e);
            }
        }
        this.safeHidePanel(panel, showInfo, 'sync hide');
    }

    /** 关闭所有已 show 的面板（不播动画） */
    public hideAll() {
        const defsToHide = Array.from(this._showUIDefs.keys());
        for (const id of defsToHide) {
            const showInfo = this._showUIDefs.get(id);
            if (showInfo) {
                try {
                    this.hideUI(showInfo.def, false);
                } catch (e) {
                    console.error(`hideAll hideUI error ${showInfo.def.prefab}:`, e);
                }
            }
        }
    }

    private safeHidePanel(panel: BasePanel, showInfo: ShowInfo, context: string) {
        try {
            panel.hide();
        } catch (e) {
            console.error(`safeHidePanel error in ${context}`, e);
        }
        this.releaseUIPrefabNonPersist(showInfo);
    }

    private static releaseUIPrefab(prefab: Prefab) {
        prefab?.decRef(true);
    }

    private releaseUIPrefabNonPersist(showInfo: ShowInfo) {
        if (showInfo.prefab && this._persistPrefab.indexOf(showInfo.prefab.name) < 0) {
            UIMgr.releaseUIPrefab(showInfo.prefab);
            showInfo.prefab = null;
        }
    }
    //#endregion

    //#region WebView / 根节点显隐
    /** 懒加载 WebViewCanvas，打开 H5 等场景使用 */
    public getWebviewRoot(callback: Function) {
        if (this.webviewRoot == null) {
            oops.res.load('Game', 'ui/WebViewCanvas', (err, prefab: Prefab) => {
                if (err) {
                    oops.log.logView(err);
                    return;
                }
                this.webviewRoot = instantiate(prefab);
                director.getScene().addChild(this.webviewRoot);
                this.webview = this.webviewRoot.getComponentInChildren(WebView);
                callback(this.webview);
            });
        } else {
            callback(this.webview);
        }
    }

    /** 打开 WebView 时可暂时隐藏 ui_root 减轻同屏渲染 */
    public showRoot(isShow: boolean) {
        if (this._uiRoot != null) {
            this._uiRoot.active = isShow;
        }
    }
    //#endregion

    public update(_deltaTime: number) {
        // 预留帧更新入口
    }
}

/**
 * UI 面板基类
 *
 * 生命周期（UIMgr 驱动）：
 * init(args) → start/onShow → hide/close → onDispose
 *
 * 子类 UI 刷新应放在 onShow（start 时控件已就绪），onCreated 时部分节点可能未 layout。
 */
@ccclass('BasePanel')
export class BasePanel extends GameComponent {
    //#region 面板信息与多语言
    protected _info: any;
    public uiElementBinder: Variable;
    protected args?: any;

    public setInfo(info: any) {
        this._info = info;
    }

    public init(args?: any) {
        this.args = args;
        const variable = this.getComponent(Variable);
        if (variable != null) {
            this.uiElementBinder = variable;
        }
        this.onCreated(args);
        this.onInitEvent();
        this.onUpdateLanguage();
    }

    protected onInitEvent() {
        this.on(LanguageEvent.CHANGE, this.onHandler, this);
    }

    protected onCreated(_args?: any) { }

    protected onShow(_args?: any) { }

    protected onUpdateLanguage() {
        this.uiElementBinder?.updateLanguage();
    }

    private onHandler(_event: string, _args: any) {
        this.onUpdateLanguage();
    }
    //#endregion

    //#region 生命周期
    start() {
        this.onShow(this.args);
        // 下一帧测量并 fitToSafeArea，避免 layout 未完成时尺寸不准
        this.scheduleOnce(() => {
            try {
                this.fitToSafeArea();
            } catch (e) {
                console.error('fitToSafeArea error', e);
            }
        }, 0);
    }

    update(_deltaTime: number) { }

    protected onDispose() { }

    protected dispose() { }

    /** UIMgr.hideUI 最终调用：移出场景树并 destroy */
    public hide() {
        this.node.removeFromParent();
        this.dispose();
        this.onDispose();
        this.node.destroyAllChildren();
        this.node.destroy();
    }

    public close() {
        if (this._info == null) {
            console.error('BasePanel close info is null.');
            return;
        }
        UIMgr.inst.hideUI(this._info.def);
    }

    public onClickClose(_event: any, _customEventData: any) {
        this.close();
    }
    //#endregion

    //#region 空状态与动画
    protected __emptyTips;
    protected __isShowEmptyTips = false;

    public showEmptyTips(is_show: boolean) {
        this.__isShowEmptyTips = is_show;
        const view = this;
        let parent = view.node.getChildByPath('main');
        if (parent == null) {
            parent = this.node;
        }
        if (this.__emptyTips != null) {
            this.__emptyTips.active = is_show;
        } else if (is_show) {
            oops.res.load(Constant.bundle_type.Farm, 'ui/EmptyTipsPanel', (err, prefab: Prefab) => {
                if (view != null && view.node.active && view.__isShowEmptyTips) {
                    const node = instantiate(prefab);
                    node.setParent(parent);
                    node.getComponent(Variable)?.updateLanguage();
                    view.__emptyTips = node;
                }
            });
        }
    }

    public updateWidgetOnAnimEnd() {
        const animation = this.getComponent(Animation);
        if (animation?.defaultClip != null && animation.playOnLoad) {
            animation.once(Animation.EventType.FINISHED, () => {
                const widgets = this.getComponentsInChildren(Widget);
                for (let i = 0; i < widgets.length; i++) {
                    widgets[i].updateAlignment();
                }
            }, this);
        }
    }
    //#endregion

    //#region 安全区适配
    /**
     * 弹窗兜底适配：
     * 1. mask 对齐整屏 Canvas，避免 ui_root inset 后遮罩铺不满
     * 2. main（或根节点）超出安全区时等比缩小
     */
    protected fitToSafeArea() {
        const mask = this.node.getChildByPath('mask');
        if (mask) {
            const w = mask.getComponent(Widget);
            if (w) {
                w.target = UIMgr.inst.getCanvasNode();
                w.left = 0;
                w.right = 0;
                w.top = 0;
                w.bottom = 0;
                w.isAlignLeft = true;
                w.isAlignRight = true;
                w.isAlignTop = true;
                w.isAlignBottom = true;
                w.updateAlignment();
            }
        }

        const target = this.node.getChildByPath('main') || this.node;
        const trans = target.getComponent(UITransform);
        if (!trans) {
            return;
        }
        const safe = UIMgr.inst.getSafeAreaSize();
        if (!safe || safe.width <= 0 || safe.height <= 0) {
            return;
        }
        const maxW = safe.width * 0.98;
        const maxH = safe.height * 0.98;
        const sx = trans.width > 0 ? maxW / trans.width : 1;
        const sy = trans.height > 0 ? maxH / trans.height : 1;
        const s = Math.min(1, sx, sy);
        if (s < 1) {
            const cur = target.scale;
            target.setScale(cur.x * s, cur.y * s, cur.z);
        }
    }
    //#endregion
}
