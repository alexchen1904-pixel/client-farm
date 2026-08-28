/**
 * 统一运行全部 Node 冒烟测试（无需 Cocos 编辑器）
 * npm test
 * npm run test:reconnect   # 只跑单项
 */
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const allSuites = [
    { name: 'reconnect', file: 'smoke-reconnect.mjs' },
    { name: 'uimgr', file: 'smoke-uimgr.mjs' },
    { name: 'seed-node', file: 'smoke-seed-node.mjs' },
];

const filter = process.argv[2];
const suites = filter
    ? allSuites.filter((s) => s.name === filter || s.file === filter)
    : allSuites;

if (suites.length === 0) {
    console.error(`未知套件: ${filter}，可选: ${allSuites.map((s) => s.name).join(', ')}`);
    process.exit(1);
}

let failed = 0;
for (const suite of suites) {
    console.log(`\n######## ${suite.file} ########\n`);
    const result = spawnSync(process.execPath, [path.join(dir, suite.file)], {
        stdio: 'inherit',
        cwd: path.join(dir, '../../..'),
    });
    if (result.status !== 0) {
        failed++;
    }
}

console.log(`\n=== 冒烟汇总: ${suites.length - failed}/${suites.length} 套件通过 ===\n`);
process.exit(failed > 0 ? 1 : 0);
