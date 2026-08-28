import { BuildTimeConstants } from "./BuildTimeConstants";
import { GameConfig } from "./GameConfig";
import { GameQueryConfig } from "./GameQueryConfig";
import { LevelConfig } from "./LevelConfig";
import { GuideConfig } from "db://assets/GameFrame/Config/GuideConfig";
import { LandTypeConfig } from "./LandTypeConfig";
import { OpenLandConfig } from "./OpenLandConfig";
import { SeedConfig } from "./SeedConfig";
import { FarmTaskOnceConfig } from "./FarmTaskOnceConfig";
import { FarmPropConfig } from "./FarmPropConfig";

let land_type_cfg_map: Map<number, any>
let land_open_cfg_map: Map<number, any>
let guide_map: Map<number, any>
let level_cfg_map: Map<number, any>
let seed_cfg_map: Map<number, any>

let config_map: Map<string, any> = new Map<string, any>([
    //农场新手引导配置
    ["guide_config", function (json: any, _self: any) {
        let config = new GuideConfig(json)
        guide_map = new Map();
        for (let item of config.config) {
            guide_map.set(item.id, item)
        }
    }],
    //农场开垦土地配置
    ["farm_reclamation_config", function (json: any, _self: any) {
        let conf = new OpenLandConfig(json)
        _self["farm_reclamation_config"] = conf
        land_open_cfg_map = new Map()
        for (let item of conf.config) {
            land_open_cfg_map.set(item.id, item)
        }
    }],
    //农场升级土地配置
    ["farm_land_config", function (json: any, _self: any) {
        let conf = new LandTypeConfig(json)
        _self["farm_land_config"] = conf
        land_type_cfg_map = new Map()
        for (let item of conf.config) {
            land_type_cfg_map.set(item.id, item)
        }
    }],
    //农场等级配置
    ["farm_level_config", function (json: any, _self: any) {
        let conf = new LevelConfig(json)
        _self["farm_level_config"] = conf
        level_cfg_map = new Map()
        for (let item of conf.config) {
            level_cfg_map.set(item.id, item)
        }
    }],
    //农场任务配置
    ["farm_task_once_config", function (json: any, _self: any) {
        _self["farm_task_once_config"] = new FarmTaskOnceConfig(json)
    }],
    //种子配置
    ["farm_seed_config", function (json: any, _self: any) {
        let conf = new SeedConfig(json)
        _self["seed_config"] = conf
        seed_cfg_map = new Map()
        for (let item of conf.config) {
            seed_cfg_map.set(item.id, item)
        }
    }],
    //农场道具配置
    ["farm_prop_config", function (json: any, _self: any) {
        _self["farm_prop_config"] = new FarmPropConfig(json)
    }],
]);

/** 游戏配置静态访问类 */
export class Config {

    /** 环境常量 */
    public btc!: BuildTimeConstants;
    /** 游戏配置数据，版本号、支持语种等数据 */
    public game!: GameConfig;
    /** 浏览器查询参数 */
    public query!: GameQueryConfig;
    //农场等级配置
    public farm_level_config !: LevelConfig
    //农场任务配置
    public farm_task_once_config !: FarmTaskOnceConfig
    //农场开垦土地配置
    public farm_reclamation_config !: OpenLandConfig
    //农场升级土地配置
    public farm_land_config !: LandTypeConfig
    //农场道具配置
    public farm_prop_config !: FarmPropConfig
    //种子配置
    public seed_config !: SeedConfig

    //初始化配置
    public init(name: string, json: any): void {
        if (config_map.has(name)) {
            if (this[name] == null) {
                config_map.get(name)(json, this)
            }
        }
    }
    //获取农场新手引导配置
    public getGuideConfig(id: number) {
        return guide_map.get(id)
    }
    //获取农场开垦土地配置
    public getLandOpenCfg(id: number) {
        return land_open_cfg_map.get(id)
    }
    //获取农场升级土地配置
    public getLandTypeCfg(id: number) {
        return land_type_cfg_map.get(id)
    }
    //获取农场等级配置
    public getLevelCfg(id: number) {
        return level_cfg_map.get(id)
    }
    //获取农场任务配置
    public getFarmTaskOnceConfig() {
        return this.farm_task_once_config.config
    }
    //获取种子配置
    public getSeedCfg(id: number) {
        return seed_cfg_map.get(id)
    }
    //获取农场道具配置
    public getFarmPropConfig() {
        return this.farm_prop_config.config
    }
}
