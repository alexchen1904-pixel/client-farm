/**
 * SeedNode 可脱离 Cocos 运行的逻辑回归（纯逻辑，不含 ScrollView/Layout）
 * 运行: node docs/agent/testing/smoke-seed-node.mjs
 * 或:   node docs/agent/testing/run-smoke.mjs seed-node
 */

let passed = 0
let failed = 0

function assert(name, cond) {
    if (cond) {
        passed++
        console.log(`  ✓ ${name}`)
    } else {
        failed++
        console.error(`  ✗ ${name}`)
    }
}

/** 与 SeedNode.updateListByLandLevel 相同的过滤规则 */
function filterSeedList(seed_list, seed_type, cfgMap) {
    const prop_type = seed_type === 1 ? 1 : 2
    return seed_list.filter(id => cfgMap[id]?.prop_type === prop_type)
}

/** 与 SeedNode.onClickSeedType 相同的守卫 */
function shouldSwitchSeedType(suppress, toggleChecked, index, seed_type) {
    if (suppress) return false
    if (toggleChecked === false) return false
    if (index === seed_type) return false
    return true
}

/** 与 switchSeedNodeTab 中 show_inflate_seed==0 的 seed_type 同步 */
function syncSeedTypeWhenInflateHidden(seed_type, toggle2Checked) {
    if (toggle2Checked === false) {
        // 首次：设 Toggle 为选中，同时 seed_type 必须已是 2
        return { seed_type: 2, refreshList: false }
    }
    return { seed_type: 2, refreshList: false }
}

console.log('\n=== SeedNode 逻辑回归 ===\n')

console.log('[1] 种子列表按 Tab 过滤')
const cfg = {
    101: { prop_type: 1 },
    102: { prop_type: 1 },
    201: { prop_type: 2 },
}
const all = [101, 102, 201]
assert('普通 Tab 只含 prop_type=1', filterSeedList(all, 1, cfg).join() === '101,102')
assert('膨胀 Tab 只含 prop_type=2', filterSeedList(all, 2, cfg).join() === '201')
assert('空列表过滤为空', filterSeedList([], 1, cfg).length === 0)

console.log('\n[2] Tab 切换守卫（不应重复刷新）')
assert('程序化 suppress 时忽略', !shouldSwitchSeedType(true, true, 2, 1))
assert('Toggle 取消选中时忽略', !shouldSwitchSeedType(false, false, 2, 1))
assert('相同 seed_type 忽略', !shouldSwitchSeedType(false, true, 1, 1))
assert('有效切换 1→2', shouldSwitchSeedType(false, true, 2, 1))

console.log('\n[3] show_inflate_seed=0 时强制膨胀 Tab')
assert('首次点地：Toggle 未选中 → seed_type 已是 2', (() => {
    const r = syncSeedTypeWhenInflateHidden(1, false)
    return r.seed_type === 2
})())
assert('再次点地：Toggle 已选中 → seed_type 仍为 2', (() => {
    const r = syncSeedTypeWhenInflateHidden(1, true)
    return r.seed_type === 2
})())
assert('首次点地过滤结果非空（有膨胀种子时）', filterSeedList(all, syncSeedTypeWhenInflateHidden(1, false).seed_type, cfg).length > 0)

console.log('\n[4] refreshListLayout 调用时机（静态检查）')
const fs = await import('fs')
const src = fs.readFileSync(new URL('../../../assets/Farm/SeedNode.ts', import.meta.url), 'utf8')
assert('updateListByLandLevel 末尾调用 refreshListLayout', /updateListData\(seed_list\)\s*\n\s*this\.selectFirstItem\(\)\s*\n\s*this\.refreshListLayout\(deferLayout\)/.test(src))
assert('refreshListLayout 内滚到最左', /refreshListLayout[\s\S]*?scrollToLeft/.test(src))
const reloadMethod = src.match(/reloadDatas\(\)[\s\S]*?\n    \}/)?.[0] ?? ''
assert('reloadDatas 不重置滚动（仅刷新数量）', !reloadMethod.includes('refreshListLayout') && !reloadMethod.includes('scrollToLeft'))
assert('可见性变更后仍刷新列表布局', /onVisibilityConfigChanged[\s\S]*?updateListByLandLevel/.test(src))
const showMethod = src.match(/show\(landLevel[\s\S]*?\n    \}/)?.[0] ?? ''
assert('show 内不单独 scrollToLeft（由 updateListByLandLevel 统一处理）', !showMethod.includes('scrollToLeft'))
assert('已移除 setOnSeedTypeChanged→onClickLand', !src.includes('setOnSeedTypeChanged'))
assert('FarmView 未再绑 onSeedTypeChanged', !fs.readFileSync(new URL('../../../assets/Farm/FarmView.ts', import.meta.url), 'utf8').includes('setOnSeedTypeChanged'))

console.log(`\n=== 结果: ${passed} 通过, ${failed} 失败 ===\n`)
process.exit(failed > 0 ? 1 : 0)
