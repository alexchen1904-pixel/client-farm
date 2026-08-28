/**
 * UI 子模块聚合出口。
 *
 * 允许外部在不写深路径的情况下进行更细粒度导入：
 *   import { UIMgr, BasePanel } from "db://assets/GameFrame/UI";
 *
 * 更推荐的方式仍然是：
 *   import { UIMgr, BasePanel, oops } from "db://assets/GameFrame";
 */

export * from "./UIMgr";
export * from "./UIInfo";
export * from "./ResolutionAutoFit";
