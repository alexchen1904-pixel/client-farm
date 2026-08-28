/**
 * 断线重连 / 弱网 逻辑冒烟测试（Mock，不依赖 Cocos 编辑器）
 * 运行: node docs/agent/testing/smoke-reconnect.mjs
 * 或:   node docs/agent/testing/run-smoke.mjs reconnect
 *
 * 覆盖：
 * - NetMgr 自动重连次数递减、延迟重连、切后台清定时器
 * - LoginModel showConnectTips / scheduleAutoReconnect 策略
 * - 弱网：连接超时链、间歇性断线、心跳超时触发重连
 * - Toast 预加载路径与脱机展示前提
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

// ── 与 LoginModel / NetMgr 对齐的常量 ─────────────────────────
const MAX_AUTO_RECONNECT = 3;
const CONNECT_TIMEOUT_MS = 5000;
const HEARTBEAT_TIMEOUT_MS = 6000;
const TRY_RECONNECT_SPANS = [2000, 5000, 5000, 5000, 5000];

// ── LoginModel 可测纯逻辑（与源码一致）────────────────────────
function resolveConnectTipsAction(autoReconnect, max = MAX_AUTO_RECONNECT) {
    if (autoReconnect >= max) return 'silent';
    if (autoReconnect > 0 || autoReconnect === -1) return 'toast';
    return 'messageBox';
}

function resolveReconnectDelay(autoReconnect, elapseMs, spans = TRY_RECONNECT_SPANS) {
    if (autoReconnect <= 0) {
        return { kind: 'stop' };
    }
    let span = 2000;
    if (autoReconnect <= spans.length) {
        span = spans[autoReconnect - 1];
    }
    if (elapseMs < span) {
        return { kind: 'delayed', delay: span - elapseMs, span };
    }
    return { kind: 'immediate', span };
}

// ── 假时钟（确定性测延迟重连）────────────────────────────────
function createFakeClock(start = 0) {
    let now = start;
    let nextId = 1;
    const timers = [];
    return {
        now() { return now; },
        schedule(ms, fn) {
            const id = nextId++;
            timers.push({ id, at: now + ms, fn, cancelled: false });
            timers.sort((a, b) => a.at - b.at);
            return id;
        },
        cancel(id) {
            const t = timers.find((x) => x.id === id);
            if (t) t.cancelled = true;
        },
        advance(ms) {
            now += ms;
            while (timers.length > 0 && timers[0].at <= now) {
                const t = timers.shift();
                if (!t.cancelled) t.fn();
            }
        },
        pendingCount() {
            return timers.filter((t) => !t.cancelled).length;
        },
    };
}

// ── Mock WebSocket + NetMgr 核心重连行为 ─────────────────────
function createNetMgrHarness(options = {}) {
    const clock = options.clock || createFakeClock();
    let autoReconnect = options.autoReconnect ?? MAX_AUTO_RECONNECT;
    let state = 'Closed'; // Closed | Connecting | Connected
    let connectOptions = null;
    let lastConnectTime = 0;
    let reconnectTimerId = null;
    let connectTimerId = null;
    let socket = null;

    const events = {
        connectAttempts: 0,
        disconnectCallbacks: 0,
        timeoutCallbacks: 0,
        reconnectSchedules: [],
    };

    function clearReconnectTimer() {
        if (reconnectTimerId != null) {
            clock.cancel(reconnectTimerId);
            reconnectTimerId = null;
        }
    }

    function clearConnectTimer() {
        if (connectTimerId != null) {
            clock.cancel(connectTimerId);
            connectTimerId = null;
        }
    }

    function clearTimer() {
        clearReconnectTimer();
        clearConnectTimer();
    }

    function connect(opts) {
        if (state !== 'Closed') {
            return false;
        }
        state = 'Connecting';
        events.connectAttempts++;
        lastConnectTime = clock.now();
        connectOptions = { ...opts };
        if (typeof opts.autoReconnect === 'number') {
            autoReconnect = opts.autoReconnect;
        }
        clearReconnectTimer();
        connectTimerId = clock.schedule(CONNECT_TIMEOUT_MS, () => {
            if (connectTimerId != null && state === 'Connecting') {
                connectTimerId = null;
                state = 'Closed';
                events.timeoutCallbacks++;
                options.onConnectTimeout?.();
            }
        });
        socket = { closed: false };
        return true;
    }

    function simulateConnected() {
        if (state !== 'Connecting') return;
        clearConnectTimer();
        state = 'Connected';
        options.onConnected?.(connectOptions?.isLogin ?? false);
    }

    function simulateClosed() {
        clearTimer();
        state = 'Closed';
        socket = null;
        events.disconnectCallbacks++;
        options.onDisconnect?.(autoReconnect);
    }

    function tryAutoReconnect(delay = 0) {
        if (autoReconnect <= 0) {
            return false;
        }
        clearReconnectTimer();
        if (delay > 0) {
            events.reconnectSchedules.push({ delay, at: clock.now() + delay });
            reconnectTimerId = clock.schedule(delay, () => {
                reconnectTimerId = null;
                tryAutoReconnect(0);
            });
            return true;
        }
        autoReconnect--;
        if (socket) socket = null;
        state = 'Closed';
        if (connectOptions) {
            connectOptions.autoReconnect = autoReconnect;
        }
        connect(connectOptions);
        return true;
    }

    function onBackgroundHide() {
        clearReconnectTimer();
    }

    function getConnectElapseTime() {
        return clock.now() - lastConnectTime;
    }

    return {
        clock,
        events,
        getState: () => state,
        getAutoReconnect: () => autoReconnect,
        setAutoReconnect: (v) => { autoReconnect = v; },
        connectUrl(url, ar, isLogin) {
            return connect({ url, autoReconnect: ar, isLogin });
        },
        simulateConnected,
        simulateClosed,
        tryAutoReconnect,
        onBackgroundHide,
        getConnectElapseTime,
    };
}

// ── Mock LoginModel 重连编排（简化版 scheduleAutoReconnect）────
function createLoginReconnectHarness(net, options = {}) {
    const tipsLog = [];
    const bg = options.reconnectFromBackground ?? false;

    function showConnectTips(autoReconnect) {
        const action = resolveConnectTipsAction(autoReconnect);
        tipsLog.push({ autoReconnect, action, at: net.clock.now() });
    }

    function scheduleAutoReconnect() {
        if (bg) {
            if (net.getAutoReconnect() > 0) {
                const elapse = net.getConnectElapseTime();
                const plan = resolveReconnectDelay(net.getAutoReconnect(), elapse);
                if (plan.kind === 'delayed') {
                    net.tryAutoReconnect(plan.delay);
                } else {
                    net.tryAutoReconnect(0);
                }
            }
            return;
        }
        showConnectTips(net.getAutoReconnect());
        if (net.getAutoReconnect() > 0) {
            const elapse = net.getConnectElapseTime();
            const plan = resolveReconnectDelay(net.getAutoReconnect(), elapse);
            if (plan.kind === 'delayed') {
                net.tryAutoReconnect(plan.delay);
            } else {
                net.tryAutoReconnect(0);
            }
        }
    }

    function onNetDisconnect() {
        scheduleAutoReconnect();
    }

    return { tipsLog, scheduleAutoReconnect, onNetDisconnect, showConnectTips };
}

// ── 测试用例 ────────────────────────────────────────────────
console.log('\n=== 断线重连 / 弱网 冒烟测试 ===\n');

// 1. showConnectTips 策略
console.log('1. showConnectTips 提示策略');
{
    assert(resolveConnectTipsAction(3) === 'silent', '剩余 3 次：首次重连静默');
    assert(resolveConnectTipsAction(2) === 'toast', '剩余 2 次：toast');
    assert(resolveConnectTipsAction(1) === 'toast', '剩余 1 次：toast');
    assert(resolveConnectTipsAction(0) === 'messageBox', '用尽：弹窗回大厅');
    assert(resolveConnectTipsAction(-1) === 'toast', '-1 永久重连：toast');
}

// 2. 重连间隔计算
console.log('\n2. scheduleAutoReconnect 间隔');
{
    const p1 = resolveReconnectDelay(1, 500);
    assert(p1.kind === 'delayed' && p1.delay === 1500 && p1.span === 2000,
        '剩余 1：span=2000，已过 500 → 延迟 1500ms');

    const p1b = resolveReconnectDelay(3, 500);
    assert(p1b.kind === 'delayed' && p1b.delay === 4500 && p1b.span === 5000,
        '剩余 3：span=5000，已过 500 → 延迟 4500ms');

    const p2 = resolveReconnectDelay(2, 6000);
    assert(p2.kind === 'immediate' && p2.span === 5000, '剩余 2：span=5000，已过 6000 → 立即重连');

    const p3 = resolveReconnectDelay(0, 0);
    assert(p3.kind === 'stop', '剩余 0：不再重连');
}

// 3. 标准断线：toast 在第二次失败后出现
console.log('\n3. 游戏中断线 → toast 时机');
{
    const clock = createFakeClock();
    const net = createNetMgrHarness({ clock });
    const login = createLoginReconnectHarness(net);
    net.connectUrl('ws://test', MAX_AUTO_RECONNECT, false);
    net.simulateConnected();
    net.setAutoReconnect(MAX_AUTO_RECONNECT);

    // 第一次断线，autoReconnect 仍为 3 → 静默
    net.simulateClosed();
    login.onNetDisconnect();
    assert(login.tipsLog.length === 1 && login.tipsLog[0].action === 'silent', '第 1 次断线：静默');

    // 推进至 scheduled 重连（剩余 3 → span 5000ms），连接失败 → 剩余 2 次 toast
    clock.advance(5000);
    net.simulateClosed();
    login.onNetDisconnect();
    const toastEntry = login.tipsLog.find((t) => t.action === 'toast');
    assert(toastEntry != null && toastEntry.autoReconnect === 2, '重连失败后剩余 2 次：toast');
}

// 4. 重连次数耗尽 → 弹窗
console.log('\n4. 重连耗尽 → messageBox');
{
    const net = createNetMgrHarness();
    const login = createLoginReconnectHarness(net);
    net.setAutoReconnect(0);
    login.showConnectTips(0);
    assert(
        login.tipsLog[0].action === 'messageBox',
        'autoReconnect=0 触发回大厅弹窗策略'
    );
}

// 5. 弱网：连接握手超时链
console.log('\n5. 弱网：连接超时（5s）');
{
    const clock = createFakeClock();
    let timeouts = 0;
    const net = createNetMgrHarness({
        clock,
        onConnectTimeout: () => { timeouts++; },
    });
    const login = createLoginReconnectHarness(net);

    net.connectUrl('ws://slow', MAX_AUTO_RECONNECT, true);
    assert(net.getState() === 'Connecting', '弱网：处于 Connecting');

    clock.advance(CONNECT_TIMEOUT_MS);
    assert(timeouts === 1, '5s 未连上触发一次超时');
    login.scheduleAutoReconnect();

    clock.advance(2000);
    assert(net.events.connectAttempts >= 2, '超时后按间隔发起下一次 connect');
}

// 6. 弱网：间歇性断线，第三次才连上
console.log('\n6. 弱网：间歇性断线后恢复');
{
    const clock = createFakeClock();
    const net = createNetMgrHarness({ clock });
    const login = createLoginReconnectHarness(net);

    net.connectUrl('ws://flaky', MAX_AUTO_RECONNECT, false);
    net.simulateConnected();

    // 断线 → 等重连定时器 → 再断 → 再等 → 第三次连上
    net.simulateClosed();
    login.onNetDisconnect();
    clock.advance(5000); // tryAutoReconnect: 3→2，进入 Connecting
    net.simulateClosed();
    login.onNetDisconnect();
    clock.advance(5000); // tryAutoReconnect: 2→1，进入 Connecting
    net.simulateConnected();

    assert(net.getState() === 'Connected', '间歇断线两次后仍可连上');
    assert(net.getAutoReconnect() === 1, '两次 tryAutoReconnect 后剩余 1 次');
    assert(login.tipsLog.some((t) => t.action === 'toast'), '间歇弱网过程中出现过 toast');
}

// 7. 弱网：心跳超时触发重连（PingModel 策略）
console.log('\n7. 弱网：心跳超时（6s 无收包）');
{
    const clock = createFakeClock();
    let lastRecv = clock.now();
    let pingStopped = false;
    let connectServerCalled = false;

    function checkHeartbeat() {
        const elapse = clock.now() - lastRecv;
        if (elapse >= HEARTBEAT_TIMEOUT_MS) {
            pingStopped = true;
            connectServerCalled = true;
            return true;
        }
        return false;
    }

    clock.advance(HEARTBEAT_TIMEOUT_MS - 1);
    assert(!checkHeartbeat(), '5.999s 未触发心跳超时');

    clock.advance(1);
    assert(checkHeartbeat(), '6s 无收包触发重连路径');
    assert(pingStopped && connectServerCalled, '心跳超时：stopPing + connectServer');
}

// 8. 切后台清重连定时器（弱网长延迟被取消）
console.log('\n8. 切后台：清除重连定时器');
{
    const clock = createFakeClock();
    const net = createNetMgrHarness({ clock });
    const login = createLoginReconnectHarness(net);

    net.connectUrl('ws://test', MAX_AUTO_RECONNECT, false);
    net.simulateConnected();
    net.simulateClosed();
    login.onNetDisconnect();

    assert(net.events.reconnectSchedules.length === 1, '断线后安排了延迟重连');
    assert(net.clock.pendingCount() > 0, '定时器存在');

    net.onBackgroundHide();
    assert(net.clock.pendingCount() === 0, '切后台后重连定时器被清除');
}

// 9. 回前台重连：不弹网络不稳定 toast
console.log('\n9. 回前台静默重连（无 toast）');
{
    const clock = createFakeClock();
    const net = createNetMgrHarness({ clock });
    const login = createLoginReconnectHarness(net, { reconnectFromBackground: true });

    net.connectUrl('ws://bg', MAX_AUTO_RECONNECT, false);
    net.simulateConnected();
    net.simulateClosed();
    login.onNetDisconnect();

    assert(login.tipsLog.length === 0, '回前台重连路径不调用 showConnectTips');
    assert(net.events.reconnectSchedules.length > 0, '仍会 schedule 自动重连');
}

// 10. Toast 预加载路径（脱机展示前提）
console.log('\n10. Toast 预加载路径与脱机展示');
{
    const INIT_PRELOAD_PATH = 'ui/ToastPanel';
    const UIDEF_PATH = 'ui/ToastPanel';
    const WRONG_PATH = 'ToastPanel';

    const bundle = {
        store: {},
        get(path) { return this.store[path] || null; },
        load(path, cb) {
            if (this.store[path]) cb(null, this.store[path]);
            else cb(new Error(`offline load failed: ${path}`));
        },
    };

    bundle.store[INIT_PRELOAD_PATH] = { name: 'ToastPanel' };

    assert(bundle.get(UIDEF_PATH) != null, '正确预加载后 bundle.get(ui/ToastPanel) 命中');
    assert(bundle.get(WRONG_PATH) == null, '错误路径 ToastPanel 不在缓存');

    let offlineErr = null;
    bundle.store = {};
    bundle.load(UIDEF_PATH, (err) => { offlineErr = err; });
    assert(offlineErr != null, '未预加载时脱机 load(ui/ToastPanel) 失败');
}

// 11. tryAutoReconnect 次数边界
console.log('\n11. tryAutoReconnect 边界');
{
    const net = createNetMgrHarness();
    net.setAutoReconnect(0);
    assert(!net.tryAutoReconnect(0), '次数为 0 时不再重连');

    const net2 = createNetMgrHarness();
    net2.connectUrl('ws://x', 2, false);
    net2.tryAutoReconnect(0);
    assert(net2.getAutoReconnect() === 1, '重连前递减：2 → 1');
    net2.tryAutoReconnect(0);
    assert(net2.getAutoReconnect() === 0, '再次递减：1 → 0');
}

console.log(`\n=== 结果: ${passed} 通过, ${failed} 失败 ===\n`);
process.exit(failed > 0 ? 1 : 0);
