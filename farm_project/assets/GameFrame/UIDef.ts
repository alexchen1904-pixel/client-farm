import { UIInfo } from "../GameFrame/UI/UIInfo";
import { GameUILayers } from "./UILayer";
import { Constant } from "./Constant";

//UI的定义
class UIDef {
    //Loading bundle
    static Prompt = new UIInfo("ui/PromptPanel", GameUILayers.OVERLAY, Constant.bundle_type.loading);//提示弹框界面
    static Toast = new UIInfo("ui/ToastPanel", GameUILayers.OVERLAY, Constant.bundle_type.loading, false);//提示横条界面（须在 LOADING 之上，否则 Loading 页看不见）
    static Waiting = new UIInfo("ui/WaitingPanel", GameUILayers.LOADING, Constant.bundle_type.loading);//等待界面
    static UILoading = new UIInfo("ui/LoadingPanel", GameUILayers.LOADING, Constant.bundle_type.loading);//加载界面
    static Notice = new UIInfo("ui/NoticePanel", GameUILayers.POPUP1, Constant.bundle_type.loading);//公告界面
    static UILogin = new UIInfo("ui/LoginPanel", GameUILayers.GAME, Constant.bundle_type.loading);//登录界面
    static NetDisconnect = new UIInfo("ui/NetDisconnectPanel", GameUILayers.OVERLAY, Constant.bundle_type.loading); //断线重连
    //Farm bundle
    static RechargePanel = new UIInfo("ui/RechargePanel", GameUILayers.NOTICE, Constant.bundle_type.Farm);//充值界面
    static Reward = new UIInfo("ui/RewardPanel", GameUILayers.POPUP2, Constant.bundle_type.Farm);//奖励界面
    static Guide = new UIInfo("ui/GuidePanel", GameUILayers.ALERT, Constant.bundle_type.Farm);//引导界面
    static Farm = new UIInfo("ui/FarmPanel", GameUILayers.GAME, Constant.bundle_type.Farm);//农场界面
    static FarmSellAllLand = new UIInfo("ui/FarmSellAllLandPanel", GameUILayers.POPUP1, Constant.bundle_type.Farm);//出售所有土地界面（本金保护）
    static FarmRank = new UIInfo("ui/FarmRankPanel", GameUILayers.HUD, Constant.bundle_type.Farm, false);//农场排行榜界面
    static FarmInvite = new UIInfo("ui/InvitePanel", GameUILayers.GAME, Constant.bundle_type.Farm, false);//农场邀请面板
    static UpgradeLand = new UIInfo("ui/UpgradeLandPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);//升级土地界面
    static FarmSeedShop = new UIInfo("ui/FarmSeedShopPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);//種子商店界面(種子簡介)
    static BuySeed = new UIInfo("ui/BuySeedPanel", GameUILayers.POPUP1, Constant.bundle_type.Farm);//購買種子界面(種子簡介)
    static FarmStrategy = new UIInfo("ui/FarmStrategyPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);//农场游戏攻略
    static BroadCast = new UIInfo("ui/BroadCastPanel", GameUILayers.NOTICE, Constant.bundle_type.Farm, false);//农场广播
    static FarmGuide = new UIInfo("ui/FarmGuidePanel", GameUILayers.GAME, Constant.bundle_type.Farm);//农场引导
    static GameHistory = new UIInfo("ui/GameHistoryPanel", GameUILayers.POPUP1, Constant.bundle_type.Farm);//游戏历史记录
    static FarmCommission = new UIInfo("ui/FarmCommissionPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);//农场佣金
    static FarmCommissionDetail = new UIInfo("ui/FarmCommissionDetailPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);//农场佣金详情
    static FarmShare = new UIInfo("ui/FarmSharePanel", GameUILayers.POPUP, Constant.bundle_type.Farm);//农场分享
    static FarmTask = new UIInfo("ui/FarmTaskPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);//农场任务
    static FarmRulePanel = new UIInfo("ui/FarmRulePanel", GameUILayers.POPUP2, Constant.bundle_type.Farm);//农场规则
    static FarmLevelUp = new UIInfo("ui/FarmLevelUpPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);//农场等级提升
    static FarmRewardPanel = new UIInfo("ui/FarmRewardPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);//农场奖励
}

export { UIDef };


