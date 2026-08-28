/**
 * GameFrame 框架层统一出口（barrel file / 聚合导出文件）。
 *
 * 外部统一这样导入：
 *   import { xxx } from "db://assets/GameFrame";
 *
 * 目的：
 * - 避免业务层到处深路径导入（db://assets/GameFrame/子目录/子文件），降低依赖扩散带来的重构/热更/打包风险
 * - 统一管理对外暴露的 API 面
 * - 通过“收口导出”方式减少循环引用发生概率（参考 Oops.ts 的设计：外部尽量通过 oops.xxx 访问核心模块）
 */

// 核心访问入口 + 框架常用导出（UIMgr / NetMgr / UIDef / UIInfo / ResolutionAutoFit 等）
export * from "./Oops";

// 常用常量/事件/类型等（按需再补充）
export * from "./Constant";
export * from "./Event";
export * from "./Event/index";
export * from "./Timer";
export * from "./UILayer";
export * from "./UIDef";
export * from "./SoundNamePref";

// 子模块聚合出口（给需要更细粒度导入的场景保留稳定子入口）
// 注意：部分工具链对“目录作为模块”的解析不稳定，这里显式指向各目录的 index.ts
export * from "./UI/index";
export * from "./Net/index";
export * from "./Language/index";
export * from "./Managers/index";
export * from "./Utils/index";
export * from "./Component/index";
export * from "./Models/index";
export * from "./NativePlatform/index";
