/**
 * 游戏启动入口场景脚本
 * 负责预加载核心 Bundle 与 UI 资源，挂载持久化 UICanvas 后销毁启动场景
 */
import { _decorator, assetManager, Component, director, game, Prefab, Node, instantiate, Font, UITransform, Widget } from 'cc';
const { ccclass } = _decorator;

/** 框架层 Bundle，含字体、UICanvas 等 */
const GameFrameBundle = "GameFrame";
/** 通用 UI 弹层 Bundle */
const Loading = "Loading";
/** 需要先加载的 Bundle 列表（加载完成后才能读取其内资源） */
const _preloadBundles = [GameFrameBundle, Loading];
/** Bundle 加载完成后需预加载的具体资源 */
const _preloadRes = [
    { bundle: GameFrameBundle, url: 'Font/HYPangDunDunJ-2', type: Font },
    { bundle: GameFrameBundle, url: 'UICanvas', type: 'prefab' },
    { bundle: Loading, url: 'ui/ToastPanel', type: 'prefab' },
    { bundle: Loading, url: 'ui/PromptPanel', type: 'prefab' },
    { bundle: Loading, url: 'ui/WaitingPanel', type: 'prefab' },
    { bundle: Loading, url: 'ui/LoadingPanel', type: 'prefab', preload: true },
];

@ccclass('InitStart')
export class InitStart extends Component {

    start() {
        game.frameRate = 61;
        this.layoutSplashLogo();
        this.preloadAll();
    }

    /** 与引擎插屏一致：Logo 垂直偏移 = Canvas 高度 / 12，长屏按比例上移 */
    private layoutSplashLogo() {
        const logo = this.node.getChildByName('bg_teambg');
        if (!logo) return;
        const canvasH = this.node.getComponent(UITransform)?.height ?? 1920;
        const widget = logo.getComponent(Widget);
        if (widget) {
            widget.isAbsoluteVerticalCenter = false;
            widget.verticalCenter = 1 / 12;
            widget.updateAlignment();
        } else {
            logo.setPosition(0, canvasH / 12, 0);
        }
    }

    /** 先并行加载 Bundle，再并行预加载各 Bundle 内资源 */
    private preloadAll() {
        const bundleTasks = _preloadBundles.map((name) =>
            new Promise<void>((resolve) => {
                assetManager.loadBundle(name, null, () => {
                    resolve();
                });
            })
        );

        Promise.all(bundleTasks).then(() => {
            const resTasks = _preloadRes.map((res) =>
                new Promise<void>((resolve) => {
                    const bundle = assetManager.getBundle(res.bundle);
                    if (!bundle) {
                        console.error(`preload bundle missing: ${res.bundle}`);
                        resolve();
                        return;
                    }
                    const onComplete = (err?: Error | null) => {
                        if (err) {
                            console.error(`preload failed: ${res.bundle}/${res.url}`, err);
                        }
                        resolve();
                    };
                    if (res.type == 'prefab') {
                        if (res.preload) {
                            bundle.preload(res.url, Prefab, onComplete);
                        } else {
                            bundle.load(res.url, Prefab, onComplete);
                        }
                    } else {
                        bundle.load(res.url, onComplete);
                    }
                })
            );
            return Promise.all(resTasks);
        }).then(() => {
            this.onPreloadingComplete();
        });
    }

    /** 预加载完成后实例化 UICanvas 并设为持久根节点 */
    onPreloadingComplete() {
        let bundle = assetManager.getBundle(GameFrameBundle);
        if (bundle == null) {
            console.error("onPreloadingComplete load GameFrameBundle is null!")
            return;
        }
        // 优先使用 preload 阶段已缓存的 UICanvas
        let prefab = bundle.get("UICanvas") as Prefab;
        if (prefab !== null) {
            this.loadUICanvasFinishDeal(prefab)
        } else {
            bundle.load("UICanvas", Prefab, (err, prefab) => {
                if (err) {
                    console.log(err);
                }
                this.loadUICanvasFinishDeal(prefab)
            })
        }
    }

    /** 挂载 UICanvas 到场景树并销毁启动场景节点 */
    loadUICanvasFinishDeal(prefab: Prefab) {
        let node: Node = null;
        node = instantiate(prefab);
        director.addPersistRootNode(node);
        prefab.addRef()
        this.node.destroy()
    }
}
