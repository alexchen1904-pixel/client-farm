/**
 * UIMgr 核心逻辑冒烟测试（Mock Cocos API，不依赖编辑器）
 * 运行: node docs/agent/testing/smoke-uimgr.mjs
 * 或:   node docs/agent/testing/run-smoke.mjs uimgr
 */

let passed = 0;
let failed = 0;

function assert(cond, msg) {
    if (cond) {
        passed++;
        console.log(`  ✓ ${msg}`);
    } else {
        failed++;
        console.error(`  ✗ ${msg}`);
    }
}

class UIInfo {
    static _id = 1;
    constructor(prefab, layer, bundleName) {
        this.prefab = prefab;
        this.layer = layer;
        this.bundleName = bundleName;
        this.id = UIInfo._id++;
        this.isBlock = false;
    }
}

function createUIMgrHarness() {
    const PERSIST = ['PromptPanel', 'ToastPanel', 'WaitingPanel', 'LoadingPanel'];

    function createPrefab(name) {
        return {
            name,
            _ref: 0,
            addRef() { this._ref++; },
            decRef() { this._ref--; },
        };
    }

    function createPanel() {
        const node = {
            children: [],
            parent: null,
            removeFromParent() {},
            destroyAllChildren() {},
            destroy() {},
            getChildByPath() { return null; },
            getComponent() { return null; },
            addComponent() { return {}; },
            setScale() {},
            active: true,
        };
        return {
            node,
            hideCalled: false,
            hide() { this.hideCalled = true; },
            setInfo() {},
            init() {},
            getComponent() { return null; },
            showEmptyTips() {},
        };
    }

    const harness = {
        _persistPrefab: PERSIST,
        _showUIDefs: new Map(),
        _showPanels: {},
        _panels: new Map(),
        _uiRoot: { children: [{}, {}, {}] },
        loadCalls: 0,
        instantiateCount: 0,

        getLayerNode(layer) {
            return this._uiRoot.children[layer] || this._uiRoot;
        },

        releaseUIPrefab(prefab) {
            if (prefab != null) prefab.decRef(true);
        },

        releaseUIPrefabNonPersist(showInfo) {
            if (showInfo.prefab && this._persistPrefab.indexOf(showInfo.prefab.name) < 0) {
                this.releaseUIPrefab(showInfo.prefab);
                showInfo.prefab = null;
            }
        },

        loadPrefabFinishDeal(def, prefab, args, cb) {
            const showInfo = this._showUIDefs.get(def.id);
            if (showInfo == null || showInfo.is_hide || this._showPanels[def.id] != null) {
                return;
            }
            this._showPanels[def.id] = def;
            const panel = createPanel();
            this.instantiateCount++;
            this._panels.set(def.id, panel);
            showInfo.panel = panel;
            if (this._persistPrefab.indexOf(prefab.name) < 0) {
                prefab.addRef();
            }
            showInfo.prefab = prefab;
            if (cb) cb(panel);
        },

        showUI(def, bundle, args, cb, errCb) {
            let showInfo = this._showUIDefs.get(def.id);
            if (showInfo != null) {
                if (showInfo.panel != null && cb) cb(showInfo.panel);
                return;
            }
            showInfo = { def };
            this._showUIDefs.set(def.id, showInfo);

            const cached = bundle.get(def.prefab);
            if (cached != null) {
                this.loadPrefabFinishDeal(def, cached, args, cb);
                return;
            }
            this.loadCalls++;
            bundle.load(def.prefab, (err, prefab) => {
                if (err) {
                    this._showUIDefs.delete(def.id);
                    if (errCb) errCb();
                    return;
                }
                this.loadPrefabFinishDeal(def, prefab, args, cb);
            });
        },

        hideUI(def, playAnimation = true) {
            const showInfo = this._showUIDefs.get(def.id);
            this._showUIDefs.delete(def.id);
            this._showPanels[def.id] = null;
            if (showInfo == null) return;
            showInfo.is_hide = true;
            const panel = showInfo.panel;
            if (panel == null) {
                this.releaseUIPrefabNonPersist(showInfo);
                return;
            }
            this._panels.delete(def.id);
            panel.hide();
            this.releaseUIPrefabNonPersist(showInfo);
        },

        hideAll() {
            const ids = Array.from(this._showUIDefs.keys());
            for (const id of ids) {
                const showInfo = this._showUIDefs.get(id);
                if (showInfo) this.hideUI(showInfo.def, false);
            }
        },
    };

    return { harness, createPrefab };
}

function createMockBundle(initial = {}) {
    const store = { ...initial };
    return {
        get(path) { return store[path] || null; },
        load(path, cb) {
            if (store[path]) {
                cb(null, store[path]);
            } else {
                cb(new Error('load failed'));
            }
        },
        set(path, prefab) { store[path] = prefab; },
    };
}

console.log('\n=== UIMgr 冒烟测试 ===\n');

// 1. 缓存 prefab 不再 bundle.load
console.log('1. 缓存 prefab 直出');
{
    const { harness, createPrefab } = createUIMgrHarness();
    const def = new UIInfo('ui/TestPanel', 1, 'Farm');
    const prefab = createPrefab('TestPanel');
    const bundle = createMockBundle({ 'ui/TestPanel': prefab });
    let cbHit = false;
    harness.showUI(def, bundle, null, () => { cbHit = true; });
    assert(harness.loadCalls === 0, '命中缓存时不调用 bundle.load');
    assert(harness.instantiateCount === 1, '实例化一次');
    assert(cbHit, 'showUI 回调触发');
    assert(prefab._ref === 1, '非常驻 prefab addRef');
}

// 2. 二次打开同一 UI 不重复实例化
console.log('\n2. 重复 showUI 置顶');
{
    const { harness, createPrefab } = createUIMgrHarness();
    const def = new UIInfo('ui/TestPanel', 1, 'Farm');
    const bundle = createMockBundle({ 'ui/TestPanel': createPrefab('TestPanel') });
    harness.showUI(def, bundle);
    harness.showUI(def, bundle);
    assert(harness.instantiateCount === 1, '只实例化一次');
}

// 3. 关闭 decRef
console.log('\n3. hideUI 释放 prefab');
{
    const { harness, createPrefab } = createUIMgrHarness();
    const def = new UIInfo('ui/TestPanel', 1, 'Farm');
    const prefab = createPrefab('TestPanel');
    const bundle = createMockBundle({ 'ui/TestPanel': prefab });
    harness.showUI(def, bundle);
    harness.hideUI(def);
    assert(prefab._ref === 0, '关闭后 decRef');
    assert(harness._showUIDefs.size === 0, 'showUIDefs 已清理');
}

// 4. 常驻 prefab 不 decRef
console.log('\n4. 常驻 prefab');
{
    const { harness, createPrefab } = createUIMgrHarness();
    const def = new UIInfo('ui/PromptPanel', 1, 'Loading');
    const prefab = createPrefab('PromptPanel');
    const bundle = createMockBundle({ 'ui/PromptPanel': prefab });
    harness.showUI(def, bundle);
    harness.hideUI(def);
    assert(prefab._ref === 0, '常驻 prefab 打开时不 addRef');
}

// 5. load 失败 errCb
console.log('\n5. load 失败 errCb');
{
    const { harness } = createUIMgrHarness();
    const def = new UIInfo('ui/Missing', 1, 'Farm');
    const bundle = createMockBundle();
    let errHit = false;
    harness.showUI(def, bundle, null, () => {}, () => { errHit = true; });
    assert(harness.loadCalls === 1, '触发 bundle.load');
    assert(errHit, 'errCb 被调用');
    assert(!harness._showUIDefs.has(def.id), '失败后清理 showInfo');
}

// 6. 加载中 hideUI
console.log('\n6. 加载中 hideUI');
{
    const { harness } = createUIMgrHarness();
    const def = new UIInfo('ui/Late', 1, 'Farm');
    const bundle = {
        get() { return null; },
        load(path, cb) { bundle._pending = cb; },
        _pending: null,
    };
    harness.showUI(def, bundle);
    harness.hideUI(def);
    const prefab = createUIMgrHarness().createPrefab('Late');
    bundle._pending(null, prefab);
    assert(harness.instantiateCount === 0, '已 hide 不再实例化');
}

// 7. hideAll
console.log('\n7. hideAll');
{
    const { harness, createPrefab } = createUIMgrHarness();
    const def1 = new UIInfo('ui/A', 1, 'Farm');
    const def2 = new UIInfo('ui/B', 2, 'Farm');
    const bundle = createMockBundle({
        'ui/A': createPrefab('A'),
        'ui/B': createPrefab('B'),
    });
    harness.showUI(def1, bundle);
    harness.showUI(def2, bundle);
    harness.hideAll();
    assert(harness._showUIDefs.size === 0, 'hideAll 清空所有 UI');
    assert(harness._panels.size === 0, 'panels Map 清空');
}

console.log(`\n=== 结果: ${passed} 通过, ${failed} 失败 ===\n`);
process.exit(failed > 0 ? 1 : 0);
