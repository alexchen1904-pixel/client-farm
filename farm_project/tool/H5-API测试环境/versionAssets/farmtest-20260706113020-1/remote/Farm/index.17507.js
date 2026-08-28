System.register("chunks:///_virtual/BroadCastView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './EventMessage.ts', './FormatUtil.ts', './Oops.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, RichText, Node, UITransform, Tween, tween, v3, NetEvt, FormatUtil, oops, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      RichText = module.RichText;
      Node = module.Node;
      UITransform = module.UITransform;
      Tween = module.Tween;
      tween = module.tween;
      v3 = module.v3;
    }, null, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "19295zm6ZFAC6PMztule0NJ", "BroadCastView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var BroadCastView = exports('BroadCastView', (_dec = ccclass('BroadCastView'), _dec2 = property(RichText), _dec3 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(BroadCastView, _BasePanel);
        function BroadCastView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "content", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bg", _descriptor2, _assertThisInitialized(_this));
          _this.msg_queue = void 0;
          _this.is_showing = false;
          return _this;
        }
        var _proto = BroadCastView.prototype;
        _proto.onShow = function onShow(args) {
          this.msg_queue = new Array();
        };
        _proto.onInitEvent = function onInitEvent() {
          this.on(NetEvt.sync_broadcast_info, this.S2CBroadCastInfo, this);
        };
        _proto.S2CBroadCastInfo = function S2CBroadCastInfo(evt, args) {
          this.msg_queue.push(args);
          if (!this.is_showing) {
            this.showNextInfo();
          }
        };
        _proto.showNextInfo = function showNextInfo() {
          var _this2 = this;
          if (this.msg_queue.length <= 0) {
            //隐藏
            this.bg.active = false;
            this.is_showing = false;
            return;
          }
          if (!this.is_showing) {
            this.is_showing = true;
            this.bg.active = true;
          }
          var data = this.msg_queue[0];
          this.msg_queue.splice(0, 1);
          var id = data["id"];
          var amount = data["quantity"];
          if (id != 1) {
            amount = FormatUtil.convertGold(amount);
          }
          this.content.string = oops.language.getFormat("broadcast_info_" + data["id"], data["nickname"], amount);
          //onEnable 里调用_updateRichText
          if (this.content["_updateRichText"] != null) {
            this.content["_updateRichText"]();
          }
          var content_width = this.content.getComponent(UITransform).contentSize.width;
          oops.log.logView("content_width: " + content_width);
          //从头开始移动
          var start_x = 360;
          var end_x = -start_x - content_width;
          Tween.stopAllByTarget(this.content.node);
          var tweenNode = tween(this.content.node);
          this.content.node.position = v3(start_x, 0, 0);
          tweenNode.to(14, {
            position: v3(end_x, 0, 0)
          }, {
            onComplete: function onComplete() {
              _this2.showNextInfo();
            }
          }).start();
        };
        _proto.onDispose = function onDispose() {
          var _this$content;
          if ((_this$content = this.content) != null && _this$content.node) {
            Tween.stopAllByTarget(this.content.node);
          }
          this.msg_queue = [];
          this.is_showing = false;
        };
        return BroadCastView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "content", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "bg", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BuySeedView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './Oops.ts', './Constant.ts', './FormatUtil.ts', './StringUtil.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Sprite, oops, Constant, FormatUtil, StringUtil, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Sprite = module.Sprite;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "79cb4qq46BBCJfIZJbj/JIN", "BuySeedView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var BuySeedView = exports('BuySeedView', (_dec = ccclass('BuySeedView'), _dec2 = property(Label), _dec3 = property(Sprite), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Label), _dec7 = property(Label), _dec8 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(BuySeedView, _BasePanel);
        function BuySeedView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "seedNameLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "seedIconSprite", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "priceLabel", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeLabel", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "expLabel", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "incomeLabel", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "descriptionLabel", _descriptor7, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = BuySeedView.prototype;
        _proto.onShow = function onShow(data) {
          this.seedNameLabel.string = oops.language.getFormat("farm_prop_" + data.id);
          oops.res.loadSpriteFrame(this.seedIconSprite, "texture/farmSeed", "farm_seed_" + data.id, Constant.bundle_type.Farm);
          this.priceLabel.string = FormatUtil.convertGold(data.price, false, false, true);
          this.timeLabel.string = FormatUtil.formatTime(data.maturation_cycle);
          this.expLabel.string = data.exp.toString();
          this.descriptionLabel.string = oops.language.getFormat("farm_prop_des_" + data.id);
          if (data.prop_type == 1) {
            this.incomeLabel.string = FormatUtil.convertGold(data.fruit_count * data.fruit_value);
          } else if (data.prop_type == 2) {
            this.incomeLabel.string = "0-" + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.price * 200));
          }
        };
        return BuySeedView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "seedNameLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "seedIconSprite", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "priceLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "timeLabel", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "expLabel", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "incomeLabel", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "descriptionLabel", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/DateDefines.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      exports({
        getCurrentDateFormatted: getCurrentDateFormatted,
        getDaysInMonth: getDaysInMonth
      });
      cclegacy._RF.push({}, "226abKq439CDJwWxaYXJkTB", "DateDefines", undefined);
      //宏定义和枚举
      var EarnMoneySelectDateViewType = exports('EarnMoneySelectDateViewType', /*#__PURE__*/function (EarnMoneySelectDateViewType) {
        EarnMoneySelectDateViewType[EarnMoneySelectDateViewType["YM"] = 0] = "YM";
        EarnMoneySelectDateViewType[EarnMoneySelectDateViewType["YMD"] = 1] = "YMD";
        return EarnMoneySelectDateViewType;
      }({}));
      var YearListConfig = exports('YearListConfig', [2027, 2024, 2025, 2026]);
      var YearListConfig_1 = exports('YearListConfig_1', [2026, 2024, 2025, 2026, 2024, 2025]);
      var MonthListConfig = exports('MonthListConfig', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
      var DayListConfig = exports('DayListConfig', [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]);

      //获取今天的日期 
      function getCurrentDateFormatted(bIsGetDay) {
        if (bIsGetDay === void 0) {
          bIsGetDay = true;
        }
        var currentDate = new Date();
        var year = currentDate.getFullYear();
        // 月份是从 0 开始计数的，所以要加 1
        var month = currentDate.getMonth() + 1;
        var day = currentDate.getDate();

        // 手动补 0，替代 padStart
        var formatMonth = month < 10 ? '0' + month : month;
        var formatDay = day < 10 ? '0' + day : day;
        return bIsGetDay ? year + "-" + formatMonth + "-" + formatDay : year + "-" + formatMonth;
      }

      //判断给定年份是否为闰年
      function isLeapYear(year) {
        return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
      }

      //根据当前年份和当前月份，获取该月有多少天
      function getDaysInMonth(year, month) {
        if (month < 1 || month > 12) {
          throw new Error('月份必须是 1 到 12 之间的整数。');
        }
        var monthDays = {
          1: 31,
          3: 31,
          4: 30,
          5: 31,
          6: 30,
          7: 31,
          8: 31,
          9: 30,
          10: 31,
          11: 30,
          12: 31
        };
        if (month === 2) {
          return isLeapYear(year) ? 29 : 28;
        }
        return monthDays[month];
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Farm", ['./BroadCastView.ts', './BuySeedView.ts', './DateDefines.ts', './FarmCommissionDetailListItem.ts', './FarmCommissionDetailPanel.ts', './FarmCommissionPanel.ts', './FarmFertilizer.ts', './FarmFocusItem.ts', './FarmGuideView.ts', './FarmInstructionsNode.ts', './FarmLand.ts', './FarmLandLayout.ts', './FarmLevelUpView.ts', './FarmMapScroll.ts', './FarmMemberListItem.ts', './FarmMembersNode.ts', './FarmMyCommissionNode.ts', './FarmPickupUtil.ts', './FarmPlayerRewardsPanel.ts', './FarmRankItem.ts', './FarmRankView.ts', './FarmSeedShopItem.ts', './FarmSeedShopView.ts', './FarmSellAllLandPanel.ts', './FarmShareView.ts', './FarmStrategyView.ts', './FarmTaskListItem.ts', './FarmTaskPanel.ts', './FarmView.ts', './FarmViewActions.ts', './FarmViewDrag.ts', './FarmViewNetwork.ts', './FarmViewSideUI.ts', './FertilizerAnimItem.ts', './FertilizerDustEffect.ts', './GameHistoryView.ts', './GuideView.ts', './HistoryItem.ts', './IFarmViewActionsHost.ts', './IFarmViewDragHost.ts', './IFarmViewNetworkHost.ts', './IFarmViewSideUIHost.ts', './InviteItem.ts', './InvitePanel.ts', './LoopScroll.ts', './PlantCDTips.ts', './PlantTipsComp.ts', './RewardView.ts', './SeedAnimation.ts', './SeedItem.ts', './SeedNode.ts', './SeedlingAnimation.ts', './SelectDateView.ts', './SelectType.ts', './ShellAnimation.ts', './TopCurrency.ts', './UpgradeLandView.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/FarmCommissionDetailListItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ScrollViewItem.ts', './FormatUtil.ts', './StringUtil.ts', './index7.ts', './Oops.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Color, ScrollViewItem, FormatUtil, StringUtil, oops;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Color = module.Color;
    }, function (module) {
      ScrollViewItem = module.ScrollViewItem;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, null, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "cd0c4lZ7z5IQ6ob4D8EXKl5", "FarmCommissionDetailListItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmCommissionDetailListItem = exports('FarmCommissionDetailListItem', (_dec = ccclass('FarmCommissionDetailListItem'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Label), _dec5 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_ScrollViewItem) {
        _inheritsLoose(FarmCommissionDetailListItem, _ScrollViewItem);
        function FarmCommissionDetailListItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ScrollViewItem.call.apply(_ScrollViewItem, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "date", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "upgrade_land", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "planting_commission", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "state", _descriptor4, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = FarmCommissionDetailListItem.prototype;
        _proto.updateItemData = function updateItemData(index, data, _today_date) {
          var dayStr = data.summary_date.split("T")[0];
          var segs = dayStr.split("-");
          this.date.string = segs.length >= 3 ? segs[1] + "-" + segs[2] : dayStr;
          var upgradeLandAmount = (parseInt(data.reclamation_amount) || 0) + (parseInt(data.upgrade_amount) || 0);
          this.upgrade_land.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(upgradeLandAmount));
          this.planting_commission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(parseInt(data.gamble_sow_amount) || 0));
          this.state.string = data.status == "settled" ? oops.language.getLangByID("farm_commission_settled") : oops.language.getLangByID("farm_commission_pending");

          //设置颜色
          if (data.status == "settled") {
            this.state.color = new Color(131, 255, 102, 255);
            this.state.enableOutline = true;
            this.state.outlineColor = new Color(0, 124, 3, 255);
            this.state.outlineWidth = 3;
          } else {
            this.state.color = new Color(255, 233, 123, 255);
            this.state.enableOutline = true;
            this.state.outlineColor = new Color(136, 40, 0, 255);
            this.state.outlineWidth = 3;
          }
        };
        return FarmCommissionDetailListItem;
      }(ScrollViewItem), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "date", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "upgrade_land", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "planting_commission", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "state", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmCommissionDetailPanel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './FarmCommissionDetailListItem.ts', './SelectDateView.ts', './DateDefines.ts', './StringUtil.ts', './FormatUtil.ts', './ListView.ts', './FarmModel.ts', './EventMessage.ts', './Oops.ts', './CommonHelper.ts', './UIDef.ts', './Constant.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, instantiate, FarmCommissionDetailListItem, SelectDateView, EarnMoneySelectDateViewType, StringUtil, FormatUtil, ListView, FarmModel, NetEvt, oops, CommonHelper, UIDef, Constant, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      instantiate = module.instantiate;
    }, null, function (module) {
      FarmCommissionDetailListItem = module.FarmCommissionDetailListItem;
    }, function (module) {
      SelectDateView = module.SelectDateView;
    }, function (module) {
      EarnMoneySelectDateViewType = module.EarnMoneySelectDateViewType;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      ListView = module.ListView;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "73d58UR1UdPHY1VjyR1D3PV", "FarmCommissionDetailPanel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmCommissionDetailPanel = exports('FarmCommissionDetailPanel', (_dec = ccclass('FarmCommissionDetailPanel'), _dec2 = property(ListView), _dec3 = property(Label), _dec4 = property(Label), _dec5 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmCommissionDetailPanel, _BasePanel);
        function FarmCommissionDetailPanel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "listView", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectDateLabel", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "totalAmount", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "noData", _descriptor4, _assertThisInitialized(_this));
          _this.today_date = null;
          return _this;
        }
        var _proto = FarmCommissionDetailPanel.prototype;
        _proto.onShow = function onShow(args) {
          // 这里传过来的month是YYYY-MM-DD 改成YYYY-MM
          this.today_date = args.month.split("-")[0] + "-" + args.month.split("-")[1];
          this.selectDateLabel.string = this.today_date;
          FarmModel.inst.reqCommissionDailyList(this.today_date);
          this.listView.setUpdateDataFun(this.onUpdateItemData.bind(this));
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this.on(NetEvt.req_commission_daily_list, this.reqCommissionDailyList, this);
        };
        _proto.reqCommissionDailyList = function reqCommissionDailyList(evt, args) {
          oops.log.logView("reqCommissionDailyList " + JSON.stringify(args));
          this.listView.initDatas(args.items);
          this.totalAmount.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(args.month_total));
          this.noData.active = args.items.length == 0;
        };
        _proto.onUpdateItemData = function onUpdateItemData(idx, data, item) {
          var itemComp = item.getComponent(FarmCommissionDetailListItem);
          if (itemComp) {
            itemComp.updateItemData(idx, data, this.today_date);
          }
        };
        _proto.onClickDetail = function onClickDetail() {
          CommonHelper.showUIWithWaiting(UIDef.FarmCommissionDetail, {
            month: this.today_date
          });
        };
        _proto.onClickDate = function onClickDate() {
          var _this2 = this;
          oops.res.load(Constant.bundle_type.Farm, "ui/SelectDateView", function (err, prefab) {
            if (prefab) {
              var node = instantiate(prefab);
              node.parent = _this2.node;
              node.getComponent(SelectDateView).setScrollType(EarnMoneySelectDateViewType.YM, _this2.today_date);
              node.getComponent(SelectDateView).setConfirmFun(function (selectDate) {
                oops.log.logView("回传选中的时间========" + selectDate);
                _this2.today_date = selectDate;
                _this2.selectDateLabel.string = _this2.today_date;
                FarmModel.inst.reqCommissionDailyList(_this2.today_date);
              });
            }
          });
        };
        return FarmCommissionDetailPanel;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "listView", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "selectDateLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "totalAmount", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "noData", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmCommissionPanel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './FarmMyCommissionNode.ts', './FarmMembersNode.ts', './FarmInstructionsNode.ts', './FarmModel.ts', './EventMessage.ts', './Oops.ts', './SoundNamePref.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Toggle, Node, FarmMyCommissionNode, FarmMembersNode, FarmInstructionsNode, FarmModel, NetEvt, oops, SoundNamePref, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Toggle = module.Toggle;
      Node = module.Node;
    }, null, function (module) {
      FarmMyCommissionNode = module.FarmMyCommissionNode;
    }, function (module) {
      FarmMembersNode = module.FarmMembersNode;
    }, function (module) {
      FarmInstructionsNode = module.FarmInstructionsNode;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      SoundNamePref = module.SoundNamePref;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "2a300DWLBlEW5Enl8fz0mPz", "FarmCommissionPanel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmCommissionPanel = exports('FarmCommissionPanel', (_dec = ccclass('FarmCommissionPanel'), _dec2 = property({
        type: [Toggle]
      }), _dec3 = property(Node), _dec4 = property(FarmMyCommissionNode), _dec5 = property(FarmMembersNode), _dec6 = property(FarmInstructionsNode), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmCommissionPanel, _BasePanel);
        function FarmCommissionPanel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "tabToggles", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "contentNodeList", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "myCommissionNode", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "teamMemberCommissionNode", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "instructionsNode", _descriptor5, _assertThisInitialized(_this));
          _this.currentIndex = 0;
          return _this;
        }
        var _proto = FarmCommissionPanel.prototype;
        // 当前选中的索引
        _proto.onShow = function onShow(args) {
          var _this$contentNodeList, _this$tabToggles;
          if (!((_this$contentNodeList = this.contentNodeList) != null && _this$contentNodeList.length)) {
            return;
          }
          if (!((_this$tabToggles = this.tabToggles) != null && _this$tabToggles.length)) {
            return;
          }
          this.contentNodeList.forEach(function (v, index) {
            v.active = false;
          });
          this.tabToggles.forEach(function (v, index) {
            v.isChecked = false;
          });

          // 默认选中第一个
          this.currentIndex = 0;
          this.contentNodeList[this.currentIndex].active = true;
          this.tabToggles[this.currentIndex].isChecked = true;
          FarmModel.inst.reqCommissionOverview();
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this.on(NetEvt.req_commission_overview, this.reqCommissionOverview, this);
          this.on(NetEvt.req_commission_team_members, this.reqCommissionTeamMembers, this);
          this.on(NetEvt.req_commission_config, this.reqCommissionConfig, this);
          this.on(NetEvt.req_commission_withdraw, this.reqCommissionWithdraw, this);
        };
        _proto.reqCommissionOverview = function reqCommissionOverview(evt, args) {
          this.myCommissionNode.updateData(args);
        };
        _proto.reqCommissionTeamMembers = function reqCommissionTeamMembers(evt, args) {
          this.teamMemberCommissionNode.is_req_data = false; //重置请求状态
          this.teamMemberCommissionNode.updateData();
        };
        _proto.reqCommissionConfig = function reqCommissionConfig(evt, args) {
          this.instructionsNode.updateData(args);
        };
        _proto.onTabToggle = function onTabToggle(toggle, customData) {
          if (toggle != null && !toggle.isChecked) {
            return;
          }
          var index = Number(customData);
          if (index === this.currentIndex) {
            return;
          }
          if (this.currentIndex != null && this.currentIndex >= 0 && this.currentIndex < this.contentNodeList.length) {
            var prev = this.contentNodeList[this.currentIndex];
            if (prev != null && prev.isValid) {
              prev.active = false;
            }
          }
          if (index >= 0 && index < this.contentNodeList.length) {
            var next = this.contentNodeList[index];
            if (next != null && next.isValid) {
              next.active = true;
            }
          }
          this.currentIndex = index;
          oops.audio.playEffect(SoundNamePref.tab_switch2);
          if (index == 0) {
            FarmModel.inst.reqCommissionOverview();
          } else if (index == 1) {
            this.teamMemberCommissionNode.reqMembersData();
          } else if (index == 2) {
            FarmModel.inst.reqCommissionConfig();
          }
        };
        _proto.reqCommissionWithdraw = function reqCommissionWithdraw(evt, args) {
          oops.log.logView("reqCommissionWithdraw " + JSON.stringify(args));
          if (oops.net.checkErrorCodeOK(args.error_code)) {
            FarmModel.inst.reqCommissionOverview();
          }
          this.myCommissionNode.is_withdrawable = false;
        };
        return FarmCommissionPanel;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "tabToggles", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "contentNodeList", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "myCommissionNode", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "teamMemberCommissionNode", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "instructionsNode", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmFertilizer.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FormatUtil.ts', './index7.ts', './Oops.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, Component, FormatUtil, oops;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      Component = module.Component;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, null, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "73ec3CyVVxOuZlNtqm21ECt", "FarmFertilizer", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      //施肥按钮倒计时的提示
      var FarmFertilizer = exports('FarmFertilizer', (_dec = ccclass('FarmFertilizer'), _dec2 = property(Label), _dec3 = property(Node), _dec4 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FarmFertilizer, _Component);
        function FarmFertilizer() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "timeLbl", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fertilizerTimeNode", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fertilizerNumLabel", _descriptor3, _assertThisInitialized(_this));
          _this.update_timer = void 0;
          _this.left_t = void 0;
          return _this;
        }
        var _proto = FarmFertilizer.prototype;
        _proto.onLoad = function onLoad() {
          this.updateFertilizerInfo();
        };
        _proto.updateFertilizerInfo = function updateFertilizerInfo() {
          if (this.update_timer != null) {
            this.unschedule(this.update_timer);
            this.update_timer = null;
          }
          var fertilizer_cd_end_time = oops.bag.getFertilizerCDEndTime();
          var server_time = oops.timer.getServerTime();
          this.left_t = fertilizer_cd_end_time - server_time;
          if (this.left_t <= 0) {
            this.left_t = 0;
            this.timeLbl.string = FormatUtil.formatTime(this.left_t);
            this.fertilizerTimeNode.active = false;
          }
          if (this.left_t > 0) {
            this.fertilizerTimeNode.active = true;
            this.update_timer = this.onUpdateTimer.bind(this);
            this.schedule(this.update_timer, 1, this.left_t);
            this.timeLbl.string = FormatUtil.formatTime(this.left_t);
          }

          //更新化肥数量
          this.fertilizerNumLabel.string = " " + oops.bag.getPropNum(3001);
        };
        _proto.onUpdateTimer = function onUpdateTimer() {
          this.left_t -= 1;
          if (this.left_t < 0) {
            this.left_t = 0;
            this.hideTips();
            return;
          }
          this.timeLbl.string = FormatUtil.formatTime(this.left_t);
        };
        _proto.hideTips = function hideTips() {
          if (this.update_timer != null) {
            this.unschedule(this.update_timer);
            this.update_timer = null;
          }
          this.fertilizerTimeNode.active = false;
        };
        return FarmFertilizer;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "timeLbl", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "fertilizerTimeNode", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "fertilizerNumLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmFocusItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FarmRankItem.ts', './index7.ts', './Oops.ts', './FarmModel.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, FarmRankItem, oops, FarmModel;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      FarmRankItem = module.FarmRankItem;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      FarmModel = module.FarmModel;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "ed6447XqatPg7XQT/yxkQSJ", "FarmFocusItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmFocusItem = exports('FarmFocusItem', (_dec = ccclass('FarmFocusItem'), _dec(_class = /*#__PURE__*/function (_FarmRankItem) {
        _inheritsLoose(FarmFocusItem, _FarmRankItem);
        function FarmFocusItem() {
          return _FarmRankItem.apply(this, arguments) || this;
        }
        var _proto = FarmFocusItem.prototype;
        _proto.onClickAdd = function onClickAdd() {
          oops.log.logView("onClickAdd");
          var follow_list = FarmModel.inst.follow_list;
          if (follow_list != null) {
            for (var i = 0; i < follow_list.length; i++) {
              if (follow_list[i].user_bio.account_id == this.data.user_bio.account_id) {
                follow_list[i].is_follow = true;
                this.data.is_follow = true;
                break;
              }
            }
          }
          this.removeBtn.active = this.data.is_follow;
          this.addBtn.active = !this.data.is_follow;
        };
        _proto.onClickRemove = function onClickRemove() {
          oops.log.logView("onClickRemove");
          var follow_list = FarmModel.inst.follow_list;
          if (follow_list != null) {
            for (var i = 0; i < follow_list.length; i++) {
              if (follow_list[i].user_bio.account_id == this.data.user_bio.account_id) {
                follow_list[i].is_follow = false;
                this.data.is_follow = false;
                break;
              }
            }
          }
          this.removeBtn.active = this.data.is_follow;
          this.addBtn.active = !this.data.is_follow;
        };
        return FarmFocusItem;
      }(FarmRankItem)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmGuideView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FarmLand.ts', './PlantCDTips.ts', './SeedItem.ts', './index7.ts', './Constant.ts', './EventMessage.ts', './FormatUtil.ts', './TopCurrency.ts', './Oops.ts', './UIDef.ts', './FarmModel.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Label, Sprite, Mask, UITransform, NodeEventType, v3, FarmLand, PlantCDTips, SeedItem, Constant, InterEvt, FormatUtil, TopCurrency, oops, UIDef, FarmModel, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Label = module.Label;
      Sprite = module.Sprite;
      Mask = module.Mask;
      UITransform = module.UITransform;
      NodeEventType = module.NodeEventType;
      v3 = module.v3;
    }, function (module) {
      FarmLand = module.FarmLand;
    }, function (module) {
      PlantCDTips = module.PlantCDTips;
    }, function (module) {
      SeedItem = module.SeedItem;
    }, null, function (module) {
      Constant = module.Constant;
    }, function (module) {
      InterEvt = module.InterEvt;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      TopCurrency = module.TopCurrency;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _dec16, _dec17, _dec18, _dec19, _dec20, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15, _descriptor16, _descriptor17, _descriptor18, _descriptor19;
      cclegacy._RF.push({}, "ad6b8nmRgtB2rUvtaWeXIkX", "FarmGuideView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** 引导流程使用的演示种子（小麦） */
      var GUIDE_SEED_ID = 1048;
      /** 引导收割收益（原始值，显示 1.1） */
      var GUIDE_HARVEST_GOLD = 110;
      /** 引导一键偷取收益（原始值，显示 0.1） */
      var GUIDE_STEAL_GOLD = 10;

      /**
       * 农场新手引导专用场景面板。
       * 复用 FarmView 的土地/种子/镰刀等节点，用本地假数据驱动 UI，不请求真实种植/收割协议。
       * 流程大致：开垦 → 播种 → 等待成熟 → 收割 → 排行榜 → 访问他人农场偷取 → 回家。
       */
      var FarmGuideView = exports('FarmGuideView', (_dec = ccclass('FarmGuideView'), _dec2 = property(Node), _dec3 = property(Node), _dec4 = property({
        type: Label
      }), _dec5 = property(FarmLand), _dec6 = property(Node), _dec7 = property(Node), _dec8 = property(SeedItem), _dec9 = property(Sprite), _dec10 = property(Node), _dec11 = property(PlantCDTips), _dec12 = property(Node), _dec13 = property(Sprite), _dec14 = property(Mask), _dec15 = property(Node), _dec16 = property(Node), _dec17 = property(Node), _dec18 = property(Node), _dec19 = property(TopCurrency), _dec20 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmGuideView, _BasePanel);
        function FarmGuideView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          /** 地图根节点（播种/收割拖拽需按 scale 换算位移） */
          _initializerDefineProperty(_this, "landRoot", _descriptor, _assertThisInitialized(_this));
          /** 第二块未开垦土地的「开垦」提示节点 */
          _initializerDefineProperty(_this, "openNode", _descriptor2, _assertThisInitialized(_this));
          /** 开垦消耗金币文案 */
          _initializerDefineProperty(_this, "openCostLbl", _descriptor3, _assertThisInitialized(_this));
          /** 引导用地块列表（最后一块多为占位，交互时遍历 length - 1） */
          _initializerDefineProperty(_this, "lands", _descriptor4, _assertThisInitialized(_this));
          /** 种子选择区根节点 */
          _initializerDefineProperty(_this, "seedNode", _descriptor5, _assertThisInitialized(_this));
          /** 收割（镰刀）操作区根节点 */
          _initializerDefineProperty(_this, "pickNode", _descriptor6, _assertThisInitialized(_this));
          /** 可拖拽的种子条目 */
          _initializerDefineProperty(_this, "seedItem", _descriptor7, _assertThisInitialized(_this));
          /** 拖拽播种时跟随手指的种子图标 */
          _initializerDefineProperty(_this, "seedIcon", _descriptor8, _assertThisInitialized(_this));
          /** 选中土地高亮框 */
          _initializerDefineProperty(_this, "selectNode", _descriptor9, _assertThisInitialized(_this));
          /** 种植倒计时提示 */
          _initializerDefineProperty(_this, "plantCDTips", _descriptor10, _assertThisInitialized(_this));
          /** 拖拽收割时跟随手指的镰刀图标 */
          _initializerDefineProperty(_this, "pickUpIcon", _descriptor11, _assertThisInitialized(_this));
          /** 镰刀 Sprite（挂触摸事件） */
          _initializerDefineProperty(_this, "pickUpSpr", _descriptor12, _assertThisInitialized(_this));
          /** 地图滚动遮罩（部分平台引导期可启用） */
          _initializerDefineProperty(_this, "scrollMask", _descriptor13, _assertThisInitialized(_this));
          /** 一键偷取/收割按钮（prefab 节点名 OneClickClaim） */
          _initializerDefineProperty(_this, "oneKeyGetBtn", _descriptor14, _assertThisInitialized(_this));
          /** 访问他人农场后的「回家」按钮（偷取完成后由引导高亮） */
          _initializerDefineProperty(_this, "homeBtn", _descriptor15, _assertThisInitialized(_this));
          /** 金币飞动结束位置（右上角金币图标） */
          _initializerDefineProperty(_this, "goldPos", _descriptor16, _assertThisInitialized(_this));
          /** 被拜访玩家信息面板（仅他人农场显示） */
          _initializerDefineProperty(_this, "playerInfo", _descriptor17, _assertThisInitialized(_this));
          /** 顶部货币栏（goldPos 未绑定时回退到 goldLabel 节点） */
          _initializerDefineProperty(_this, "topCurrency", _descriptor18, _assertThisInitialized(_this));
          /** 全地图特效挂点（GetShell / 收割动画），与 FarmView.aniNode 一致 */
          _initializerDefineProperty(_this, "aniNode", _descriptor19, _assertThisInitialized(_this));
          /** 引导用第一块土地假数据（state/food_id 等随步骤改写） */
          _this.land_info = {
            "land_id": 1,
            "level": 1,
            "food_id": 1048,
            "pre_food_id": 1048,
            "begin_time": 0,
            "end_time": 0,
            "state": 2,
            "output_score": 0,
            "valid_score": 0,
            "can_steal": 0
          };
          /** 收割/偷取成功时的本地假回报（add_gold 用于贝壳飞入动画） */
          _this.pick_info = {
            "win_score": 0,
            "bite_or_no": 0,
            "land_info": _this.land_info,
            "add_gold": 0
          };
          /** 是否已在第一块地完成播种（避免重复触发播种逻辑） */
          _this.isSow = false;
          /** 是否已完成收割相关步骤（预留，与 isSow 对称） */
          _this.isCollect = false;
          /** 引导「访问他人农场」阶段：用于成熟 UI 显示可偷图标 */
          _this.guideVisitOtherFarm = false;
          /** 引导内展示用的金币（原始值，显示时 /100） */
          _this.guideGold = 0;
          /** 进入引导前缓存的真实金币，退出时还原 */
          _this.savedUserGold = null;
          /** 当前拖拽种子命中的土地（避免同一帧重复触发播种） */
          _this.cur_seed_hit_land = void 0;
          /** 当前拖拽镰刀命中的土地 */
          _this.cur_pick_hit_land = void 0;
          return _this;
        }
        var _proto = FarmGuideView.prototype;
        _proto.onCreated = function onCreated(args) {
          // if(!sys.isMobile) {
          //     this.scrollMask.enabled = true
          // }
          oops.ui.showUI(UIDef.Guide, 1);
        };
        _proto.onShow = function onShow(args) {
          var _this$seedItem;
          this.initGuideFlyConfig();
          this.updateGuideVisitUI();
          this.seedItem.setCallBacks(this.onSeedTouchStart.bind(this), this.onSeedTouchMove.bind(this), this.onSeedTouchEnd.bind(this));
          this.seedItem.onUpdateData(0, GUIDE_SEED_ID);
          // 第 4 步（type=4）允许底层交互后，拖拽是从 SeedItem.node 开始命中；
          // 引导面板里把该节点触控范围放大，避免只能点到图片本身。
          var trans = (_this$seedItem = this.seedItem) == null || (_this$seedItem = _this$seedItem.node) == null ? void 0 : _this$seedItem.getComponent(UITransform);
          if (trans) {
            // 让高度至少覆盖 SeedItem 的完整信息区；宽度适度放宽，和引导框更一致
            trans.setContentSize(Math.max(trans.width, 280), Math.max(trans.height, 280));
          }
        };
        _proto.onInitEvent = function onInitEvent() {
          // 收割镰刀拖拽
          this.pickUpSpr.node.on(NodeEventType.TOUCH_START, this._onPickUpTouchBegan, this);
          this.pickUpSpr.node.on(NodeEventType.TOUCH_MOVE, this._onPickUpTouchMove, this);
          this.pickUpSpr.node.on(NodeEventType.TOUCH_END, this._onPickUpTouchEnded, this);
          this.pickUpSpr.node.on(NodeEventType.TOUCH_CANCEL, this._onPickUpTouchCancel, this);
          this.on(InterEvt.open_land, this.onOpenLand, this);
          this.on(InterEvt.click_land_1, this.onClickLand1, this);
          this.on(InterEvt.click_land_2, this.onClickLand2, this);
          this.on(InterEvt.click_land_3, this.onOpenRankPanel, this);
          this.on(InterEvt.click_rank_player, this.onClickRankPlayerInGuide, this);
          this.on(InterEvt.click_land_steal, this.onClickLandSteal, this);
          this.on(InterEvt.guide_steal_success, this.onAfterStealShowHomeBtn, this);
          this.on(InterEvt.sow_seed_success, this.resetSeedDrag, this);
          this.on(InterEvt.update_gold, this.onGuideGoldUpdated, this);
        };
        _proto.onDestroy = function onDestroy() {
          var _oops$login, _BasePanel$prototype$;
          if (this.savedUserGold != null && ((_oops$login = oops.login) == null ? void 0 : _oops$login.user_info) != null) {
            oops.login.user_info.gold = this.savedUserGold;
          }
          // gold_pos 由 FarmView.handleFarmGuideClosed 重新绑定，此处不置 null
          if (this.guideVisitOtherFarm) {
            FarmModel.inst.is_my_farm = true;
          }
          (_BasePanel$prototype$ = _BasePanel.prototype.onDestroy) == null || _BasePanel$prototype$.call(this);
        }

        /** 引导收割/偷取：配置金币飞动终点与本地假收益 */;
        _proto.initGuideFlyConfig = function initGuideFlyConfig() {
          var _oops$login2;
          FarmModel.inst.setGoldPos(this.resolveGoldFlyTarget());
          this.pick_info.add_gold = GUIDE_HARVEST_GOLD;
          if (((_oops$login2 = oops.login) == null ? void 0 : _oops$login2.user_info) != null) {
            this.savedUserGold = oops.login.user_info.gold;
            this.guideGold = 0;
            oops.login.user_info.gold = 0;
          }
          this.refreshGuideGoldDisplay();
          if (this.aniNode != null) {
            for (var i = 0; i < this.lands.length; i++) {
              var _this$lands$i;
              (_this$lands$i = this.lands[i]) == null || _this$lands$i.initLand(null, null, this.aniNode);
            }
          }
        }

        /** 金币飞入顶部后刷新引导内金币显示（如 110 → 1.1） */;
        _proto.onGuideGoldUpdated = function onGuideGoldUpdated() {
          var _oops$login3;
          var addGold = Number(this.pick_info.add_gold) || 0;
          if (addGold <= 0) {
            return;
          }
          this.guideGold += addGold;
          if (((_oops$login3 = oops.login) == null ? void 0 : _oops$login3.user_info) != null) {
            oops.login.user_info.gold = this.guideGold;
          }
          this.refreshGuideGoldDisplay();
        };
        _proto.refreshGuideGoldDisplay = function refreshGuideGoldDisplay() {
          var _this$topCurrency;
          if (((_this$topCurrency = this.topCurrency) == null ? void 0 : _this$topCurrency.goldLabel) != null) {
            this.topCurrency.goldLabel.string = FormatUtil.convertGold(this.guideGold, true);
          }
        }

        /** 金币飘字飞行终点：优先 goldPos，否则顶部金币数字节点 */;
        _proto.resolveGoldFlyTarget = function resolveGoldFlyTarget() {
          var _this$topCurrency2;
          if (this.goldPos != null) {
            return this.goldPos;
          }
          var labelNode = (_this$topCurrency2 = this.topCurrency) == null || (_this$topCurrency2 = _this$topCurrency2.goldLabel) == null ? void 0 : _this$topCurrency2.node;
          return labelNode != null ? labelNode : null;
        }

        /** 自家农场收割后清空土地，避免收割动画结束后又显示成熟作物 */;
        _proto.clearLandAfterOwnHarvest = function clearLandAfterOwnHarvest(land) {
          this.unscheduleAllCallbacks();
          this.land_info.state = Constant.land_state.empty;
          this.land_info.food_id = 0;
          this.land_info.can_steal = 0;
          this.land_info.begin_time = 0;
          this.land_info.end_time = 0;
          land.onPickUp(this.pick_info);
        }

        /** 收割完成：收起镰刀/种子等，等排行榜侧栏加载完毕后再推进引导（避免 TOP 未就绪） */;
        _proto.onAfterPickUp = function onAfterPickUp() {
          this.selectNode.active = false;
          this.seedNode.active = false;
          this.pickNode.active = false;
          this.pickUpIcon.active = false;
          if (this.oneKeyGetBtn) {
            this.oneKeyGetBtn.active = false;
          }
          oops.ui.showUI(UIDef.FarmRank, null, function () {
            oops.message.dispatchEvent(InterEvt.pick_up_success);
          });
        }

        /** 引导点击排行榜入口：滑出排行榜面板 */;
        _proto.onOpenRankPanel = function onOpenRankPanel() {
          var openRank = function openRank() {
            var _oops$ui$getUI;
            (_oops$ui$getUI = oops.ui.getUI(UIDef.FarmRank)) == null || _oops$ui$getUI.tryOpenPanel(true);
          };
          if (oops.ui.getUI(UIDef.FarmRank) != null) {
            openRank();
            return;
          }
          oops.ui.showUI(UIDef.FarmRank, null, openRank);
        }

        /** 引导点击排行榜玩家：收起侧栏，第一块地恢复为成熟麦子可偷 */;
        _proto.onClickRankPlayerInGuide = function onClickRankPlayerInGuide() {
          var _oops$ui$getUI2;
          (_oops$ui$getUI2 = oops.ui.getUI(UIDef.FarmRank)) == null || _oops$ui$getUI2.onClickExit();
          this.restoreFirstLandStealable();
        }

        /** 模拟进入他人农场：第一块地成熟且可偷（仅改本地 land_info，不动 FarmModel） */;
        _proto.restoreFirstLandStealable = function restoreFirstLandStealable() {
          var land = this.lands[0];
          if (land == null) {
            return;
          }
          var now = oops.timer.getServerTime();
          this.land_info.state = Constant.land_state.mature;
          this.land_info.food_id = 1048;
          this.land_info.pre_food_id = 1048;
          this.land_info.can_steal = 1;
          this.land_info.begin_time = now - 100;
          this.land_info.end_time = now - 1;
          this.guideVisitOtherFarm = true;
          // 引导模拟访客农场，成熟气泡需显示可偷图标（farm_main3）
          FarmModel.inst.is_my_farm = false;
          land.updateLandInfo(this.land_info);
          this.selectNode.active = true;
          this.selectNode.position = land.node.position;
          this.pickNode.active = false;
          this.pickUpIcon.active = false;
          this.updateGuideOneKeyStealBtn();
          this.updateGuideVisitUI();
        }

        /** 拜访他人农场时显示被访玩家信息面板（与 FarmView.updateFarmUI 一致） */;
        _proto.updateGuideVisitUI = function updateGuideVisitUI() {
          if (this.playerInfo != null) {
            this.playerInfo.active = this.guideVisitOtherFarm;
          }
        }

        /** 他人农场引导：根据可偷地块显示/隐藏一键偷取按钮 */;
        _proto.updateGuideOneKeyStealBtn = function updateGuideOneKeyStealBtn() {
          if (!this.oneKeyGetBtn) {
            return;
          }
          var canSteal = false;
          for (var i = 0; i < this.lands.length - 1; i++) {
            var _this$lands$i2;
            var info = (_this$lands$i2 = this.lands[i]) == null ? void 0 : _this$lands$i2.land_info;
            if ((info == null ? void 0 : info.state) === Constant.land_state.mature && info.can_steal === 1) {
              canSteal = true;
              break;
            }
          }
          this.oneKeyGetBtn.active = canSteal;
        }

        /** 引导一键偷取（与 FarmView.onClickOneKeyGet 表现一致，本地模拟） */;
        _proto.onClickOneKeyGet = function onClickOneKeyGet() {
          if (!this.guideVisitOtherFarm) {
            return;
          }
          this.performGuideOneKeySteal();
          oops.message.dispatchEvent(InterEvt.guide_steal_success);
        }

        /** 本地遍历可偷土地，执行偷取表现并播贝壳动画 */;
        _proto.performGuideOneKeySteal = function performGuideOneKeySteal() {
          var firstLand = null;
          for (var i = 0; i < this.lands.length - 1; i++) {
            var land = this.lands[i];
            var info = land == null ? void 0 : land.land_info;
            if ((info == null ? void 0 : info.state) === Constant.land_state.mature && info.can_steal === 1) {
              if (firstLand == null) {
                firstLand = land;
              }
              info.can_steal = 0;
              land.onStealAll({
                land_info: info
              });
            }
          }
          if (firstLand != null) {
            this.pick_info.add_gold = GUIDE_STEAL_GOLD;
            firstLand.playShellAnim(GUIDE_STEAL_GOLD, true);
          }
          this.oneKeyGetBtn.active = false;
          this.selectNode.active = false;
          this.onAfterStealShowHomeBtn();
        }

        /** 偷取完成后显示回家按钮，供最后一步引导高亮 */;
        _proto.onAfterStealShowHomeBtn = function onAfterStealShowHomeBtn() {
          if (this.homeBtn) {
            this.homeBtn.active = true;
          }
        }

        /** 引导开垦第二块地：换贴图、定位 openNode、显示开垦价格 */;
        _proto.onOpenLand = function onOpenLand(args) {
          oops.res.loadSpriteFrame(this.lands[0].landSprite, "texture/farmLand", "landtype1", Constant.bundle_type.Farm);
          var land = this.lands[1];
          var landPos = land.node.position;
          var pos = v3(landPos.x, landPos.y, landPos.z);
          pos.y += 120;
          this.openNode.position = pos;
          var land_open_cfg = oops.config.getLandOpenCfg(2);
          if (land_open_cfg != null) {
            this.openCostLbl.string = "" + oops.config.game.currency + FormatUtil.convertGold(land_open_cfg.reclamation_score) + " Open";
          }
        }

        /** 引导点击第一块地：显示选中框与种子区 */;
        _proto.onClickLand1 = function onClickLand1(args) {
          this.selectNode.active = true;
          this.seedNode.active = true;
        }

        /** 引导点击第二块地：显示选中框与收割区 */;
        _proto.onClickLand2 = function onClickLand2(args) {
          this.selectNode.active = true;
          this.seedNode.active = false;
          this.pickNode.active = true;
        }

        /** 引导偷取：收起种子/镰刀，显示一键偷取并执行本地偷取 */;
        _proto.onClickLandSteal = function onClickLandSteal() {
          this.seedNode.active = false;
          this.pickNode.active = false;
          this.pickUpIcon.active = false;
          this.updateGuideOneKeyStealBtn();
          this.performGuideOneKeySteal();
        };
        /** 收起拖拽种子图标，避免引导切步或触摸中断后残留 */
        _proto.resetSeedDrag = function resetSeedDrag() {
          var _this$seedIcon;
          if ((_this$seedIcon = this.seedIcon) != null && _this$seedIcon.node) {
            this.seedIcon.node.active = false;
          }
          this.cur_seed_hit_land = null;
        };
        _proto.onSeedTouchStart = function onSeedTouchStart(item, e) {
          if (this.isSow) {
            return;
          }
          this.seedIcon.node.active = true;
          var start_pos = e.getUIStartLocation();
          this.seedIcon.node.worldPosition = v3(start_pos.x, start_pos.y, 0);
          oops.res.loadSpriteFrame(this.seedIcon, "texture/farmSeed", "farm_seed_" + item.seed_id, Constant.bundle_type.Farm);
          this.cur_seed_hit_land = null;
        };
        _proto.onSeedTouchMove = function onSeedTouchMove(item, worldPos, e) {
          var _this2 = this;
          if (this.isSow) {
            return;
          }
          var delta = e.getUIDelta();
          var scale = this.landRoot.scale;
          delta.x /= scale.x;
          delta.y /= scale.y;
          var pos = this.seedIcon.node.position;
          var to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0);
          this.seedIcon.node.position = to_pos;
          var event_ui_pos = e.getUILocation();
          // 引导只操作第一块地，故遍历 lands.length - 1
          for (var i = 0; i < this.lands.length - 1; i++) {
            var land = this.lands[i];
            if (this.cur_seed_hit_land != land && land.isHitLand(event_ui_pos)) {
              this.selectNode.active = true;
              this.selectNode.position = land.node.position;
              this.cur_seed_hit_land = land;
              if (!this.isSow && i == 0) {
                this.isSow = true;
                this.land_info.begin_time = oops.timer.getServerTime();
                // 3 秒后本地切成熟，触发 plant_mature 推进引导
                this.land_info.end_time = this.land_info.begin_time + 3;
                land.updateLandInfo(this.land_info);
                oops.res.loadSpriteFrame(land.plantSprite, "texture/farmFood", "food_start", Constant.bundle_type.Farm);
                this.plantCDTips.updateLandInfo(land);
                this.resetSeedDrag();
                oops.message.dispatchEvent(InterEvt.sow_seed_success);
                this.scheduleOnce(function () {
                  _this2.land_info.state = Constant.land_state.mature;
                  oops.message.dispatchEvent(InterEvt.plant_mature);
                }, 3.3);
              }
              break;
            }
          }
        };
        _proto.onSeedTouchEnd = function onSeedTouchEnd(item, e) {
          this.resetSeedDrag();
        };
        _proto._onPickUpTouchBegan = function _onPickUpTouchBegan(event) {
          this.pickUpIcon.active = true;
          var start_pos = event.getUIStartLocation();
          this.pickUpIcon.worldPosition = v3(start_pos.x, start_pos.y, 0);
          this.cur_pick_hit_land = null;
        };
        _proto._onPickUpTouchMove = function _onPickUpTouchMove(event) {
          var delta = event.getUIDelta();
          var scale = this.landRoot.scale;
          delta.x /= scale.x;
          delta.y /= scale.y;
          var pos = this.pickUpIcon.position;
          var to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0);
          this.pickUpIcon.position = to_pos;
          var event_ui_pos = event.getUILocation();
          for (var i = 0; i < this.lands.length - 1; i++) {
            var land = this.lands[i];
            if (this.cur_pick_hit_land != land && land.isHitLand(event_ui_pos)) {
              this.selectNode.active = true;
              this.selectNode.position = land.node.position;
              this.cur_pick_hit_land = land;
              // 他人农场阶段镰刀只跟手，不触发收割
              if (this.guideVisitOtherFarm) {
                break;
              }
              if (land.land_info != null && land.land_info.state == Constant.land_state.mature) {
                this.clearLandAfterOwnHarvest(land);
                this.onAfterPickUp();
              }
              break;
            }
          }
        };
        _proto._onPickUpTouchEnded = function _onPickUpTouchEnded(event) {
          this.pickUpIcon.active = false;
          this.cur_pick_hit_land = null;
        };
        _proto._onPickUpTouchCancel = function _onPickUpTouchCancel(event) {
          this.pickUpIcon.active = false;
          this.cur_pick_hit_land = null;
        };
        return FarmGuideView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "landRoot", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "openNode", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "openCostLbl", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "lands", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "seedNode", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "pickNode", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "seedItem", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "seedIcon", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "selectNode", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "plantCDTips", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "pickUpIcon", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "pickUpSpr", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "scrollMask", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "oneKeyGetBtn", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "homeBtn", [_dec16], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor16 = _applyDecoratedDescriptor(_class2.prototype, "goldPos", [_dec17], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor17 = _applyDecoratedDescriptor(_class2.prototype, "playerInfo", [_dec18], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor18 = _applyDecoratedDescriptor(_class2.prototype, "topCurrency", [_dec19], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor19 = _applyDecoratedDescriptor(_class2.prototype, "aniNode", [_dec20], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmInstructionsNode.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './Oops.ts', './FormatUtil.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, Label, Component, oops, FormatUtil;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Component = module.Component;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13;
      cclegacy._RF.push({}, "877e5kfvZdOP7I8dIAQ+cuk", "FarmInstructionsNode", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmInstructionsNode = exports('FarmInstructionsNode', (_dec = ccclass('FarmInstructionsNode'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Label), _dec7 = property(Label), _dec8 = property(Label), _dec9 = property(Label), _dec10 = property(Label), _dec11 = property(Label), _dec12 = property(Label), _dec13 = property(Label), _dec14 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FarmInstructionsNode, _Component);
        function FarmInstructionsNode() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "normal_land", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "red_land", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "black_land", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "gold_land", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "purple_land", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "red_gold_land", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "black_gold_land", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "Rose", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "Tulip", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "GoldenLotus", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "GoldenGrapes", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "BluePoppy", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "JadeGoldenToad", _descriptor13, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = FarmInstructionsNode.prototype;
        _proto.start = function start() {};
        _proto.updateData = function updateData(data) {
          for (var _iterator = _createForOfIteratorHelperLoose(data.items), _step; !(_step = _iterator()).done;) {
            var item = _step.value;
            if (item.action_type == "reclamation") {
              this.normal_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(1).upgrade_score * item.rate_bp / 10000);
            }
            if (item.action_type == "upgrade") {
              this.red_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(2).upgrade_score * item.rate_bp / 10000);
              this.black_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(3).upgrade_score * item.rate_bp / 10000);
              this.gold_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(4).upgrade_score * item.rate_bp / 10000);
              this.purple_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(5).upgrade_score * item.rate_bp / 10000);
              this.red_gold_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(6).upgrade_score * item.rate_bp / 10000);
              this.black_gold_land.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getLandTypeCfg(7).upgrade_score * item.rate_bp / 10000);
            }
            if (item.action_type == "gamble_sow") {
              this.Rose.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2001).price * item.rate_bp / 10000);
              this.Tulip.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2002).price * item.rate_bp / 10000);
              this.GoldenLotus.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2003).price * item.rate_bp / 10000);
              this.GoldenGrapes.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2004).price * item.rate_bp / 10000);
              this.BluePoppy.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2005).price * item.rate_bp / 10000);
              this.JadeGoldenToad.string = oops.config.game.currency + FormatUtil.convertGoldByNumber(oops.config.getSeedCfg(2006).price * item.rate_bp / 10000);
            }
          }
        };
        return FarmInstructionsNode;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "normal_land", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "red_land", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "black_land", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "gold_land", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "purple_land", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "red_gold_land", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "black_gold_land", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "Rose", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "Tulip", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "GoldenLotus", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "GoldenGrapes", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "BluePoppy", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "JadeGoldenToad", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmLand.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Constant.ts', './index7.ts', './SoundNamePref.ts', './FertilizerAnimItem.ts', './SeedAnimation.ts', './SeedlingAnimation.ts', './ShellAnimation.ts', './Oops.ts', './FarmModel.ts', './EventMessage.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, PolygonCollider2D, Sprite, Node, UITransform, NodeEventType, isValid, Animation, v3, Intersection2D, v2, UIOpacity, tween, Component, Constant, SoundNamePref, FertilizerAnimItem, SeedAnimation, SeedlingAnimation, ShellAnimation, oops, FarmModel, InterEvt;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      PolygonCollider2D = module.PolygonCollider2D;
      Sprite = module.Sprite;
      Node = module.Node;
      UITransform = module.UITransform;
      NodeEventType = module.NodeEventType;
      isValid = module.isValid;
      Animation = module.Animation;
      v3 = module.v3;
      Intersection2D = module.Intersection2D;
      v2 = module.v2;
      UIOpacity = module.UIOpacity;
      tween = module.tween;
      Component = module.Component;
    }, function (module) {
      Constant = module.Constant;
    }, null, function (module) {
      SoundNamePref = module.SoundNamePref;
    }, function (module) {
      FertilizerAnimItem = module.FertilizerAnimItem;
    }, function (module) {
      SeedAnimation = module.SeedAnimation;
    }, function (module) {
      SeedlingAnimation = module.SeedlingAnimation;
    }, function (module) {
      ShellAnimation = module.ShellAnimation;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      InterEvt = module.InterEvt;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "1762ch3DG9Kmrt+ilQ3W5ij", "FarmLand", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      /**
       * 单块农场土地的表现层。
       *
       * - 数据：`land_info` 由 FarmView / FarmModel 同步写入
       * - 回调：`initLand` 注入点击与成熟收割入口（FarmView.onClickLand / onPickUpCallBack）
       * - 特效：`effectRoot` 为 FarmView.aniNode，收割/飘字等全地图层动画挂其上
       *
       * 土地状态见 `Constant.land_state`：unopen(0) / empty(1) / gowup(2) / mature(3)
       */
      var FarmLand = exports('FarmLand', (_dec = ccclass('FarmLand'), _dec2 = property(PolygonCollider2D), _dec3 = property(Sprite), _dec4 = property(Node), _dec5 = property(Sprite), _dec6 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FarmLand, _Component);
        function FarmLand() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          // ── Prefab 绑定 ──────────────────────────────────────────────
          _initializerDefineProperty(_this, "landCollider", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "landSprite", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plant", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantSprite", _descriptor4, _assertThisInitialized(_this));
          /** 成熟提示（星星/Pluck），自己与他人农场贴图不同 */
          _initializerDefineProperty(_this, "matureNode", _descriptor5, _assertThisInitialized(_this));
          // ── 宿主注入 ─────────────────────────────────────────────────
          /** 点地回调，FarmView.initLandConfig → onClickLand */
          _this.onClickCallBack = null;
          /** 成熟收割回调，FarmView.initLandConfig → onPickUpCallBack */
          _this.onPickUpCallBack = null;
          /** 全地图特效挂点（GetShell / SeedlingAnimItem），由 FarmView.aniNode 注入 */
          _this.effectRoot = null;
          /** 当前土地服务端数据（state / food_id / end_time / can_steal 等） */
          _this.land_info = void 0;
          // ── 缓存引用 ─────────────────────────────────────────────────
          _this.plantOpacity = void 0;
          _this.plantTween = void 0;
          _this._matureAnim = null;
          _this.seedAnim = void 0;
          _this.seedAnimComp = void 0;
          _this._landUiTransform = null;
          /** 作物成长阶段切换的 scheduleOnce 句柄 */
          _this.plant_timer = null;
          /** 防止异步贴图加载乱序覆盖：仅最后一次请求生效 */
          _this._plantSpriteReqToken = 0;
          /** 收割淡出进行中的 SeedlingAnim 加载 Promise，播种可 cancel */
          _this._harvestFadePending = null;
          return _this;
        }
        var _proto = FarmLand.prototype;
        // ── 生命周期 ─────────────────────────────────────────────────
        _proto.onLoad = function onLoad() {
          this._landUiTransform = this.node.getComponent(UITransform);
          this.node.on(NodeEventType.TOUCH_START, this._onTouchBegan, this);
          this.node.on(NodeEventType.TOUCH_MOVE, this._onTouchMove, this);
          this.node.on(NodeEventType.TOUCH_END, this._onTouchEnded, this);
          this.node.on(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this);
        };
        _proto.onDisable = function onDisable() {
          this.cleanupAsyncAndTimers();
        };
        _proto.onDestroy = function onDestroy() {
          this.cleanupAsyncAndTimers();
        }

        // ── 初始化 ───────────────────────────────────────────────────
        ;

        _proto.initLand = function initLand(on_click, on_mature, effectRoot) {
          this.onClickCallBack = on_click;
          this.onPickUpCallBack = on_mature;
          if (effectRoot != null && effectRoot.isValid) {
            this.effectRoot = effectRoot;
          }
        }

        // ── 清理 ─────────────────────────────────────────────────────
        ;

        _proto.cleanupAsyncAndTimers = function cleanupAsyncAndTimers() {
          // 让所有未完成的异步贴图回调失效（last-write-wins）
          this._plantSpriteReqToken++;
          if (this.plant_timer != null) {
            this.unschedule(this.plant_timer);
            this.plant_timer = null;
          }
          if (this.plantTween != null) {
            this.plantTween.stop();
            this.plantTween = null;
          }
          this.cancelHarvestFade();
        }

        /** 播种等操作打断作物淡出；不回收 SeedlingAnim / GetShell（叠画可接受，飞完才刷新经验/金币） */;
        _proto.cancelHarvestFade = function cancelHarvestFade() {
          this._harvestFadePending = null;
          if (this.plantTween != null) {
            this.plantTween.stop();
            this.plantTween = null;
          }
        };
        _proto.stopPlantSchedule = function stopPlantSchedule() {
          if (this.plant_timer != null) {
            this.unschedule(this.plant_timer);
            this.plant_timer = null;
          }
        }

        // ── 外部驱动（FarmView / Network 回调） ───────────────────────

        /** 根据 land_info 全量刷新土地与作物表现 */;
        _proto.updateLandInfo = function updateLandInfo(land_info) {
          ++this._plantSpriteReqToken;
          if (this.plant_timer != null) {
            this.unschedule(this.plant_timer);
            this.plant_timer = null;
          }
          if (this.plantTween != null) {
            this.plantTween.stop();
            this.plantTween = null;
          }
          this.cancelHarvestFade();
          if (this.plantOpacity != null) {
            this.plantOpacity.opacity = 255;
          }
          this.land_info = land_info;
          this.hideMatureUI();
          if (land_info.state == Constant.land_state.unopen) {
            this.plant.active = false;
            oops.res.loadSpriteFrame(this.landSprite, 'texture/farmLand', 'landtype0', Constant.bundle_type.Farm);
          } else {
            oops.res.loadSpriteFrame(this.landSprite, 'texture/farmLand', 'landtype' + this.land_info.level, Constant.bundle_type.Farm);
            if (land_info.food_id > 0) {
              this.plant.active = true;
              this.plantSprite.node.active = true;
              if (land_info.state == Constant.land_state.mature) {
                oops.res.loadSpriteFrame(this.plantSprite, 'texture/farmFood', 'food_2_' + this.land_info.food_id, Constant.bundle_type.Farm);
                this.refreshMatureUI();
              } else {
                this.updatePlantState();
              }
            } else {
              this.plant.active = false;
            }
          }
        }

        /** 卖地后 Network 回调刷新 */;
        _proto.onSellLand = function onSellLand() {
          this.updateLandInfo(this.land_info);
        }

        /** 开垦成功：本地对齐 empty + level 1 */;
        _proto.onOpenLand = function onOpenLand() {
          this.land_info.state = Constant.land_state.empty;
          this.land_info.level = 1;
          oops.res.loadSpriteFrame(this.landSprite, 'texture/farmLand', 'landtype1', Constant.bundle_type.Farm);
        }

        /** 土地升级：换底图，暂停成长计时 */;
        _proto.onUpgradeLand = function onUpgradeLand() {
          if (this.plant_timer != null) {
            this.unschedule(this.plant_timer);
            this.plant_timer = null;
          }
          oops.res.loadSpriteFrame(this.landSprite, 'texture/farmLand', 'landtype' + this.land_info.level, Constant.bundle_type.Farm);
          this.plant.active = false;
        }

        /** 播种回包：播种子动画 + 重置成长阶段 */;
        _proto.onFarmSow = function onFarmSow(data) {
          this.plant.active = true;
          this.plantSprite.node.active = true;

          // 仅打断作物贴图 2s 淡出；SeedlingAnim / GetShell 在 effectRoot 上继续播完
          this.cancelHarvestFade();
          if (this.plantOpacity != null) {
            this.plantOpacity.opacity = 255;
          }
          this.updatePlantState();
          this.playPlantAnim(data.cost_gold);
          oops.audio.playEffect(SoundNamePref.farm_seedzhong, Constant.bundle_type.Farm);
        }

        /** 收割/偷取回包：播镰刀音效与收割动画链 */;
        _proto.onPickUp = function onPickUp(args) {
          this.stopPlantSchedule();
          if (this.plantTween != null) {
            this.plantTween.stop();
            this.plantTween = null;
          }
          this.hideMatureUI();
          oops.res.loadSpriteFrame(this.plantSprite, 'texture/farmFood', 'food_end', Constant.bundle_type.Farm);
          oops.audio.playEffect(SoundNamePref.farm_liaodao, Constant.bundle_type.Farm);
          this.playHarvestAnim(args.add_gold);
        }

        /** 一键偷取：按回包 land_info 刷新 */;
        _proto.onStealAll = function onStealAll(args) {
          var _args$land_info;
          this.hideMatureUI();
          this.updateLandInfo((_args$land_info = args == null ? void 0 : args.land_info) != null ? _args$land_info : this.land_info);
        }

        /** 施肥回包：刷新成长计时并播化肥动画 */;
        _proto.onUseFertilizer = function onUseFertilizer(_args) {
          this.updateLandInfo(this.land_info);
          this.playFertilizerAnim();
        }

        // ── 作物成长计时 ─────────────────────────────────────────────
        ;

        _proto.setPlantSpriteFrame = function setPlantSpriteFrame(name) {
          var _this2 = this;
          if (this.plantSprite == null || !isValid(this.plantSprite, true)) {
            return;
          }
          var token = ++this._plantSpriteReqToken;
          oops.res.loadSpriteFrame(this.plantSprite, 'texture/farmFood', name, Constant.bundle_type.Farm, function () {
            return token === _this2._plantSpriteReqToken;
          });
        }

        /**
         * 按 end_time 驱动 seed → growup → mature 贴图切换。
         * 服务端已 mature 时以服务端为准，避免本地计时覆盖。
         */;
        _proto.updatePlantState = function updatePlantState() {
          this.stopPlantSchedule();
          if (this.land_info != null && this.land_info.state == Constant.land_state.mature) {
            if (this.plant != null) this.plant.active = true;
            if (this.plantSprite != null) this.plantSprite.node.active = true;
            this.setPlantSpriteFrame('food_2_' + this.land_info.food_id);
            this.refreshMatureUI();
            return;
          }
          var left_time = this.land_info.end_time - oops.timer.getServerTime();
          if (left_time <= 0) {
            // 数据可能已被回包改成 mature，但贴图仍停留在 seed/growup
            if (this.land_info.state == Constant.land_state.mature) {
              if (this.plant != null) this.plant.active = true;
              if (this.plantSprite != null) this.plantSprite.node.active = true;
              this.setPlantSpriteFrame('food_2_' + this.land_info.food_id);
              this.refreshMatureUI();
            } else {
              this.hideMatureUI();
              this.onPlantMature();
            }
          } else {
            var food_mature_time = this.land_info.end_time - this.land_info.begin_time;
            var plant_growup_t = food_mature_time / 2;
            if (left_time <= plant_growup_t) {
              // 发芽阶段
              this.setPlantSpriteFrame('food_1_' + this.land_info.food_id);
              this.plant_timer = this.onPlantMatureTimer.bind(this);
              this.scheduleOnce(this.plant_timer, left_time);
            } else {
              // 种子阶段
              this.setPlantSpriteFrame('food_start');
              var left_growup_t = left_time - plant_growup_t + 1;
              this.plant_timer = this.onPlantGrowUpTimer.bind(this);
              this.scheduleOnce(this.plant_timer, left_growup_t);
            }
          }
        };
        _proto.onPlantGrowUpTimer = function onPlantGrowUpTimer() {
          this.plant_timer = null;
          this.updatePlantState();
        };
        _proto.onPlantMatureTimer = function onPlantMatureTimer() {
          this.plant_timer = null;
          this.onPlantMature();
        }

        /** 本地计时到达成熟：更新 state、音效、can_steal，并 dispatch plant_mature */;
        _proto.onPlantMature = function onPlantMature() {
          // 已收割为空地时，忽略过期的本地成熟定时器
          if (this.land_info == null || this.land_info.state == Constant.land_state.empty) {
            return;
          }
          if (this.land_info.state != Constant.land_state.mature) {
            this.land_info.state = Constant.land_state.mature;
            this.setPlantSpriteFrame('food_2_' + this.land_info.food_id);
            oops.audio.playEffect(SoundNamePref.farm_seedlv, Constant.bundle_type.Farm);
            var seed_cfg = oops.config.getSeedCfg(this.land_info.food_id);
            oops.log.logView('onPlantMature seed_cfg: ' + seed_cfg + ' food_id: ' + this.land_info.food_id);
            if (seed_cfg != null && seed_cfg.max_loss_count > 0) {
              // 访客模式且非膨胀(博弈)种子：本地成熟时可标为可偷
              if (!FarmModel.inst.is_my_farm && seed_cfg.prop_type !== 2) {
                this.land_info.can_steal = 1;
              }
              oops.log.logView('onPlantMature can_steal: ' + this.land_info.can_steal);
            }
            oops.message.dispatchEvent(InterEvt.plant_mature, this);
          }
          this.refreshMatureUI();
        }

        // ── 成熟 UI ──────────────────────────────────────────────────

        /** 成熟星星/Pluck：显示时重播 Animation（playOnLoad 关闭再打开不会自动重播） */;
        _proto.refreshMatureUI = function refreshMatureUI() {
          var _this$matureNode$getC;
          if (this.matureNode == null) {
            return;
          }
          var show = this.canShowMatureUI();
          if (!show) {
            this.hideMatureUI();
            return;
          }
          this.matureNode.active = true;
          var sprite = (_this$matureNode$getC = this.matureNode.getChildByName('Sprite')) == null ? void 0 : _this$matureNode$getC.getComponent(Sprite);
          if (sprite == null) {
            return;
          }
          if (FarmModel.inst.is_my_farm) {
            oops.res.loadSpriteFrame(sprite, 'texture/farmHall', 'farm_main1', Constant.bundle_type.Farm);
          } else {
            oops.res.loadSpriteFrame(sprite, 'texture/farmHall', 'farm_main3', Constant.bundle_type.Farm);
          }
          this.playMatureAnim();
        };
        _proto.hideMatureUI = function hideMatureUI() {
          if (this.matureNode == null) {
            return;
          }
          this.stopMatureAnim();
          this.matureNode.active = false;
        }

        /** 自己农场：成熟即可；他人农场：成熟且 can_steal */;
        _proto.canShowMatureUI = function canShowMatureUI() {
          if (this.land_info == null) {
            return false;
          }
          if (this.land_info.state != Constant.land_state.mature) {
            return false;
          }
          return FarmModel.inst.is_my_farm || this.land_info.can_steal == 1;
        };
        _proto.getMatureAnim = function getMatureAnim() {
          if (this.matureNode == null || !isValid(this.matureNode, true)) {
            return null;
          }
          if (this._matureAnim == null || !isValid(this._matureAnim, true)) {
            this._matureAnim = this.matureNode.getComponent(Animation);
          }
          return this._matureAnim;
        };
        _proto.playMatureAnim = function playMatureAnim() {
          var anim = this.getMatureAnim();
          if (anim == null || anim.defaultClip == null) {
            return;
          }
          anim.stop();
          anim.play(anim.defaultClip.name);
        };
        _proto.stopMatureAnim = function stopMatureAnim() {
          var anim = this.getMatureAnim();
          anim == null || anim.stop();
        }

        // ── 触摸（点地；拖拽命中走 isHitLand） ───────────────────────
        ;

        _proto._onTouchBegan = function _onTouchBegan(event) {
          if (!this.checkBtnPolygonCollider(this.node, event)) {
            event.preventSwallow = true;
          }
        };
        _proto._onTouchMove = function _onTouchMove(_event) {};
        _proto._onTouchEnded = function _onTouchEnded(event) {
          if (this.checkBtnPolygonCollider(this.node, event)) {
            if (this.onClickCallBack != null) {
              this.onClickCallBack(this);
            }
          } else {
            event.preventSwallow = true;
          }
        };
        _proto._onTouchCancel = function _onTouchCancel(_event) {}

        /** 触摸点是否在 landCollider 多边形内 */;
        _proto.checkBtnPolygonCollider = function checkBtnPolygonCollider(btn, e) {
          var touch_point = e.getUILocation();
          var local = btn.getComponent(UITransform).convertToNodeSpaceAR(v3(touch_point.x, touch_point.y, 0));
          var points = this.landCollider.points;
          return Intersection2D.pointInPolygon(v2(local.x, local.y), points);
        }

        /** 种子/镰刀拖拽命中检测（FarmViewDrag.findLandAtTouch） */;
        _proto.isHitLand = function isHitLand(touch_point) {
          if (this._landUiTransform == null) {
            return false;
          }
          var local = this._landUiTransform.convertToNodeSpaceAR(v3(touch_point.x, touch_point.y, 0));
          var points = this.landCollider.points;
          return Intersection2D.pointInPolygon(v2(local.x, local.y), points);
        }

        /** 成熟 UI 上的收割按钮（prefab 绑定） */;
        _proto.onClickPickUp = function onClickPickUp() {
          oops.log.logView('onClickPickUp: ' + this.land_info.id);
          if (this.onPickUpCallBack != null) {
            this.onPickUpCallBack(this);
          }
        }

        // ── 特效动画 ─────────────────────────────────────────────────

        /** 播种等跟作物节点走的动画 */;
        _proto.getPlantAnimParent = function getPlantAnimParent() {
          return this.plant;
        }

        /** 收割/飘字等全地图层特效 */;
        _proto.getOverlayAnimParent = function getOverlayAnimParent() {
          return this.effectRoot != null && this.effectRoot.isValid ? this.effectRoot : this.plant;
        }

        /** 将 effectRoot 上的动画节点对齐到 plant 世界坐标 */;
        _proto.alignAnimNodeToPlant = function alignAnimNodeToPlant(animNode) {
          var _animNode$parent;
          if (animNode == null || !animNode.isValid || this.plant == null || !this.plant.isValid) {
            return;
          }
          var plantUi = this.plant.getComponent(UITransform);
          var parentUi = (_animNode$parent = animNode.parent) == null ? void 0 : _animNode$parent.getComponent(UITransform);
          if (plantUi != null && parentUi != null) {
            var world = plantUi.convertToWorldSpaceAR(v3(0, 0, 0));
            var local = parentUi.convertToNodeSpaceAR(world);
            animNode.setPosition(local);
            return;
          }
          animNode.setWorldPosition(this.plant.worldPosition);
        };
        _proto.playPlantAnim = function playPlantAnim(gold) {
          var _this3 = this;
          if (this.seedAnim == null) {
            oops.pool.loadAndShow('ui/SeedAnimItem', this.getPlantAnimParent(), {
              bundleName: Constant.bundle_type.Farm
            }).then(function (node) {
              var _this3$seedAnimComp;
              _this3.seedAnim = node;
              var seedAnimComp = SeedAnimation ? _this3.seedAnim.getComponent(SeedAnimation) : _this3.seedAnim.getComponent('SeedAnimation');
              _this3.seedAnimComp = seedAnimComp || null;
              (_this3$seedAnimComp = _this3.seedAnimComp) == null || _this3$seedAnimComp.playAnimation(_this3.land_info.food_id);
            });
          }
          if (gold != null && gold > 0) {
            this.playShellAnim(-gold);
          }
        }

        /** 金币飘字；claim/rate 用于博弈种子倍率展示 */;
        _proto.playShellAnim = function playShellAnim(num, claim, rate) {
          var _this4 = this;
          if (claim === void 0) {
            claim = false;
          }
          var parent = this.getOverlayAnimParent();
          oops.pool.loadAndShow('ui/GetShell', parent, {
            bundleName: Constant.bundle_type.Farm,
            isPlayFinishedRelease: false
          }).then(function (node) {
            if (parent !== _this4.plant) {
              _this4.alignAnimNodeToPlant(node);
            }
            var shellAnim = ShellAnimation ? node.getComponent(ShellAnimation) : node.getComponent('ShellAnimation');
            shellAnim == null || shellAnim.playAnimation(num, claim, rate);
          });
        };
        _proto.playFertilizerAnim = function playFertilizerAnim() {
          oops.pool.loadAndShow('ui/FertilizerAnimItem', this.getPlantAnimParent(), {
            bundleName: Constant.bundle_type.Farm
          }).then(function (node) {
            var anim = FertilizerAnimItem ? node.getComponent(FertilizerAnimItem) : node.getComponent('FertilizerAnimItem');
            anim == null || anim.playAnimation();
          });
        }

        /**
         * 收割动画链：SeedlingAnim 飞种子栏 → Shell 飞顶栏 → 作物贴图 2s 淡出 → updateLandInfo。
         * 播种时 cancelHarvestFade 可打断淡出，动画节点可叠画至播完。
         */;
        _proto.playHarvestAnim = function playHarvestAnim(add_gold) {
          var _this5 = this;
          var parent = this.getOverlayAnimParent();
          var pending = oops.pool.loadAndShow('ui/SeedlingAnimItem', parent, {
            bundleName: Constant.bundle_type.Farm
          });
          this._harvestFadePending = pending;
          pending.then(function (node) {
            if (node == null || !node.isValid) {
              return;
            }
            if (parent !== _this5.plant) {
              _this5.alignAnimNodeToPlant(node);
            }
            var anim = SeedlingAnimation ? node.getComponent(SeedlingAnimation) : node.getComponent('SeedlingAnimation');
            anim == null || anim.playAnimation(_this5.land_info.pre_food_id);
            if (add_gold != null && Number(add_gold) > 0) {
              var seed_cfg = oops.config.getSeedCfg(_this5.land_info.food_id);
              if (seed_cfg != null && seed_cfg.prop_type == 2) {
                var rate = add_gold / seed_cfg.price;
                _this5.playShellAnim(add_gold, false, rate);
              } else {
                _this5.playShellAnim(add_gold);
              }
            }
            if (_this5._harvestFadePending !== pending) {
              var _this5$land_info;
              if (((_this5$land_info = _this5.land_info) == null ? void 0 : _this5$land_info.state) == Constant.land_state.empty) {
                _this5.updateLandInfo(_this5.land_info);
              }
              return;
            }
            _this5._harvestFadePending = null;
            var opacity = _this5.plantSprite.getComponent(UIOpacity) || _this5.plantSprite.addComponent(UIOpacity);
            _this5.plantOpacity = opacity;
            _this5.plantTween = tween(opacity).to(2, {
              opacity: 0
            }, {
              easing: 'cubicInOut',
              onComplete: function onComplete() {
                _this5.plantTween = null;
                _this5.updateLandInfo(_this5.land_info);
              }
            }).start();
          });
        };
        return FarmLand;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "landCollider", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "landSprite", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "plant", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "plantSprite", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "matureNode", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmLandLayout.ts", ['cc', './FarmLand.ts'], function (exports) {
  var cclegacy, v3, FarmLand;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      v3 = module.v3;
    }, function (module) {
      FarmLand = module.FarmLand;
    }],
    execute: function () {
      exports({
        applyFarmlandPositions: applyFarmlandPositions,
        collectFarmlandsFromParent: collectFarmlandsFromParent
      });
      cclegacy._RF.push({}, "0172f8pt0lMtL+Nu/KMkude", "FarmLandLayout", undefined);

      /** 农场土地块数量（与服务器 land.id 1~30 对应） */
      var FARM_LAND_SLOT_COUNT = exports('FARM_LAND_SLOT_COUNT', 30);

      /**
       * 各块地在 lands 容器下的本地坐标。
       * 由 FarmPanel.prefab 内原 land 节点 _lpos 导出，顺序与 lands 子节点 siblingIndex 一致。
       */
      var FARM_LAND_POSITIONS = exports('FARM_LAND_POSITIONS', [{
        x: 0,
        y: 0,
        z: 0
      }, {
        x: -134,
        y: -74,
        z: 0
      }, {
        x: -268,
        y: -148,
        z: 0
      }, {
        x: -402,
        y: -222,
        z: 0
      }, {
        x: -536,
        y: -296,
        z: 0
      }, {
        x: 150,
        y: -77,
        z: 0
      }, {
        x: 16,
        y: -151,
        z: 0
      }, {
        x: -118,
        y: -225,
        z: 0
      }, {
        x: -252,
        y: -299,
        z: 0
      }, {
        x: -386,
        y: -373,
        z: 0
      }, {
        x: 300,
        y: -154,
        z: 0
      }, {
        x: 166,
        y: -228,
        z: 0
      }, {
        x: 32,
        y: -302,
        z: 0
      }, {
        x: -102,
        y: -376,
        z: 0
      }, {
        x: -236,
        y: -450,
        z: 0
      }, {
        x: 450,
        y: -231,
        z: 0
      }, {
        x: 316,
        y: -305,
        z: 0
      }, {
        x: 182,
        y: -379,
        z: 0
      }, {
        x: 48,
        y: -453,
        z: 0
      }, {
        x: -86,
        y: -527,
        z: 0
      }, {
        x: 600,
        y: -308,
        z: 0
      }, {
        x: 466,
        y: -382,
        z: 0
      }, {
        x: 332,
        y: -456,
        z: 0
      }, {
        x: 198,
        y: -530,
        z: 0
      }, {
        x: 64,
        y: -604,
        z: 0
      }, {
        x: 750,
        y: -385,
        z: 0
      }, {
        x: 616,
        y: -459,
        z: 0
      }, {
        x: 482,
        y: -533,
        z: 0
      }, {
        x: 348,
        y: -607,
        z: 0
      }, {
        x: 214,
        y: -681,
        z: 0
      }]);

      /** 将导出坐标应用到 lands 下各 Farmland/land 节点（按子节点顺序，对应 land.id = index + 1） */
      function applyFarmlandPositions(landParent) {
        if (landParent == null || !landParent.isValid) {
          return;
        }
        var children = landParent.children;
        var count = Math.min(FARM_LAND_POSITIONS.length, children.length);
        for (var i = 0; i < count; i++) {
          var pos = FARM_LAND_POSITIONS[i];
          children[i].setPosition(v3(pos.x, pos.y, pos.z));
        }
      }

      /** 从 lands 容器收集 FarmLand，按 siblingIndex 排序，保证与 land.id 下标一致 */
      function collectFarmlandsFromParent(landParent) {
        if (landParent == null || !landParent.isValid) {
          return [];
        }
        return landParent.getComponentsInChildren(FarmLand).sort(function (a, b) {
          return a.node.getSiblingIndex() - b.node.getSiblingIndex();
        });
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmLevelUpView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './SoundNamePref.ts', './Oops.ts', './Constant.ts', './FarmModel.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, Sprite, SoundNamePref, oops, Constant, FarmModel, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      Sprite = module.Sprite;
    }, null, function (module) {
      SoundNamePref = module.SoundNamePref;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6;
      cclegacy._RF.push({}, "ac73bsVTihGwrJWZ2qj9LFj", "FarmLevelUpView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmLevelUpView = exports('FarmLevelUpView', (_dec = ccclass('FarmLevelUpView'), _dec2 = property(Label), _dec3 = property(Node), _dec4 = property(Sprite), _dec5 = property(Label), _dec6 = property(Label), _dec7 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmLevelUpView, _BasePanel);
        function FarmLevelUpView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "title", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "count", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "icon", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "btnLabel", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tips", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "btnClose", _descriptor6, _assertThisInitialized(_this));
          _this.callback = null;
          _this.cur_open_id = null;
          return _this;
        }
        var _proto = FarmLevelUpView.prototype;
        //当前开垦的土地id
        _proto.onShow = function onShow(args) {
          oops.log.logView("FarmLevelUpView onShow " + JSON.stringify(args));
          oops.audio.playEffect(SoundNamePref.level_up, Constant.bundle_type.Farm);
          if (args != null && args.cur_open_id) {
            this.cur_open_id = args.cur_open_id;
            oops.res.loadSpriteFrame(this.icon, "texture/farmLand", "farm_sellland1", Constant.bundle_type.Farm);
            this.btnLabel.string = oops.language.getLangByID("name_ok");
            this.tips.string = oops.language.getLangByID("farm_land_voucher_open");
            this.title.string = oops.language.getLangByID("prompt_title");
            this.btnClose.active = false;
            //判断一下土地卷是否足够
            var conut = oops.bag.getPropNum(1201);
            this.count.getComponent(Label).string = String(conut);
          } else {
            this.cur_open_id = null;
            oops.res.loadSpriteFrame(this.icon, "texture/farmHall", "img_toucai", Constant.bundle_type.Farm);
            this.btnLabel.string = oops.language.getLangByID("recv_happy");
            this.tips.string = oops.language.getLangByID("farm_agent_daily_steal_limit");
            this.title.string = oops.language.getLangByID("farm_agent_upgrade_reward");
            this.btnClose.active = true;
            //获取当前土地等级
            var curLevel = Number(oops.login.user_info.farm_level) || 0;
            var curLevelCfg = oops.config.getLevelCfg(curLevel);
            if (curLevelCfg) {
              this.count.getComponent(Label).string = "x" + curLevelCfg.daily_steal_limit;
            }
          }
        };
        _proto.onClickClose = function onClickClose(event, customEventData) {
          if (this.cur_open_id != null) {
            FarmModel.inst.reqFarmOpenUpBatch();
          }
          _BasePanel.prototype.onClickClose.call(this, event, customEventData);
        };
        _proto.onDispose = function onDispose() {
          this.cur_open_id = null;
          if (this.callback != null) {
            this.callback();
          }
        };
        return FarmLevelUpView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "title", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "count", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "btnLabel", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "tips", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "btnClose", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmMapScroll.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, NodeEventType, v3, Component, UIMgr;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      NodeEventType = module.NodeEventType;
      v3 = module.v3;
      Component = module.Component;
    }, null, function (module) {
      UIMgr = module.UIMgr;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "de635NYDKJEWalNan38SEIW", "FarmMapScroll", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmMapScroll = exports('FarmMapScroll', (_dec = ccclass('FarmMapScroll'), _dec2 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FarmMapScroll, _Component);
        function FarmMapScroll() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "content", _descriptor, _assertThisInitialized(_this));
          /** 是否允许拖拽移动地图（默认关闭） */
          _initializerDefineProperty(_this, "enableMapMove", _descriptor2, _assertThisInitialized(_this));
          //x: 386 -> -386
          //y: -200 -> 30
          _this.max_x = 386;
          _this.min_x = -900;
          //-386
          _this.max_y = 30;
          _this.min_y = -200;
          /** 点击地图空白区域回调（UI坐标） */
          _this.onTapBlank = void 0;
          _this._tapMoved = false;
          return _this;
        }
        var _proto = FarmMapScroll.prototype;
        _proto.onLoad = function onLoad() {
          //if(sys.isMobile) {
          var height = UIMgr.inst.getCanvasHeight();
          if (height > 1920) {
            var delta_h = height - 1920;
            //oops.log.logView(`delta_h = ${delta_h}`)
            this.min_y = this.min_y + delta_h / 2;
            if (this.min_y > 0) {
              this.min_y = 0;
            }
          }
          //}
        };

        _proto.onEnable = function onEnable() {
          this._registerEvent();
        };
        _proto.onDisable = function onDisable() {
          this._unregisterEvent();
        };
        _proto._registerEvent = function _registerEvent() {
          this.node.on(NodeEventType.TOUCH_START, this._onTouchBegan, this);
          this.node.on(NodeEventType.TOUCH_MOVE, this._onTouchMove, this);
          this.node.on(NodeEventType.TOUCH_END, this._onTouchEnded, this);
          this.node.on(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this);
        };
        _proto._unregisterEvent = function _unregisterEvent() {
          this.node.off(NodeEventType.TOUCH_START, this._onTouchBegan, this);
          this.node.off(NodeEventType.TOUCH_MOVE, this._onTouchMove, this);
          this.node.off(NodeEventType.TOUCH_END, this._onTouchEnded, this);
          this.node.off(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this);
        };
        _proto._onTouchBegan = function _onTouchBegan(event) {
          this._tapMoved = false;
          event.preventSwallow = true;
        };
        _proto._onTouchMove = function _onTouchMove(e) {
          var delta = e.getUIDelta();
          if (Math.abs(delta.x) + Math.abs(delta.y) > 2) {
            this._tapMoved = true;
          }
          if (this.enableMapMove) {
            var pos = this.content.position;
            var to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0);
            if (to_pos.x < this.min_x) {
              to_pos.x = this.min_x;
            } else if (to_pos.x > this.max_x) {
              to_pos.x = this.max_x;
            }
            if (to_pos.y < this.min_y) {
              to_pos.y = this.min_y;
            } else if (to_pos.y > this.max_y) {
              to_pos.y = this.max_y;
            }
            this.content.position = to_pos;
          }
          e.preventSwallow = true;
        };
        _proto._onTouchEnded = function _onTouchEnded(event) {
          event.preventSwallow = true;
          if (!this._tapMoved && this.onTapBlank) {
            this.onTapBlank(event.getUILocation());
          }
        };
        _proto._onTouchCancel = function _onTouchCancel(event) {
          event.preventSwallow = true;
        };
        return FarmMapScroll;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "content", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "enableMapMove", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmMemberListItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ScrollViewItem.ts', './GameUtil.ts', './FormatUtil.ts', './StringUtil.ts', './index7.ts', './Oops.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Sprite, Label, ScrollViewItem, GameUtil, FormatUtil, StringUtil, oops;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      Label = module.Label;
    }, function (module) {
      ScrollViewItem = module.ScrollViewItem;
    }, function (module) {
      GameUtil = module.GameUtil;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, null, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "9fcb73B6sxGpLU1eJnIeEVO", "FarmMemberListItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmMemberListItem = exports('FarmMemberListItem', (_dec = ccclass('FarmMemberListItem'), _dec2 = property(Sprite), _dec3 = property(Label), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Label), _dec7 = property(Label), _dec8 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_ScrollViewItem) {
        _inheritsLoose(FarmMemberListItem, _ScrollViewItem);
        function FarmMemberListItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ScrollViewItem.call.apply(_ScrollViewItem, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "head_icon", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "member_name", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "uid", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "date", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "upgradeLand", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "luckyPlant", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "totalCommission", _descriptor7, _assertThisInitialized(_this));
          _this.index = 0;
          _this.data = void 0;
          return _this;
        }
        var _proto = FarmMemberListItem.prototype;
        _proto.updateItemData = function updateItemData(index, data) {
          this.index = index;
          this.data = data;
          GameUtil.set_head_img(this.head_icon, data.avatar, data.face_id);
          this.member_name.string = StringUtil.sub(data.nickname, 300, true);
          this.uid.string = data.member_uid;
          this.date.string = data.joined_date;
          this.totalCommission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(parseInt(data.commission_amount)));
          var upgradeLandAmount = (parseInt(data.reclamation_amount) || 0) + (parseInt(data.upgrade_amount) || 0);
          this.upgradeLand.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(upgradeLandAmount));
          this.luckyPlant.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(parseInt(data.gamble_sow_amount)));
        };
        return FarmMemberListItem;
      }(ScrollViewItem), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "head_icon", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "member_name", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "uid", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "date", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "upgradeLand", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "luckyPlant", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "totalCommission", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmMembersNode.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FarmModel.ts', './ListView.ts', './FarmMemberListItem.ts', './Oops.ts', './SelectDateView.ts', './Constant.ts', './DateDefines.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, Sprite, instantiate, Component, FarmModel, ListView, FarmMemberListItem, oops, SelectDateView, Constant, getCurrentDateFormatted, EarnMoneySelectDateViewType;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      Sprite = module.Sprite;
      instantiate = module.instantiate;
      Component = module.Component;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      ListView = module.ListView;
    }, function (module) {
      FarmMemberListItem = module.FarmMemberListItem;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      SelectDateView = module.SelectDateView;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      getCurrentDateFormatted = module.getCurrentDateFormatted;
      EarnMoneySelectDateViewType = module.EarnMoneySelectDateViewType;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "442cfAGDspBEpI8gQFMlVlC", "FarmMembersNode", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      //加枚举值
      var SortType = /*#__PURE__*/function (SortType) {
        SortType[SortType["Commission"] = 0] = "Commission";
        SortType[SortType["Time"] = 1] = "Time";
        return SortType;
      }(SortType || {});
      var SortOrder = /*#__PURE__*/function (SortOrder) {
        SortOrder[SortOrder["Desc"] = 0] = "Desc";
        SortOrder[SortOrder["Asc"] = 1] = "Asc";
        return SortOrder;
      }(SortOrder || {});
      var FarmMembersNode = exports('FarmMembersNode', (_dec = ccclass('FarmMembersNode'), _dec2 = property(ListView), _dec3 = property(Label), _dec4 = property(Node), _dec5 = property(Sprite), _dec6 = property(Sprite), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FarmMembersNode, _Component);
        function FarmMembersNode() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "listView", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectDateLabel", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "noDataNode", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "joinTimeIcon", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "commissionIcon", _descriptor5, _assertThisInitialized(_this));
          _this.is_req_data = false;
          _this.today_date = null;
          _this.search_id = null;
          _this.cur_sort_type = SortType.Commission;
          _this.sort_type = SortType.Commission;
          _this.sort_order = SortOrder.Desc;
          _this.is_initialized = false;
          return _this;
        }
        var _proto = FarmMembersNode.prototype;
        _proto.onLoad = function onLoad() {
          this.today_date = getCurrentDateFormatted();
          this.selectDateLabel.string = this.today_date;
          this.listView.setUpdateDataFun(this.onUpdateItemData.bind(this));
          this.listView.pullUp(this.onMembersPullUp, this);
          oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icon_paixu", Constant.bundle_type.Farm);
          oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm);
          this.is_initialized = true;
        };
        _proto.onUpdateItemData = function onUpdateItemData(idx, data, item) {
          var itemComp = item.getComponent(FarmMemberListItem);
          if (itemComp) {
            itemComp.updateItemData(idx, data);
          }
        };
        _proto.updateData = function updateData() {
          this.noDataNode.active = FarmModel.inst.farm_members_list.length == 0;
          this.listView.initDatas(FarmModel.inst.farm_members_list);
        };
        _proto.onMembersPullUp = function onMembersPullUp() {
          if (this.is_req_data) {
            return;
          }
          if (FarmModel.inst.cur_page_farm_members == null || FarmModel.inst.cur_page_farm_members.has_more == 0) {
            return;
          }
          this.reqMembersData(FarmModel.inst.cur_page_farm_members.idx);
        };
        _proto.onWebEditEnd = function onWebEditEnd(editBox, customEventData) {
          var _editBox$string$trim, _editBox$string;
          var raw = (_editBox$string$trim = (_editBox$string = editBox.string) == null ? void 0 : _editBox$string.trim()) != null ? _editBox$string$trim : "";
          if (raw === "") {
            this.search_id = null;
          } else {
            var id = parseInt(raw, 10);
            this.search_id = Number.isFinite(id) ? id : null;
          }
          this.reqMembersData();
        };
        _proto.onClickDate = function onClickDate() {
          var _this2 = this;
          oops.res.load(Constant.bundle_type.Farm, "ui/SelectDateView", function (err, prefab) {
            if (prefab) {
              var node = instantiate(prefab);
              node.parent = _this2.node;
              node.getComponent(SelectDateView).setScrollType(EarnMoneySelectDateViewType.YMD, _this2.today_date);
              node.getComponent(SelectDateView).setConfirmFun(function (selectDate) {
                oops.log.logView("回传选中的时间========" + selectDate);
                _this2.today_date = selectDate;
                _this2.selectDateLabel.string = _this2.today_date;
                _this2.reqMembersData();
              });
            }
          });
        };
        _proto.onClickSortTime = function onClickSortTime() {
          if (this.cur_sort_type == SortType.Commission) {
            this.sort_order = SortOrder.Desc;
            this.sort_type = SortType.Time;
            this.cur_sort_type = this.sort_type;
            oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm);
            oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icon_paixu", Constant.bundle_type.Farm);
          } else if (this.cur_sort_type == SortType.Time) {
            if (this.sort_order == SortOrder.Desc) {
              this.sort_order = SortOrder.Asc;
              oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icons_shenxu", Constant.bundle_type.Farm);
            } else {
              this.sort_order = SortOrder.Desc;
              oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm);
            }
          }
          this.reqMembersData();
        };
        _proto.onClickSortCommission = function onClickSortCommission() {
          if (this.cur_sort_type == SortType.Time) {
            this.sort_order = SortOrder.Desc;
            this.sort_type = SortType.Commission;
            this.cur_sort_type = this.sort_type;
            oops.res.loadSpriteFrame(this.joinTimeIcon, "texture/farmHall", "icon_paixu", Constant.bundle_type.Farm);
            oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm);
          } else if (this.cur_sort_type == SortType.Commission) {
            if (this.sort_order == SortOrder.Desc) {
              this.sort_order = SortOrder.Asc;
              oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icons_shenxu", Constant.bundle_type.Farm);
            } else {
              this.sort_order = SortOrder.Desc;
              oops.res.loadSpriteFrame(this.commissionIcon, "texture/farmHall", "icons_jiangxu", Constant.bundle_type.Farm);
            }
          }
          this.reqMembersData();
        };
        _proto.reqMembersData = function reqMembersData(idx) {
          if (idx === void 0) {
            idx = 0;
          }
          if (!this.is_initialized) {
            return;
          }
          if (this.is_req_data && idx > 0) {
            return;
          }
          oops.log.logView("reqMembersData " + idx);
          FarmModel.inst.reqCommissionTeamMembers(idx, FarmModel.inst.farm_members_page_size, this.search_id, this.today_date, this.sort_type, this.sort_order);
          this.is_req_data = true;
        };
        return FarmMembersNode;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "listView", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "selectDateLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "noDataNode", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "joinTimeIcon", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "commissionIcon", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmMyCommissionNode.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './GameUtil.ts', './FarmModel.ts', './index7.ts', './CommonHelper.ts', './StringUtil.ts', './FormatUtil.ts', './Oops.ts', './ButtonEffect.ts', './UIDef.ts', './ShareModel.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Sprite, Node, Button, Component, GameUtil, FarmModel, CommonHelper, StringUtil, FormatUtil, oops, ButtonEffect, UIDef, ShareModel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Sprite = module.Sprite;
      Node = module.Node;
      Button = module.Button;
      Component = module.Component;
    }, function (module) {
      GameUtil = module.GameUtil;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, null, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      ButtonEffect = module.default;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      ShareModel = module.ShareModel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11;
      cclegacy._RF.push({}, "63a02l8F4ZK24qg2aITFAXh", "FarmMyCommissionNode", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmMyCommissionNode = exports('FarmMyCommissionNode', (_dec = ccclass('FarmMyCommissionNode'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Label), _dec7 = property(Label), _dec8 = property(Sprite), _dec9 = property(Label), _dec10 = property(Label), _dec11 = property(Node), _dec12 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FarmMyCommissionNode, _Component);
        function FarmMyCommissionNode() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "totalFarmingCommission", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "todayAllCommission", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "withdrawableAmount", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "todayUpgradePreview", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "yesterdayAllCommission", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "nameLabel", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "icon", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "useridLabel", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectDateLabel", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "withdrawBtn", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "todayGamblePreview", _descriptor11, _assertThisInitialized(_this));
          _this.today_date = null;
          _this.data = null;
          _this.is_withdrawable = false;
          return _this;
        }
        var _proto = FarmMyCommissionNode.prototype;
        _proto.start = function start() {
          this.nameLabel.string = oops.login.user_info.nickname;
          GameUtil.set_head_img(this.icon, oops.login.user_info.img_url, oops.login.user_info.face_id);
        };
        _proto.updateData = function updateData(data) {
          this.data = data; //保存数据
          this.totalFarmingCommission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.total_farming_commission));
          this.todayAllCommission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.today_all_commission));
          this.withdrawableAmount.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.withdrawable_amount));
          this.todayUpgradePreview.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.today_upgrade_preview));
          this.todayGamblePreview.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.today_gamble_preview));
          this.yesterdayAllCommission.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.yesterday_all_commission));
          this.useridLabel.string = "ID:" + data.uid;
          this.selectDateLabel.string = data.today_date;
          this.today_date = data.today_date;
          //更新提现按钮状态(变灰不可点击)
          this.withdrawBtn.getComponent(Button).interactable = Number(data.withdrawable_amount) > 0;
          this.withdrawBtn.getComponent(ButtonEffect).grayscale = Number(data.withdrawable_amount) <= 0;
          this.withdrawBtn.getComponent(ButtonEffect).disabledEffect = Number(data.withdrawable_amount) <= 0;
        }

        //分享
        ;

        _proto.onClickShare = function onClickShare() {
          CommonHelper.showUIWithWaiting(UIDef.FarmShare);
        }

        //查看佣金明细
        ;

        _proto.onClickCommissionDetail = function onClickCommissionDetail() {
          if (this.today_date) {
            CommonHelper.showUIWithWaiting(UIDef.FarmCommissionDetail, {
              month: this.today_date
            });
          } else {
            oops.log.logView("today_date_is_null");
          }
        }

        //提现
        ;

        _proto.onClickWithdraw = function onClickWithdraw() {
          if (Number(this.data.withdrawable_amount) <= 0) {
            return;
          }
          if (this.is_withdrawable) {
            return;
          }
          this.is_withdrawable = true;
          FarmModel.inst.reqCommissionWithdraw();
        }

        //跳转客服
        ;

        _proto.onClickCustomerService = function onClickCustomerService() {
          var customerServiceConfig = ShareModel.inst.getCustomerServiceConfig();
          var redirect_url = customerServiceConfig == null ? void 0 : customerServiceConfig.redirect_url;
          if (redirect_url) {
            CommonHelper.openUrl(redirect_url);
          }
        };
        return FarmMyCommissionNode;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "totalFarmingCommission", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "todayAllCommission", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "withdrawableAmount", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "todayUpgradePreview", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "yesterdayAllCommission", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "nameLabel", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "useridLabel", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "selectDateLabel", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "withdrawBtn", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "todayGamblePreview", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmPickupUtil.ts", ['cc', './index7.ts', './Constant.ts', './FarmModel.ts', './CommonHelper.ts', './Oops.ts'], function (exports) {
  var cclegacy, Constant, FarmModel, CommonHelper, oops;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, null, function (module) {
      Constant = module.Constant;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      exports('canPickupMatureLand', canPickupMatureLand);
      cclegacy._RF.push({}, "3725bWIji1Ew6qhhPFjtGGy", "FarmPickupUtil", undefined);
      /** 成熟地块是否可收割/偷取（自己农场恒 true；他人农场校验 can_steal + 等级，失败时 toast） */
      function canPickupMatureLand(land) {
        var _land$land_info;
        if ((land == null || (_land$land_info = land.land_info) == null ? void 0 : _land$land_info.state) !== Constant.land_state.mature) {
          return false;
        }
        if (FarmModel.inst.is_my_farm) {
          return true;
        }
        if (land.land_info.can_steal == 0) {
          CommonHelper.toast('farm_pickup_not_steal', true);
          return false;
        }
        var seed_cfg = oops.config.getSeedCfg(land.land_info.food_id);
        if (seed_cfg != null && seed_cfg.need_level > oops.login.user_info.farm_level) {
          CommonHelper.toast('farm_pickup_level_limt', true);
          return false;
        }
        return true;
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmPlayerRewardsPanel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './BreathingLightEffect.ts', './FarmModel.ts', './FormatUtil.ts', './ButtonEffect.ts', './EventMessage.ts', './Oops.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, Button, BreathingLightEffect, FarmModel, FormatUtil, ButtonEffect, NetEvt, oops, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      Button = module.Button;
    }, null, function (module) {
      BreathingLightEffect = module.BreathingLightEffect;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      ButtonEffect = module.default;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "c6811ZLyHtEyqaEKNSfdluN", "FarmPlayerRewardsPanel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmPlayerRewardsPanel = exports('FarmPlayerRewardsPanel', (_dec = ccclass('FarmPlayerRewardsPanel'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Node), _dec5 = property(BreathingLightEffect), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmPlayerRewardsPanel, _BasePanel);
        function FarmPlayerRewardsPanel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "remainingVirtualPoolBalance", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "totalLikeCount", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "likeBtn", _descriptor3, _assertThisInitialized(_this));
          _this.isLikedToday = false;
          _initializerDefineProperty(_this, "breathingLightEffect", _descriptor4, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = FarmPlayerRewardsPanel.prototype;
        _proto.onShow = function onShow(args) {
          FarmModel.inst.reqFarmFundPage();
        };
        _proto.updateData = function updateData(args) {
          var total_like_count = args.total_like_count;
          //如果self_like_pending为1，则总点赞数加1 因为我的点赞尚未合入总点赞数
          if (args.self_like_pending == 1) {
            total_like_count += 1;
          }
          this.remainingVirtualPoolBalance.string = "$" + FormatUtil.formatThreeDotNumber(FormatUtil.convertGoldByNumber(args.remaining_virtual_pool_balance));
          this.totalLikeCount.string = FormatUtil.formatNumberUnit(total_like_count);
          this.isLikedToday = args.liked_today == 1;
          this.likeBtn.getComponent(Button).interactable = !this.isLikedToday;
          // this.likeBtn.getComponent(ButtonEffect).grayscale = this.isLikedToday
          this.likeBtn.getComponent(ButtonEffect).disabledEffect = this.isLikedToday;

          //呼吸灯动效(没有开启按钮时才开启，开启后呼吸灯动效停止)
          if (!this.isLikedToday) {
            this.breathingLightEffect.play();
          } else {
            this.breathingLightEffect.stop();
          }
        };
        _proto.onClickLikeBtn = function onClickLikeBtn() {
          if (this.isLikedToday) {
            return;
          }
          FarmModel.inst.reqFarmFundPageLike();
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this.on(NetEvt.req_farm_fund_page, this.reqFarmFundPage, this);
          this.on(NetEvt.req_farm_fund_page_like, this.reqFarmFundPageLike, this);
        };
        _proto.reqFarmFundPage = function reqFarmFundPage(evt, args) {
          oops.log.logView("reqFarmFundPage " + JSON.stringify(args));
          this.updateData(args);
        };
        _proto.reqFarmFundPageLike = function reqFarmFundPageLike(evt, args) {
          oops.log.logView("reqFarmFundPageLike " + JSON.stringify(args));
          this.updateData(args);
        };
        return FarmPlayerRewardsPanel;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "remainingVirtualPoolBalance", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "totalLikeCount", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "likeBtn", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "breathingLightEffect", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmRankItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './GameUtil.ts', './index7.ts', './FarmModel.ts', './CommonHelper.ts', './EventMessage.ts', './Oops.ts', './Constant.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Sprite, Label, Node, Component, GameUtil, FarmModel, CommonHelper, InterEvt, oops, Constant;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      Label = module.Label;
      Node = module.Node;
      Component = module.Component;
    }, function (module) {
      GameUtil = module.GameUtil;
    }, null, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      InterEvt = module.InterEvt;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8;
      cclegacy._RF.push({}, "583c1mZfrVOabI01+iPCLhf", "FarmRankItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmRankItem = exports('FarmRankItem', (_dec = ccclass('FarmRankItem'), _dec2 = property(Sprite), _dec3 = property(Label), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Sprite), _dec7 = property(Node), _dec8 = property(Node), _dec9 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FarmRankItem, _Component);
        function FarmRankItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "head_icon", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "nameLbl", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lvLbl", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rankLbl", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rankSpr", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "addBtn", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "removeBtn", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "canSteal", _descriptor8, _assertThisInitialized(_this));
          _this.data = void 0;
          return _this;
        }
        var _proto = FarmRankItem.prototype;
        _proto.updateItemData = function updateItemData(index, data) {
          this.data = data;
          var user_bio = data.user_bio;
          GameUtil.set_head_img(this.head_icon, user_bio.img_url, user_bio.face_id);
          this.nameLbl.string = user_bio.nickname;
          this.lvLbl.string = "Lv " + data.farm_level;
          if (data.rank <= 3) {
            this.rankLbl.node.active = false;
            this.rankSpr.node.active = true;
            oops.res.loadSpriteFrame(this.rankSpr, "texture/farmHall", "P_phb_" + data.rank, Constant.bundle_type.Farm);
          } else {
            this.rankLbl.node.active = true;
            this.rankSpr.node.active = false;
            this.rankLbl.string = data.rank;
          }
          this.canSteal.active = user_bio.CanSteal == 1;
          this.removeBtn.active = data.is_follow;
          this.addBtn.active = !data.is_follow;
          if (user_bio.account_id == oops.login.user_info.account_id) {
            this.removeBtn.active = false;
            this.addBtn.active = false;
          }
        };
        _proto.onClickAdd = function onClickAdd() {
          FarmModel.inst.reqUserFollow(this.data.user_bio.account_id, 1);
        };
        _proto.onClickRemove = function onClickRemove() {
          FarmModel.inst.reqUserFollow(this.data.user_bio.account_id, 0);
        };
        _proto.onClickBg = function onClickBg() {
          oops.log.logView("onClickBg " + JSON.stringify(this.data));
          //请求进去农场
          var visit_bio = FarmModel.inst.visit_bio;
          oops.log.logView("visit_bio " + JSON.stringify(visit_bio));
          oops.log.logView("this.data.user_bio.account_id " + this.data.user_bio.account_id);
          if (visit_bio == null || visit_bio.account_id != this.data.user_bio.account_id) {
            if (this.data.user_bio.account_id == oops.login.user_info.account_id) {
              oops.message.dispatchEvent(InterEvt.go_to_my_farm);
              return;
            }
            FarmModel.inst.reqFarmUserInfo(this.data.user_bio.account_id);
            CommonHelper.showWaiting();
          } else if (visit_bio.account_id == this.data.user_bio.account_id) {
            CommonHelper.toast("farm_already_in_this_farm", true);
          }
        };
        return FarmRankItem;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "head_icon", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "nameLbl", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "lvLbl", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "rankLbl", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "rankSpr", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "addBtn", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "removeBtn", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "canSteal", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmRankView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './SimpleListView.ts', './FarmRankItem.ts', './FarmModel.ts', './EventMessage.ts', './CommonHelper.ts', './FarmFocusItem.ts', './ListView.ts', './Oops.ts', './UIDef.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, ToggleContainer, ScrollView, UITransform, v3, Tween, tween, SimpleListView, FarmRankItem, FarmModel, NetEvt, CommonHelper, FarmFocusItem, ListView, oops, UIDef, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      ToggleContainer = module.ToggleContainer;
      ScrollView = module.ScrollView;
      UITransform = module.UITransform;
      v3 = module.v3;
      Tween = module.Tween;
      tween = module.tween;
    }, null, function (module) {
      SimpleListView = module.SimpleListView;
    }, function (module) {
      FarmRankItem = module.FarmRankItem;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      FarmFocusItem = module.FarmFocusItem;
    }, function (module) {
      ListView = module.ListView;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13;
      cclegacy._RF.push({}, "87eca+NmDpCG7n6fRGX3ZG8", "FarmRankView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmRankView = exports('FarmRankView', (_dec = ccclass('FarmRankView'), _dec2 = property(Node), _dec3 = property(ToggleContainer), _dec4 = property(ScrollView), _dec5 = property(ListView), _dec6 = property(Node), _dec7 = property(Node), _dec8 = property(Node), _dec9 = property(Node), _dec10 = property(Node), _dec11 = property(Node), _dec12 = property(Node), _dec13 = property(Node), _dec14 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmRankView, _BasePanel);
        function FarmRankView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "panelRoot", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "toggleGroup", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "scrollView", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "listView", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "noData", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "content", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "item", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "outBtn", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "exitBtn", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "block", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maskNode", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "CommunityNode", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "FollowNode", _descriptor13, _assertThisInitialized(_this));
          _this.rank_list_view = void 0;
          _this.tabIndex = 0;
          _this.is_req = void 0;
          _this.is_req_follow = void 0;
          _this.panelTrans = void 0;
          _this.isTweening = false;
          _this.panelTransPos = void 0;
          _this.is_click_refresh = void 0;
          return _this;
        }
        var _proto = FarmRankView.prototype;
        _proto.onShow = function onShow(args) {
          this.panelTrans = this.panelRoot.getComponent(UITransform);
          this.panelTransPos = this.panelRoot.position.clone();
          this.rank_list_view = new SimpleListView();
          this.rank_list_view.init(this.content, this.item, this.onItemUpdateData.bind(this));
          this.item.active = false;
          this.listView.setUpdateDataFun(this.onFollowItemUpdateData.bind(this));
          this.listView.pullUp(this.onFollowPullUp, this);
          this.resetPanelToClosed();
        };
        _proto.ensurePanelLayout = function ensurePanelLayout() {
          if (!this.panelRoot) {
            return false;
          }
          if (!this.panelTrans) {
            this.panelTrans = this.panelRoot.getComponent(UITransform);
          }
          if (!this.panelTransPos) {
            this.panelTransPos = this.panelRoot.position.clone();
          }
          return this.panelTrans != null;
        };
        _proto.getPanelHiddenPos = function getPanelHiddenPos() {
          return v3(this.panelTransPos.x + this.panelTrans.width, this.panelTransPos.y, this.panelTransPos.z);
        };
        _proto.getPanelShownPos = function getPanelShownPos() {
          return v3(this.panelTransPos.x - this.panelTrans.width, this.panelTransPos.y, this.panelTransPos.z);
        }

        /** 重置为收起态：断线/动画中断后面板可能停在半道，导致再次展开位置错乱 */;
        _proto.resetPanelToClosed = function resetPanelToClosed() {
          if (!this.ensurePanelLayout()) {
            return;
          }
          Tween.stopAllByTarget(this.panelRoot);
          this.isTweening = false;
          this.block.active = false;
          this.panelRoot.setPosition(this.getPanelHiddenPos());
          this.panelRoot.active = false;
          if (this.outBtn) {
            this.outBtn.active = true;
          }
          if (this.exitBtn) {
            this.exitBtn.active = false;
          }
          if (this.maskNode) {
            this.maskNode.active = false;
          }
        };
        _proto.handleNetConnect = function handleNetConnect() {
          this.resetPanelToClosed();
        };
        _proto.onInitEvent = function onInitEvent() {
          this.on(NetEvt.req_get_farm_rank, this.C2SFarmRank, this);
          this.on(NetEvt.req_user_follow, this.C2SUserFollow, this);
          this.on(NetEvt.req_follow_list, this.C2SFollowList, this);
          this.on(NetEvt.req_farm_user_info, this.C2SVistUserInfo, this);
          this.on(NetEvt.req_user_follow_batch, this.C2SUserFollowBatch, this);
          this.on(NetEvt.net_connect, this.handleNetConnect, this);
        };
        _proto.onItemUpdateData = function onItemUpdateData(index, data, item) {
          var itemComp = item.getComponent(FarmRankItem);
          itemComp.updateItemData(index, data);
        };
        _proto.onFollowItemUpdateData = function onFollowItemUpdateData(index, data, item) {
          var itemComp = item.getComponent(FarmFocusItem);
          itemComp.updateItemData(index, data);
        };
        _proto.onFollowPullUp = function onFollowPullUp() {
          var cur_page = FarmModel.inst.cur_page_follow_list;
          if (this.is_req_follow || cur_page == null || cur_page.index * cur_page.page_size >= cur_page.total) {
            return;
          }
          oops.log.logView("onFollowPullUp");
          this.is_req_follow = true;
          FarmModel.inst.reqFollowList();
        };
        _proto.C2SFarmRank = function C2SFarmRank(evt, args) {
          if (oops.net.checkErrorCodeOK(args.error_code)) {
            if (this.is_click_refresh) {
              CommonHelper.toast("farm_refresh_success", true);
              this.is_click_refresh = false;
            }
          }
          this.is_req = false;
          this.scrollView.scrollToTop();
          this.rank_list_view.updateListData(FarmModel.inst.rank_list || []);
        };
        _proto.C2SUserFollow = function C2SUserFollow(evt, args) {
          this.rank_list_view.updateListData(FarmModel.inst.rank_list || []);
        };
        _proto.C2SFollowList = function C2SFollowList(evt, args) {
          this.is_req_follow = false;
          oops.log.logView("C2SFollowList");
          if (!oops.net.checkErrorCodeOK(args.error_code) || FarmModel.inst.cur_page_follow_list == null) {
            this.listView.initDatas(FarmModel.inst.follow_list || []);
            this.noData.active = FarmModel.inst.follow_list == null || FarmModel.inst.follow_list.length == 0;
            return;
          }
          if (FarmModel.inst.cur_page_follow_list.index == 1) {
            oops.log.logView("initDatas");
            this.listView.initDatas(FarmModel.inst.follow_list || []);
          } else {
            oops.log.logView("appendDatas");
            this.listView.appendDatas(FarmModel.inst.follow_list || []);
          }
          this.noData.active = FarmModel.inst.follow_list == null || FarmModel.inst.follow_list.length == 0;
        };
        _proto.C2SVistUserInfo = function C2SVistUserInfo(evt, args) {
          if (!oops.net.checkErrorCodeOK(args.error_code)) {
            CommonHelper.hideWaiting();
            return;
          }
          this.onClickExit();
        };
        _proto.C2SUserFollowBatch = function C2SUserFollowBatch(evt, args) {
          if (!this.is_req) {
            FarmModel.inst.reqFarmRank(1);
            this.is_req = true;
          }
        };
        _proto.onClickRefresh = function onClickRefresh() {
          if (!this.is_req) {
            FarmModel.inst.reqFarmRank(1, true);
            this.is_req = true;
            this.is_click_refresh = true;
          }
        };
        _proto.onClickToggle = function onClickToggle(toggle, customData) {
          var index = this.toggleGroup.toggleItems.indexOf(toggle);
          if (index == this.tabIndex) {
            return;
          }
          this.tabIndex = index;
          this.FollowNode.active = index == 1;
          this.CommunityNode.active = index == 0;
          if (this.tabIndex == 0) {
            //发送批量取关协议
            FarmModel.inst.reqUserFollowBatch(0);
            if (!this.is_req) {
              FarmModel.inst.reqFarmRank(1);
              this.is_req = true;
            }
          } else {
            if (!this.is_req_follow) {
              FarmModel.inst.reqFollowList();
              this.is_req_follow = true;
            }
          }
        }

        /** 任务跳转等：侧栏未展开时自动滑出排行榜 */;
        _proto.tryOpenPanel = function tryOpenPanel(is_guide) {
          var _this$panelRoot;
          if (is_guide === void 0) {
            is_guide = false;
          }
          if ((_this$panelRoot = this.panelRoot) != null && _this$panelRoot.active || this.isTweening) {
            return;
          }
          this.onClickOut(is_guide);
        }

        /** 侧栏展开；prefab 按钮会传入 Event，仅 tryOpenPanel(true) 时为引导模式 */;
        _proto.onClickOut = function onClickOut(arg) {
          var _oops$ui$getUI,
            _this2 = this;
          (_oops$ui$getUI = oops.ui.getUI(UIDef.Farm)) == null || _oops$ui$getUI.resetDragState();
          var is_guide = arg === true;
          if (this.isTweening || !this.ensurePanelLayout()) {
            return;
          }
          Tween.stopAllByTarget(this.panelRoot);
          this.isTweening = false;
          if (!this.panelRoot.active) {
            this.panelRoot.setPosition(this.getPanelHiddenPos());
          }
          this.block.active = true;
          this.isTweening = true;
          this.outBtn.active = false;
          this.exitBtn.active = true;
          this.panelRoot.active = true;
          this.maskNode.active = true;
          tween(this.panelRoot).to(0.2, {
            position: this.getPanelShownPos()
          }, {
            onComplete: function onComplete() {
              _this2.isTweening = false;
              _this2.block.active = false;
            }
          }).start();
          if (is_guide) {
            this.item.active = true;
            return;
          }
          this.FollowNode.active = this.tabIndex == 1;
          this.CommunityNode.active = this.tabIndex == 0;
          if (this.tabIndex == 0) {
            FarmModel.inst.reqFarmRank(1);
            this.is_req = true;
          } else {
            FarmModel.inst.reqFollowList();
            this.is_req_follow = true;
          }
        };
        _proto.onClickExit = function onClickExit() {
          var _this3 = this;
          if (this.isTweening || !this.ensurePanelLayout()) {
            return;
          }
          //判断如果是在关注列表页，发送批量取关协议
          if (this.tabIndex == 1) {
            FarmModel.inst.reqUserFollowBatch(0);
          }
          Tween.stopAllByTarget(this.panelRoot);
          this.block.active = true;
          this.isTweening = true;
          tween(this.panelRoot).to(0.2, {
            position: this.getPanelHiddenPos()
          }, {
            onComplete: function onComplete() {
              _this3.outBtn.active = true;
              _this3.exitBtn.active = false;
              _this3.panelRoot.active = false;
              _this3.isTweening = false;
              _this3.block.active = false;
              _this3.maskNode.active = false;
            }
          }).start();
        };
        return FarmRankView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "panelRoot", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "toggleGroup", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "scrollView", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "listView", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "noData", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "content", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "item", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "outBtn", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "exitBtn", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "block", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "maskNode", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "CommunityNode", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "FollowNode", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmSeedShopItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ScrollViewItem.ts', './index7.ts', './FormatUtil.ts', './StringUtil.ts', './Oops.ts', './Constant.ts', './UIDef.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Sprite, Node, ScrollViewItem, FormatUtil, StringUtil, oops, Constant, UIDef;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Sprite = module.Sprite;
      Node = module.Node;
    }, function (module) {
      ScrollViewItem = module.ScrollViewItem;
    }, null, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      UIDef = module.UIDef;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "77c8cCe0ThHCqSaxmKoW7IY", "FarmSeedShopItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmSeedShopItem = exports('FarmSeedShopItem', (_dec = ccclass('FarmSeedShopItem'), _dec2 = property(Label), _dec3 = property(Sprite), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Sprite), _dec7 = property(Node), _dec8 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_ScrollViewItem) {
        _inheritsLoose(FarmSeedShopItem, _ScrollViewItem);
        function FarmSeedShopItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ScrollViewItem.call.apply(_ScrollViewItem, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "nameLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "iconSprite", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "priceLabel", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "incomeLabel", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "landSprite", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "landNode", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "iconLuckNode", _descriptor7, _assertThisInitialized(_this));
          _this.index = 0;
          _this.data = void 0;
          return _this;
        }
        var _proto = FarmSeedShopItem.prototype;
        _proto.onUpdateData = function onUpdateData(index, data) {
          this.index = index;
          this.data = data;
          this.landNode.active = true;
          this.nameLabel.string = oops.language.getFormat("farm_prop_" + data.id);
          this.priceLabel.string = FormatUtil.convertGold(data.price);
          this.incomeLabel.string = FormatUtil.convertGold(data.fruit_count * data.fruit_value, false, false, true);
          // oops.log.logView("data: " + JSON.stringify(data))
          if (data.prop_type == 1) {
            this.iconLuckNode.active = false;
            this.incomeLabel.string = FormatUtil.convertGold(data.fruit_count * data.fruit_value, false, false, true);
          } else if (data.prop_type == 2) {
            this.iconLuckNode.active = true;
            this.incomeLabel.string = oops.config.game.currency + "0-" + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(data.price * 200));
          }
          oops.res.loadSpriteFrame(this.iconSprite, "texture/farmSeed", "farm_seed_" + data.id, Constant.bundle_type.Farm);
          oops.res.loadSpriteFrame(this.landSprite, "texture/farmLand", "farm_sellland" + data.need_land, Constant.bundle_type.Farm);
        };
        _proto.onClickBuy = function onClickBuy() {
          oops.ui.showUI(UIDef.BuySeed, this.data);
        };
        return FarmSeedShopItem;
      }(ScrollViewItem), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "nameLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "iconSprite", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "priceLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "incomeLabel", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "landSprite", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "landNode", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "iconLuckNode", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmSeedShopView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './SimpleListView.ts', './FarmSeedShopItem.ts', './Oops.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, SimpleListView, FarmSeedShopItem, oops, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
    }, null, function (module) {
      SimpleListView = module.SimpleListView;
    }, function (module) {
      FarmSeedShopItem = module.FarmSeedShopItem;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "dd91eh/qk1EMqgtvkHiOs/s", "FarmSeedShopView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmSeedShopView = exports('FarmSeedShopView', (_dec = ccclass('FarmSeedShopView'), _dec2 = property(Node), _dec3 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmSeedShopView, _BasePanel);
        function FarmSeedShopView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "content", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "item", _descriptor2, _assertThisInitialized(_this));
          _this.seedListView = void 0;
          return _this;
        }
        var _proto = FarmSeedShopView.prototype;
        _proto.onShow = function onShow(args) {
          this.seedListView = new SimpleListView();
          this.seedListView.init(this.content, this.item, this.onItemUpdateData.bind(this));
          var seed_config = oops.config.seed_config.config;
          //筛选一下seed_config，只保留can_buy为1的种子
          seed_config = seed_config.filter(function (item) {
            return item.can_buy == 1;
          });
          // oops.log.logView("seed_config: " + seed_config)
          this.seedListView.updateListData(seed_config);
        };
        _proto.onInitEvent = function onInitEvent() {};
        _proto.onItemUpdateData = function onItemUpdateData(index, data, item) {
          var itemComp = item.getComponent(FarmSeedShopItem);
          itemComp.onUpdateData(index, data);
        };
        return FarmSeedShopView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "content", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "item", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmSellAllLandPanel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './ButtonEffect.ts', './FarmModel.ts', './Oops.ts', './CommonHelper.ts', './FormatUtil.ts', './EventMessage.ts', './UIDef.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, Button, ButtonEffect, FarmModel, oops, CommonHelper, FormatUtil, NetEvt, UIDef, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      Button = module.Button;
    }, null, function (module) {
      ButtonEffect = module.default;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8;
      cclegacy._RF.push({}, "be90ese9bxNaLggQ508CAy1", "FarmSellAllLandPanel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmSellAllLandPanel = exports('FarmSellAllLandPanel', (_dec = ccclass('FarmSellAllLandPanel'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Label), _dec7 = property(Label), _dec8 = property(Node), _dec9 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmSellAllLandPanel, _BasePanel);
        function FarmSellAllLandPanel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "seedNameLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "totalValueLabel", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "totalLandCostLabel", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "capitalProtectValueLabel", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "totalInflateEarnedLabel", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "descriptionLabel", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "sellAllLandButton", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "totalProfitLabelTitle", _descriptor8, _assertThisInitialized(_this));
          _this.isClickSell = false;
          return _this;
        }
        var _proto = FarmSellAllLandPanel.prototype;
        _proto.onShow = function onShow(data) {
          this.sellAllLandButton.active = false;
          FarmModel.inst.reqFarmSellAllLandInfo();
        };
        _proto.onReqFarmSellAllLandInfo = function onReqFarmSellAllLandInfo(NetEvt, data) {
          if (!oops.net.checkErrorCodeOK(data.error_code)) {
            CommonHelper.toast("farm_sell_all_land_info_failed", true);
            this.close();
            return;
          }
          this.totalProfitLabelTitle.string = oops.language.getFormat("farm_asset_sell_total_protection", data.capital_protect_rate * 100);
          this.isClickSell = false;
          this.totalValueLabel.string = FormatUtil.convertGold(Number(data.sell_total_value));
          this.totalLandCostLabel.string = FormatUtil.convertGold(Number(data.total_land_cost));
          this.capitalProtectValueLabel.string = FormatUtil.convertGold(Number(data.capital_protect_value));
          this.totalInflateEarnedLabel.string = FormatUtil.convertGold(Number(data.total_inflate_earned));
          if (this.descriptionLabel != null) {
            var protectPercent = Math.round(data.capital_protect_rate * 100);
            this.descriptionLabel.string = oops.language.getLangByID("farm_asset_sell_desc_1") + "\n" + oops.language.getFormat("farm_asset_sell_desc_2", protectPercent);
          }

          //按钮显示(不可卖时，按钮变灰，不可点击)
          this.sellAllLandButton.getComponent(ButtonEffect).grayscale = data.can_sell == 0 || oops.login.user_info.can_sell_land == 0;
          this.sellAllLandButton.getComponent(Button).interactable = data.can_sell == 1 && oops.login.user_info.can_sell_land == 1;
          this.sellAllLandButton.getComponent(ButtonEffect).disabledEffect = data.can_sell == 0 || oops.login.user_info.can_sell_land == 0;
          //内容显示
          this.sellAllLandButton.active = true;
        };
        _proto.onReqFarmSellAllLand = function onReqFarmSellAllLand(NetEvt, data) {
          var _this2 = this;
          if (oops.net.checkErrorCodeOK(data.error_code)) {
            CommonHelper.toast("farm_sell_all_land_success", true);
            this.close();
          } else {
            CommonHelper.showMessageBoxBtn2(oops.language.getLangByID("farm_sell_all_land_failed_protection_exceeded"), function () {
              _this2.close();
            }, null, null, null, true, oops.language.getLangByID("farm_sell_all_land_failed"));
          }
        };
        _proto.onInitEvent = function onInitEvent() {
          this.on(NetEvt.req_farm_sell_all_land, this.onReqFarmSellAllLand, this);
          this.on(NetEvt.req_farm_sell_all_land_info, this.onReqFarmSellAllLandInfo, this);
        };
        _proto.onClickSellAllLand = function onClickSellAllLand() {
          var _this3 = this;
          if (this.isClickSell) {
            return;
          }
          //二次提示弹窗
          CommonHelper.showMessageBoxBtn2(oops.language.getLangByID("farm_sell_all_land_tips"), function () {
            _this3.isClickSell = true;
            FarmModel.inst.reqFarmSellAllLand();
          }, oops.language.getLangByID("farm_land_shop_sell"), function () {}, null);
        };
        _proto.onClickRule = function onClickRule() {
          oops.ui.showUI(UIDef.FarmRulePanel);
        };
        return FarmSellAllLandPanel;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "seedNameLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "totalValueLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "totalLandCostLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "capitalProtectValueLabel", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "totalInflateEarnedLabel", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "descriptionLabel", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "sellAllLandButton", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "totalProfitLabelTitle", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmShareView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './ScreenshotManager.ts', './UIQRCode.ts', './CaptureScreenComp.ts', './EventMessage.ts', './Oops.ts', './GameUtil.ts', './ShareModel.ts', './CommonHelper.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Sprite, Label, Node, find, v2, ScreenshotManager, UIQRCode, CaptureScreenComp, NetEvt, oops, GameUtil, ShareModel, CommonHelper, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      Label = module.Label;
      Node = module.Node;
      find = module.find;
      v2 = module.v2;
    }, null, function (module) {
      ScreenshotManager = module.ScreenshotManager;
    }, function (module) {
      UIQRCode = module.default;
    }, function (module) {
      CaptureScreenComp = module.CaptureScreenComp;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      GameUtil = module.GameUtil;
    }, function (module) {
      ShareModel = module.ShareModel;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "548ecJAfbVEwKy0XksNI1a9", "FarmShareView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmShareView = exports('FarmShareView', (_dec = ccclass('FarmShareView'), _dec2 = property(UIQRCode), _dec3 = property(Sprite), _dec4 = property(Sprite), _dec5 = property(Label), _dec6 = property(Label), _dec7 = property(CaptureScreenComp), _dec8 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmShareView, _BasePanel);
        function FarmShareView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "qrcode", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bg_icon", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "icon", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "myname", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "code", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "captureNode", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "SaveBtn", _descriptor7, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = FarmShareView.prototype;
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this.on(NetEvt.req_customer_service_config, this.onCustomerServiceConfig, this);
        };
        _proto.onShow = function onShow(args) {
          this.myname.string = oops.login.user_info.nickname;
          this.code.string = oops.language.getLangByID("promotion_share_comp_2") + oops.login.user_info.user_invite_code;
          GameUtil.set_head_img(this.icon, oops.login.user_info.img_url, oops.login.user_info.face_id);
          this.refreshShareQRCode();
          if (!this.getShareUrl()) {
            ShareModel.inst.reqGetCustomerServiceConfig();
          }
        };
        _proto.onCustomerServiceConfig = function onCustomerServiceConfig(_evt, _args) {
          this.refreshShareQRCode();
        };
        _proto.refreshShareQRCode = function refreshShareQRCode() {
          if (this.qrcode != null) {
            this.qrcode.string = this.getShareUrl();
          }
        };
        _proto.getShareUrl = function getShareUrl() {
          var channel_config = ShareModel.inst.getChannelConfig();
          oops.log.logView("channel_config = " + JSON.stringify(channel_config));
          var share_link = channel_config == null ? void 0 : channel_config.share_link;
          if (share_link) {
            var user_invite_code = oops.login.user_info.user_invite_code;
            var channel_id = oops.config.game.channel; //t判断分享渠道(1=俱乐部，2=农场),a邀请码，x俱乐部id
            return share_link + "?t=" + channel_id + "&a=" + user_invite_code;
          } else {
            oops.log.logView("channel_config is null");
            return "";
          }
        };
        _proto.getShareContent = function getShareContent() {
          var channel_config = ShareModel.inst.getChannelConfig();
          oops.log.logView("channel_config = " + JSON.stringify(channel_config));
          var share_content = channel_config == null ? void 0 : channel_config.share_content;
          if (share_content) {
            return share_content;
          } else {
            oops.log.logView("channel_config is null");
            return "";
          }
        };
        _proto.getShareMessage = function getShareMessage() {
          var text = this.getShareContent();
          var url = this.getShareUrl();
          if (text && url) {
            return text + "\n" + url;
          }
          return text || url;
        }

        //保存图片
        ;

        _proto.onClickSavePictrue = function onClickSavePictrue() {
          // this.captureNode.captureScreen()
          var spr_success = find("main/spr_success", this.node);
          var currItem = find("main/Sprite", this.node);
          ScreenshotManager.getInstance().captureCurrentPageToAlbum(currItem, spr_success, this.SaveBtn, v2(0, 50), true);
        }

        //保存链接 
        ;

        _proto.onClickSavelink = function onClickSavelink() {
          var message = this.getShareMessage();
          CommonHelper.copyToClipboard(message);
        }

        //tg
        ;

        _proto.onClickTelegram = function onClickTelegram() {
          var message = this.getShareMessage();
          var shareLink = "tg://msg?text=" + encodeURIComponent(message);
          CommonHelper.copyToClipboard(message);
          CommonHelper.openUrl(shareLink);
        }

        //whatsapp
        ;

        _proto.onClickWhatsApp = function onClickWhatsApp() {
          var message = this.getShareMessage();
          var shareLink = "https://wa.me/?text=" + encodeURIComponent(message);
          CommonHelper.copyToClipboard(message);
          CommonHelper.openUrl(shareLink);
        };
        return FarmShareView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "qrcode", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "bg_icon", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "myname", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "code", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "captureNode", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "SaveBtn", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmStrategyView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, ToggleContainer, Label, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      ToggleContainer = module.ToggleContainer;
      Label = module.Label;
    }, null, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "c8235p34kxFArfWC6hP3zg3", "FarmStrategyView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmStrategyView = exports('FarmStrategyView', (_dec = ccclass('FarmStrategyView'), _dec2 = property(Node), _dec3 = property(ToggleContainer), _dec4 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmStrategyView, _BasePanel);
        function FarmStrategyView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "itemNodeList", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "toggleGroup", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tgLabel", _descriptor3, _assertThisInitialized(_this));
          _this.curIndex = 0;
          return _this;
        }
        var _proto = FarmStrategyView.prototype;
        _proto.onToggleChanged = function onToggleChanged(toggle, customData) {
          var index = this.toggleGroup.toggleItems.indexOf(toggle);
          if (index === this.curIndex) return;
          this.itemNodeList[this.curIndex].active = false;
          this.itemNodeList[index].active = true;
          this.curIndex = index;
        };
        return FarmStrategyView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "itemNodeList", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "toggleGroup", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "tgLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmTaskListItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ScrollViewItem.ts', './index7.ts', './ShareModel.ts', './index9.ts', './Oops.ts', './Constant.ts', './NavigatePage.ts', './UIDef.ts', './NativeHelper.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, Sprite, ProgressBar, ScrollViewItem, ShareModel, oops, Constant, FarmTaskNavigatePage, UIDef, NativeHelper;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      Sprite = module.Sprite;
      ProgressBar = module.ProgressBar;
    }, function (module) {
      ScrollViewItem = module.ScrollViewItem;
    }, null, function (module) {
      ShareModel = module.ShareModel;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      FarmTaskNavigatePage = module.FarmTaskNavigatePage;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      NativeHelper = module.NativeHelper;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12;
      cclegacy._RF.push({}, "dc436mbi2pBq6M9jxS3hcCo", "FarmTaskListItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /**
       * 农场推广任务列表单项（FarmTaskPanel ListView 子项）。
       *
       * - 数据：ShareModel.farmTaskOnceList 合并项（status / event_type / count / reward 等）
       * - 展示：updateItemData 刷新文案、进度、奖励图标
       * - 交互：prefab 按钮 customEventData 传入 status → onClickState
       *
       * status：0 未完成 / 1 可领取 / 2 已领取
       * 新增 event_type 须在 onClickState switch 补跳转，见 docs/agent/farm-flows/task-system.md
       */
      var FarmTaskListItem = exports('FarmTaskListItem', (_dec = ccclass('FarmTaskListItem'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Label), _dec7 = property(Node), _dec8 = property(Sprite), _dec9 = property(Label), _dec10 = property(Sprite), _dec11 = property(ProgressBar), _dec12 = property(Sprite), _dec13 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_ScrollViewItem) {
        _inheritsLoose(FarmTaskListItem, _ScrollViewItem);
        function FarmTaskListItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ScrollViewItem.call.apply(_ScrollViewItem, [this].concat(args)) || this;
          // ── Prefab 绑定 ──────────────────────────────────────────────
          _initializerDefineProperty(_this, "content", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "reward", _descriptor2, _assertThisInitialized(_this));
          /** 未完成：「去完成」 */
          _initializerDefineProperty(_this, "noCompleted", _descriptor3, _assertThisInitialized(_this));
          /** 可领取：「领取」 */
          _initializerDefineProperty(_this, "completed", _descriptor4, _assertThisInitialized(_this));
          /** 已领取 */
          _initializerDefineProperty(_this, "received", _descriptor5, _assertThisInitialized(_this));
          /** 三态按钮节点：[0]未完成 [1]可领 [2]已领 */
          _initializerDefineProperty(_this, "receivedNode", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rewardSprite", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "progressLabel", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "icon", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "progressBar", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "kuang", _descriptor11, _assertThisInitialized(_this));
          /** 目标值角标（displayTarget > 1 时显示） */
          _initializerDefineProperty(_this, "targetValue", _descriptor12, _assertThisInitialized(_this));
          // ── 缓存 ─────────────────────────────────────────────────────
          _this.data = void 0;
          return _this;
        }
        var _proto = FarmTaskListItem.prototype;
        // ── ListView 刷新 ────────────────────────────────────────────
        _proto.updateItemData = function updateItemData(index, data) {
          this.data = data;
          var displayTarget = this.getTaskDisplayValue(data);
          var displayCount = this.getTaskDisplayCount(data);
          var titleKey = "farm_task_" + data.event_type;
          this.content.string = oops.language.getFormat(titleKey, displayTarget);
          this.reward.string = 'x' + data.reward_prop_qty;

          // 列表项不会自动触发 Variable.updateLanguage，按状态直接刷新文案
          this.noCompleted.string = oops.language.getLangByID('farm_task_reward_go_complete');
          this.completed.string = oops.language.getLangByID('farm_task_reward_receive');
          this.received.string = oops.language.getLangByID('farm_task_reward_completed');
          this.receivedNode[0].active = data.status == 0;
          this.receivedNode[1].active = data.status == 1;
          this.receivedNode[2].active = data.status == 2;
          if (data.status == 2) {
            oops.res.loadSpriteFrame(this.kuang, 'texture/farmHall', 'T_touxiangkuang5', Constant.bundle_type.Farm);
          } else {
            oops.res.loadSpriteFrame(this.kuang, 'texture/farmHall', 'T_touxiangkuang3', Constant.bundle_type.Farm);
          }
          this.targetValue.string = String(displayTarget);
          this.targetValue.node.active = displayTarget > 1;

          // reward_prop_kind：1 种子 / 2 土地券 / 3 化肥
          if (data.reward_prop_kind == 1) {
            oops.res.loadSpriteFrame(this.rewardSprite, 'texture/farmSeed', 'farm_seed_' + data.reward_prop_id, Constant.bundle_type.Farm);
          } else if (data.reward_prop_kind == 2) {
            oops.res.loadSpriteFrame(this.rewardSprite, 'texture/farmHall', 'img_dikuai2', Constant.bundle_type.Farm);
          } else if (data.reward_prop_kind == 3) {
            oops.res.loadSpriteFrame(this.rewardSprite, 'texture/farmHall', 'img_Fertilizer', Constant.bundle_type.Farm);
          }
          this.progressLabel.string = '(' + displayCount + '/' + displayTarget + ')';
          oops.res.loadSpriteFrame(this.icon, 'texture/farmTask', 'task_icon_' + data.event_type, Constant.bundle_type.Farm);

          // 进度条用原始 count/target（金额类未 /100），与展示文案分离
          var targetForProgress = Number(data.target_value) || Number(data.config_target_value) || 1;
          this.progressBar.progress = Math.min(Number(data.count) / targetForProgress, 1);
        }

        // ── 点击（prefab customEventData = status） ─────────────────
        ;

        _proto.onClickState = function onClickState(_event, customEventData) {
          var _oops$ui$getUI, _oops$ui$getUI2;
          var status = Number(customEventData);
          oops.log.logView('CustomEventData = ' + status + ' event_type: ' + this.data.event_type);
          if (status == 1) {
            ShareModel.inst.reqGetPromotionTaskReward(this.data.task_id);
          } else if (status == 0) {
            switch (this.data.event_type) {
              // 邀请分享 / 邀请充值人数 / 下级累积充值 / 团队累积充值 → 分享面板
              case 'invite_share':
              case 'invite_recharge_count':
              case 'invite_recharge_amount':
              case 'team_recharge_amount':
                oops.ui.showUI(UIDef.FarmShare);
                break;
              case 'steal':
                (_oops$ui$getUI = oops.ui.getUI(UIDef.Farm)) == null || _oops$ui$getUI.tryOpenRankPanel();
                break;
              case 'team_login_count':
                (_oops$ui$getUI2 = oops.ui.getUI(UIDef.Farm)) == null || _oops$ui$getUI2.tryOpenInvitePanel();
                break;
              case 'bind_phone':
                this.navigateToTaskPage(FarmTaskNavigatePage.bind_phone);
                break;
              case 'bind_bank':
                this.navigateToTaskPage(FarmTaskNavigatePage.bind_bank);
                break;
              case 'set_avatar':
                this.navigateToTaskPage(FarmTaskNavigatePage.set_avatar);
                break;
              case 'follow_anchor':
                this.navigateToTaskPage(FarmTaskNavigatePage.follow_anchor);
                break;
              case 'join_club':
                this.navigateToTaskPage(FarmTaskNavigatePage.join_club);
                break;
              case 'recharge_self_amount':
                this.navigateToTaskPage(FarmTaskNavigatePage.recharge_self_amount);
                break;
            }
            oops.ui.hideUI(UIDef.FarmTask);
          }
        }

        // ── 展示换算 ─────────────────────────────────────────────────

        /** event_type 含 recharge 且非 _count 人数计数 → 金额类，显示 /100 */;
        _proto.isRechargeAmountEvent = function isRechargeAmountEvent(eventType) {
          return !!(eventType != null && eventType.includes('recharge')) && !(eventType != null && eventType.includes('_count'));
        }

        /** 任务目标展示值（recharge 金额类配置为分） */;
        _proto.getTaskDisplayValue = function getTaskDisplayValue(data) {
          var _data$config_target_v;
          var raw = Number((_data$config_target_v = data.config_target_value) != null ? _data$config_target_v : data.target_value);
          if (this.isRechargeAmountEvent(data.event_type)) {
            return raw / 100;
          }
          return Number(data.target_value) || raw;
        }

        /** 任务当前进度展示值（recharge 金额类 count 为分） */;
        _proto.getTaskDisplayCount = function getTaskDisplayCount(data) {
          var raw = Number(data.count) || 0;
          if (this.isRechargeAmountEvent(data.event_type)) {
            return raw / 100;
          }
          return raw;
        }

        // ── Native 跳转 ──────────────────────────────────────────────
        ;

        _proto.navigateToTaskPage = function navigateToTaskPage(pageType) {
          if (!NativeHelper.isApk()) {
            oops.log.logView("navigateToPage skipped (not in app webview): " + pageType);
            return;
          }
          NativeHelper.navigateToPage(pageType);
        };
        return FarmTaskListItem;
      }(ScrollViewItem), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "content", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "reward", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "noCompleted", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "completed", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "received", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "receivedNode", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "rewardSprite", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "progressLabel", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "progressBar", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "kuang", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "targetValue", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmTaskPanel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './FarmTaskListItem.ts', './ListView.ts', './ShareModel.ts', './EventMessage.ts', './Oops.ts', './UIDef.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, FarmTaskListItem, ListView, ShareModel, NetEvt, oops, UIDef, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
    }, null, function (module) {
      FarmTaskListItem = module.FarmTaskListItem;
    }, function (module) {
      ListView = module.ListView;
    }, function (module) {
      ShareModel = module.ShareModel;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "99423DElvFOCalmXEdvr5kn", "FarmTaskPanel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FarmTaskPanel = exports('FarmTaskPanel', (_dec = ccclass('FarmTaskPanel'), _dec2 = property(ListView), _dec3 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmTaskPanel, _BasePanel);
        function FarmTaskPanel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "listView", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "noData", _descriptor2, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = FarmTaskPanel.prototype;
        _proto.onShow = function onShow(args) {
          this.listView.setUpdateDataFun(this.onUpdateItemData.bind(this));
          ShareModel.inst.reqGetTaskRecord();
        };
        _proto.refreshTaskList = function refreshTaskList() {
          if (!this.canUpdateList()) return;
          var list = ShareModel.inst.farmTaskOnceList || [];
          this.listView.initDatas(list);
          this.noData.active = list.length == 0;
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this.on(NetEvt.push_task_promotion, this.reqTaskPromotion, this);
          this.on(NetEvt.req_get_promotion_task_reward, this.reqGetPromotionTaskReward, this);
        };
        _proto.canUpdateList = function canUpdateList() {
          return this.node != null && this.node.isValid && this.listView != null;
        };
        _proto.reqTaskPromotion = function reqTaskPromotion(evt, args) {
          this.refreshTaskList();
        };
        _proto.reqGetPromotionTaskReward = function reqGetPromotionTaskReward(evt, args) {
          if (!this.canUpdateList()) return;
          oops.ui.showUI(UIDef.Reward, args);
          //刷新列表
          this.refreshTaskList();
          //请求背包数据
          oops.bag.reqBagpackData();
        };
        _proto.onUpdateItemData = function onUpdateItemData(idx, data, item) {
          var itemComp = item.getComponent(FarmTaskListItem);
          if (itemComp) {
            itemComp.updateItemData(idx, data);
          }
        };
        return FarmTaskPanel;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "listView", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "noData", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './env', './TopCurrency.ts', './index7.ts', './FarmFertilizer.ts', './FarmLand.ts', './FarmLandLayout.ts', './FarmPickupUtil.ts', './FarmMapScroll.ts', './FarmViewActions.ts', './FarmViewDrag.ts', './FarmViewNetwork.ts', './FarmViewSideUI.ts', './PlantCDTips.ts', './PlantTipsComp.ts', './SeedNode.ts', './Oops.ts', './Constant.ts', './UIDef.ts', './FarmModel.ts', './FormatUtil.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Label, Sprite, Mask, Toggle, v3, DEBUG, TopCurrency, FarmFertilizer, FarmLand, applyFarmlandPositions, collectFarmlandsFromParent, FARM_LAND_SLOT_COUNT, canPickupMatureLand, FarmMapScroll, FarmViewActions, FarmViewDrag, FarmViewNetwork, FarmViewSideUI, PlantCDTips, PlantTipsComp, SeedNode, oops, Constant, UIDef, FarmModel, FormatUtil, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Label = module.Label;
      Sprite = module.Sprite;
      Mask = module.Mask;
      Toggle = module.Toggle;
      v3 = module.v3;
    }, function (module) {
      DEBUG = module.DEBUG;
    }, function (module) {
      TopCurrency = module.TopCurrency;
    }, null, function (module) {
      FarmFertilizer = module.FarmFertilizer;
    }, function (module) {
      FarmLand = module.FarmLand;
    }, function (module) {
      applyFarmlandPositions = module.applyFarmlandPositions;
      collectFarmlandsFromParent = module.collectFarmlandsFromParent;
      FARM_LAND_SLOT_COUNT = module.FARM_LAND_SLOT_COUNT;
    }, function (module) {
      canPickupMatureLand = module.canPickupMatureLand;
    }, function (module) {
      FarmMapScroll = module.FarmMapScroll;
    }, function (module) {
      FarmViewActions = module.FarmViewActions;
    }, function (module) {
      FarmViewDrag = module.FarmViewDrag;
    }, function (module) {
      FarmViewNetwork = module.FarmViewNetwork;
    }, function (module) {
      FarmViewSideUI = module.FarmViewSideUI;
    }, function (module) {
      PlantCDTips = module.PlantCDTips;
    }, function (module) {
      PlantTipsComp = module.PlantTipsComp;
    }, function (module) {
      SeedNode = module.SeedNode;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _dec16, _dec17, _dec18, _dec19, _dec20, _dec21, _dec22, _dec23, _dec24, _dec25, _dec26, _dec27, _dec28, _dec29, _dec30, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15, _descriptor16, _descriptor17, _descriptor18, _descriptor19, _descriptor20, _descriptor21, _descriptor22, _descriptor23, _descriptor24, _descriptor25, _descriptor26, _descriptor27, _descriptor28, _descriptor29;
      cclegacy._RF.push({}, "72106+6BApH0IZETQstU4Sl", "FarmView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /**
       * 农场主面板（prefab 唯一 @ccclass）。
       *
       * 职责分区：
       * - 本文件：土地点击、农场切换、一键收割、Bridge 宿主
       * - FarmViewNetwork：网络/生命周期回调
       * - FarmViewSideUI：延迟侧栏（广播/邀请/排行榜）
       * - FarmViewActions：按钮/Toggle（prefab 仍绑定本类 onClick*）
       * - FarmViewDrag：种子+镰刀拖拽、resetDragState
       *
       * 生命周期：onCreated 构造 Bridge → onInitEvent 注册事件 → onShow 初始化表现
       */
      var FarmView = exports('FarmView', (_dec = ccclass('FarmView'), _dec2 = property(Node), _dec3 = property(Node), _dec4 = property({
        type: [FarmLand]
      }), _dec5 = property({
        type: Node
      }), _dec6 = property({
        type: Label
      }), _dec7 = property(Node), _dec8 = property(Node), _dec9 = property({
        type: PlantTipsComp
      }), _dec10 = property(Node), _dec11 = property(Node), _dec12 = property(Sprite), _dec13 = property(PlantCDTips), _dec14 = property(Node), _dec15 = property(Node), _dec16 = property(Sprite), _dec17 = property(Node), _dec18 = property(Label), _dec19 = property(SeedNode), _dec20 = property(Node), _dec21 = property(Node), _dec22 = property(Node), _dec23 = property(Node), _dec24 = property(Node), _dec25 = property(Node), _dec26 = property(Node), _dec27 = property(TopCurrency), _dec28 = property(Mask), _dec29 = property(Toggle), _dec30 = property(Toggle), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(FarmView, _BasePanel);
        function FarmView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          /* ================================================================
           * prefab 绑定（@property）
           * ================================================================ */
          /** 农场地图根节点（缩放/拖拽的容器） */
          _initializerDefineProperty(_this, "landRoot", _descriptor, _assertThisInitialized(_this));
          /** 土地节点父容器 */
          _initializerDefineProperty(_this, "landParent", _descriptor2, _assertThisInitialized(_this));
          /** 当前场景中所有土地组件列表 */
          _initializerDefineProperty(_this, "lands", _descriptor3, _assertThisInitialized(_this));
          /** 开垦/升级提示节点（未开垦土地入口区域） */
          _initializerDefineProperty(_this, "openNode", _descriptor4, _assertThisInitialized(_this));
          /** 开垦/升级消耗显示文本 */
          _initializerDefineProperty(_this, "openCostLbl", _descriptor5, _assertThisInitialized(_this));
          /** 选中高亮（点击土地时的选中框） */
          _initializerDefineProperty(_this, "selectNode", _descriptor6, _assertThisInitialized(_this));
          /** 全地图特效层（GetShell、SeedlingAnimItem 等） */
          _initializerDefineProperty(_this, "aniNode", _descriptor7, _assertThisInitialized(_this));
          /** 土地提示（倒计时/成熟提示） */
          _initializerDefineProperty(_this, "plantTips", _descriptor8, _assertThisInitialized(_this));
          /** 收割镰刀图标（跟随手指移动） */
          _initializerDefineProperty(_this, "pickUpIcon", _descriptor9, _assertThisInitialized(_this));
          /** 收割操作 UI（显示镰刀/可收割状态） */
          _initializerDefineProperty(_this, "pickUpUI", _descriptor10, _assertThisInitialized(_this));
          /** 收割镰刀 Sprite（用于拖拽收割交互） */
          _initializerDefineProperty(_this, "pickUpSpr", _descriptor11, _assertThisInitialized(_this));
          /** 成熟倒计时提示组件 */
          _initializerDefineProperty(_this, "plantCDTips", _descriptor12, _assertThisInitialized(_this));
          /** 金币飞动结束位置 */
          _initializerDefineProperty(_this, "goldPos", _descriptor13, _assertThisInitialized(_this));
          /** 拖拽种子时的起始位置/挂点 */
          _initializerDefineProperty(_this, "seedPos", _descriptor14, _assertThisInitialized(_this));
          /** 拖拽中的种子图标 Sprite */
          _initializerDefineProperty(_this, "seedIcon", _descriptor15, _assertThisInitialized(_this));
          /** 一键获取按钮（自己农场=收割；他人农场=偷取） */
          _initializerDefineProperty(_this, "oneKeyGetBtn", _descriptor16, _assertThisInitialized(_this));
          /** 一键偷取剩余次数（steal_count 节点上的 Label） */
          _initializerDefineProperty(_this, "stealCountLbl", _descriptor17, _assertThisInitialized(_this));
          /** 底部种子栏 */
          _initializerDefineProperty(_this, "seedNode", _descriptor18, _assertThisInitialized(_this));
          /** 土地商店/卖地入口按钮 */
          _initializerDefineProperty(_this, "landShopBtn", _descriptor19, _assertThisInitialized(_this));
          /** 施肥按钮 */
          _initializerDefineProperty(_this, "fertilizerBtn", _descriptor20, _assertThisInitialized(_this));
          /** 回到自己农场按钮（拜访他人时显示） */
          _initializerDefineProperty(_this, "homeBtn", _descriptor21, _assertThisInitialized(_this));
          /** 按钮组 1（仅自己农场显示） */
          _initializerDefineProperty(_this, "btnList1", _descriptor22, _assertThisInitialized(_this));
          /** 按钮组 2（仅自己农场显示） */
          _initializerDefineProperty(_this, "btnList2", _descriptor23, _assertThisInitialized(_this));
          /** 按钮组 3（仅自己农场显示） */
          _initializerDefineProperty(_this, "btnList3", _descriptor24, _assertThisInitialized(_this));
          /** 被拜访玩家信息面板（仅他人农场显示） */
          _initializerDefineProperty(_this, "playerInfo", _descriptor25, _assertThisInitialized(_this));
          /** 顶部货币/等级信息栏 */
          _initializerDefineProperty(_this, "topCurrency", _descriptor26, _assertThisInitialized(_this));
          /** 地图滚动遮罩（限制显示区域） */
          _initializerDefineProperty(_this, "scrollMask", _descriptor27, _assertThisInitialized(_this));
          /** 声音开关 Toggle */
          _initializerDefineProperty(_this, "soundToggle", _descriptor28, _assertThisInitialized(_this));
          /** 语言开关 Toggle */
          _initializerDefineProperty(_this, "languageToggle", _descriptor29, _assertThisInitialized(_this));
          /* ================================================================
           * 运行时状态（部分字段由 Bridge 读写，勿随意改可见性）
           * ================================================================ */
          _this.landTypeToSeedList = new Map();
          /** 土地等级 -> (seedId -> true)，播种拖拽校验用 */
          _this.landTypeToSeedDic = null;
          /** 收割/偷取请求去重（Network / Drag / 点击收割共用） */
          _this.req_pick_up_map = new Map();
          /** 播种请求去重（Network / Drag 共用） */
          _this.req_seed_map = new Map();
          /** 一键收割/偷取请求进行中，期间禁止播种避免回包乱序 */
          _this.is_pick_all_pending = false;
          /** 土地升级请求锁（Network / Actions 读写） */
          _this.is_req_upgrad_land = false;
          /** 弹出种子栏时选中的土地（Network / Drag 读写） */
          _this.last_selected_land = null;
          /* ================================================================
           * Bridge 模块（onCreated 构造，见下方生命周期）
           * ================================================================ */
          _this._sideUI = void 0;
          _this._actions = void 0;
          _this._drag = void 0;
          _this._network = void 0;
          /** initLandConfig 注册 30 块地共用，避免 forEach 内 bind(this) 重复创建 60 个函数 */
          _this._boundOnClickLand = function (land) {
            return _this.onClickLand(land);
          };
          _this._boundOnPickUpCallBack = function (land) {
            return _this.onPickUpCallBack(land);
          };
          return _this;
        }
        var _proto = FarmView.prototype;
        /* ================================================================
         * 生命周期
         * ================================================================ */
        /** 构造 Bridge；须在 onInitEvent / onShow 之前完成 */
        _proto.onCreated = function onCreated(_args) {
          this._sideUI = new FarmViewSideUI(this);
          this._actions = new FarmViewActions(this);
          this._drag = new FarmViewDrag(this);
          this._network = new FarmViewNetwork(this);
        }

        /** 注册 BasePanel 语言事件 + Network 监听 */;
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this._network.register();
        };
        _proto.onShow = function onShow(args) {
          this.initSoundAndLanguage();
          this.initLandConfig();
          //须在宿主 initLandConfig() 之后调用 
          this._drag.initOnShow();
          this.initOneKeyGetBtnConfig();
          this.enterMyFarm();
          this.checkGuide();
        };
        _proto.onDispose = function onDispose() {
          var _this$_drag, _this$_sideUI;
          (_this$_drag = this._drag) == null || _this$_drag.dispose();
          (_this$_sideUI = this._sideUI) == null || _this$_sideUI.dispose();
          _BasePanel.prototype.onDispose.call(this);
          oops.res.releaseSpriteFrameCache(Constant.bundle_type.Farm);
        }

        /* ================================================================
         * Bridge 宿主方法（供 Network / SideUI / Actions / Drag 调用）
         * ================================================================ */;
        _proto.isOneKeyGetBlocked = function isOneKeyGetBlocked() {
          return this.req_pick_up_map.size > 0 || this.is_pick_all_pending;
        };
        _proto.beginOneKeyGetPending = function beginOneKeyGetPending() {
          this.is_pick_all_pending = true;
        };
        _proto.isPickAllPending = function isPickAllPending() {
          return this.is_pick_all_pending;
        };
        _proto.onRecharge = function onRecharge() {
          this._actions.onClickRecharge();
        };
        _proto.getLandTypeToSeedList = function getLandTypeToSeedList() {
          return this.landTypeToSeedList;
        };
        _proto.getLandTypeToSeedDic = function getLandTypeToSeedDic() {
          return this.landTypeToSeedDic;
        }

        /** Network / 前后台 / 重连时清理拖拽 UI */;
        _proto.resetDragState = function resetDragState() {
          this._drag.resetDragState();
        }

        /* ================================================================
         * 首屏初始化
         * ================================================================ */;
        _proto.initSoundAndLanguage = function initSoundAndLanguage() {
          if (this.languageToggle) {
            {
              this.languageToggle.isChecked = oops.language.current == "en";
            }
            this.languageToggle.node.active = DEBUG;
          }
          if (this.soundToggle) {
            this.soundToggle.isChecked = oops.audio.switchMusic;
          }

          //农场背景音乐
          oops.audio.playerMusicLoop("audios/BGM1", Constant.bundle_type.Farm);
        };
        _proto.checkGuide = function checkGuide() {
          if (oops.login.isGuideStep(1)) {
            if (!oops.ui.isShowing(UIDef.FarmGuide)) {
              oops.ui.showUI(UIDef.FarmGuide);
            }
          } else {
            this.scheduleFarmExtraUI();
          }
        }

        /* ================================================================
         * 侧栏 UI 委托（→ FarmViewSideUI）
         * ================================================================ */

        /** 任务跳转等：农场团队邀请面板未展开时自动打开 */;
        _proto.tryOpenInvitePanel = function tryOpenInvitePanel() {
          this._sideUI.tryOpenInvitePanel();
        }

        /** 任务跳转等：排行榜侧栏未展开时自动打开 */;
        _proto.tryOpenRankPanel = function tryOpenRankPanel() {
          this._sideUI.tryOpenRankPanel();
        }

        /** 首帧渲染完成后延迟加载广播/排行榜，避免阻塞农场首屏 */;
        _proto.scheduleFarmExtraUI = function scheduleFarmExtraUI() {
          this._sideUI.scheduleFarmExtraUI();
        }

        /** 任务跳转等需立即展示侧栏/广播时调用 */;
        _proto.ensureFarmExtraUI = function ensureFarmExtraUI(onReady) {
          this._sideUI.ensureFarmExtraUI(onReady);
        }

        /* ================================================================
         * 农场切换与 UI 显隐（is_my_farm 分支核心）
         * ================================================================ */;
        _proto.enterMyFarm = function enterMyFarm() {
          var _this$topCurrency;
          // 本地先同步当前农场归属，避免等待 push_farm_info 回包期间读到旧值
          FarmModel.inst.cur_uid = oops.login.user_info.uid;
          FarmModel.inst.is_my_farm = true;
          FarmModel.inst.setStealLeftQuota(null);
          this.plantTips.hideTips();
          (_this$topCurrency = this.topCurrency) == null || _this$topCurrency.refreshMyInfo();
          this._sideUI.retryInviteSelfHead();
          this.updateOpenNode(FarmModel.inst.my_lands);
          this.updateLandInfo(FarmModel.inst.my_lands);
          this.updatePlantCountDown();
          this.updateFarmUI();
          this.updateOneKeyGetBtn();
        }

        //进入其他人的农场（Network push_farm_info 触发）
        ;

        _proto.enterOtherFarm = function enterOtherFarm(data) {
          var _this$topCurrency2;
          // 本地先同步当前农场归属，避免等待 push_farm_info 回包期间读到旧值
          FarmModel.inst.cur_uid = data.uid;
          FarmModel.inst.is_my_farm = false;
          this.plantTips.hideTips();
          this.openNode.active = false;
          (_this$topCurrency2 = this.topCurrency) == null || _this$topCurrency2.showPlayerInfo(FarmModel.inst.visit_bio);
          this.updateLandInfo(data.land);
          this.updatePlantCountDown();
          this.updateFarmUI();
          this.updateOneKeyGetBtn();
        }

        /** 自己/他人农场 UI 显隐；拜访他人时同步侧栏邀请入口 */;
        _proto.updateFarmUI = function updateFarmUI() {
          var _this$seedNode;
          // 切换农场时收起跟随手指的拖拽图标（侧栏/排行在 FarmView 外，多指打断可能收不到）
          this.resetDragState();
          this.homeBtn.active = !FarmModel.inst.is_my_farm;
          this.btnList1.active = FarmModel.inst.is_my_farm;
          this.btnList2.active = FarmModel.inst.is_my_farm;
          this.btnList3.active = FarmModel.inst.is_my_farm;
          this.landShopBtn.active = FarmModel.inst.is_my_farm && oops.login.user_info.can_sell_land;
          this.playerInfo.active = !FarmModel.inst.is_my_farm;
          (_this$seedNode = this.seedNode) == null || _this$seedNode.hide();
          this.selectNode.active = false;
          this.pickUpUI.active = false;
          this._sideUI.updateExtraSidePanels();
        }

        //当前土地开坑的信息
        ;

        _proto.updateOpenNode = function updateOpenNode(land_infos) {
          var cur_open_id = FarmModel.inst.getOpenLandId(land_infos);
          if (cur_open_id <= 0) {
            this.openNode.active = false;
          } else {
            this.openNode.active = true;
            var land = this.lands[cur_open_id - 1];
            var landPos = land.node.position;
            var pos = v3(landPos.x, landPos.y, landPos.z);
            pos.y += 120;
            this.openNode.position = pos;
            var land_open_cfg = oops.config.getLandOpenCfg(cur_open_id);
            if (land_open_cfg != null) {
              //加上货币符号
              this.openCostLbl.string = "" + oops.config.game.currency + FormatUtil.convertGold(land_open_cfg.reclamation_score) + " Open";
            } else {
              oops.log.logView("land open id not exist " + cur_open_id);
            }
          }
        }

        //未成熟作物时间少于1小时的需要显示闹钟
        ;

        _proto.updatePlantCountDown = function updatePlantCountDown() {
          if (FarmModel.inst.is_my_farm) {
            var min_land;
            var min_left_t;
            var server_time = oops.timer.getServerTime();
            for (var i = 0; i < this.lands.length; i++) {
              var land = this.lands[i];
              var land_info = land.land_info;
              if (land_info == null) {
                console.error("land_info is null");
              }
              if (land_info.state == Constant.land_state.gowup) {
                var left_t = land_info.end_time - server_time;
                if (left_t > 0) {
                  if (min_left_t == null) {
                    min_left_t = left_t;
                    min_land = land;
                  } else if (min_left_t > left_t) {
                    min_left_t = left_t;
                    min_land = land;
                  }
                }
              }
            }
            if (min_land != null && min_left_t <= 3600) {
              this.plantCDTips.updateLandInfo(min_land);
            } else {
              this.plantCDTips.hideTips();
            }
          } else {
            this.plantCDTips.hideTips();
          }
        }

        /* ================================================================
         * 土地逻辑（点击、同步、选中框；拖拽在 FarmViewDrag）
         * ================================================================ */;
        _proto.initLandConfig = function initLandConfig() {
          var _this2 = this;
          //生成土地类型到种子列表的映射
          this.generateLandTypeToSeedList();
          //应用土地位置
          if (this.landParent != null && this.landParent.isValid) {
            applyFarmlandPositions(this.landParent);
            var collected = collectFarmlandsFromParent(this.landParent);
            if (collected.length > 0) {
              this.lands = collected;
            }
          }
          if (this.lands.length !== FARM_LAND_SLOT_COUNT) {
            console.warn("FarmView: lands count " + this.lands.length + ", expected " + FARM_LAND_SLOT_COUNT);
          }
          this.lands.forEach(function (land) {
            land.initLand(_this2._boundOnClickLand, _this2._boundOnPickUpCallBack, _this2.aniNode);
          });
          var land_map = new Map();
          for (var i = 0; i < this.lands.length; i++) {
            if (land_map.get(this.lands[i])) {
              console.error("sanme land " + i + ", " + land_map.get(this.lands[i]));
              break;
            } else {
              land_map.set(this.lands[i], i);
            }
          }
        }

        /** push_farm_seed_visibility 后刷新种子可见性与卖地按钮 */;
        _proto.refreshSeedVisibilityAfterPush = function refreshSeedVisibilityAfterPush() {
          var _this$seedNode2;
          this.generateLandTypeToSeedList();
          (_this$seedNode2 = this.seedNode) == null || _this$seedNode2.onVisibilityConfigChanged(this.landTypeToSeedList);
          this.landShopBtn.active = FarmModel.inst.is_my_farm && oops.login.user_info.can_sell_land;
        }

        /**
         * WS 重连：清理断线期间可能残留的请求锁（回包丢失时不会自动 unlock）。
         */;
        _proto.clearReconnectLocks = function clearReconnectLocks() {
          this.req_seed_map.clear();
          this.req_pick_up_map.clear();
          this.clearPickAllPending();
        }

        /** 自己农场重连后刷新种子列表（login 已更新 user_info，需重建可见种子配置） */;
        _proto.refreshSeedPanelAfterReconnect = function refreshSeedPanelAfterReconnect() {
          var _this$seedNode3;
          this.refreshSeedVisibilityAfterPush();
          if (this.last_selected_land == null) {
            return;
          }
          var land_info = this.getSyncLandInfo(this.last_selected_land);
          if ((land_info == null ? void 0 : land_info.state) !== Constant.land_state.empty) {
            return;
          }
          // 重连时 seedNode 可能仍显示（enterMyFarm 尚未执行），须强制重建列表
          (_this$seedNode3 = this.seedNode) == null || _this$seedNode3.show(land_info.level);
        };
        _proto.getFertilizerComponent = function getFertilizerComponent() {
          return this.fertilizerBtn.getComponent(FarmFertilizer);
        }

        /*
        生成土地类型到种子列表的映射
        参数:
        show_inflate_seed: 膨胀种子显示状态
        1.根据farm_land_config.json里面的id字段，生成land_type_to_seed_list的key值
        2.帮我根据farm_seed_config.json里面的need_land字段，生成land_type_to_seed_list的value值
        3.要满足 can_buy 和 enabled 为1的种子 并且 (need_land 小于等于 id )的值才加进value的数组
        4.user_info里的show_inflate_seed字段为0时prop_type为1的种子不能加进value的数组
        */;
        _proto.generateLandTypeToSeedList = function generateLandTypeToSeedList() {
          var farm_land_config = oops.config.farm_land_config.config;
          var farm_seed_config = oops.config.seed_config.config;
          var show_inflate_seed = oops.login.user_info.show_inflate_seed;
          for (var i = 0; i < farm_land_config.length; i++) {
            var land = farm_land_config[i];
            this.landTypeToSeedList.set(land.id, []);
            for (var _i = 0; _i < farm_seed_config.length; _i++) {
              var seed = farm_seed_config[_i];
              if (seed.can_buy == 1 && seed.enabled == 1 && seed.need_land <= land.id) {
                if (show_inflate_seed == 0 && seed.prop_type == 1) {
                  continue;
                }
                this.landTypeToSeedList.get(land.id).push(seed.id);
              }
            }
          }
          this.landTypeToSeedDic = new Map();
          for (var _i2 = 1; _i2 <= farm_land_config.length; _i2++) {
            var list = this.landTypeToSeedList.get(_i2);
            var dic = new Map();
            if (list != null) {
              for (var j = 0; j < list.length; j++) {
                dic.set(list[j], true);
              }
            }
            this.landTypeToSeedDic.set(_i2, dic);
          }
        }

        //单个土地点击回调
        ;

        _proto.onClickLand = function onClickLand(land) {
          this.resetDragState();
          if (!FarmModel.inst.is_my_farm) {
            this.showSelectOnLand(land);
            if (land.land_info.state == Constant.land_state.gowup) {
              //显示成熟倒计时
              this.plantTips.updateLandInfo(land);
            } else {
              this.plantTips.hideTips();
            }
            this.pickUpUI.active = true;
            this.updateOneKeyGetBtn();
            return;
          }
          this.selectNode.active = false;
          this.pickUpUI.active = false;
          this.plantTips.hideTips();
          var land_info = this.getSyncLandInfo(land);
          if (land_info == null || land_info.state == Constant.land_state.unopen) {
            var _this$seedNode4;
            (_this$seedNode4 = this.seedNode) == null || _this$seedNode4.hide();
            this.updateOneKeyGetBtn();
            return;
          }
          this.last_selected_land = land;
          this.showSelectOnLand(land);
          if (land_info.state == Constant.land_state.empty) {
            var _this$seedNode5;
            (_this$seedNode5 = this.seedNode) == null || _this$seedNode5.show(land_info.level);
          } else if (land_info.state == Constant.land_state.mature) {
            var _this$seedNode6;
            (_this$seedNode6 = this.seedNode) == null || _this$seedNode6.hide();
            //显示收割镰刀
            this.pickUpUI.active = true;
          } else {
            var _this$seedNode7;
            (_this$seedNode7 = this.seedNode) == null || _this$seedNode7.hide();
            //显示成熟倒计时
            this.plantTips.updateLandInfo(land);
          }
          this.updateOneKeyGetBtn();
        }

        //单个土地收取点击回调
        ;

        _proto.onPickUpCallBack = function onPickUpCallBack(land) {
          if (land == null || land.land_info == null) {
            return;
          }
          if (!canPickupMatureLand(land)) {
            return;
          }
          var land_id = land.land_info.id;
          if (land_id == null) {
            return;
          }
          // 防止重复请求（与拖镰刀复用同一把锁）
          if (this.req_pick_up_map.get(land_id) != null) {
            return;
          }

          // 点击收割时也同步选中表现，避免“点了没反馈”的感觉
          this.showSelectOnLand(land);
          this.plantTips.hideTips();
          // 立即收起成熟提示并停止飘动动画，避免 Animation 停在中间帧导致下次成熟不重播
          land.hideMatureUI();
          this.req_pick_up_map.set(land_id, land_id);
          FarmModel.inst.reqFarmPick(FarmModel.inst.cur_uid, land_id);
        }

        //更新土地信息
        ;

        _proto.updateLandInfo = function updateLandInfo(land_infos) {
          for (var i = 0; i < land_infos.length; i++) {
            var info = land_infos[i];
            var land = this.lands[info.id - 1];
            if (land != null) {
              land.updateLandInfo(info);
            } else {
              oops.log.logView("updateLandInfo land is null " + JSON.stringify(info));
            }
          }
        }

        /** 以 FarmModel.my_lands 为准同步地块数据，避免场景 land_info 与服务器不一致 */;
        _proto.getSyncLandInfo = function getSyncLandInfo(land) {
          var _cached$id;
          var cached = land.land_info;
          var landId = (_cached$id = cached == null ? void 0 : cached.id) != null ? _cached$id : this.lands.indexOf(land) + 1;
          if (landId <= 0) {
            return cached;
          }
          var myLands = FarmModel.inst.my_lands;
          if (myLands == null) {
            return cached;
          }
          for (var i = 0; i < myLands.length; i++) {
            if (myLands[i].id === landId) {
              if (cached !== myLands[i]) {
                land.land_info = myLands[i];
              }
              return myLands[i];
            }
          }
          return cached;
        }

        /** 选中框挂在当前地块下：bg 之上、plant 之下 */;
        _proto.showSelectOnLand = function showSelectOnLand(land) {
          if (this.selectNode == null || !this.selectNode.isValid || land == null || !land.node.isValid) {
            return;
          }
          var plantNode = land.plant;
          if (plantNode == null || !plantNode.isValid) {
            return;
          }
          this.selectNode.active = true;
          // select 已是地块子节点时，plant 的 siblingIndex 含 select 占位；
          // 直接 setSiblingIndex(plantIndex) 会把 select 插到 plant 上方，需先摘除再插回 plant 原位。
          if (this.selectNode.parent === land.node) {
            this.selectNode.removeFromParent();
          }
          var plantIndex = plantNode.getSiblingIndex();
          this.selectNode.setParent(land.node, false);
          this.selectNode.setPosition(0, 0, 0);
          this.selectNode.setSiblingIndex(plantIndex);
        }

        /** 金币飘字飞行终点：优先 goldPos，否则顶部金币数字节点 */;
        _proto.resolveGoldFlyTarget = function resolveGoldFlyTarget() {
          var _this$topCurrency3;
          if (this.goldPos != null) {
            return this.goldPos;
          }
          var labelNode = (_this$topCurrency3 = this.topCurrency) == null || (_this$topCurrency3 = _this$topCurrency3.goldLabel) == null ? void 0 : _this$topCurrency3.node;
          return labelNode != null ? labelNode : null;
        }

        /* ================================================================
         * 一键收割/偷取（dealFarmPickOrStealAll 由 Network 回调）
         * ================================================================ */;
        _proto.initOneKeyGetBtnConfig = function initOneKeyGetBtnConfig() {
          this.oneKeyGetBtn.active = false;
          this.stealCountLbl.node.active = false;
          // 点击土地以外区域：决定是否显示“一键获取”
          var mapScroll = this.node.getComponentInChildren(FarmMapScroll);
          if (mapScroll) {
            mapScroll.onTapBlank = this.onMapTapBlank.bind(this);
          }
        }

        //地图点击回调（UI坐标），用于判断是否点到土地外
        ;

        _proto.onMapTapBlank = function onMapTapBlank(uiPos) {
          // 点到任何土地都不算“空白”
          var is_hit_land = false;
          for (var i = 0; i < this.lands.length; i++) {
            var land = this.lands[i];
            if (land && land.isHitLand(uiPos)) {
              is_hit_land = true;
              break;
            }
          }
          // oops.log.logView("onMapTapBlank is_hit_land: " + is_hit_land)
          if (!is_hit_land) {
            var _this$seedNode8;
            this.resetDragState();
            (_this$seedNode8 = this.seedNode) == null || _this$seedNode8.hide();
            this.pickUpUI.active = false;
            this.plantTips.hideTips();
            this.selectNode.active = false;
          }
          this.updateOneKeyGetBtn();
        }

        //统一管理“一键获取”按钮显示逻辑
        ;

        _proto.updateOneKeyGetBtn = function updateOneKeyGetBtn() {
          var _this$seedNode9;
          if (!this.oneKeyGetBtn) return;

          //他人农场
          if (!FarmModel.inst.is_my_farm) {
            this.oneKeyGetBtn.active = this.isCanPickupOtherPlayer() && !this.pickUpUI.active;
            this.updateStealCountUI();
            return;
          }

          //自己农场
          var hasMature = false;
          if (!this.pickUpUI.active && !((_this$seedNode9 = this.seedNode) != null && _this$seedNode9.isShowing)) {
            for (var i = 0; i < this.lands.length; i++) {
              var _this$lands$i;
              var info = (_this$lands$i = this.lands[i]) == null ? void 0 : _this$lands$i.land_info;
              if (info && info.state == Constant.land_state.mature) {
                hasMature = true;
                break;
              }
            }
          }
          this.oneKeyGetBtn.active = hasMature;
          this.stealCountLbl.node.active = false;
        }

        /** 他人农场且一键偷取按钮可见时，显示剩余偷取次数 */;
        _proto.updateStealCountUI = function updateStealCountUI() {
          var _FarmModel$inst$visit;
          if (FarmModel.inst.is_my_farm) {
            this.stealCountLbl.node.active = false;
            return;
          }
          var show = this.oneKeyGetBtn.active;
          this.stealCountLbl.node.active = show;
          if (!show || !this.stealCountLbl.node) {
            return;
          }
          var quota = FarmModel.inst.steal_left_quota;
          if (quota == null && ((_FarmModel$inst$visit = FarmModel.inst.visit_bio) == null ? void 0 : _FarmModel$inst$visit.left_quota) != null) {
            quota = Number(FarmModel.inst.visit_bio.left_quota);
            FarmModel.inst.setStealLeftQuota(quota);
          }
          if (quota != null) {
            this.stealCountLbl.string = String(quota);
          }
        }

        //是否能收割其他玩家（有成熟作物且等级足够）
        ;

        _proto.isCanPickupOtherPlayer = function isCanPickupOtherPlayer() {
          var is_can_pickup = false;
          for (var i = 0; i < this.lands.length; i++) {
            var _this$lands$i2;
            var info = (_this$lands$i2 = this.lands[i]) == null ? void 0 : _this$lands$i2.land_info;
            if (info && info.state == Constant.land_state.mature && info.can_steal == 1) {
              var seed_cfg = oops.config.getSeedCfg(info.food_id);
              if (seed_cfg != null && seed_cfg.need_level <= oops.login.user_info.farm_level) {
                is_can_pickup = true;
                break;
              }
            }
          }
          return is_can_pickup;
        }

        //一键收割/偷取全部成熟作物
        ;

        _proto.dealFarmPickOrStealAll = function dealFarmPickOrStealAll(args, isStealAll) {
          if (!oops.net.checkErrorCodeOK(args == null ? void 0 : args.error_code)) {
            this.clearPickAllPending();
            // 失败：解锁所有 pending，避免“一键获取”按钮被永久锁死
            this.req_pick_up_map.clear();
            this.resetDragState();
            this.updateOneKeyGetBtn();
            return;
          }
          var list = (args == null ? void 0 : args.land_list) || [];
          var firstHitLand = null;
          for (var j = 0; j < list.length; j++) {
            var land_info = list[j];
            var land_id = land_info == null ? void 0 : land_info.id;
            if (land_id != null) {
              this.req_pick_up_map["delete"](land_id);
            }

            // 收割/偷取表现
            for (var i = 0; i < this.lands.length; i++) {
              var _land$land_info;
              var land = this.lands[i];
              if ((land == null || (_land$land_info = land.land_info) == null ? void 0 : _land$land_info.id) == land_id) {
                if (firstHitLand == null) {
                  firstHitLand = land;
                }
                if (isStealAll) {
                  land.onStealAll({
                    land_info: land_info
                  });
                } else {
                  // 一键收割：播收割动画，动画结束后 updateLandInfo 对齐空地（见 FarmLand.onPickUp）
                  land.onPickUp({
                    land_info: land_info
                  });
                }
                break;
              }
            }
          }

          // 金币飘字：使用本次回包里第一个命中的地块位置来播一次总金币
          if (firstHitLand != null) {
            firstHitLand.playShellAnim(args.add_gold, true);
          }

          // 兜底：服务端可能返回空列表，但客户端仍有锁；这里确保释放
          if (list.length === 0) {
            this.req_pick_up_map.clear();
          }
          this.updateOneKeyGetBtn();
          // 回包后立即解锁；自己农场允许边播.fade 动画（FarmLand.playHarvestAnim 可被打断对齐空地）
          this.clearPickAllPending();
        };
        _proto.clearPickAllPending = function clearPickAllPending() {
          this.is_pick_all_pending = false;
        }

        /* ================================================================
         * UI 点击委托（prefab 绑定 FarmView → FarmViewActions）
         * ================================================================ */;
        _proto.onClickOpen = function onClickOpen() {
          this._actions.onClickOpen();
        };
        _proto.onClickLandUpgrade = function onClickLandUpgrade() {
          this._actions.onClickLandUpgrade();
        };
        _proto.onClickLandShop = function onClickLandShop() {
          this._actions.onClickLandShop();
        };
        _proto.onClickHome = function onClickHome() {
          this._actions.onClickHome();
        };
        _proto.onToggleSound = function onToggleSound(toggle) {
          this._actions.onToggleSound(toggle);
        };
        _proto.onToggleLanguage = function onToggleLanguage(toggle) {
          this._actions.onToggleLanguage(toggle);
        };
        _proto.onClickOneKeyGet = function onClickOneKeyGet() {
          this._actions.onClickOneKeyGet();
        };
        _proto.onClickFertilizer = function onClickFertilizer() {
          this._actions.onClickFertilizer();
        };
        _proto.onClickWarehouse = function onClickWarehouse() {
          this._actions.onClickWarehouse();
        };
        _proto.onClickTask = function onClickTask() {
          this._actions.onClickTask();
        };
        _proto.onClickUpgrade = function onClickUpgrade() {
          this._actions.onClickUpgrade();
        };
        _proto.onClickRaiders = function onClickRaiders() {
          this._actions.onClickRaiders();
        };
        _proto.onClickCommission = function onClickCommission() {
          this._actions.onClickCommission();
        };
        _proto.onClickHistory = function onClickHistory() {
          this._actions.onClickHistory();
        };
        _proto.onClickReward = function onClickReward() {
          this._actions.onClickReward();
        };
        _proto.onClickRecharge = function onClickRecharge() {
          this._actions.onClickRecharge();
        };
        return FarmView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "landRoot", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "landParent", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "lands", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "openNode", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "openCostLbl", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "selectNode", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "aniNode", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "plantTips", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "pickUpIcon", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "pickUpUI", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "pickUpSpr", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "plantCDTips", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "goldPos", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "seedPos", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "seedIcon", [_dec16], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor16 = _applyDecoratedDescriptor(_class2.prototype, "oneKeyGetBtn", [_dec17], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor17 = _applyDecoratedDescriptor(_class2.prototype, "stealCountLbl", [_dec18], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor18 = _applyDecoratedDescriptor(_class2.prototype, "seedNode", [_dec19], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor19 = _applyDecoratedDescriptor(_class2.prototype, "landShopBtn", [_dec20], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor20 = _applyDecoratedDescriptor(_class2.prototype, "fertilizerBtn", [_dec21], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor21 = _applyDecoratedDescriptor(_class2.prototype, "homeBtn", [_dec22], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor22 = _applyDecoratedDescriptor(_class2.prototype, "btnList1", [_dec23], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor23 = _applyDecoratedDescriptor(_class2.prototype, "btnList2", [_dec24], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor24 = _applyDecoratedDescriptor(_class2.prototype, "btnList3", [_dec25], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor25 = _applyDecoratedDescriptor(_class2.prototype, "playerInfo", [_dec26], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor26 = _applyDecoratedDescriptor(_class2.prototype, "topCurrency", [_dec27], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor27 = _applyDecoratedDescriptor(_class2.prototype, "scrollMask", [_dec28], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor28 = _applyDecoratedDescriptor(_class2.prototype, "soundToggle", [_dec29], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor29 = _applyDecoratedDescriptor(_class2.prototype, "languageToggle", [_dec30], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmViewActions.ts", ['cc', './index7.ts', './index9.ts', './FarmModel.ts', './Oops.ts', './UIDef.ts', './CommonHelper.ts', './Constant.ts', './NativeHelper.ts', './NavigatePage.ts'], function (exports) {
  var cclegacy, FarmModel, oops, UIDef, CommonHelper, Constant, NativeHelper, NativeNavigatePage;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, null, null, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      NativeHelper = module.NativeHelper;
    }, function (module) {
      NativeNavigatePage = module.NativeNavigatePage;
    }],
    execute: function () {
      cclegacy._RF.push({}, "dcae1cJEC9A+aCtUm9ndS4K", "FarmViewActions", undefined);
      /** FarmView 按钮/ Toggle 点击处理（prefab 仍绑定 FarmView 上的同名方法）。 */
      var FarmViewActions = exports('FarmViewActions', /*#__PURE__*/function () {
        function FarmViewActions(host) {
          this.host = void 0;
          this.host = host;
        }
        var _proto = FarmViewActions.prototype;
        _proto.onClickOpen = function onClickOpen() {
          var _this = this;
          var cur_open_id = FarmModel.inst.getOpenLandId(FarmModel.inst.my_lands);
          oops.log.logView("on click open " + cur_open_id);
          if (cur_open_id > 0) {
            var land_open_cfg = oops.config.getLandOpenCfg(cur_open_id);
            if (land_open_cfg != null) {
              if (oops.bag.getPropNum(1201) > 0) {
                oops.ui.showUI(UIDef.FarmLevelUp, {
                  cur_open_id: cur_open_id
                });
                return;
              }
              if (oops.login.getGold() < land_open_cfg.reclamation_score) {
                CommonHelper.toast('gold_insufficient_tips', true);
                CommonHelper.showRechargeView(oops.language.getLangByID('upgrade_land_gold_insufficient_recharge'), function () {
                  oops.log.logView('onClickOpen recharge');
                  _this.onClickRecharge();
                }, oops.language.getLangByID('recharge_title'), true);
                return;
              }
              FarmModel.inst.reqFarmOpenUp(cur_open_id);
            } else {
              oops.log.logView('onClickOpen land_open_cfg is nil ' + cur_open_id);
            }
          }
        };
        _proto.onClickLandUpgrade = function onClickLandUpgrade() {
          var _this2 = this;
          if (this.host.is_req_upgrad_land) {
            return;
          }
          if (FarmModel.inst.is_my_farm) {
            var land_infos = FarmModel.inst.my_lands;
            var cur_open_id = FarmModel.inst.getOpenLandId(land_infos);
            if (cur_open_id > 0) {
              var land_open_cfg = oops.config.getLandOpenCfg(cur_open_id);
              if (land_open_cfg != null) {
                if (oops.bag.getPropNum(1201) > 0) {
                  oops.ui.showUI(UIDef.FarmLevelUp, {
                    cur_open_id: cur_open_id
                  });
                  return;
                }
                if (oops.login.getGold() < land_open_cfg.reclamation_score) {
                  CommonHelper.toast('gold_insufficient_tips', true);
                  CommonHelper.showRechargeView(oops.language.getLangByID('upgrade_land_gold_insufficient_recharge'), function () {
                    oops.log.logView('onClickOpen recharge');
                    _this2.onClickRecharge();
                  }, oops.language.getLangByID('recharge_title'), true);
                  return;
                }
                FarmModel.inst.reqFarmOpenUp(cur_open_id);
              } else {
                oops.log.logView('onClickOpen land_open_cfg is nil ' + cur_open_id);
              }
            } else {
              var cur_upgade_land = FarmModel.inst.getUpgradeLandInfo(land_infos);
              if (cur_upgade_land != null) {
                var land_cfg = oops.config.getLandTypeCfg(cur_upgade_land.level);
                if (land_cfg != null) {
                  if (oops.login.getGold() < land_cfg.upgrade_score) {
                    CommonHelper.toast('gold_insufficient_tips', true);
                    CommonHelper.showRechargeView(oops.language.getLangByID('upgrade_land_gold_insufficient_recharge'), function () {
                      oops.log.logView('onClickOpen recharge');
                      _this2.onClickRecharge();
                    }, oops.language.getLangByID('recharge_title'), true);
                    return;
                  }
                } else {
                  oops.log.logView('onClickOpen land_cfg is nil ' + JSON.stringify(cur_upgade_land));
                }
                if (cur_upgade_land.food_id != 0 && cur_upgade_land.state != Constant.land_state.empty) {
                  CommonHelper.showMessageBoxBtn2(oops.language.getLangByID('upgrade_land_plant_tips'), function () {
                    _this2.host.is_req_upgrad_land = true;
                    FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id);
                  }, null, function () {}, null);
                } else {
                  this.host.is_req_upgrad_land = true;
                  FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id);
                }
              } else {
                CommonHelper.toast('upgrade_land_max', true);
              }
            }
          }
        };
        _proto.onClickLandShop = function onClickLandShop() {
          CommonHelper.showUIWithWaiting(UIDef.FarmSellAllLand);
        };
        _proto.onClickHome = function onClickHome() {
          FarmModel.inst.clearReconnectVisitRestore();
          this.host.enterMyFarm();
          FarmModel.inst.visit_bio = null;
          FarmModel.inst.setStealLeftQuota(null);
        };
        _proto.onToggleSound = function onToggleSound(toggle) {
          oops.audio.switchMusic = toggle.isChecked;
          oops.audio.switchEffect = toggle.isChecked;
          oops.audio.save();
        };
        _proto.onToggleLanguage = function onToggleLanguage(toggle) {
          if (toggle.isChecked) {
            oops.language.setLanguage('en');
          } else {
            oops.language.setLanguage('zh');
          }
        };
        _proto.onClickOneKeyGet = function onClickOneKeyGet() {
          oops.log.logView('onClickOneKeyGet');
          if (this.host.isOneKeyGetBlocked()) {
            return;
          }
          this.host.beginOneKeyGetPending();
          if (FarmModel.inst.is_my_farm) {
            FarmModel.inst.reqFarmPickAll();
          } else {
            FarmModel.inst.reqFarmStealAll(FarmModel.inst.cur_uid);
          }
        };
        _proto.onClickFertilizer = function onClickFertilizer() {
          var fertilizer_cd_end_time = oops.bag.getFertilizerCDEndTime();
          var server_time = oops.timer.getServerTime();
          var left_time = fertilizer_cd_end_time - server_time;
          if (left_time > 0) {
            CommonHelper.toast('farm_fertilizer_cd_tips', true);
            return;
          }
          var prop_num = oops.bag.getPropNum(3001);
          if (prop_num > 0) {
            FarmModel.inst.reqFarmUseFertilizer();
          } else {
            CommonHelper.toast('error_code_100003', true);
          }
        };
        _proto.onClickWarehouse = function onClickWarehouse() {
          CommonHelper.showUIWithWaiting(UIDef.FarmSeedShop);
        };
        _proto.onClickTask = function onClickTask() {
          CommonHelper.showUIWithWaiting(UIDef.FarmTask);
        };
        _proto.onClickUpgrade = function onClickUpgrade() {
          CommonHelper.showUIWithWaiting(UIDef.UpgradeLand);
        };
        _proto.onClickRaiders = function onClickRaiders() {
          CommonHelper.showUIWithWaiting(UIDef.FarmStrategy);
        };
        _proto.onClickCommission = function onClickCommission() {
          CommonHelper.showUIWithWaiting(UIDef.FarmCommission);
        };
        _proto.onClickHistory = function onClickHistory() {
          CommonHelper.showUIWithWaiting(UIDef.GameHistory);
        };
        _proto.onClickReward = function onClickReward() {
          CommonHelper.showUIWithWaiting(UIDef.FarmRewardPanel);
        };
        _proto.onClickRecharge = function onClickRecharge() {
          if (!NativeHelper.isApk()) {
            oops.log.logView("navigateToPage skipped (not in app webview): " + NativeNavigatePage.jump_to_recharge);
            return;
          }
          NativeHelper.navigateToPage(NativeNavigatePage.jump_to_recharge);
        };
        return FarmViewActions;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmViewDrag.ts", ['cc', './index7.ts', './FarmPickupUtil.ts', './FarmModel.ts', './Constant.ts', './CommonHelper.ts', './Oops.ts', './FormatUtil.ts'], function (exports) {
  var cclegacy, NodeEventType, v3, Label, canPickupMatureLand, FarmModel, Constant, CommonHelper, oops, FormatUtil;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      NodeEventType = module.NodeEventType;
      v3 = module.v3;
      Label = module.Label;
    }, null, function (module) {
      canPickupMatureLand = module.canPickupMatureLand;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }],
    execute: function () {
      cclegacy._RF.push({}, "0bddeY4L7pFebBJXCqxIDaz", "FarmViewDrag", undefined);
      /** 种子/镰刀拖拽与播种请求（prefab 仍挂 FarmView）。 */
      var FarmViewDrag = exports('FarmViewDrag', /*#__PURE__*/function () {
        function FarmViewDrag(host) {
          this.host = void 0;
          this.cur_seed_hit_land = null;
          this.cur_pick_hit_land = null;
          this._seedDragInterrupted = false;
          this._pickUpTouchId = -1;
          this._seedDragTouchId = -1;
          this.host = host;
        }

        /**
         * onShow 入口：须在宿主 initLandConfig() 之后调用（initSeedConfig 依赖 landTypeToSeedList）。
         */
        var _proto = FarmViewDrag.prototype;
        _proto.initOnShow = function initOnShow() {
          this.initSeedConfig();
          this.initPickUpConfig();
          this.initDragInterrupt();
        }

        /** 初始化种子栏拖拽回调与 Model 挂点 */;
        _proto.initSeedConfig = function initSeedConfig() {
          FarmModel.inst.setSeedPos(this.host.seedPos);
          FarmModel.inst.setGoldPos(this.host.resolveGoldFlyTarget());
          if (this.host.seedNode == null) {
            return;
          }
          this.host.seedNode.init(this.host.getLandTypeToSeedList(), {
            onStart: this.onSeedTouchStart.bind(this),
            onMove: this.onSeedTouchMove.bind(this),
            onEnd: this.onSeedTouchEnd.bind(this)
          });
        };
        _proto.initPickUpConfig = function initPickUpConfig() {
          var _this$host$pickUpSpr;
          var pickNode = (_this$host$pickUpSpr = this.host.pickUpSpr) == null ? void 0 : _this$host$pickUpSpr.node;
          if (pickNode == null) {
            return;
          }
          pickNode.off(NodeEventType.TOUCH_START, this._onPickUpTouchBegan, this);
          pickNode.off(NodeEventType.TOUCH_MOVE, this._onPickUpTouchMove, this);
          pickNode.off(NodeEventType.TOUCH_END, this._onPickUpTouchEnded, this);
          pickNode.off(NodeEventType.TOUCH_CANCEL, this._onPickUpTouchCancel, this);
          pickNode.on(NodeEventType.TOUCH_START, this._onPickUpTouchBegan, this);
          pickNode.on(NodeEventType.TOUCH_MOVE, this._onPickUpTouchMove, this);
          pickNode.on(NodeEventType.TOUCH_END, this._onPickUpTouchEnded, this);
          pickNode.on(NodeEventType.TOUCH_CANCEL, this._onPickUpTouchCancel, this);
        };
        _proto.initDragInterrupt = function initDragInterrupt() {
          this.host.node.off(NodeEventType.TOUCH_START, this._onInterruptDragOnExtraTouch, this, true);
          this.host.node.on(NodeEventType.TOUCH_START, this._onInterruptDragOnExtraTouch, this, true);
        };
        _proto.dispose = function dispose() {
          var _this$host$pickUpSpr2;
          this.resetDragState();
          var pickNode = (_this$host$pickUpSpr2 = this.host.pickUpSpr) == null ? void 0 : _this$host$pickUpSpr2.node;
          if (pickNode != null) {
            pickNode.off(NodeEventType.TOUCH_START, this._onPickUpTouchBegan, this);
            pickNode.off(NodeEventType.TOUCH_MOVE, this._onPickUpTouchMove, this);
            pickNode.off(NodeEventType.TOUCH_END, this._onPickUpTouchEnded, this);
            pickNode.off(NodeEventType.TOUCH_CANCEL, this._onPickUpTouchCancel, this);
          }
          this.host.node.off(NodeEventType.TOUCH_START, this._onInterruptDragOnExtraTouch, this, true);
        }

        /**
         * 强制结束种子/镰刀拖拽 UI。
         * 断线、切后台、重连时往往收不到 TOUCH_END/TOUCH_CANCEL，需主动清理。
         */;
        _proto.resetDragState = function resetDragState() {
          var _this$host$seedIcon, _this$host$seedNode;
          if ((_this$host$seedIcon = this.host.seedIcon) != null && _this$host$seedIcon.node) {
            this.host.seedIcon.node.active = false;
          }
          if (this.host.pickUpIcon) {
            this.host.pickUpIcon.active = false;
          }
          this.cur_seed_hit_land = null;
          this.cur_pick_hit_land = null;
          this._seedDragInterrupted = false;
          this._pickUpTouchId = -1;
          this._seedDragTouchId = -1;
          (_this$host$seedNode = this.host.seedNode) == null || _this$host$seedNode.setScrollEnabled(true);
        };
        _proto._onInterruptDragOnExtraTouch = function _onInterruptDragOnExtraTouch(event) {
          var _this$host$pickUpIcon, _this$host$seedIcon2;
          var touchId = event.getID();
          var pickUpDragging = ((_this$host$pickUpIcon = this.host.pickUpIcon) == null ? void 0 : _this$host$pickUpIcon.active) && this._pickUpTouchId >= 0;
          var seedDragging = ((_this$host$seedIcon2 = this.host.seedIcon) == null || (_this$host$seedIcon2 = _this$host$seedIcon2.node) == null ? void 0 : _this$host$seedIcon2.active) && this._seedDragTouchId >= 0;
          if (pickUpDragging && touchId !== this._pickUpTouchId) {
            this.resetDragState();
            return;
          }
          if (seedDragging && touchId !== this._seedDragTouchId) {
            this.resetDragState();
          }
        };
        _proto.findLandAtTouch = function findLandAtTouch(touchUiPos) {
          for (var i = this.host.lands.length - 1; i >= 0; i--) {
            if (this.host.lands[i].isHitLand(touchUiPos)) {
              return this.host.lands[i];
            }
          }
          return null;
        };
        _proto.tryReqFarmSow = function tryReqFarmSow(item, land_info, e) {
          var _this$host$getLandTyp,
            _this = this;
          var seed_dic = (_this$host$getLandTyp = this.host.getLandTypeToSeedDic()) == null ? void 0 : _this$host$getLandTyp.get(land_info.level);
          if (land_info.state != Constant.land_state.empty || seed_dic == null) {
            return false;
          }
          if (seed_dic.get(item.seed_id) == null) {
            CommonHelper.toast('sow_land_level_limit', true);
            return false;
          }
          var land_id = land_info.id;
          var prop_num = oops.bag.getPropNum(item.seed_id);
          if (prop_num <= 0) {
            var _seed_cfg = oops.config.getSeedCfg(item.seed_id);
            if (_seed_cfg != null && oops.login.getGold() < _seed_cfg.price) {
              CommonHelper.toast('gold_insufficient_tips', true);
              CommonHelper.showRechargeView(oops.language.getLangByID('farm_buy_seed_gold_insufficient_recharge'), function () {
                oops.log.logView('onSeedTouchMove recharge');
                _this.host.onRecharge();
              }, oops.language.getLangByID('recharge_title'), true);
              return false;
            }
          }
          if (this.host.req_seed_map.get(land_id) != null) {
            return false;
          }
          var seed_cfg = oops.config.getSeedCfg(item.seed_id);
          if (seed_cfg != null && seed_cfg.prop_type == 1 && land_info.level > seed_cfg.need_land && oops.storage.getBoolean('low_seed_on_high_land_tips_new') != true) {
            this._seedDragInterrupted = true;
            this.onSeedTouchEnd(item, e);
            CommonHelper.showMessageBoxBtn2(oops.language.getLangByID('farm_sow_low_seed_on_high_land_confirm'), function (isChecked) {
              FarmModel.inst.reqFarmSow(land_id, item.seed_id);
              _this.host.req_seed_map.set(land_id, land_id);
              if (isChecked) {
                oops.storage.set('low_seed_on_high_land_tips_new', true);
              }
            }, null, function () {}, null, null, null, true);
            return true;
          }
          FarmModel.inst.reqFarmSow(land_id, item.seed_id);
          this.host.req_seed_map.set(land_id, land_id);
          return true;
        };
        _proto.onSeedTouchStart = function onSeedTouchStart(item, e) {
          this._seedDragInterrupted = false;
          this._seedDragTouchId = e.getID();
          this.host.seedIcon.node.active = true;
          var start_pos = e.getUIStartLocation();
          this.host.seedIcon.node.worldPosition = v3(start_pos.x, start_pos.y, 0);
          this.refreshDragSeedIcon(item.seed_id);
          this.cur_seed_hit_land = null;
        };
        _proto.onSeedTouchMove = function onSeedTouchMove(item, _worldPos, e) {
          var _this$host$seedIcon3;
          if (!((_this$host$seedIcon3 = this.host.seedIcon) != null && (_this$host$seedIcon3 = _this$host$seedIcon3.node) != null && _this$host$seedIcon3.active)) {
            return;
          }
          if (this._seedDragInterrupted || this.host.isPickAllPending()) {
            return;
          }
          var delta = e.getUIDelta();
          var scale = this.host.landRoot.scale;
          delta.x /= scale.x;
          delta.y /= scale.y;
          var pos = this.host.seedIcon.node.position;
          var to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0);
          if (to_pos.y >= -1160) {
            var _this$host$seedNode2;
            (_this$host$seedNode2 = this.host.seedNode) == null || _this$host$seedNode2.setScrollEnabled(false);
          }
          this.host.seedIcon.node.position = to_pos;
          var event_ui_pos = e.getUILocation();
          var hitLand = this.findLandAtTouch(event_ui_pos);
          if (hitLand == null) {
            this.cur_seed_hit_land = null;
            return;
          }
          if (this.cur_seed_hit_land !== hitLand) {
            this.cur_seed_hit_land = hitLand;
            this.host.showSelectOnLand(hitLand);
            this.host.last_selected_land = hitLand;
            var land_info = this.host.getSyncLandInfo(hitLand);
            if (land_info != null && this.tryReqFarmSow(item, land_info, e)) {
              return;
            }
          }
        };
        _proto.onSeedTouchEnd = function onSeedTouchEnd(_item, _e) {
          this.resetDragState();
        };
        _proto.tryReqFarmPick = function tryReqFarmPick(land) {
          if (!canPickupMatureLand(land)) {
            return;
          }
          var land_id = land.land_info.id;
          if (this.host.req_pick_up_map.get(land_id) == null) {
            // 与点击收割一致：请求前停成熟框动画，避免 Animation 停帧残留
            land.hideMatureUI();
            FarmModel.inst.reqFarmPick(FarmModel.inst.cur_uid, land_id);
            this.host.req_pick_up_map.set(land_id, land_id);
          }
        };
        _proto.refreshDragSeedIcon = function refreshDragSeedIcon(seedId) {
          var _this$host$seedIcon$n;
          if (this.host.seedIcon == null || seedId == null) {
            return;
          }
          oops.res.loadSpriteFrame(this.host.seedIcon, 'texture/farmSeed', 'farm_seed_' + seedId, Constant.bundle_type.Farm);
          var costLbl = (_this$host$seedIcon$n = this.host.seedIcon.node.getChildByName('cost')) == null ? void 0 : _this$host$seedIcon$n.getComponent(Label);
          var seed_cfg = oops.config.getSeedCfg(seedId);
          if (costLbl != null && seed_cfg != null) {
            costLbl.node.active = true;
            costLbl.string = FormatUtil.convertGold(seed_cfg.price);
          }
        };
        _proto._onPickUpTouchBegan = function _onPickUpTouchBegan(event) {
          this._pickUpTouchId = event.getID();
          this.host.pickUpIcon.active = true;
          var start_pos = event.getUIStartLocation();
          this.host.pickUpIcon.worldPosition = v3(start_pos.x, start_pos.y, 0);
          this.cur_pick_hit_land = null;
        };
        _proto._onPickUpTouchMove = function _onPickUpTouchMove(event) {
          var _this$host$pickUpIcon2;
          if (!((_this$host$pickUpIcon2 = this.host.pickUpIcon) != null && _this$host$pickUpIcon2.active)) {
            return;
          }
          var delta = event.getUIDelta();
          var scale = this.host.landRoot.scale;
          delta.x /= scale.x;
          delta.y /= scale.y;
          var pos = this.host.pickUpIcon.position;
          var to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0);
          this.host.pickUpIcon.position = to_pos;
          var event_ui_pos = event.getUILocation();
          var hitLand = this.findLandAtTouch(event_ui_pos);
          if (hitLand == null) {
            this.cur_pick_hit_land = null;
            return;
          }
          if (this.cur_pick_hit_land !== hitLand) {
            this.cur_pick_hit_land = hitLand;
            this.host.showSelectOnLand(hitLand);
            this.tryReqFarmPick(hitLand);
          }
        };
        _proto._onPickUpTouchEnded = function _onPickUpTouchEnded(_event) {
          this.resetDragState();
        };
        _proto._onPickUpTouchCancel = function _onPickUpTouchCancel(_event) {
          this.resetDragState();
        };
        return FarmViewDrag;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmViewNetwork.ts", ['cc', './index7.ts', './EventMessage.ts', './FarmModel.ts', './Oops.ts', './CommonHelper.ts'], function (exports) {
  var cclegacy, NetEvt, InterEvt, EventMessage, FarmModel, oops, CommonHelper;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, null, function (module) {
      NetEvt = module.NetEvt;
      InterEvt = module.InterEvt;
      EventMessage = module.EventMessage;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }],
    execute: function () {
      cclegacy._RF.push({}, "34fdfxblcFBKqdtdMF8KE3L", "FarmViewNetwork", undefined);
      /**
       * FarmView 网络/生命周期回调桥接。
       * 事件注册仍走宿主 GameComponent.on，hide 时由 BasePanel 统一 destroyEvent。
       */
      var FarmViewNetwork = exports('FarmViewNetwork', /*#__PURE__*/function () {
        function FarmViewNetwork(host) {
          this.host = void 0;
          this.host = host;
        }
        var _proto = FarmViewNetwork.prototype;
        _proto.register = function register() {
          this.host.on(NetEvt.req_farm_open_up, this.C2SFarmOpenUp, this);
          this.host.on(NetEvt.req_farm_open_up_batch, this.C2SFarmOpenUpBatch, this);
          this.host.on(NetEvt.req_farm_upgrade_land, this.C2SFarmUpgradeLand, this);
          this.host.on(NetEvt.req_farm_sow, this.C2SFarmSow, this);
          this.host.on(NetEvt.req_farm_pick, this.C2SFarmPick, this);
          this.host.on(NetEvt.req_farm_sell_all_land, this.C2SFarmSellAllLand, this);
          this.host.on(NetEvt.req_farm_user_info, this.C2SVistUserInfo, this);
          this.host.on(NetEvt.push_farm_info, this.S2CFarmInfo, this);
          this.host.on(NetEvt.push_farm_seed_visibility, this.S2CFarmSeedVisibility, this);
          this.host.on(NetEvt.req_farm_pick_all, this.C2SFarmPickAll, this);
          this.host.on(NetEvt.req_farm_steal_all, this.C2SFarmStealAll, this);
          this.host.on(NetEvt.req_farm_use_fertilizer, this.C2SFarmUseFertilizer, this);
          this.host.on(NetEvt.req_backpack_data, this.C2SBackpackData, this);
          this.host.on(InterEvt.plant_mature, this.handlePlantMature, this);
          this.host.on(InterEvt.go_to_my_farm, this.handleGoToMyFarm, this);
          this.host.on(InterEvt.farm_guide_closed, this.handleFarmGuideClosed, this);
          this.host.on(EventMessage.GAME_ENTER, this.handleGameEnter, this);
          this.host.on(EventMessage.GAME_EXIT, this.handleGameExit, this);
          this.host.on(NetEvt.net_connect, this.handleNetConnect, this);
        };
        _proto.handleFarmGuideClosed = function handleFarmGuideClosed() {
          var _this$host$topCurrenc;
          FarmModel.inst.setGoldPos(this.host.resolveGoldFlyTarget());
          (_this$host$topCurrenc = this.host.topCurrency) == null || _this$host$topCurrenc.refreshMyInfo();
          this.host.scheduleFarmExtraUI();
        };
        _proto.C2SFarmPickAll = function C2SFarmPickAll(_evt, args) {
          this.host.dealFarmPickOrStealAll(args, false);
        };
        _proto.C2SFarmStealAll = function C2SFarmStealAll(_evt, args) {
          this.host.dealFarmPickOrStealAll(args, true);
        };
        _proto.C2SFarmOpenUp = function C2SFarmOpenUp(_evt, args) {
          if (!oops.net.checkErrorCodeOK(args.error_code)) {
            return;
          }
          for (var i = 0; i < this.host.lands.length; i++) {
            var _land$land_info;
            var land = this.host.lands[i];
            if (Number((_land$land_info = land.land_info) == null ? void 0 : _land$land_info.id) === Number(args.land_id)) {
              var info = this.host.getSyncLandInfo(land);
              if (info != null) {
                land.updateLandInfo(info);
              } else {
                land.onOpenLand();
              }
              break;
            }
          }
          this.host.updateOpenNode(FarmModel.inst.my_lands);
          this.host.updateOneKeyGetBtn();
        };
        _proto.C2SFarmOpenUpBatch = function C2SFarmOpenUpBatch(_evt, args) {
          if (!oops.net.checkErrorCodeOK(args.error_code)) {
            return;
          }
          this.host.updateLandInfo(FarmModel.inst.my_lands);
          this.host.updateOpenNode(FarmModel.inst.my_lands);
          oops.bag.reqBagpackData();
        };
        _proto.C2SFarmUpgradeLand = function C2SFarmUpgradeLand(_evt, args) {
          this.host.is_req_upgrad_land = false;
          if (!oops.net.checkErrorCodeOK(args.error_code)) {
            oops.language.getLangByID("error_code_" + args.error_code);
            return;
          }
          for (var i = 0; i < this.host.lands.length; i++) {
            var land = this.host.lands[i];
            if (land.land_info.id == args.land_id) {
              land.onUpgradeLand();
              if (this.host.plantCDTips.node.active && this.host.plantCDTips.land == land) {
                this.host.plantCDTips.hideTips();
              }
              if (this.host.plantTips.node.active && this.host.plantTips.land == land) {
                this.host.plantTips.hideTips();
              }
              break;
            }
          }
          this.host.updateOneKeyGetBtn();
        };
        _proto.C2SFarmSow = function C2SFarmSow(_evt, args) {
          if (!oops.net.checkErrorCodeOK(args.error_code)) {
            var _args$land_id, _args$land_info;
            var land_id = (_args$land_id = args == null ? void 0 : args.land_id) != null ? _args$land_id : args == null || (_args$land_info = args.land_info) == null ? void 0 : _args$land_info.id;
            if (land_id != null) {
              this.host.req_seed_map["delete"](land_id);
            } else {
              this.host.req_seed_map.clear();
            }
            return;
          }
          if (args.land_info != null) {
            var _land_id = args.land_info.id;
            this.host.req_seed_map["delete"](_land_id);
            for (var i = 0; i < this.host.lands.length; i++) {
              var land = this.host.lands[i];
              if (land.land_info.id == _land_id) {
                land.onFarmSow(args);
                this.host.updatePlantCountDown();
                break;
              }
            }
            if (args.food_id != null) {
              var _this$host$seedNode;
              (_this$host$seedNode = this.host.seedNode) == null || _this$host$seedNode.reloadDatas();
            }
          }
        };
        _proto.C2SFarmPick = function C2SFarmPick(_evt, args) {
          if (!oops.net.checkErrorCodeOK(args.error_code)) {
            var _args$land_info$id, _args$land_info2;
            var land_id = (_args$land_info$id = args == null || (_args$land_info2 = args.land_info) == null ? void 0 : _args$land_info2.id) != null ? _args$land_info$id : args == null ? void 0 : args.land_id;
            if (land_id != null) {
              this.host.req_pick_up_map["delete"](land_id);
              for (var i = 0; i < this.host.lands.length; i++) {
                var _land$land_info2;
                var land = this.host.lands[i];
                if ((land == null || (_land$land_info2 = land.land_info) == null ? void 0 : _land$land_info2.id) == land_id) {
                  land.refreshMatureUI();
                  break;
                }
              }
            } else {
              this.host.req_pick_up_map.clear();
            }
            // 拖拽镰刀时错误回包往往早于 TOUCH_END，需主动收起跟随图标
            this.host.resetDragState();
            return;
          }
          if (args.land_info != null) {
            var _land_id2 = args.land_info.id;
            this.host.req_pick_up_map["delete"](_land_id2);
            for (var _i = 0; _i < this.host.lands.length; _i++) {
              var _land = this.host.lands[_i];
              if (_land.land_info.id == _land_id2) {
                if (!FarmModel.inst.is_my_farm) {
                  _land.updateLandInfo(args.land_info);
                  if (args.add_gold != null && Number(args.add_gold) > 0) {
                    _land.playShellAnim(args.add_gold);
                  }
                } else {
                  _land.onPickUp(args);
                }
                break;
              }
            }
            this.host.updateOneKeyGetBtn();
          }
        };
        _proto.C2SFarmSellAllLand = function C2SFarmSellAllLand(_evt, data) {
          if (!oops.net.checkErrorCodeOK(data.error_code)) {
            return;
          }
          for (var j = 0; j < data.land_list.length; j++) {
            var land_info = data.land_list[j];
            for (var i = 0; i < this.host.lands.length; i++) {
              var land = this.host.lands[i];
              if (land.land_info.id == land_info.id) {
                land.onSellLand();
                if (this.host.plantCDTips.node.active && this.host.plantCDTips.land == land) {
                  this.host.plantCDTips.hideTips();
                }
                if (this.host.plantTips.node.active && this.host.plantTips.land == land) {
                  this.host.plantTips.hideTips();
                }
              }
            }
          }
          this.host.last_selected_land = null;
          this.host.updateOneKeyGetBtn();
        };
        _proto.C2SVistUserInfo = function C2SVistUserInfo(_evt, data) {
          if (!oops.net.checkErrorCodeOK(data.error_code)) {
            CommonHelper.hideWaiting();
            if (FarmModel.inst.isReconnectingVisit()) {
              FarmModel.inst.clearReconnectVisitRestore();
              this.host.enterMyFarm();
            }
            oops.login.finishBackgroundReconnect();
            return;
          }
          FarmModel.inst.visit_bio = data;
          if (data.left_quota != null) {
            FarmModel.inst.setStealLeftQuota(data.left_quota);
          }
          this.host.updateStealCountUI();
        };
        _proto.S2CFarmInfo = function S2CFarmInfo(_evt, data) {
          if (data.uid == oops.login.user_info.uid) {
            if (FarmModel.inst.isReconnectingVisit()) {
              return;
            }
            this.host.enterMyFarm();
            if (oops.login.isReconnectFromBackground()) {
              oops.login.finishBackgroundReconnect();
            }
          } else {
            FarmModel.inst.clearReconnectVisitRestore();
            this.host.enterOtherFarm(data);
            CommonHelper.hideWaiting();
            oops.login.finishBackgroundReconnect();
          }
        };
        _proto.S2CFarmSeedVisibility = function S2CFarmSeedVisibility(_evt, data) {
          oops.log.logView('S2CFarmSeedVisibility: ' + data);
          this.host.refreshSeedVisibilityAfterPush();
        };
        _proto.C2SFarmUseFertilizer = function C2SFarmUseFertilizer(_evt, data) {
          if (!oops.net.checkErrorCodeOK(data.error_code)) {
            return;
          }
          for (var j = 0; j < data.land_list.length; j++) {
            var land_info = data.land_list[j];
            for (var i = 0; i < this.host.lands.length; i++) {
              var land = this.host.lands[i];
              if (land.land_info.id == land_info.id) {
                land.onUseFertilizer(data);
              }
            }
          }
          oops.bag.setFertilizerCDEndTime(data.cd_end_time);
          oops.bag.setPropNum(data.prop_id, data.left_quantity);
          this.host.getFertilizerComponent().updateFertilizerInfo();
          this.host.plantTips.hideTips();
          this.host.plantCDTips.hideTips();
        };
        _proto.C2SBackpackData = function C2SBackpackData(_evt, data) {
          if (!oops.net.checkErrorCodeOK(data.error_code)) {
            return;
          }
          this.host.getFertilizerComponent().updateFertilizerInfo();
        };
        _proto.handlePlantMature = function handlePlantMature(_evt, maturedLand) {
          var _this$host$selectNode;
          this.host.updateOneKeyGetBtn();
          if (!((_this$host$selectNode = this.host.selectNode) != null && _this$host$selectNode.active) || maturedLand == null) {
            return;
          }
          if (this.host.selectNode.parent === maturedLand.node) {
            this.host.showSelectOnLand(maturedLand);
            if (this.host.plantTips.node.active && this.host.plantTips.land === maturedLand) {
              this.host.plantTips.hideTips();
            }
          }
        };
        _proto.handleGameEnter = function handleGameEnter() {
          this.host.resetDragState();
        };
        _proto.handleGameExit = function handleGameExit() {
          this.host.resetDragState();
        };
        _proto.handleNetConnect = function handleNetConnect() {
          this.host.resetDragState();
          this.host.clearReconnectLocks();
          if (FarmModel.inst.is_my_farm) {
            this.host.refreshSeedPanelAfterReconnect();
            oops.bag.reqBagpackData();
            return;
          }
          var visit_bio = FarmModel.inst.visit_bio;
          if ((visit_bio == null ? void 0 : visit_bio.account_id) == null) {
            if (oops.login.isReconnectFromBackground()) {
              oops.login.finishBackgroundReconnect();
            }
            return;
          }
          FarmModel.inst.beginReconnectVisitRestore();
          if (!oops.login.isReconnectFromBackground()) {
            CommonHelper.showWaiting();
          }
          FarmModel.inst.reqFarmUserInfo(visit_bio.account_id);
        };
        _proto.handleGoToMyFarm = function handleGoToMyFarm() {
          this.host.onClickHome();
        };
        return FarmViewNetwork;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmViewSideUI.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './Oops.ts', './UIDef.ts', './FarmModel.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, oops, UIDef, FarmModel;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      FarmModel = module.FarmModel;
    }],
    execute: function () {
      cclegacy._RF.push({}, "0c06fWi+AJEWaNRMtIb7WEk", "FarmViewSideUI", undefined);
      /**
       * 广播 / 邀请 / 排行榜等延迟侧栏 UI。
       * 首屏后 defer 加载，任务跳转可走 ensureFarmExtraUI 立即加载。
       */
      var FarmViewSideUI = exports('FarmViewSideUI', /*#__PURE__*/function () {
        function FarmViewSideUI(host) {
          this.host = void 0;
          this._loaded = false;
          this._loading = false;
          this._readyCallbacks = [];
          this._scheduleToken = 0;
          this.host = host;
        }

        /** 任务跳转等：农场团队邀请面板未展开时自动打开 */
        var _proto = FarmViewSideUI.prototype;
        _proto.tryOpenInvitePanel = function tryOpenInvitePanel() {
          this.ensureFarmExtraUI(function () {
            var _oops$ui$getUI;
            (_oops$ui$getUI = oops.ui.getUI(UIDef.FarmInvite)) == null || _oops$ui$getUI.tryOpenPanel();
          });
        }

        /** 任务跳转等：排行榜侧栏未展开时自动打开（如 steal 偷取任务） */;
        _proto.tryOpenRankPanel = function tryOpenRankPanel() {
          this.ensureFarmExtraUI(function () {
            var _oops$ui$getUI2;
            (_oops$ui$getUI2 = oops.ui.getUI(UIDef.FarmRank)) == null || _oops$ui$getUI2.tryOpenPanel();
          });
        }

        /** 首帧渲染完成后延迟加载广播/排行榜，避免阻塞农场首屏 */;
        _proto.scheduleFarmExtraUI = function scheduleFarmExtraUI() {
          var _this = this;
          if (this._loaded || this._loading) {
            return;
          }
          var token = ++this._scheduleToken;
          this.host.scheduleOnce(function () {
            if (!_this.host.isValid || _this._loaded || _this._loading || token !== _this._scheduleToken) {
              return;
            }
            _this.host.scheduleOnce(function () {
              if (!_this.host.isValid || _this._loaded || _this._loading || token !== _this._scheduleToken) {
                return;
              }
              _this.showFarmExtraUI();
            }, FarmViewSideUI.FARM_EXTRA_UI_DEFER_SEC);
          }, 0);
        }

        /** 任务跳转等需立即展示侧栏/广播时调用 */;
        _proto.ensureFarmExtraUI = function ensureFarmExtraUI(onReady) {
          if (this._loaded) {
            onReady == null || onReady();
            return;
          }
          this._scheduleToken++;
          this.showFarmExtraUI(onReady);
        }

        /** 进入自己农场后重试侧栏「My Team」头像 */;
        _proto.retryInviteSelfHead = function retryInviteSelfHead() {
          var _oops$ui$getUI3;
          (_oops$ui$getUI3 = oops.ui.getUI(UIDef.FarmInvite)) == null || _oops$ui$getUI3.retrySelfHead();
        }

        /** 邀请侧栏：仅在自己农场显示入口（排行榜始终可见） */;
        _proto.updateExtraSidePanels = function updateExtraSidePanels() {
          var _oops$ui$getUI4;
          (_oops$ui$getUI4 = oops.ui.getUI(UIDef.FarmInvite)) == null || _oops$ui$getUI4.setSideEntryVisible(FarmModel.inst.is_my_farm);
        }

        /** 面板关闭时取消延迟并隐藏侧栏 UI */;
        _proto.dispose = function dispose() {
          this._scheduleToken++;
          this._readyCallbacks = [];
          oops.ui.hideUI(UIDef.FarmRank);
          oops.ui.hideUI(UIDef.FarmInvite);
          oops.ui.hideUI(UIDef.BroadCast);
        };
        _proto.showFarmExtraUI = function showFarmExtraUI(onReady) {
          var _this2 = this;
          if (this._loaded) {
            onReady == null || onReady();
            return;
          }
          if (onReady) {
            this._readyCallbacks.push(onReady);
          }
          if (this._loading) {
            return;
          }
          this._loading = true;
          var pending = 0;
          var finish = function finish() {
            _this2._loading = false;
            if (!_this2.host.isValid) {
              _this2._readyCallbacks = [];
              return;
            }
            _this2._loaded = true;
            _this2.updateExtraSidePanels();
            var callbacks = _this2._readyCallbacks;
            _this2._readyCallbacks = [];
            for (var _iterator = _createForOfIteratorHelperLoose(callbacks), _step; !(_step = _iterator()).done;) {
              var cb = _step.value;
              cb();
            }
          };
          var checkDone = function checkDone() {
            pending--;
            if (pending <= 0) {
              finish();
            }
          };
          if (!oops.ui.isShowing(UIDef.BroadCast)) {
            pending++;
            oops.ui.showUI(UIDef.BroadCast, null, checkDone);
          }
          if (!oops.ui.isShowing(UIDef.FarmInvite)) {
            pending++;
            oops.ui.showUI(UIDef.FarmInvite, null, checkDone);
          }
          if (!oops.ui.isShowing(UIDef.FarmRank)) {
            pending++;
            oops.ui.showUI(UIDef.FarmRank, null, checkDone);
          }
          if (pending === 0) {
            finish();
          }
        };
        return FarmViewSideUI;
      }());
      FarmViewSideUI.FARM_EXTRA_UI_DEFER_SEC = 0.5;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FertilizerAnimItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './FertilizerDustEffect.ts', './Oops.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, v3, Sprite, Tween, UIOpacity, tween, UITransform, Component, FertilizerDustEffect, oops;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      v3 = module.v3;
      Sprite = module.Sprite;
      Tween = module.Tween;
      UIOpacity = module.UIOpacity;
      tween = module.tween;
      UITransform = module.UITransform;
      Component = module.Component;
    }, null, function (module) {
      FertilizerDustEffect = module.FertilizerDustEffect;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "73f21XFe9NLA6eN9JvY15xj", "FertilizerAnimItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** 化肥图标相对初始位置，落在种子旁（偏高、偏右） */
      var OFFSET_BESIDE_SEED_X = 150;
      var OFFSET_BESIDE_SEED_Y = 150;
      var APPROACH_DURATION = 0.22;

      /** 左右摇摆两下：绕 Z 轴摆动幅度与每半摆时长 */
      var SWAY_ANGLE = 14;
      var SWAY_HALF_DURATION = 0.11;

      /** 向左倾倒一下（朝种子方向） */
      var POUR_DOWN_DURATION = 0.32;
      var POUR_ANGLE = 50;
      var POUR_DIP_X = -12;
      var POUR_DIP_Y = -10;
      var FADE_DURATION = 0.28;
      /** icon 局部：倾倒口（桶身左上方，勿贴顶） */
      var MOUTH_LOCAL = v3(-50, 32, 0);
      var FertilizerAnimItem = exports('FertilizerAnimItem', (_dec = ccclass('FertilizerAnimItem'), _dec2 = property(Sprite), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(FertilizerAnimItem, _Component);
        function FertilizerAnimItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "icon", _descriptor, _assertThisInitialized(_this));
          _this._originPos = null;
          _this._originScale = null;
          _this._originAngle = 0;
          _this._besidePos = null;
          _this._dustRoot = null;
          return _this;
        }
        var _proto = FertilizerAnimItem.prototype;
        _proto.onLoad = function onLoad() {
          this.cacheOriginTransform();
        };
        _proto.cacheOriginTransform = function cacheOriginTransform() {
          var _this$icon;
          if (!((_this$icon = this.icon) != null && _this$icon.node)) {
            return;
          }
          this._originPos = this.icon.node.position.clone();
          this._originScale = this.icon.node.scale.clone();
          this._originAngle = this.icon.node.angle;
        };
        _proto.resetIconTransform = function resetIconTransform() {
          var _this$icon2;
          if (!((_this$icon2 = this.icon) != null && _this$icon2.node) || !this._originPos || !this._originScale) {
            return;
          }
          Tween.stopAllByTarget(this.icon.node);
          var opacity = this.icon.node.getComponent(UIOpacity);
          if (opacity != null) {
            Tween.stopAllByTarget(opacity);
            opacity.opacity = 255;
          }
          this.icon.node.setPosition(this._originPos);
          this.icon.node.setScale(this._originScale);
          this.icon.node.angle = this._originAngle;
        };
        _proto.playAnimation = function playAnimation() {
          var _this2 = this;
          if (!this._originPos) {
            this.cacheOriginTransform();
          }
          this.unscheduleAllCallbacks();
          this.clearDustEffect();
          this.resetIconTransform();
          var node = this.icon.node;
          var fromPos = this._originPos;
          this._besidePos = v3(fromPos.x + OFFSET_BESIDE_SEED_X, fromPos.y + OFFSET_BESIDE_SEED_Y, fromPos.z);
          var baseAngle = this._originAngle;
          tween(node).to(APPROACH_DURATION, {
            position: this._besidePos
          }, {
            easing: 'sineOut'
          }).to(SWAY_HALF_DURATION, {
            angle: baseAngle + SWAY_ANGLE
          }, {
            easing: 'sineInOut'
          }).to(SWAY_HALF_DURATION, {
            angle: baseAngle - SWAY_ANGLE
          }, {
            easing: 'sineInOut'
          }).to(SWAY_HALF_DURATION, {
            angle: baseAngle + SWAY_ANGLE
          }, {
            easing: 'sineInOut'
          }).to(SWAY_HALF_DURATION, {
            angle: baseAngle - SWAY_ANGLE
          }, {
            easing: 'sineInOut'
          }).to(SWAY_HALF_DURATION, {
            angle: baseAngle
          }, {
            easing: 'sineInOut'
          }).call(function () {
            return _this2.playPour();
          }).start();
        }

        /** 向左倾倒一下，随后淡出回收 */;
        _proto.playPour = function playPour() {
          var _node$getComponent,
            _this3 = this;
          var node = this.icon.node;
          var beside = this._besidePos;
          var baseAngle = this._originAngle;
          var pourPos = v3(beside.x + POUR_DIP_X, beside.y + POUR_DIP_Y, beside.z);
          var uiOpacity = (_node$getComponent = node.getComponent(UIOpacity)) != null ? _node$getComponent : node.addComponent(UIOpacity);
          uiOpacity.opacity = 255;
          this.clearDustEffect();
          // 种子/作物在动画根节点原点附近；颗粒从袋口上方洒落到该位置
          var seedTarget = v3(0, -12, 0);
          this._dustRoot = FertilizerDustEffect.play(this.node, node, MOUTH_LOCAL, seedTarget);
          tween(node).parallel(tween().to(POUR_DOWN_DURATION, {
            angle: baseAngle + POUR_ANGLE
          }, {
            easing: 'quadIn'
          }), tween().to(POUR_DOWN_DURATION, {
            position: pourPos
          }, {
            easing: 'quadIn'
          })).delay(0.08).call(function () {
            tween(uiOpacity).to(FADE_DURATION, {
              opacity: 0
            }, {
              easing: 'quadIn'
            }).call(function () {
              return _this3.release();
            }).start();
          }).start();
        };
        _proto.clearDustEffect = function clearDustEffect() {
          FertilizerDustEffect.stop(this._dustRoot);
          this._dustRoot = null;
        };
        _proto.release = function release() {
          this.detachDustToPlant();
          this.resetIconTransform();
          oops.pool.put(this.node);
        }

        /** 化肥节点回池前把粉尘挂到 plant，避免落地 puff 尚未播放就被销毁 */;
        _proto.detachDustToPlant = function detachDustToPlant() {
          var dust = this._dustRoot;
          this._dustRoot = null;
          if (!(dust != null && dust.isValid)) {
            return;
          }
          var plant = this.node.parent;
          if (!(plant != null && plant.isValid)) {
            FertilizerDustEffect.stop(dust);
            return;
          }
          var dustUi = dust.getComponent(UITransform);
          var plantUi = plant.getComponent(UITransform);
          if (dustUi != null && plantUi != null) {
            var world = dustUi.convertToWorldSpaceAR(v3(0, 0, 0));
            dust.removeFromParent();
            plant.addChild(dust);
            dust.setSiblingIndex(plant.children.length - 1);
            dust.setPosition(plantUi.convertToNodeSpaceAR(world));
          } else {
            dust.removeFromParent();
            plant.addChild(dust);
          }
        };
        _proto.onDisable = function onDisable() {
          var _this$_dustRoot, _this$icon3;
          if ((_this$_dustRoot = this._dustRoot) != null && _this$_dustRoot.isValid && this._dustRoot.parent === this.node) {
            this.clearDustEffect();
          } else {
            this._dustRoot = null;
          }
          this.unscheduleAllCallbacks();
          if ((_this$icon3 = this.icon) != null && _this$icon3.node) {
            Tween.stopAllByTarget(this.icon.node);
            var opacity = this.icon.node.getComponent(UIOpacity);
            if (opacity != null) {
              Tween.stopAllByTarget(opacity);
            }
          }
        };
        return FertilizerAnimItem;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FertilizerDustEffect.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './Constant.ts', './Oops.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, Node, UITransform, tween, Tween, UIOpacity, SpriteFrame, Color, v3, Sprite, Constant, oops;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Node = module.Node;
      UITransform = module.UITransform;
      tween = module.tween;
      Tween = module.Tween;
      UIOpacity = module.UIOpacity;
      SpriteFrame = module.SpriteFrame;
      Color = module.Color;
      v3 = module.v3;
      Sprite = module.Sprite;
    }, null, function (module) {
      Constant = module.Constant;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      exports('fertilizerDustTotalDuration', fertilizerDustTotalDuration);
      cclegacy._RF.push({}, "a8c3eHyS11uf4CRorPE1eb3", "FertilizerDustEffect", undefined);
      var DUST_BUNDLE = Constant.bundle_type.Farm;
      var DUST_TEXTURE_PATH = 'texture/farmHall';
      var DUST_SPRITE_NAME = 'img_huafei1';
      var STREAM_DURATION = 0.32;
      var WAVE_COUNT = 8;
      var PARTICLES_PER_WAVE = 6;
      var PARTICLE_FALL_DURATION = 0.48;
      var PUFF_DURATION = 0.42;
      /** 落地扬尘：等洒落结束且颗粒落稳后再出现 */
      var PUFF_LAND_DELAY = STREAM_DURATION + PARTICLE_FALL_DURATION * 0.55;

      /** 粉尘节点自毁前总时长（化肥动画回收时需把粉尘挂到地块上） */
      function fertilizerDustTotalDuration() {
        return PUFF_LAND_DELAY + PUFF_DURATION + 0.1;
      }

      /** 相对袋口略抬高（根节点坐标） */
      var SPAWN_Y_ABOVE_MOUTH = 8;
      var SPAWN_X_OFFSET = -6;
      var SPAWN_X_JITTER = 22;
      var SPAWN_Y_JITTER = 12;
      /** 落点相对种子中心散布 */
      var LAND_X_JITTER = 50;
      var LAND_Y_JITTER = 28;
      /** 下落中段横向飘散幅度 */
      var MID_DRIFT_X = 38;
      var FertilizerDustEffect = exports('FertilizerDustEffect', /*#__PURE__*/function () {
        function FertilizerDustEffect() {}
        FertilizerDustEffect.play = function play(attachRoot, iconNode, mouthLocal, seedTarget) {
          var root = new Node('fertilizer_dust');
          root.layer = attachRoot.layer;
          root.addComponent(UITransform);
          attachRoot.addChild(root);
          root.setSiblingIndex(attachRoot.children.length - 1);
          var spawn = function spawn(spriteFrame) {
            if (!root.isValid || !iconNode.isValid) {
              return;
            }
            var _loop = function _loop(wave) {
              var waveDelay = wave / WAVE_COUNT * STREAM_DURATION;
              tween(root).delay(waveDelay).call(function () {
                if (!root.isValid || !iconNode.isValid) {
                  return;
                }
                var mouth = FertilizerDustEffect.getMouthInParent(attachRoot, iconNode, mouthLocal);
                for (var j = 0; j < PARTICLES_PER_WAVE; j++) {
                  var idx = wave * PARTICLES_PER_WAVE + j;
                  FertilizerDustEffect.playParticle(root, mouth, seedTarget, idx, spriteFrame);
                }
              }).start();
            };
            for (var wave = 0; wave < WAVE_COUNT; wave++) {
              _loop(wave);
            }
            tween(root).delay(PUFF_LAND_DELAY).call(function () {
              if (root.isValid) {
                FertilizerDustEffect.playPuff(root, seedTarget, spriteFrame);
              }
            }).start();
          };
          FertilizerDustEffect.loadDustSprite(function (spriteFrame) {
            if (spriteFrame && root.isValid) {
              spawn(spriteFrame);
            }
          });
          var life = fertilizerDustTotalDuration();
          tween(root).delay(life).call(function () {
            if (root.isValid) {
              root.destroy();
            }
          }).start();
          return root;
        };
        FertilizerDustEffect.stop = function stop(root) {
          if (!(root != null && root.isValid)) {
            return;
          }
          Tween.stopAllByTarget(root);
          var children = root.children.slice();
          for (var _iterator = _createForOfIteratorHelperLoose(children), _step; !(_step = _iterator()).done;) {
            var child = _step.value;
            Tween.stopAllByTarget(child);
            var opacity = child.getComponent(UIOpacity);
            if (opacity != null) {
              Tween.stopAllByTarget(opacity);
            }
          }
          root.destroy();
        };
        FertilizerDustEffect.loadDustSprite = function loadDustSprite(onReady) {
          var path = DUST_TEXTURE_PATH + "/" + DUST_SPRITE_NAME + "/spriteFrame";
          oops.res.load(DUST_BUNDLE, path, SpriteFrame, function (err, sf) {
            onReady(err ? null : sf != null ? sf : null);
          });
        };
        FertilizerDustEffect.getMouthInParent = function getMouthInParent(attachRoot, iconNode, mouthLocal) {
          var iconUi = iconNode.getComponent(UITransform);
          var rootUi = attachRoot.getComponent(UITransform);
          if (iconUi == null || rootUi == null) {
            return mouthLocal.clone();
          }
          var world = iconUi.convertToWorldSpaceAR(mouthLocal);
          return rootUi.convertToNodeSpaceAR(world);
        };
        FertilizerDustEffect.playPuff = function playPuff(parent, seedTarget, spriteFrame) {
          if (!parent.isValid) {
            return;
          }
          var landX = seedTarget.x + (Math.random() - 0.5) * LAND_X_JITTER * 1.2;
          var landY = seedTarget.y + (Math.random() - 0.5) * LAND_Y_JITTER * 1.2;
          var node = FertilizerDustEffect.createSprite(parent, spriteFrame, 110, new Color(255, 255, 255, 230));
          node.setPosition(v3(landX, landY, 0));
          var opacity = node.getComponent(UIOpacity);
          opacity.opacity = 200;
          node.setScale(v3(0.3, 0.3, 1));
          tween(node).to(PUFF_DURATION, {
            scale: v3(1.5, 1.05, 1)
          }, {
            easing: 'sineOut'
          }).start();
          tween(opacity).to(PUFF_DURATION, {
            opacity: 0
          }, {
            easing: 'quadIn'
          }).start();
        };
        FertilizerDustEffect.playParticle = function playParticle(parent, mouth, seedTarget, index, spriteFrame) {
          if (!parent.isValid) {
            return;
          }
          var size = 20 + index % 5 * 6;
          var node = FertilizerDustEffect.createSprite(parent, spriteFrame, size, new Color(255, 255, 255, 255));
          var startX = mouth.x + SPAWN_X_OFFSET + (Math.random() - 0.5) * SPAWN_X_JITTER;
          var startY = mouth.y + SPAWN_Y_ABOVE_MOUTH + Math.random() * SPAWN_Y_JITTER;
          var endX = seedTarget.x + (Math.random() - 0.5) * LAND_X_JITTER;
          var endY = seedTarget.y + (Math.random() - 0.5) * LAND_Y_JITTER;
          var driftX = (Math.random() - 0.5) * MID_DRIFT_X;
          node.setPosition(v3(startX, startY, 0));
          node.setScale(v3(0.42 + Math.random() * 0.12, 0.42 + Math.random() * 0.12, 1));
          var opacity = node.getComponent(UIOpacity);
          opacity.opacity = 0;
          var fallDur = PARTICLE_FALL_DURATION + Math.random() * 0.08;
          tween(node).to(fallDur, {}, {
            easing: 'linear',
            onUpdate: function onUpdate(_target, ratio) {
              if (!node.isValid) {
                return;
              }
              var p = ratio != null ? ratio : 0;
              var x = startX + (endX - startX) * p + driftX * Math.sin(p * Math.PI);
              var y = startY + (endY - startY) * p * p;
              node.setPosition(x, y, 0);
            }
          }).start();
          tween(node).to(fallDur, {
            scale: v3(0.16, 0.16, 1)
          }, {
            easing: 'sineIn'
          }).start();
          tween(opacity).to(0.04, {
            opacity: 255
          }).to(fallDur * 0.5, {
            opacity: 200
          }).to(fallDur * 0.46, {
            opacity: 0
          }, {
            easing: 'quadIn'
          }).start();
        };
        FertilizerDustEffect.createSprite = function createSprite(parent, spriteFrame, size, color) {
          var node = new Node('dust_particle');
          node.layer = parent.layer;
          var ui = node.addComponent(UITransform);
          ui.setContentSize(size, size);
          ui.setAnchorPoint(0.5, 0.5);
          var sprite = node.addComponent(Sprite);
          sprite.sizeMode = Sprite.SizeMode.CUSTOM;
          sprite.spriteFrame = spriteFrame;
          sprite.color = color;
          node.addComponent(UIOpacity);
          parent.addChild(node);
          node.setSiblingIndex(parent.children.length - 1);
          return node;
        };
        return FertilizerDustEffect;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameHistoryView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FormatUtil.ts', './SelectType.ts', './HistoryItem.ts', './index7.ts', './ListView.ts', './CommonHelper.ts', './EventMessage.ts', './Constant.ts', './FlowModel.ts', './SelectDateView.ts', './DateDefines.ts', './Oops.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, instantiate, Animation, FormatUtil, SelectType, HistoryItem, ListView, CommonHelper, NetEvt, Constant, FlowModel, SelectDateView, getCurrentDateFormatted, EarnMoneySelectDateViewType, oops, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Node = module.Node;
      instantiate = module.instantiate;
      Animation = module.Animation;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      SelectType = module.SelectType;
    }, function (module) {
      HistoryItem = module.HistoryItem;
    }, null, function (module) {
      ListView = module.ListView;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      FlowModel = module.FlowModel;
    }, function (module) {
      SelectDateView = module.SelectDateView;
    }, function (module) {
      getCurrentDateFormatted = module.getCurrentDateFormatted;
      EarnMoneySelectDateViewType = module.EarnMoneySelectDateViewType;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _class3;
      cclegacy._RF.push({}, "1ce9ePIKSlDbpz5y5RsGq2h", "GameHistoryView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var GameHistoryView = exports('GameHistoryView', (_dec = ccclass('GameHistoryView'), _dec2 = property(Label), _dec3 = property(ListView), _dec4 = property(SelectType), _dec5 = property(Node), _dec6 = property(Label), _dec(_class = (_class2 = (_class3 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(GameHistoryView, _BasePanel);
        function GameHistoryView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "selectDateLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "listView", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectType", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "emptyTIps", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectTypeLabel", _descriptor5, _assertThisInitialized(_this));
          _this.is_req_data = false;
          _this.to = void 0;
          _this.curSelectDate = void 0;
          _this.curSelectType = 0;
          //0 所有 1 收入 2 支出
          _this.onClosePanel = void 0;
          /** 首屏打开动画未结束前，暂缓刷新列表 */
          _this._deferListRefreshUntilShowAnimEnd = false;
          /** 数据已回包，待动画结束后刷新 */
          _this._pendingListRefresh = false;
          /** 请求失败，待动画结束后展示空态 */
          _this._pendingListRefreshFailed = false;
          return _this;
        }
        var _proto = GameHistoryView.prototype;
        _proto.onCreated = function onCreated(args) {
          this.curSelectDate = getCurrentDateFormatted();
          this.curSelectType = 0;
          var date = new Date(this.curSelectDate.replace(/-/g, "/"));
          this.to = FormatUtil.getDayEndTimestamp(date).toString();
        };
        _proto.onShow = function onShow(args) {
          this.listView.setUpdateDataFun(this.onHistoryUpdateData.bind(this));

          // 进入即请求；列表刷新延后到打开动画结束，避免与动画抢帧
          this._deferListRefreshUntilShowAnimEnd = true;
          this._pendingListRefresh = false;
          this._pendingListRefreshFailed = false;
          this.scheduleShowAnimEnd();
          this.reqMoneyFlow();
          this.selectType.onSelectType = this.onSelectType.bind(this);
          this.selectTypeLabel.string = oops.language.getLangByID("farm_history_all");
          this.selectDateLabel.string = this.curSelectDate;
          this.listView.pullUp(this.onHistoryPullUp, this);
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this.on(NetEvt.req_money_flow, this.onReqMoneyFlow, this);
          this.on(NetEvt.req_money_flow_failed, this.onFailed, this);
        };
        _proto.onClickClose = function onClickClose() {
          this.close();
        };
        _proto.onHistoryUpdateData = function onHistoryUpdateData(idx, data, item) {
          var itemComponent = item.getComponent(HistoryItem);
          itemComponent.onUpdateData(idx, data);
        };
        _proto.onClickDate = function onClickDate() {
          var _this2 = this;
          oops.res.load(Constant.bundle_type.Farm, "ui/SelectDateView", function (err, prefab) {
            if (prefab) {
              var node = instantiate(prefab);
              node.parent = _this2.node;
              node.getComponent(SelectDateView).setScrollType(EarnMoneySelectDateViewType.YMD, _this2.curSelectDate);
              node.getComponent(SelectDateView).setConfirmFun(function (selectDate) {
                oops.log.logView("回传选中的时间========" + selectDate);
                _this2.curSelectDate = selectDate;
                //帮我把selectDate 转化成秒
                var date = new Date(_this2.curSelectDate.replace(/-/g, "/"));
                _this2.to = FormatUtil.getDayEndTimestamp(date).toString();
                _this2.selectDateLabel.string = _this2.curSelectDate;
                _this2.reqMoneyFlow();
              });
            }
          });
        };
        _proto.onClickSelectType = function onClickSelectType() {
          this.selectType.show();
        };
        _proto.onHistoryPullUp = function onHistoryPullUp() {
          if (this.is_req_data) {
            return;
          }
          if (FlowModel.inst.cur_page_money_flows == null || FlowModel.inst.cur_page_money_flows.HasMore == 0) {
            return;
          }
          this.reqMoneyFlow(FlowModel.inst.getNextPageIdx());
        };
        _proto.onReqMoneyFlow = function onReqMoneyFlow(evt, data) {
          CommonHelper.hideWaiting();
          this.is_req_data = false; //重置请求状态
          if (this._deferListRefreshUntilShowAnimEnd && FlowModel.inst.isFirstReq) {
            this._pendingListRefresh = true;
            this._pendingListRefreshFailed = false;
            return;
          }
          this.applyListRefresh(FlowModel.inst.isFirstReq);
        };
        _proto.onFailed = function onFailed() {
          this.is_req_data = false; //重置请求状态
          CommonHelper.hideWaiting();
          if (this._deferListRefreshUntilShowAnimEnd) {
            this._pendingListRefreshFailed = true;
            this._pendingListRefresh = false;
            return;
          }
          this.applyListRefreshFailed();
        };
        _proto.onSelectType = function onSelectType(index, start, end) {
          if (this.curSelectType == index) {
            return;
          }
          this.curSelectType = index;
          this.selectType.node.active = false;
          this.reqMoneyFlow();
          CommonHelper.showWaiting();
          if (index == 0) {
            this.selectTypeLabel.string = oops.language.getLangByID("farm_history_all");
          } else if (index == 1) {
            this.selectTypeLabel.string = oops.language.getLangByID("farm_history_income");
          } else if (index == 2) {
            this.selectTypeLabel.string = oops.language.getLangByID("farm_history_expense");
          }
        };
        _proto.reqMoneyFlow = function reqMoneyFlow(idx) {
          if (idx === void 0) {
            idx = 0;
          }
          FlowModel.inst.reqMoneyFlow(Constant.money_type.gold, idx, this.curSelectType, this.to);
          this.is_req_data = true;
        }

        /** 监听 panel_show_1 结束后再刷新首屏列表 */;
        _proto.scheduleShowAnimEnd = function scheduleShowAnimEnd() {
          var animation = this.getComponent(Animation);
          if ((animation == null ? void 0 : animation.defaultClip) != null && animation.playOnLoad) {
            animation.once(Animation.EventType.FINISHED, this.onShowAnimEnd, this);
            this.scheduleOnce(this.onShowAnimEnd, GameHistoryView.SHOW_ANIM_DURATION_SEC);
            return;
          }
          this.onShowAnimEnd();
        };
        _proto.onShowAnimEnd = function onShowAnimEnd() {
          if (!this.isValid || !this._deferListRefreshUntilShowAnimEnd) {
            return;
          }
          this._deferListRefreshUntilShowAnimEnd = false;
          if (this._pendingListRefreshFailed) {
            this._pendingListRefreshFailed = false;
            this.applyListRefreshFailed();
            return;
          }
          if (this._pendingListRefresh) {
            this._pendingListRefresh = false;
            this.applyListRefresh(true);
          }
        };
        _proto.applyListRefresh = function applyListRefresh(isFirstReq) {
          var flowsData = FlowModel.inst.getMoneyFlows(this.curSelectType);
          if (isFirstReq) {
            this.listView.initDatas(flowsData);
          } else {
            this.listView.appendDatas(flowsData);
          }
          this.emptyTIps.active = flowsData == null || flowsData.length === 0;
        };
        _proto.applyListRefreshFailed = function applyListRefreshFailed() {
          this.emptyTIps.active = FlowModel.inst.cur_page_money_flows == null || FlowModel.inst.cur_page_money_flows.flows.length === 0;
          this.listView.initDatas([]);
        };
        _proto.onDispose = function onDispose() {
          this.unschedule(this.onShowAnimEnd);
          if (this.onClosePanel) {
            this.onClosePanel();
          }
        };
        return GameHistoryView;
      }(BasePanel), _class3.SHOW_ANIM_DURATION_SEC = 0.26, _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "selectDateLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "listView", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "selectType", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "emptyTIps", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "selectTypeLabel", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GuideView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './EventMessage.ts', './ViewUtil.ts', './Oops.ts', './UIDef.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Mask, UITransform, Node, Label, BlockInputEvents, tween, Vec3, InterEvt, ViewUtil, oops, UIDef, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Mask = module.Mask;
      UITransform = module.UITransform;
      Node = module.Node;
      Label = module.Label;
      BlockInputEvents = module.BlockInputEvents;
      tween = module.tween;
      Vec3 = module.Vec3;
    }, null, function (module) {
      InterEvt = module.InterEvt;
    }, function (module) {
      ViewUtil = module.ViewUtil;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14;
      cclegacy._RF.push({}, "6a271oMwwhL84KiGpRndwDJ", "GuideView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var guideList = new Map([[2, function () {
        oops.message.dispatchEvent(InterEvt.open_land);
      }], [3, function () {
        oops.message.dispatchEvent(InterEvt.click_land_1);
      }], [6, function () {
        oops.message.dispatchEvent(InterEvt.click_land_2);
      }], [8, function () {
        oops.message.dispatchEvent(InterEvt.click_land_3);
      }], [9, function () {
        oops.message.dispatchEvent(InterEvt.click_rank_player);
      }], [10, function () {
        oops.message.dispatchEvent(InterEvt.click_land_steal);
      }], [11, function () {
        oops.message.dispatchEvent(InterEvt.go_to_my_farm);
        oops.ui.hideUI(UIDef.Guide);
        oops.ui.hideUI(UIDef.FarmGuide);
        oops.message.dispatchEvent(InterEvt.farm_guide_closed);
        oops.login.reqSetGuide(1);
      }]]);
      var GuideView = exports('GuideView', (_dec = ccclass('GuideView'), _dec2 = property(Mask), _dec3 = property(UITransform), _dec4 = property(Node), _dec5 = property(Label), _dec6 = property(UITransform), _dec7 = property(Node), _dec8 = property(Node), _dec9 = property(Node), _dec10 = property(Node), _dec11 = property(UITransform), _dec12 = property(Node), _dec13 = property(Label), _dec14 = property(Label), _dec15 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(GuideView, _BasePanel);
        function GuideView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "mask", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maskTrans", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "arrow", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "content", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "contentTrans", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "nextLabel", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mainNode", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rootNode", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "hand", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "btnNext", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "btnNext2", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mainContent1", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "mainContent2", _descriptor13, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "specialNode", _descriptor14, _assertThisInitialized(_this));
          _this.click_type = 0;
          _this.guide_config = null;
          _this.guide_pos = null;
          _this.blockInput = null;
          _this.blockInputs = [];
          return _this;
        }
        var _proto = GuideView.prototype;
        _proto.onCreated = function onCreated(args) {
          var start_id = args || 1;
          this.guide_config = oops.config.getGuideConfig(start_id);
          // BlockInputEvents 实际挂在 GuidePanel 的子节点上
          this.blockInput = this.node.getComponentInChildren(BlockInputEvents);
          // 可能不止一层拦截（prefab 内多个节点挂了 BlockInputEvents）
          this.blockInputs = this.node.getComponentsInChildren(BlockInputEvents);
        };
        _proto.onShow = function onShow(args) {
          var _this2 = this;
          var delay = this.guide_config.delay;
          delay = delay > 0 ? delay : 0.2;
          this.scheduleOnce(function () {
            _this2.setRectPosition();
            _this2.setArrowPosition();
            _this2.setHandPosition();
            _this2.setGuideContent();
            _this2.rootNode.active = true;
            _this2.playCircle();
          }, delay);
          // if (delay > 0) {
          // }
          // else {
          //     this.playCircle()
          // }
        };

        _proto.onInitEvent = function onInitEvent() {
          this.on(InterEvt.sow_seed_success, this.onSowSeedSuccess, this);
          this.on(InterEvt.plant_mature, this.onPlantMature, this);
          this.on(InterEvt.pick_up_success, this.onPickUpSuccess, this);
          this.on(InterEvt.guide_steal_success, this.onGuideStealSuccess, this);
        };
        _proto.onRefresh = function onRefresh() {
          this.unscheduleAllCallbacks();
          tween(this.hand).stop();
          tween(this.maskTrans).stop();
          tween(this.mainNode).stop();
          this.onShow();
        };
        _proto.playCircle = function playCircle() {
          // this.maskTrans.setContentSize
          if (this.guide_config.type != 0) {
            this.maskTrans.setContentSize(this.guide_pos.width + 300, this.guide_pos.height + 300);
            tween(this.maskTrans).to(0.3, {
              height: this.guide_pos.height,
              width: this.guide_pos.width
            }).start();
          } else {
            this.mainNode.scale = new Vec3(0.2, 0.2, 0.2);
            tween(this.mainNode).to(0.2, {
              scale: new Vec3(1, 1, 1)
            }).start();
          }
        };
        _proto.setRectPosition = function setRectPosition() {
          if (this.guide_config.type == 4) return;
          if (this.guide_config.type != 0) {
            this.mask.node.active = true;
            this.arrow.active = true;
            this.content.node.active = true;
            this.mainNode.active = false;
            this.specialNode.active = false;
            var panel = oops.ui.getUI(UIDef[this.guide_config.name]);
            if (panel != null) {
              var pos = ViewUtil.findNodeByName(this.guide_config.guideName, panel.node);
              if (pos != null) {
                var posTrans = pos.getComponent(UITransform);
                this.guide_pos = posTrans;
                this.mask.node.worldPosition = pos.worldPosition;
                this.maskTrans.setContentSize(posTrans.width, posTrans.height);
              }
            }
          } else {
            this.mask.node.active = false;
            this.arrow.active = false;
            this.content.node.active = false;
            this.mainNode.active = true;
            this.specialNode.active = false;
          }
        };
        _proto.setGuideContent = function setGuideContent() {
          if (this.guide_config.type == 0) {
            this.mainContent1.string = oops.language.getLangByID(this.guide_config.word1);
            this.mainContent2.string = oops.language.getLangByID(this.guide_config.word2);
          } else {
            if (this.guide_config.word2 != "") this.content.string = oops.language.getLangByID(this.guide_config.word2);else this.content.string = "";
          }
        };
        _proto.setHandPosition = function setHandPosition() {
          var _this3 = this;
          oops.log.logView(this.guide_config.type);
          if (this.guide_config.type == 2 || this.guide_config.type == 3) {
            if (this.blockInputs.length > 0) {
              for (var i = 0; i < this.blockInputs.length; i++) this.blockInputs[i].enabled = true;
            } else if (this.blockInput) {
              this.blockInput.enabled = true;
            }
            this.hand.active = true;
            this.nextLabel.active = false;
            this.hand.position = new Vec3(this.mask.node.position.x, this.mask.node.position.y + 50, 0);
            this.click_type = 1;
            // id 5 只等 plant_mature，不可点遮罩推进
            var waitForEvent = this.guide_config.next === 0 && !guideList.has(this.guide_config.id);
            this.btnNext.node.active = !waitForEvent;
            this.btnNext2.active = false;
            if (!waitForEvent) {
              this.btnNext.node.position = this.mask.node.position;
              this.btnNext.setContentSize(this.maskTrans.contentSize);
            }
          } else if (this.guide_config.type == 4) {
            oops.log.logView(this.guide_config.type);
            var fromPos, toPos;
            var panel = oops.ui.getUI(UIDef[this.guide_config.name]);
            if (panel != null) {
              var pos1 = ViewUtil.findNodeByName(this.guide_config.guideName, panel.node);
              var pos2 = ViewUtil.findNodeByName("guide2", panel.node);
              if (pos1 != null) {
                fromPos = pos1.worldPosition;
                toPos = pos2.worldPosition;
                this.hand.worldPosition = fromPos;
              }
            }
            this.content.node.active = false;
            if (this.blockInputs.length > 0) {
              for (var _i = 0; _i < this.blockInputs.length; _i++) this.blockInputs[_i].enabled = false;
            } else if (this.blockInput) {
              this.blockInput.enabled = false;
            }
            this.mask.node.active = false;
            this.nextLabel.active = false;
            this.btnNext.node.active = false;
            this.btnNext2.active = false;
            this.hand.active = true;
            this.specialNode.active = true;
            tween(this.hand).to(0.5, {
              worldPosition: toPos
            }).start();
            this.schedule(function () {
              _this3.hand.worldPosition = fromPos;
              tween(_this3.hand).to(0.5, {
                worldPosition: toPos
              }).start();
            }, 2, 100);
          } else {
            if (this.blockInput) this.blockInput.enabled = true;
            this.click_type = 0;
            this.nextLabel.active = true;
            this.hand.active = false;
            this.btnNext.node.active = false;
            this.btnNext2.active = true;
          }
        };
        _proto.setArrowPosition = function setArrowPosition() {
          if (this.guide_config.direction == 1) {
            this.arrow.active = true;
            // this.arrowTrans.anchorY = 1
            this.arrow.scale = new Vec3(-1, -1, 1);
            this.arrow.position = new Vec3(this.mask.node.position.x, this.mask.node.position.y - this.maskTrans.height / 2, 0);
            this.contentTrans.anchorY = 1;
            this.content.node.position = new Vec3(0, this.mask.node.position.y - this.maskTrans.height - 100, 0);
          } else if (this.guide_config.direction == 2) {
            this.arrow.active = true;
            // this.arrowTrans.anchorY = 0
            this.arrow.scale = new Vec3(1, 1, 1);
            this.arrow.position = new Vec3(this.mask.node.position.x, this.mask.node.position.y + this.maskTrans.height / 2, 0);
            this.contentTrans.anchorY = 0;
            this.content.node.position = new Vec3(0, this.mask.node.position.y + this.maskTrans.height / 2 + 100, 0);
          } else {
            this.arrow.active = false;
          }
        };
        _proto.onClickNext = function onClickNext(button, customEventData) {
          var type = Number(customEventData);
          // oops.log.logView("type == ", type)
          // oops.log.logView("click_type == ", this.click_type)
          if (type != this.click_type) return;
          // oops.login.reqSetGuide(this.guide_config.id)
          var info = guideList.get(this.guide_config.id);
          var next_id = this.guide_config.next;
          if (next_id > 0) {
            this.guide_config = oops.config.getGuideConfig(this.guide_config.next);
          }
          if (info != null) {
            this.rootNode.active = false;
            info();
            if (next_id > 0) this.onRefresh();else this.close();
          } else if (next_id > 0) {
            this.rootNode.active = false;
            this.onRefresh();
          } else {
            // next=0 且不在 guideList：靠 InterEvt 跳步（如 id 5 等成熟），误点不关闭
            return;
          }
        };
        _proto.onSowSeedSuccess = function onSowSeedSuccess() {
          this.unscheduleAllCallbacks();
          tween(this.hand).stop();
          this.hand.active = false;
          if (this.blockInputs.length > 0) {
            for (var i = 0; i < this.blockInputs.length; i++) this.blockInputs[i].enabled = true;
          } else if (this.blockInput) {
            this.blockInput.enabled = true;
          }
          this.guide_config = oops.config.getGuideConfig(5);
          this.rootNode.active = false;
          this.onRefresh();
        };
        _proto.onPlantMature = function onPlantMature() {
          this.guide_config = oops.config.getGuideConfig(6);
          this.onRefresh();
        };
        _proto.onPickUpSuccess = function onPickUpSuccess() {
          this.unscheduleAllCallbacks();
          tween(this.hand).stop();
          this.hand.active = false;
          if (this.blockInputs.length > 0) {
            for (var i = 0; i < this.blockInputs.length; i++) this.blockInputs[i].enabled = true;
          } else if (this.blockInput) {
            this.blockInput.enabled = true;
          }
          this.rootNode.active = false;
          this.guide_config = oops.config.getGuideConfig(8);
          this.onRefresh();
        };
        _proto.onGuideStealSuccess = function onGuideStealSuccess() {
          this.unscheduleAllCallbacks();
          tween(this.hand).stop();
          this.hand.active = false;
          if (this.blockInputs.length > 0) {
            for (var i = 0; i < this.blockInputs.length; i++) this.blockInputs[i].enabled = true;
          } else if (this.blockInput) {
            this.blockInput.enabled = true;
          }
          this.rootNode.active = false;
          this.guide_config = oops.config.getGuideConfig(11);
          this.onRefresh();
        };
        return GuideView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "mask", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "maskTrans", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "arrow", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "content", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "contentTrans", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "nextLabel", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "mainNode", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "rootNode", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "hand", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "btnNext", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "btnNext2", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "mainContent1", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "mainContent2", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "specialNode", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/HistoryItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FormatUtil.ts', './ScrollViewItem.ts', './index7.ts', './Oops.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, RichText, FormatUtil, ScrollViewItem, oops;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      RichText = module.RichText;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      ScrollViewItem = module.ScrollViewItem;
    }, null, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "45eee/RrTRPjp8Ej10mN9YN", "HistoryItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var HistoryItem = exports('HistoryItem', (_dec = ccclass('HistoryItem'), _dec2 = property(Label), _dec3 = property(RichText), _dec(_class = (_class2 = /*#__PURE__*/function (_ScrollViewItem) {
        _inheritsLoose(HistoryItem, _ScrollViewItem);
        function HistoryItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ScrollViewItem.call.apply(_ScrollViewItem, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "dateLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "transactionLabel", _descriptor2, _assertThisInitialized(_this));
          _this.index = 0;
          _this.data = void 0;
          return _this;
        }
        var _proto = HistoryItem.prototype;
        _proto.onUpdateData = function onUpdateData(index, data) {
          var _data$template_args;
          this.index = index;
          this.data = data;
          this.dateLabel.string = FormatUtil.formatDate(data.createtime, "yyyy-MM-dd HH:mm:ss");
          var templateArgs = typeof data.template_args === "string" ? JSON.parse(data.template_args) : (_data$template_args = data.template_args) != null ? _data$template_args : {};
          if (data.template_key == "farm.flow.steal_income") {
            var plantName = oops.language.getFormat("farm_prop_" + templateArgs.seed_id);
            var amount = templateArgs.item_count || 1;
            var gold = this.formatGoldText(templateArgs.gold_total);
            this.transactionLabel.string = oops.language.getFormat("farm_History_Steal", plantName, amount, gold);
          } else if (data.template_key == "farm.flow.stolen_loss") {
            var _plantName = oops.language.getFormat("farm_prop_" + templateArgs.seed_id);
            var _amount = templateArgs.item_count || 1;
            var _gold = this.formatGoldText(templateArgs.gold_total);
            var nickname = templateArgs.target_name || "";
            this.transactionLabel.string = oops.language.getFormat("farm_History_BeingStolen", _plantName, _amount, nickname, _gold);
          } else if (data.template_key == "farm.flow.sow") {
            var _plantName2 = oops.language.getFormat("farm_prop_" + templateArgs.seed_id);
            var _amount2 = templateArgs.item_count || 1;
            var _gold2 = this.formatGoldText(templateArgs.gold_total);
            this.transactionLabel.string = oops.language.getFormat("farm_History_Plant", _plantName2, _amount2, _gold2);
          } else if (data.template_key == "farm.flow.open_land") {
            var landName = oops.language.getFormat("land_name_" + (templateArgs.land_level || 1));
            var _amount3 = templateArgs.land_count || 1;
            var _gold3 = this.formatGoldText(templateArgs.gold_total);
            this.transactionLabel.string = oops.language.getFormat("farm_History_UnlockUpgradeLand", landName, _amount3, _gold3);
          } else if (data.template_key == "farm.flow.upgrade_land") {
            var _landName = oops.language.getFormat("land_name_" + (templateArgs.land_level || 1));
            var _amount4 = templateArgs.land_count || 1;
            var _gold4 = this.formatGoldText(templateArgs.gold_total);
            this.transactionLabel.string = oops.language.getFormat("farm_History_UnlockUpgradeLand", _landName, _amount4, _gold4);
          } else if (data.template_key == "farm.flow.sell_all_land") {
            var _gold5 = this.formatGoldText(templateArgs.gold_total);
            this.transactionLabel.string = oops.language.getFormat("farm_History_SellLand", _gold5);
          } else if (data.template_key == "farm.flow.harvest") {
            var _plantName3 = oops.language.getFormat("farm_prop_" + templateArgs.seed_id);
            var _amount5 = templateArgs.item_count || 1;
            var _gold6 = this.formatGoldText(templateArgs.gold_total);
            this.transactionLabel.string = oops.language.getFormat("farm_History_Harvest", _plantName3, _amount5, _gold6);
          } else if (data.template_key == "farm.flow.recharge_income") {
            var _gold7 = this.formatGoldText(templateArgs.gold_total);
            this.transactionLabel.string = oops.language.getFormat("farm_History_Recharge", _gold7);
          } else if (data.template_key == "farm.flow.commission_withdraw") {
            var _gold8 = this.formatGoldText(templateArgs.gold_total);
            this.transactionLabel.string = oops.language.getFormat("farm_History_CommissionWithdrawal", _gold8);
          }
        };
        _proto.formatGoldText = function formatGoldText(goldTotal) {
          var gold = FormatUtil.convertGold(goldTotal, false, true, true);
          var color = goldTotal >= 0 ? '#389A11' : '#E95725';
          return "<color=" + color + ">" + gold + "</color>";
        };
        return HistoryItem;
      }(ScrollViewItem), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "dateLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "transactionLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/IFarmViewActionsHost.ts", ['cc'], function () {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "f015aqIc6JJMp0p27nhbCox", "IFarmViewActionsHost", undefined);
      /**
       * FarmViewActions 访问 FarmView 的宿主契约。
       */
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/IFarmViewDragHost.ts", ['cc'], function () {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c9ae3lTm/RNS4lbt/PWFeUB", "IFarmViewDragHost", undefined);
      /**
       * FarmViewDrag 访问 FarmView 的宿主契约。
       */
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/IFarmViewNetworkHost.ts", ['cc'], function () {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "975ccxob4ZBV52CKhWXJziL", "IFarmViewNetworkHost", undefined);
      /**
       * FarmViewNetwork 访问 FarmView 的宿主契约。
       * FarmView 实现此接口；网络回调逻辑在 FarmViewNetwork 中，prefab 仍只挂 FarmView。
       */
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/IFarmViewSideUIHost.ts", ['cc'], function () {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "cd09cXgLJFEkruJNOkAB0Rm", "IFarmViewSideUIHost", undefined);
      /**
       * FarmViewSideUI 访问 FarmView 的宿主契约（仅需 Component 调度能力）。
       */
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/InviteItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './CommonHelper.ts', './UIDef.ts', './GameUtil.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, find, Sprite, Label, Component, CommonHelper, UIDef, GameUtil;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      find = module.find;
      Sprite = module.Sprite;
      Label = module.Label;
      Component = module.Component;
    }, null, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      GameUtil = module.GameUtil;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "d0252V7wFROcIIwKz4Q2yzK", "InviteItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var InviteItem = exports('InviteItem', (_dec = ccclass('InviteItem'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(InviteItem, _Component);
        function InviteItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.iconMe = null;
          _this.iconOther = null;
          _this.iconEmpty = null;
          _this.des = null;
          _this.head = null;
          _this.hidePanelFn = null;
          return _this;
        }
        var _proto = InviteItem.prototype;
        _proto.onLoad = function onLoad() {
          this.iconMe = find("iconMe", this.node);
          this.iconOther = find("iconOther", this.node);
          this.iconEmpty = find("iconEmpty", this.node);
          this.head = find("Mask/headImg", this.node);
        };
        _proto.onClickHead = function onClickHead() {
          var _this$hidePanelFn;
          CommonHelper.showUIWithWaiting(UIDef.FarmShare);
          (_this$hidePanelFn = this.hidePanelFn) == null || _this$hidePanelFn.call(this);
        };
        _proto.bindHidePanel = function bindHidePanel(fn) {
          this.hidePanelFn = fn;
        };
        _proto.setMe = function setMe() {
          this.iconMe.active = true;
          this.iconOther.active = false;
          this.iconEmpty.active = false;
          this.des = find("des", this.iconMe);
        };
        _proto.setOther = function setOther() {
          this.iconMe.active = false;
          this.iconOther.active = true;
          this.iconEmpty.active = false;
          this.des = find("des", this.iconOther);
        };
        _proto.setEmpty = function setEmpty() {
          this.iconMe.active = false;
          this.iconOther.active = false;
          this.iconEmpty.active = true;
          this.des = find("des", this.iconEmpty);
        };
        _proto.setHead = function setHead(avatar, face_id) {
          var _this$head;
          if (face_id === void 0) {
            face_id = 1;
          }
          var sprite = (_this$head = this.head) == null ? void 0 : _this$head.getComponent(Sprite);
          if (!sprite) {
            return;
          }
          GameUtil.set_head_img(sprite, avatar != null ? avatar : "", face_id);
        };
        _proto.setDes = function setDes(des) {
          if (this.des) {
            this.des.getComponent(Label).string = des;
          }
        };
        return InviteItem;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/InvitePanel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './InviteItem.ts', './Oops.ts', './CommonHelper.ts', './UIDef.ts', './FarmModel.ts', './EventMessage.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, UITransform, v3, Tween, tween, InviteItem, oops, CommonHelper, UIDef, FarmModel, NetEvt, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      UITransform = module.UITransform;
      v3 = module.v3;
      Tween = module.Tween;
      tween = module.tween;
    }, null, function (module) {
      InviteItem = module.InviteItem;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6;
      cclegacy._RF.push({}, "f699axvkgZAh6XKDV9sx4+Q", "InvitePanel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var InvitePanel = exports('InvitePanel', (_dec = ccclass('InvitePanel'), _dec2 = property(Node), _dec3 = property(Node), _dec4 = property(Node), _dec5 = property(Node), _dec6 = property(Node), _dec7 = property(InviteItem), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(InvitePanel, _BasePanel);
        function InvitePanel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "inviteBtn", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "redPoint", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "taskBtn", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "hideBtn", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bgNode", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "itemNodeList", _descriptor6, _assertThisInitialized(_this));
          _this._bgRestPos = null;
          _this._isOpen = false;
          _this._isTweening = false;
          _this._slideDuration = 0.25;
          return _this;
        }
        var _proto = InvitePanel.prototype;
        _proto.onShow = function onShow(args) {
          var _this2 = this;
          this.setTaskTipActive(false);
          this.initInviteItem();
          this.applyCollapsedState();
          // 等布局完成后再收一次，避免首帧仍显示展开态
          this.scheduleOnce(function () {
            if (_this2.isValid && !_this2._isOpen) {
              _this2.applyCollapsedState();
            }
          }, 0);
        }

        /** 任务跳转等：侧栏未展开时自动滑出 */;
        _proto.tryOpenPanel = function tryOpenPanel() {
          if (this.isOpen() || this._isTweening) {
            return;
          }
          this.showAction("show");
        }

        /** 访问他人农场时隐藏邀请入口 */;
        _proto.setSideEntryVisible = function setSideEntryVisible(visible) {
          if (!visible) {
            if (this._isOpen) {
              this.showAction("hide");
            } else {
              this.applyCollapsedState();
            }
            this.node.active = false;
            return;
          }
          this.node.active = true;
          if (!this._isOpen) {
            this.applyCollapsedState();
          }
        };
        _proto.initInviteItem = function initInviteItem() {
          var _this3 = this;
          for (var i = 0; i < this.itemNodeList.length; i++) {
            var item = this.itemNodeList[i];
            item.bindHidePanel(function () {
              return _this3.showAction("hide");
            });
            item.setDes(i == 0 ? "My team" : "Invite");
            if (i == 0) {
              item.setMe();
              this.refreshSelfHead(item);
            } else {
              item.setEmpty();
            }
          }
        }

        /** 清除本人头像失败标记并重新拉取（FarmView 进入自己农场时） */;
        _proto.retrySelfHead = function retrySelfHead() {
          var item = this.itemNodeList[0];
          if (!item) {
            return;
          }
          this.refreshSelfHead(item);
        }

        /** 与 TopCurrency 一致：本人头像用 login.user_info，可复用已下载缓存 */;
        _proto.refreshSelfHead = function refreshSelfHead(item) {
          var _oops$login, _info$img_url;
          var info = (_oops$login = oops.login) == null ? void 0 : _oops$login.user_info;
          if (!info) {
            return;
          }
          item.setHead((_info$img_url = info.img_url) != null ? _info$img_url : "", info.face_id);
        };
        _proto.isOpen = function isOpen() {
          return this._isOpen;
        }

        /** InviteBtn 点击（prefab 绑定） */;
        _proto.onClickInvite = function onClickInvite() {
          this.showAction(this._isOpen ? "hide" : "show");
        };
        _proto.onClickTask = function onClickTask() {
          CommonHelper.showUIWithWaiting(UIDef.FarmTask);
          this.showAction("hide");
        };
        _proto.onClickArrow = function onClickArrow() {
          this.showAction("hide");
        };
        _proto.onClickClose = function onClickClose() {
          this.showAction("hide");
        };
        _proto.showAction = function showAction(type) {
          if (this._isTweening || !this.bgNode) {
            return;
          }
          if (type == "show") {
            if (this._isOpen) {
              return;
            }
            this.openPanel();
          } else if (type == "hide") {
            if (!this._isOpen) {
              return;
            }
            this.closePanel();
          }
        };
        _proto.cacheBgRestPos = function cacheBgRestPos() {
          if (!this._bgRestPos && this.bgNode) {
            this._bgRestPos = this.bgNode.position.clone();
          }
        };
        _proto.ensureReady = function ensureReady() {
          this.cacheBgRestPos();
          if (!this.node.active) {
            this.node.active = true;
          }
          var main = this.node.getChildByName('main');
          if (main) {
            main.active = true;
          }
        };
        _proto.getHiddenPos = function getHiddenPos() {
          var _this$bgNode$getCompo, _this$bgNode$getCompo2;
          this.cacheBgRestPos();
          var width = (_this$bgNode$getCompo = (_this$bgNode$getCompo2 = this.bgNode.getComponent(UITransform)) == null ? void 0 : _this$bgNode$getCompo2.width) != null ? _this$bgNode$getCompo : 920;
          return v3(this._bgRestPos.x + width, this._bgRestPos.y, this._bgRestPos.z);
        };
        _proto.applyCollapsedState = function applyCollapsedState() {
          if (!this.bgNode) {
            return;
          }
          this._isOpen = false;
          var main = this.node.getChildByName('main');
          if (main) {
            main.active = true;
          }
          var mask = this.node.getChildByName('mask');
          if (mask) {
            mask.active = false;
          }
          if (this.inviteBtn) {
            this.inviteBtn.active = true;
          }
          this.cacheBgRestPos();
          this.bgNode.setPosition(this.getHiddenPos());
        };
        _proto.setExpanded = function setExpanded(expanded) {
          this._isOpen = expanded;
          var mask = this.node.getChildByName('mask');
          if (mask) {
            mask.active = expanded;
          }
          if (this.inviteBtn) {
            this.inviteBtn.active = !expanded;
          }
        };
        _proto.slideBg = function slideBg(to, easing, onDone) {
          var _this4 = this;
          Tween.stopAllByTarget(this.bgNode);
          this._isTweening = true;
          tween(this.bgNode).to(this._slideDuration, {
            position: to
          }, {
            easing: easing
          }).call(function () {
            _this4._isTweening = false;
            onDone();
          }).start();
        };
        _proto.openPanel = function openPanel() {
          this.ensureReady();
          this.setExpanded(true);
          if (this.redPoint) {
            this.redPoint.active = false;
          }
          FarmModel.inst.reqFarmTeamPanel();
          this.bgNode.setPosition(this.getHiddenPos());
          this.slideBg(this._bgRestPos.clone(), 'cubicOut', function () {});
        };
        _proto.closePanel = function closePanel() {
          var _this5 = this;
          Tween.stopAllByTarget(this.bgNode);
          this.slideBg(this.getHiddenPos(), 'cubicIn', function () {
            _this5.applyCollapsedState();
          });
        };
        _proto.setTaskTipActive = function setTaskTipActive(pActive) {
          this.taskBtn.active = pActive;
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this.on(NetEvt.req_farm_team_panel, this.reqFarmTeamPanel, this);
        };
        _proto.reqFarmTeamPanel = function reqFarmTeamPanel(evt, args) {
          var _args$team_preview;
          this.setSelfInfo(args.self_info);
          this.setTaskTipActive(args.claimable_fertilizer_total > 0);
          var preview = ((_args$team_preview = args == null ? void 0 : args.team_preview) != null ? _args$team_preview : []).slice(0, 3);
          preview.sort(function (a, b) {
            return b.farm_level - a.farm_level;
          });
          for (var i = 0; i < preview.length; i++) {
            var item = this.itemNodeList[i + 1];
            if (!item) {
              break;
            }
            item.setOther();
            item.setDes(preview[i].nickname);
            item.setHead(preview[i].avatar);
          }
          for (var j = preview.length + 1; j < this.itemNodeList.length; j++) {
            var _item = this.itemNodeList[j];
            if (!_item) {
              continue;
            }
            _item.setEmpty();
            _item.setDes("Invite");
            _item.setHead("");
          }
        };
        _proto.setSelfInfo = function setSelfInfo(args) {
          var _oops$login2, _args$avatar, _info$img_url2;
          var nickname = "My Team";
          var item = this.itemNodeList[0];
          item.setDes(nickname);
          var info = (_oops$login2 = oops.login) == null ? void 0 : _oops$login2.user_info;
          var url = String((_args$avatar = args == null ? void 0 : args.avatar) != null ? _args$avatar : "").trim() || String((_info$img_url2 = info == null ? void 0 : info.img_url) != null ? _info$img_url2 : "").trim();
          item.setHead(url, info == null ? void 0 : info.face_id);
        };
        _proto.onDispose = function onDispose() {
          _BasePanel.prototype.onDispose.call(this);
          if (this.bgNode) {
            Tween.stopAllByTarget(this.bgNode);
          }
          this._isTweening = false;
        };
        return InvitePanel;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "inviteBtn", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "redPoint", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "taskBtn", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "hideBtn", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "bgNode", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "itemNodeList", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LoopScroll.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, UITransform, Tween, instantiate, v3, UIOpacity, tween, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      UITransform = module.UITransform;
      Tween = module.Tween;
      instantiate = module.instantiate;
      v3 = module.v3;
      UIOpacity = module.UIOpacity;
      tween = module.tween;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "de318AsmYBIHJpqpMjXivV2", "LoopScroll", undefined);

      //循环滚动组件，实现循环滚动效果
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      //摩擦力
      var friction = 0.98;
      //自动滚动时间
      var autoMoveTime = 0.1;
      var LoopScroll = exports('default', (_dec = property({
        tooltip: "滚动节点",
        type: Node
      }), _dec2 = property({
        tooltip: "滚动节点父节点",
        type: Node
      }), _dec3 = property({
        tooltip: "显示节点数,目前只支持设置成奇数"
      }), _dec4 = property({
        tooltip: "惯性大小,取值0~1"
      }), ccclass(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(LoopScroll, _Component);
        function LoopScroll() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "item", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "content", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "showItemNum", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "inertiaScale", _descriptor4, _assertThisInitialized(_this));
          //触摸事件ID
          _this._touchId = null;
          //滚动节点初始化时开始位置
          _this._startPosY = 0;
          //上次触摸位置
          _this._lastPos = null;
          //滚动节点列表
          _this._scrollItem = [];
          //中间item位置
          _this._centerItemIndex = 0;
          //更新节点回调
          _this._onUpdateItem = void 0;
          //更新天数节点回调
          _this._onUpdateDayItem = void 0;
          //滚动视图数据
          _this._dataList = [];
          //中心位置数据索引
          _this._dataIndex = 0;
          //滚动速度
          _this._scrollSpeed = 0;
          //开始触摸时间
          _this._startTouchTime = 0;
          //开始滚动
          _this._startMove = false;
          //自动滚动
          _this._startAutoMove = false;
          //是否循环滚动
          _this._isLoopScroll = true;
          //不是循环滚动的话，滑动回弹上限
          _this._scrollBiggestLength = 0;
          //选择的年份和月份是否符合天数的选择
          //需要滚动的总次数
          _this._needDayItemTotalScrllCount = 0;
          //当前滚动的次数
          _this._curDayItemTotalScrllCount = 0;
          //控制自动滚动天数
          _this._isScorllcurDayItem = false;
          _this._itemHeight = 0;
          _this._scrollItemOpacity = new Map();
          return _this;
        }
        var _proto = LoopScroll.prototype;
        _proto.onLoad = function onLoad() {
          this.item.active = false;
          if (this.inertiaScale < 0) {
            this.inertiaScale = 0;
          } else if (this.inertiaScale > 1) {
            this.inertiaScale = 1;
          }
        };
        _proto.start = function start() {
          this.node.on(Node.EventType.TOUCH_START, this.onEventStart, this);
          this.node.on(Node.EventType.TOUCH_END, this.onEventEnd, this);
          this.node.on(Node.EventType.TOUCH_MOVE, this.onEventMove, this);
          this.node.on(Node.EventType.TOUCH_CANCEL, this.onEventCancel, this);
          var itemTransform = this.item.getComponent(UITransform);
          var contentTransform = this.content.getComponent(UITransform);
          this._itemHeight = itemTransform.height;
          this._startPosY = contentTransform.height / 2 + this._itemHeight / 2;
          this._centerItemIndex = Math.floor((this.showItemNum + 2) / 2);
          this._scrollBiggestLength = Math.floor(this.showItemNum / 2) * this._itemHeight;
          this.init();
          this.refreshAllItemVisuals();
        };
        _proto.onDestroy = function onDestroy() {
          this.node.off(Node.EventType.TOUCH_START, this.onEventStart, this);
          this.node.off(Node.EventType.TOUCH_END, this.onEventEnd, this);
          this.node.off(Node.EventType.TOUCH_MOVE, this.onEventMove, this);
          this.node.off(Node.EventType.TOUCH_CANCEL, this.onEventCancel, this);
          this.unscheduleAllCallbacks();
          for (var i = 0; i < this._scrollItem.length; i++) {
            Tween.stopAllByTarget(this._scrollItem[i]);
          }
        };
        _proto.needsVisualUpdate = function needsVisualUpdate() {
          return this._scrollSpeed !== 0 || this._startAutoMove || this._touchId != null || this._startMove;
        };
        _proto.refreshAllItemVisuals = function refreshAllItemVisuals() {
          for (var i = 0; i < this._scrollItem.length; i++) {
            this.updateItemVal(this._scrollItem[i]);
          }
        };
        _proto.update = function update(dt) {
          if (this.needsVisualUpdate()) {
            for (var i = 0; i < this._scrollItem.length; i++) {
              this.updateItemVal(this._scrollItem[i]);
            }
          }
          if (this._scrollSpeed > 0) {
            this._scrollSpeed -= friction * dt;
            if (this._scrollSpeed <= 0) {
              this._scrollSpeed = 0;
            }
          } else if (this._scrollSpeed < 0) {
            this._scrollSpeed += friction * dt;
            if (this._scrollSpeed >= 0) {
              this._scrollSpeed = 0;
            }
          } else {
            if (this._startMove) {
              this.scrollEnd();
              this._startMove = false;
            }
          }
          if (this._scrollSpeed !== 0) {
            this.scrollMove(this._scrollSpeed * dt * 1000);
          }
        };
        _proto.onEventStart = function onEventStart(event) {
          if (event.getID() != this._touchId && this._touchId != null) {
            return;
          }
          if (this._startAutoMove) {
            return;
          }
          this._touchId = event.getID();
          this._lastPos = event.getLocation();
          this._startTouchTime = new Date().getTime();
          this._scrollSpeed = 0;
        };
        _proto.onEventEnd = function onEventEnd(event) {
          if (event.getID() != this._touchId) {
            return;
          }
          if (this._startAutoMove) {
            return;
          }
          this._touchId = null;
          var nowPos = event.getLocation();
          var startPos = event.getStartLocation();
          this._scrollSpeed = (nowPos.y - startPos.y) / (new Date().getTime() - this._startTouchTime);
          if (this._scrollSpeed > 1.4) {
            this._scrollSpeed = 1.4;
          } else if (this._scrollSpeed < -1.4) {
            this._scrollSpeed = -1.4;
          }
          this._scrollSpeed *= this.inertiaScale;
          this._startMove = true;
        };
        _proto.onEventMove = function onEventMove(event) {
          if (event.getID() != this._touchId) {
            return;
          }
          if (this._startAutoMove) {
            return;
          }
          this.scrollMove(event.getLocation().y - this._lastPos.y);
          this._lastPos = event.getLocation();
        };
        _proto.onEventCancel = function onEventCancel(event) {
          if (event.getID() != this._touchId) {
            return;
          }
          if (this._startAutoMove) {
            return;
          }
          this._touchId = null;
          var nowPos = event.getLocation();
          var startPos = event.getStartLocation();
          this._scrollSpeed = (nowPos.y - startPos.y) / (new Date().getTime() - this._startTouchTime);
          if (this._scrollSpeed > 1.4) {
            this._scrollSpeed = 1.4;
          } else if (this._scrollSpeed < -1.4) {
            this._scrollSpeed = -1.4;
          }
          this._scrollSpeed *= this.inertiaScale;
          this._startMove = true;
        };
        _proto.init = function init() {
          for (var i = 0; i < this.showItemNum + 2; i++) {
            var _item = instantiate(this.item);
            _item.active = true;
            _item.parent = this.content;
            _item.position = v3(0, this._startPosY - i * this._itemHeight, 0);
            this._scrollItem[this._scrollItem.length] = _item;
            this._scrollItemOpacity.set(_item, _item.getComponent(UIOpacity) || _item.addComponent(UIOpacity));
            //初始化节点数据
            this.updateItem(i, _item);
          }
        }

        /**
         * 初始化数据
         * @param dataList 数据列表
         * @param onUpdateItem 更新节点回调 (节点数据，节点)
         * @param startIndex 滚动节点开始的位置
         */;
        _proto.initData = function initData(dataList, onUpdateDayItem, onUpdateItem, startIndex) {
          if (startIndex === void 0) {
            startIndex = 0;
          }
          if (!onUpdateItem) {
            console.error("LoopScroll.initData:", "滚动更新节点回调为空");
          }
          if (!dataList || dataList.length === 0) {
            console.error("LoopScroll.initData:", "dataList为空");
          }
          if (startIndex < 0 || startIndex >= dataList.length) {
            console.error("LoopScroll.initData:", "startIndex取值不正确，应该在数据列表长度范围内");
          }
          this._dataList = dataList;
          this._onUpdateItem = onUpdateItem;
          this._onUpdateDayItem = onUpdateDayItem;
          this._dataIndex = startIndex;
          if (this._dataList.length <= this.showItemNum) {
            this._isLoopScroll = false;
          }
        }

        /**
         * 滚动视图
         * @param dir 向上滚动dir>0,向下滚动dir<0
         */;
        _proto.scrollMove = function scrollMove(dir) {
          var tempDir = dir;
          while (tempDir > 5) {
            this.moveItem(dir, 5);
            tempDir -= 5;
          }
          this.moveItem(dir, tempDir);
        };
        _proto.moveItem = function moveItem(dir, length) {
          if (this._isLoopScroll) {
            for (var i = 0; i < this._scrollItem.length; i++) {
              var element = this._scrollItem[i];
              element.setPosition(v3(element.position.x, element.position.y + length, element.position.z));
            }
            if (dir > 0) {
              if (this._scrollItem[this._centerItemIndex + 1].position.y >= 0) {
                //调整节点位置
                this.changeItem(dir, this._scrollItem[this._centerItemIndex + 1].position.y);
              }
            } else {
              if (this._scrollItem[this._centerItemIndex - 1].position.y <= 0) {
                //调整节点位置
                this.changeItem(dir, this._scrollItem[this._centerItemIndex - 1].position.y);
              }
            }
          } else {
            if (this._dataIndex === 0 && dir <= 0 || this._dataIndex === this._dataList.length - 1 && dir >= 0) {
              this._scrollSpeed = 0;
              if (this._scrollItem[this._centerItemIndex].position.y > -this._scrollBiggestLength && this._scrollItem[this._centerItemIndex].position.y < this._scrollBiggestLength) {
                for (var _i = 0; _i < this._scrollItem.length; _i++) {
                  var _element = this._scrollItem[_i];
                  _element.setPosition(v3(_element.position.x, _element.position.y + length, _element.position.z));
                }
              }
              return;
            }
            for (var _i2 = 0; _i2 < this._scrollItem.length; _i2++) {
              var _element2 = this._scrollItem[_i2];
              _element2.setPosition(v3(_element2.position.x, _element2.position.y + length, _element2.position.z));
            }
            if (dir > 0) {
              if (this._scrollItem[this._centerItemIndex + 1].position.y >= 0) {
                //调整节点位置
                this.changeItem(dir, this._scrollItem[this._centerItemIndex + 1].position.y);
              }
            } else {
              if (this._scrollItem[this._centerItemIndex - 1].position.y <= 0) {
                //调整节点位置
                this.changeItem(dir, this._scrollItem[this._centerItemIndex - 1].position.y);
              }
            }
          }
        }

        /**
         * 调整节点位置（向上滚动的时候，将头部节点移动到尾部，向下滚动的时候，将尾部节点移动到头部）
         * @param dir 向上滚动dir>0,向下滚动dir<0
         * @param middleItemPos 中心节点的位置
         */;
        _proto.changeItem = function changeItem(dir, middleItemPos) {
          if (dir > 0) {
            var _item2 = this._scrollItem.shift();
            this._scrollItem[this._scrollItem.length] = _item2;
            _item2.setPosition(v3(_item2.position.x, this._startPosY - (this._scrollItem.length - 1) * this._itemHeight + middleItemPos, _item2.position.z));
            this._dataIndex++;
            if (this._dataIndex >= this._dataList.length) {
              this._dataIndex = 0;
            }
            this.updateItem(this._scrollItem.length - 1, _item2);
          } else {
            var _item3 = this._scrollItem.pop();
            this._scrollItem.splice(0, 0, _item3);
            _item3.setPosition(v3(_item3.position.x, this._startPosY + middleItemPos, _item3.position.z));
            this._dataIndex--;
            if (this._dataIndex < 0) {
              this._dataIndex = this._dataList.length - 1;
            }
            this.updateItem(0, _item3);
          }
        };
        _proto.setIsScorllcurDayItem = function setIsScorllcurDayItem(isScorll) {
          this._isScorllcurDayItem = isScorll;
        };
        _proto.getIsScorllcurDayItem = function getIsScorllcurDayItem() {
          return this._isScorllcurDayItem;
        }

        /**
         * 更新节点数据
         * @param i 索引
         * @param item 节点
         */;
        _proto.updateItem = function updateItem(i, item) {
          var index = i - this._centerItemIndex + this._dataIndex;
          if (this._isLoopScroll) {
            if (index < 0) {
              index += this._dataList.length;
            } else if (index >= this._dataList.length) {
              index -= this._dataList.length;
            }
          }
          if (this._onUpdateItem) {
            this._onUpdateItem(this._dataList[index], this._dataList[this._dataIndex], item);
          }
        };
        _proto.updateItemVal = function updateItemVal(item) {
          var y = item.position.y;
          if (y > this._startPosY) {
            y = this._startPosY;
          } else if (y < -this._startPosY) {
            y = -this._startPosY;
          }
          // item.eulerAngles = v3((y / this._startPosY) * biggistRotation, 0, 0)
          var uiOpacity = this._scrollItemOpacity.get(item);
          if (uiOpacity != null) {
            uiOpacity.opacity = 255 - Math.abs(y);
          }
          item.scale = v3(1 - Math.abs(y / this._startPosY) * 0.5, 1 - Math.abs(y / this._startPosY) * 0.5, 1 - Math.abs(y / this._startPosY) * 0.5);
        }

        /**滚动停止 */;
        _proto.scrollEnd = function scrollEnd() {
          var _this2 = this;
          this._startAutoMove = true;
          var moveLength = this._itemHeight - Math.abs(this._scrollItem[this._centerItemIndex].position.y);
          if (this._isLoopScroll) {
            if (this._scrollItem[this._centerItemIndex].position.y > this._itemHeight / 2) {
              //向上自动滚动一格
              for (var i = 0; i < this._scrollItem.length; i++) {
                var element = this._scrollItem[i];
                if (i === this._scrollItem.length - 1) {
                  tween(element).to(autoMoveTime, {
                    position: v3(element.position.x, element.position.y + moveLength, element.position.z)
                  }).call(function () {
                    _this2.changeItem(1, 0);
                    _this2._startAutoMove = false;
                    if (!_this2._isScorllcurDayItem) {
                      if (_this2._onUpdateDayItem) {
                        _this2._onUpdateDayItem();
                      }
                    }
                  }).start();
                } else {
                  tween(element).to(autoMoveTime, {
                    position: v3(element.position.x, element.position.y + moveLength, element.position.z)
                  }).start();
                }
              }
            } else if (this._scrollItem[this._centerItemIndex].position.y < -this._itemHeight / 2) {
              //向下自动滚动一格
              for (var _i3 = 0; _i3 < this._scrollItem.length; _i3++) {
                var _element3 = this._scrollItem[_i3];
                if (_i3 === this._scrollItem.length - 1) {
                  tween(_element3).to(autoMoveTime, {
                    position: v3(_element3.position.x, _element3.position.y - moveLength, _element3.position.z)
                  }).call(function () {
                    _this2.changeItem(-1, 0);
                    _this2._startAutoMove = false;
                    if (!_this2._isScorllcurDayItem) {
                      if (_this2._onUpdateDayItem) {
                        _this2._onUpdateDayItem();
                      }
                    }
                  }).start();
                } else {
                  tween(_element3).to(autoMoveTime, {
                    position: v3(_element3.position.x, _element3.position.y - moveLength, _element3.position.z)
                  }).start();
                }
              }
            } else {
              //滚动回中间
              for (var _i4 = 0; _i4 < this._scrollItem.length; _i4++) {
                var _element4 = this._scrollItem[_i4];
                if (_i4 === this._scrollItem.length - 1) {
                  tween(_element4).to(autoMoveTime, {
                    position: v3(_element4.position.x, _element4.position.y - this._scrollItem[this._centerItemIndex].position.y, _element4.position.z)
                  }).call(function () {
                    _this2._startAutoMove = false;
                    if (!_this2._isScorllcurDayItem) {
                      if (_this2._onUpdateDayItem) {
                        _this2._onUpdateDayItem();
                      }
                    }
                  }).start();
                } else {
                  tween(_element4).to(autoMoveTime, {
                    position: v3(_element4.position.x, _element4.position.y - this._scrollItem[this._centerItemIndex].position.y, _element4.position.z)
                  }).start();
                }
              }
            }
          } else {
            if (this._scrollItem[this._centerItemIndex].position.y > this._itemHeight / 2 && this._dataIndex < this._dataList.length - 1) {
              //向上自动滚动一格
              for (var _i5 = 0; _i5 < this._scrollItem.length; _i5++) {
                var _element5 = this._scrollItem[_i5];
                if (_i5 === this._scrollItem.length - 1) {
                  tween(_element5).to(autoMoveTime, {
                    position: v3(_element5.position.x, _element5.position.y + moveLength, _element5.position.z)
                  }).call(function () {
                    _this2.changeItem(1, 0);
                    _this2._startAutoMove = false;
                  }).start();
                } else {
                  tween(_element5).to(autoMoveTime, {
                    position: v3(_element5.position.x, _element5.position.y + moveLength, _element5.position.z)
                  }).start();
                }
              }
            } else if (this._scrollItem[this._centerItemIndex].position.y < -this._itemHeight / 2 && this._dataIndex > 0) {
              //向下自动滚动一格
              for (var _i6 = 0; _i6 < this._scrollItem.length; _i6++) {
                var _element6 = this._scrollItem[_i6];
                if (_i6 === this._scrollItem.length - 1) {
                  tween(_element6).to(autoMoveTime, {
                    position: v3(_element6.position.x, _element6.position.y - moveLength, _element6.position.z)
                  }).call(function () {
                    _this2.changeItem(-1, 0);
                    _this2._startAutoMove = false;
                  }).start();
                } else {
                  tween(_element6).to(autoMoveTime, {
                    position: v3(_element6.position.x, _element6.position.y - moveLength, _element6.position.z)
                  }).start();
                }
              }
            } else {
              //滚动回中间
              for (var _i7 = 0; _i7 < this._scrollItem.length; _i7++) {
                var _element7 = this._scrollItem[_i7];
                if (_i7 === this._scrollItem.length - 1) {
                  tween(_element7).to(autoMoveTime, {
                    position: v3(_element7.position.x, _element7.position.y - this._scrollItem[this._centerItemIndex].position.y, _element7.position.z)
                  }).call(function () {
                    _this2._startAutoMove = false;
                  }).start();
                } else {
                  tween(_element7).to(autoMoveTime, {
                    position: v3(_element7.position.x, _element7.position.y - this._scrollItem[this._centerItemIndex].position.y, _element7.position.z)
                  }).start();
                }
              }
            }
          }
        }

        /**滚动停止后判断选择的年份和月份是否符合天数的选择*/;
        _proto.scrollDayItem = function scrollDayItem(days) {
          var _this3 = this;
          this._needDayItemTotalScrllCount = days;
          var funScroll = function funScroll() {
            for (var i = 0; i < _this3._scrollItem.length; i++) {
              var element = _this3._scrollItem[i];
              if (i === _this3._scrollItem.length - 1) {
                tween(element).to(0.05, {
                  position: v3(element.position.x, element.position.y - _this3._itemHeight, element.position.z)
                }).call(function () {
                  _this3.changeItem(-1, 0);
                  _this3._curDayItemTotalScrllCount += 1;
                  if (_this3._curDayItemTotalScrllCount == _this3._needDayItemTotalScrllCount) {
                    _this3._curDayItemTotalScrllCount = 0;
                    _this3._needDayItemTotalScrllCount = 0;
                    _this3.setIsScorllcurDayItem(false);
                    _this3._startAutoMove = false;
                    return;
                  }
                  funScroll();
                }).start();
              } else {
                tween(element).to(0.05, {
                  position: v3(element.position.x, element.position.y - _this3._itemHeight, element.position.z)
                }).start();
              }
            }
          };
          this._startAutoMove = true;
          this.scheduleOnce(function () {
            funScroll();
          }, 0.2);
        };
        return LoopScroll;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "item", [_dec], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "content", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "showItemNum", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "inertiaScale", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlantCDTips.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FormatUtil.ts', './index7.ts', './Oops.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, v3, Component, FormatUtil, oops;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      v3 = module.v3;
      Component = module.Component;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, null, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "c2f76JGeLtBmK6glFA6I090", "PlantCDTips", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      //农作物倒计时的提示 少于1小时
      var PlantCDTips = exports('PlantCDTips', (_dec = ccclass('PlantCDTips'), _dec2 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PlantCDTips, _Component);
        function PlantCDTips() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "timeLbl", _descriptor, _assertThisInitialized(_this));
          _this.land = void 0;
          _this.update_timer = void 0;
          _this.left_t = void 0;
          return _this;
        }
        var _proto = PlantCDTips.prototype;
        _proto.updateLandInfo = function updateLandInfo(land) {
          if (this.update_timer != null) {
            this.unschedule(this.update_timer);
            this.update_timer = null;
          }
          this.node.active = true;
          var land_pos = land.node.position;
          this.node.position = v3(land_pos.x, land_pos.y + 170, 0);
          this.land = land;
          var land_info = this.land.land_info;
          var server_time = oops.timer.getServerTime();
          this.left_t = land_info.end_time - server_time;
          if (this.left_t <= 0) {
            this.left_t = 0;
            this.timeLbl.string = FormatUtil.formatTime(this.left_t);
          }
          if (this.left_t > 0) {
            this.update_timer = this.onUpdateTimer.bind(this);
            this.schedule(this.update_timer, 1, this.left_t);
            this.timeLbl.string = FormatUtil.formatTime(this.left_t);
          }
        };
        _proto.onUpdateTimer = function onUpdateTimer() {
          this.left_t -= 1;
          if (this.left_t < 0) {
            this.left_t = 0;
            this.hideTips();
            return;
          }
          this.timeLbl.string = FormatUtil.formatTime(this.left_t);
        };
        _proto.hideTips = function hideTips() {
          if (this.update_timer != null) {
            this.unschedule(this.update_timer);
            this.update_timer = null;
          }
          this.node.active = false;
        };
        return PlantCDTips;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "timeLbl", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlantTipsComp.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './FormatUtil.ts', './Oops.ts', './StringUtil.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, v3, Component, FormatUtil, oops, StringUtil;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      v3 = module.v3;
      Component = module.Component;
    }, null, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      StringUtil = module.StringUtil;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "0b834EG0wpNs6klDd8BQBwT", "PlantTipsComp", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      //农作物点击后的提示信息
      var PlantTipsComp = exports('PlantTipsComp', (_dec = ccclass('PlantTipsComp'), _dec2 = property({
        type: Label
      }), _dec3 = property({
        type: Label
      }), _dec4 = property({
        type: Label
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(PlantTipsComp, _Component);
        function PlantTipsComp() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "plantName", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantTime", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "plantGold", _descriptor3, _assertThisInitialized(_this));
          _this.land = void 0;
          _this.update_timer = void 0;
          _this.left_t = void 0;
          return _this;
        }
        var _proto = PlantTipsComp.prototype;
        _proto.updateLandInfo = function updateLandInfo(land) {
          if (this.update_timer != null) {
            this.unschedule(this.update_timer);
            this.update_timer = null;
          }
          this.node.active = true;
          var land_pos = land.node.position;
          this.node.position = v3(land_pos.x, land_pos.y + 170, 0);
          this.land = land;
          var land_info = this.land.land_info;
          this.plantName.string = oops.language.getLangByID("farm_prop_" + land_info.food_id);
          var server_time = oops.timer.getServerTime();
          this.left_t = land_info.end_time - server_time;
          if (this.left_t <= 0) {
            this.left_t = 0;
            this.plantTime.string = FormatUtil.formatTime(this.left_t);
          }
          this.plantTime.string = FormatUtil.formatTime(this.left_t);
          var plant_cfg_item = oops.config.getSeedCfg(land_info.food_id);
          if (plant_cfg_item != null) {
            //博弈种子显示收益范围
            if (plant_cfg_item.prop_type == 2) {
              this.plantGold.string = "+0-" + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(plant_cfg_item.price * 200));
            } else {
              this.plantGold.string = FormatUtil.convertGold(plant_cfg_item.fruit_count * plant_cfg_item.fruit_value, false, true);
            }
          } else {
            oops.log.logView("updateLandInfo plant_cfg_item is null " + JSON.stringify(land_info));
          }
          if (this.left_t > 0) {
            this.update_timer = this.onUpdateTimer.bind(this);
            this.schedule(this.update_timer, 1, this.left_t);
            this.plantTime.string = FormatUtil.formatTime(this.left_t);
          }
        };
        _proto.hideTips = function hideTips() {
          if (this.update_timer != null) {
            this.unschedule(this.update_timer);
            this.update_timer = null;
          }
          this.node.active = false;
        };
        _proto.onUpdateTimer = function onUpdateTimer() {
          this.left_t -= 1;
          if (this.left_t < 0) {
            this.left_t = 0;
            this.hideTips();
            return;
          }
          this.plantTime.string = FormatUtil.formatTime(this.left_t);
        };
        return PlantTipsComp;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "plantName", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "plantTime", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "plantGold", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/RewardView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './FormatUtil.ts', './SoundNamePref.ts', './Oops.ts', './Constant.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Label, Sprite, FormatUtil, SoundNamePref, oops, Constant, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Label = module.Label;
      Sprite = module.Sprite;
    }, null, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      SoundNamePref = module.SoundNamePref;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "40c5a8LmThPub7/EdzUId34", "RewardView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var RewardView = exports('RewardView', (_dec = ccclass('RewardView'), _dec2 = property(Node), _dec3 = property(Label), _dec4 = property(Node), _dec5 = property(Sprite), _dec6 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(RewardView, _BasePanel);
        function RewardView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "gold", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "goldNum", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "farmSeedNode", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "seedIcon", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "seedNum", _descriptor5, _assertThisInitialized(_this));
          _this.callback = null;
          return _this;
        }
        var _proto = RewardView.prototype;
        _proto.onCreated = function onCreated(args) {};
        _proto.onShow = function onShow(args) {
          oops.log.logView("RewardView onShow " + JSON.stringify(args));
          oops.audio.playEffect(SoundNamePref.level_up, Constant.bundle_type.Farm);
          this.gold.active = false;
          this.farmSeedNode.active = false;
          if (args != null) {
            if (args.gold != null && args.gold > 0) {
              this.gold.active = true;
              this.goldNum.string = FormatUtil.convertGold(args.gold);
            }
            if (args.callback != null) {
              this.callback = args.callback;
            }
            if (args.reward != null && args.reward[0] != null) {
              var prop = args.reward[0];
              this.farmSeedNode.active = true;
              if (prop.prop_kind == 1) {
                oops.res.loadSpriteFrame(this.seedIcon, "texture/farmSeed", "farm_seed_" + prop.id, Constant.bundle_type.Farm);
              } else if (prop.prop_kind == 2) {
                oops.res.loadSpriteFrame(this.seedIcon, "texture/farmHall", "img_dikuai2", Constant.bundle_type.Farm);
              } else if (prop.prop_kind == 3) {
                oops.res.loadSpriteFrame(this.seedIcon, "texture/farmHall", "img_Fertilizer", Constant.bundle_type.Farm);
              }
              this.seedNum.string = "" + prop.quantity;
            }
          }
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
        };
        _proto.onDispose = function onDispose() {
          if (this.callback != null) {
            this.callback();
          }
        };
        return RewardView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "gold", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "goldNum", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "farmSeedNode", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "seedIcon", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "seedNum", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SeedAnimation.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './Oops.ts', './Constant.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Sprite, Animation, Component, oops, Constant;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      Animation = module.Animation;
      Component = module.Component;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "12ebdDkLFxN6q9GgFyxhWAK", "SeedAnimation", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var SeedAnimation = exports('SeedAnimation', (_dec = ccclass('SeedAnimation'), _dec2 = property(Sprite), _dec3 = property(Animation), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SeedAnimation, _Component);
        function SeedAnimation() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "icon", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "animation", _descriptor2, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = SeedAnimation.prototype;
        _proto.playAnimation = function playAnimation(plant_id) {
          oops.res.loadSpriteFrame(this.icon, "texture/farmSeed", "farm_seed_" + plant_id, Constant.bundle_type.Farm);
          this.animation.play();
        };
        return SeedAnimation;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "animation", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SeedItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './FormatUtil.ts', './StringUtil.ts', './Oops.ts', './Constant.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Sprite, Label, Node, NodeEventType, v3, Component, FormatUtil, StringUtil, oops, Constant;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      Label = module.Label;
      Node = module.Node;
      NodeEventType = module.NodeEventType;
      v3 = module.v3;
      Component = module.Component;
    }, null, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8;
      cclegacy._RF.push({}, "4983cpb7DtIe7tk9ofrKGja", "SeedItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var SeedItem = exports('SeedItem', (_dec = ccclass('SeedItem'), _dec2 = property(Sprite), _dec3 = property(Label), _dec4 = property(Node), _dec5 = property(Node), _dec6 = property(Label), _dec7 = property(Label), _dec8 = property(Label), _dec9 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SeedItem, _Component);
        function SeedItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "icon", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "num", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "dragEvent", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "luck", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeLabel", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "costLabel", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "earnLabel", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectNode", _descriptor8, _assertThisInitialized(_this));
          _this.seed_id = void 0;
          _this.on_touch_move = void 0;
          _this.on_touch_start = void 0;
          _this.on_touch_end = void 0;
          return _this;
        }
        var _proto = SeedItem.prototype;
        _proto.onLoad = function onLoad() {
          this.node.on(NodeEventType.TOUCH_START, this._onTouchBegan, this);
          this.node.on(NodeEventType.TOUCH_MOVE, this._onTouchMove, this);
          this.node.on(NodeEventType.TOUCH_END, this._onTouchEnded, this);
          this.node.on(NodeEventType.TOUCH_CANCEL, this._onTouchCancel, this);
          this.selectNode.active = false;
        };
        _proto.setSelected = function setSelected(selected) {
          if (this.selectNode != null) {
            this.selectNode.active = selected;
          }
        };
        _proto._onTouchBegan = function _onTouchBegan(event) {
          if (this.on_touch_start != null) {
            this.on_touch_start(this, event);
          }
        };
        _proto._onTouchMove = function _onTouchMove(event) {
          //let touch_point = event.getUILocation()
          //转化为本地坐标
          //let local = this.dragEvent.getComponent(UITransform).convertToNodeSpaceAR(v3(touch_point.x, touch_point.y, 0))
          var delta = event.getUIDelta();
          var pos = this.dragEvent.position;
          var to_pos = v3(pos.x + delta.x, pos.y + delta.y, 0);
          this.dragEvent.position = to_pos;
          if (this.on_touch_move != null) {
            this.on_touch_move(this, this.dragEvent.worldPosition, event);
          }
        };
        _proto._onTouchEnded = function _onTouchEnded(event) {
          oops.log.logView("seed touch end");
          this.dragEvent.position = v3(0, 0, 0);
          if (this.on_touch_end != null) {
            this.on_touch_end(this, event);
          }
        };
        _proto._onTouchCancel = function _onTouchCancel(event) {
          oops.log.logView("seed touch cancel");
          this.dragEvent.position = v3(0, 0, 0);
          if (this.on_touch_end != null) {
            this.on_touch_end(this, event);
          }
        };
        _proto.setCallBacks = function setCallBacks(touch_start, touch_move, touch_end) {
          this.on_touch_start = touch_start;
          this.on_touch_move = touch_move;
          this.on_touch_end = touch_end;
        };
        _proto.onUpdateData = function onUpdateData(index, seed_id) {
          this.seed_id = seed_id;
          oops.res.loadSpriteFrame(this.icon, "texture/farmSeed", "farm_seed_" + seed_id, Constant.bundle_type.Farm);
          this.num.string = "" + oops.bag.getPropNum(seed_id);
          var seed_cfg_item = oops.config.getSeedCfg(seed_id);
          this.timeLabel.string = FormatUtil.formatTime(seed_cfg_item.maturation_cycle);
          this.costLabel.string = FormatUtil.convertGold(seed_cfg_item.price);
          this.luck.active = seed_cfg_item.prop_type == 2;
          if (seed_cfg_item.prop_type == 1) {
            this.earnLabel.string = oops.config.game.currency + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(seed_cfg_item.fruit_count * seed_cfg_item.fruit_value));
          } else if (seed_cfg_item.prop_type == 2) {
            this.earnLabel.string = oops.config.game.currency + "0-" + StringUtil.numberToThousand(FormatUtil.convertGoldByNumber(seed_cfg_item.price * 200));
          }
        };
        return SeedItem;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "num", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "dragEvent", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "luck", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "timeLabel", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "costLabel", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "earnLabel", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "selectNode", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SeedlingAnimation.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FarmModel.ts', './index7.ts', './Oops.ts', './Constant.ts', './EventMessage.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Sprite, Tween, tween, v3, instantiate, UIOpacity, Component, FarmModel, oops, Constant, InterEvt;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      Tween = module.Tween;
      tween = module.tween;
      v3 = module.v3;
      instantiate = module.instantiate;
      UIOpacity = module.UIOpacity;
      Component = module.Component;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      InterEvt = module.InterEvt;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "bd36aNRB9tB7bqLRm6OyNJz", "SeedlingAnimation", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** 主弹跳总时长：水平匀速走完 OFFSET_LAND_X */
      var MAIN_DURATION = 1.08;

      /** 相对初始 localPosition 的水平终点 */
      var OFFSET_LAND_X = 172;

      /** 各段抛物线顶点高度（逐次衰减，对应示意图 A → B → 小弹） */
      var BOUNCE_H1 = 265;
      var BOUNCE_H2 = 88;
      var BOUNCE_H3 = 22;

      /** 归一化时间轴上的落地点（段尾 y=0） */
      var BOUNCE1_END = 0.40;
      var BOUNCE2_END = 0.66;
      var BOUNCE3_END = 0.86;

      /** 飞向种子栏：先飞到中途比例、停顿、再快速吸入 */
      var FLY_PAUSE_PROGRESS = 0.15;
      var FLY_APPROACH_DURATION = 0.5;
      var FLY_PAUSE_DURATION = 0.15;
      var FLY_DASH_DURATION = 0.37;
      /** 快冲吸入结束时相对悬停点的缩放（越小越像钻进头像） */
      var FLY_DASH_END_SCALE = 0.28;
      /** 快冲路径上从该比例之后才开始缩小、淡出（0~1，越大消失越晚） */
      var FLY_FADE_START = 0.75;
      var SeedlingAnimation = exports('SeedlingAnimation', (_dec = ccclass('SeedlingAnimation'), _dec2 = property(Sprite), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SeedlingAnimation, _Component);
        function SeedlingAnimation() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "icon", _descriptor, _assertThisInitialized(_this));
          _this._originPos = null;
          _this._originScale = null;
          _this._motionState = null;
          return _this;
        }
        var _proto = SeedlingAnimation.prototype;
        _proto.onLoad = function onLoad() {
          this.cacheOriginTransform();
        };
        _proto.cacheOriginTransform = function cacheOriginTransform() {
          var _this$icon;
          if (!((_this$icon = this.icon) != null && _this$icon.node)) {
            return;
          }
          this._originPos = this.icon.node.position.clone();
          this._originScale = this.icon.node.scale.clone();
        };
        _proto.resetIconTransform = function resetIconTransform() {
          var _this$icon2;
          if (!((_this$icon2 = this.icon) != null && _this$icon2.node) || !this._originPos || !this._originScale) {
            return;
          }
          if (this._motionState) {
            Tween.stopAllByTarget(this._motionState);
          }
          Tween.stopAllByTarget(this.icon.node);
          this.icon.node.setPosition(this._originPos);
          this.icon.node.setScale(this._originScale);
        }

        /** 单段抛物线：u∈[0,1]，顶点在 u=0.5，两端为 0 */;
        SeedlingAnimation.parabola = function parabola(u, height) {
          var t = Math.max(0, Math.min(1, u));
          return height * 4 * t * (1 - t);
        }

        /** 多段弹跳高度（顶慢底快，由抛物线自然形成） */;
        SeedlingAnimation.bounceHeight = function bounceHeight(progress) {
          var t = Math.max(0, Math.min(1, progress));
          if (t < BOUNCE1_END) {
            return SeedlingAnimation.parabola(t / BOUNCE1_END, BOUNCE_H1);
          }
          if (t < BOUNCE2_END) {
            return SeedlingAnimation.parabola((t - BOUNCE1_END) / (BOUNCE2_END - BOUNCE1_END), BOUNCE_H2);
          }
          if (t < BOUNCE3_END) {
            return SeedlingAnimation.parabola((t - BOUNCE2_END) / (BOUNCE3_END - BOUNCE2_END), BOUNCE_H3);
          }
          return 0;
        }

        /** 触地瞬间轻微 squash；顶点略拉伸 */;
        SeedlingAnimation.squashScaleY = function squashScaleY(baseY, bounceY, progress) {
          if (bounceY > BOUNCE_H2 * 0.85) {
            return baseY * 1.04;
          }
          if (bounceY > 18) {
            return baseY;
          }
          var contacts = [BOUNCE1_END, BOUNCE2_END, BOUNCE3_END];
          for (var i = 0; i < contacts.length; i++) {
            if (Math.abs(progress - contacts[i]) < 0.04) {
              return baseY * 0.9;
            }
          }
          return baseY * 0.94;
        };
        _proto.playAnimation = function playAnimation(plant_id) {
          var _this2 = this;
          oops.res.loadSpriteFrame(this.icon, 'texture/farmSeed', 'farm_seed_' + plant_id, Constant.bundle_type.Farm);
          if (!this._originPos) {
            this.cacheOriginTransform();
          }
          this.unscheduleAllCallbacks();
          this.resetIconTransform();
          var node = this.icon.node;
          var fromPos = this._originPos;
          var fromScale = this._originScale;
          this._motionState = {
            progress: 0
          };
          tween(this._motionState).to(MAIN_DURATION, {
            progress: 1
          }, {
            easing: 'linear',
            onUpdate: function onUpdate() {
              var p = _this2._motionState.progress;
              var h = SeedlingAnimation.bounceHeight(p);
              node.setPosition(v3(fromPos.x + OFFSET_LAND_X * p, fromPos.y + h, fromPos.z));
              var sy = SeedlingAnimation.squashScaleY(fromScale.y, h, p);
              node.setScale(v3(fromScale.x, sy, fromScale.z));
            }
          }).call(function () {
            node.setPosition(v3(fromPos.x + OFFSET_LAND_X, fromPos.y, fromPos.z));
            node.setScale(fromScale);
          }).start();
          this.scheduleOnce(function () {
            return _this2.playFlyToSeedBar();
          }, MAIN_DURATION);
        };
        _proto.playFlyToSeedBar = function playFlyToSeedBar() {
          var _seedling$getComponen;
          oops.log.logView('seedling animation complete');
          var seedling = instantiate(this.icon.node);
          seedling.setParent(FarmModel.inst.seed_pos);
          seedling.worldPosition = this.icon.node.worldPosition;
          var target = FarmModel.inst.seed_pos.worldPosition;
          var start = seedling.worldPosition.clone();
          var flyState = {
            t: 0
          };
          var uiOpacity = (_seedling$getComponen = seedling.getComponent(UIOpacity)) != null ? _seedling$getComponen : seedling.addComponent(UIOpacity);
          uiOpacity.opacity = 255;
          var pauseScale = 1.05 + 0.14;
          var applyFly = function applyFly() {
            var p = flyState.t;
            var x = start.x + (target.x - start.x) * p;
            var z = start.z + (target.z - start.z) * p;
            var arc = 4 * 40 * p * (1 - p);
            var y = start.y + (target.y - start.y) * p + arc;
            seedling.worldPosition = v3(x, y, z);
            if (p <= FLY_PAUSE_PROGRESS) {
              var approachP = p / FLY_PAUSE_PROGRESS;
              var _s = 1.05 + 0.14 * approachP;
              seedling.setScale(v3(_s, _s, _s));
              uiOpacity.opacity = 255;
              return;
            }
            var dashP = (p - FLY_PAUSE_PROGRESS) / (1 - FLY_PAUSE_PROGRESS);
            if (dashP < FLY_FADE_START) {
              seedling.setScale(v3(pauseScale, pauseScale, pauseScale));
              uiOpacity.opacity = 255;
              return;
            }
            var fadeP = (dashP - FLY_FADE_START) / (1 - FLY_FADE_START);
            var s = pauseScale + (FLY_DASH_END_SCALE - pauseScale) * fadeP;
            seedling.setScale(v3(s, s, s));
            uiOpacity.opacity = Math.round(255 * (1 - fadeP));
          };
          tween(flyState).to(FLY_APPROACH_DURATION, {
            t: FLY_PAUSE_PROGRESS
          }, {
            easing: 'sineOut',
            onUpdate: applyFly
          }).delay(FLY_PAUSE_DURATION).to(FLY_DASH_DURATION, {
            t: 1
          }, {
            easing: 'sineOut',
            onUpdate: applyFly
          }).call(function () {
            oops.log.logView("call update_exp");
            oops.message.dispatchEvent(InterEvt.update_exp);
            seedling.destroy();
          }).start();
          this.resetIconTransform();
          oops.pool.put(this.node);
        };
        return SeedlingAnimation;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SeedNode.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './SeedItem.ts', './SimpleListView.ts', './Oops.ts', './Constant.ts', './FormatUtil.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Node, ScrollView, Sprite, Label, UITransform, Layout, find, Toggle, v3, NodeEventType, Component, SeedItem, SimpleListView, oops, Constant, FormatUtil;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      ScrollView = module.ScrollView;
      Sprite = module.Sprite;
      Label = module.Label;
      UITransform = module.UITransform;
      Layout = module.Layout;
      find = module.find;
      Toggle = module.Toggle;
      v3 = module.v3;
      NodeEventType = module.NodeEventType;
      Component = module.Component;
    }, null, function (module) {
      SeedItem = module.SeedItem;
    }, function (module) {
      SimpleListView = module.SimpleListView;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "c8e4fGimz1OX6bHjZ4PGis8", "SeedNode", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** 列表项拖拽回调（播种逻辑仍由 FarmView 处理） */

      var SeedNode = exports('SeedNode', (_dec = ccclass('SeedNode'), _dec2 = property(Node), _dec3 = property(Node), _dec4 = property(ScrollView), _dec5 = property(Node), _dec6 = property(Sprite), _dec7 = property(Label), _dec8 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SeedNode, _Component);
        function SeedNode() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "seedContent", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "seedItem", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "seedScrollView", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectNode", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectIcon", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "selectCostLabel", _descriptor6, _assertThisInitialized(_this));
          /** 与 OneClickClaim 同节点，用于 selectNode 垂直对齐 */
          _initializerDefineProperty(_this, "oneClickClaimNode", _descriptor7, _assertThisInitialized(_this));
          _this.seed_type = 1;
          _this.currentLandLevel = 0;
          _this.seedListView = null;
          _this.landTypeToSeedList = null;
          _this.dragHandlers = null;
          _this._suppressSeedTypeNotify = false;
          _this.selectedSeedItem = null;
          _this._seedUi = null;
          _this._claimUi = null;
          _this._contentLayout = null;
          /** 延迟布局期间暂不显示 selectNode，避免长屏 Widget 对齐前后位置跳动 */
          _this._pendingLayoutReveal = false;
          _this._deferredRefreshListLayout = function () {
            var _this$_contentLayout;
            if (!_this.isValid) {
              return;
            }
            (_this$_contentLayout = _this._contentLayout) == null || _this$_contentLayout.updateLayout();
            _this.seedScrollView.scrollToLeft(0);
            _this.syncSelectNodeLayout();
            _this._pendingLayoutReveal = false;
            _this.revealSelectNodeIfNeeded();
          };
          return _this;
        }
        var _proto = SeedNode.prototype;
        _proto.onLoad = function onLoad() {
          this._seedUi = this.node.getComponent(UITransform);
          this._claimUi = this.oneClickClaimNode.getComponent(UITransform);
          this._contentLayout = this.seedContent.getComponent(Layout);
          this.selectNode.active = false;
          this.syncSelectNodeLayout();
          this.bindSelectNodeDrag();
        };
        _proto.onDestroy = function onDestroy() {
          this.unbindSelectNodeDrag();
        };
        _proto.init = function init(landTypeToSeedList, dragHandlers) {
          this.landTypeToSeedList = landTypeToSeedList;
          this.dragHandlers = dragHandlers;
          if (this.seedListView == null) {
            this.seedListView = new SimpleListView();
            this.seedListView.init(this.seedContent, this.seedItem, this.onSeedUpdateData.bind(this));
          }
          this.switchSeedNodeTab();
        };
        _proto.show = function show(landLevel) {
          this.currentLandLevel = landLevel;
          this.node.active = true;
          this.switchSeedNodeTab();
          // 勿因「同等级且已显示」跳过重建：重连后 landTypeToSeedList / tab 可能已变
          this.updateListByLandLevel(landLevel, true);
        };
        _proto.hide = function hide() {
          this.clearSeedItemSelection();
          this.node.active = false;
        };
        _proto.reloadDatas = function reloadDatas() {
          var _this$selectedSeedIte, _this$seedListView;
          var prevSeedId = (_this$selectedSeedIte = this.selectedSeedItem) == null ? void 0 : _this$selectedSeedIte.seed_id;
          (_this$seedListView = this.seedListView) == null || _this$seedListView.reloadDatas();
          if (prevSeedId != null && this.selectItemBySeedId(prevSeedId)) {
            return;
          }
          this.selectFirstItem();
        };
        _proto.setScrollEnabled = function setScrollEnabled(enabled) {
          this.seedScrollView.enabled = enabled;
        };
        _proto.onVisibilityConfigChanged = function onVisibilityConfigChanged(landTypeToSeedList) {
          this.landTypeToSeedList = landTypeToSeedList;
          this.switchSeedNodeTab();
          if (this.node.active && this.currentLandLevel > 0) {
            this.updateListByLandLevel(this.currentLandLevel, true);
          }
        };
        _proto.onClickSeedLeft = function onClickSeedLeft() {
          this.seedScrollView.scrollToLeft(0.1);
        };
        _proto.onClickSeedRight = function onClickSeedRight() {
          this.seedScrollView.scrollToRight(0.1);
        };
        _proto.onClickSeedType = function onClickSeedType(toggle, customData) {
          if (this._suppressSeedTypeNotify || toggle != null && !toggle.isChecked) {
            return;
          }
          var index = Number(customData);
          if (index == this.seed_type) {
            return;
          }
          this.seed_type = index;
          this.updateListByLandLevel(this.currentLandLevel);
        };
        _proto.switchSeedNodeTab = function switchSeedNodeTab() {
          var show_inflate_seed = oops.login.user_info.show_inflate_seed;
          var Toggle1 = find('tab/Toggle1', this.node);
          var Toggle2 = find('tab/Toggle2', this.node);
          this._suppressSeedTypeNotify = true;
          try {
            if (show_inflate_seed == 0) {
              Toggle1 && (Toggle1.active = false);
              this.seed_type = 2;
              var toggle2 = Toggle2 == null ? void 0 : Toggle2.getComponent(Toggle);
              if (toggle2 != null && !toggle2.isChecked) {
                toggle2.isChecked = true;
              }
            } else {
              Toggle1 && (Toggle1.active = true);
              Toggle2 && (Toggle2.active = true);
            }
          } finally {
            this._suppressSeedTypeNotify = false;
          }
        };
        _proto.updateListByLandLevel = function updateListByLandLevel(landLevel, deferLayout) {
          if (deferLayout === void 0) {
            deferLayout = false;
          }
          if (this.landTypeToSeedList == null || this.seedListView == null) {
            return;
          }
          var raw = this.landTypeToSeedList.get(landLevel);
          if (raw == null) {
            this.seedListView.updateListData([]);
            this.clearSeedItemSelection();
            return;
          }
          var prop_type = this.seed_type == 1 ? 1 : 2;
          var seed_list = raw.filter(function (id) {
            var _oops$config$getSeedC;
            return ((_oops$config$getSeedC = oops.config.getSeedCfg(id)) == null ? void 0 : _oops$config$getSeedC.prop_type) == prop_type;
          });
          if (deferLayout) {
            this._pendingLayoutReveal = true;
          }
          this.clearSeedItemSelection();
          this.seedListView.updateListData(seed_list);
          this.selectFirstItem();
          this.refreshListLayout(deferLayout);
        }

        /** 列表滚到最左 + selectNode 与 OneClickClaim 对齐（deferNextFrame：等 Layout / Widget 算完再显示） */;
        _proto.refreshListLayout = function refreshListLayout(deferNextFrame) {
          var _this$_contentLayout2;
          (_this$_contentLayout2 = this._contentLayout) == null || _this$_contentLayout2.updateLayout();
          this.seedScrollView.scrollToLeft(0);
          if (!deferNextFrame) {
            this.syncSelectNodeLayout();
            this.revealSelectNodeIfNeeded();
            return;
          }
          this._pendingLayoutReveal = true;
          this.selectNode.active = false;
          this.unschedule(this._deferredRefreshListLayout);
          this.scheduleOnce(this._deferredRefreshListLayout, 0);
        };
        _proto.onSeedUpdateData = function onSeedUpdateData(index, data, item) {
          var itemComp = item.getComponent(SeedItem);
          if (itemComp == null || this.dragHandlers == null) {
            return;
          }
          this.bindItemDragCallbacks(itemComp);
          itemComp.onUpdateData(index, data);
          itemComp.setSelected(false);
        };
        _proto.bindItemDragCallbacks = function bindItemDragCallbacks(itemComp) {
          var _this2 = this;
          var handlers = this.dragHandlers;
          itemComp.setCallBacks(function (seedItem, e) {
            _this2.selectSeedItem(seedItem);
            handlers.onStart(seedItem, e);
          }, handlers.onMove, handlers.onEnd);
        };
        _proto.selectSeedItem = function selectSeedItem(item) {
          if (item == null) {
            return;
          }
          if (this.selectedSeedItem !== item) {
            var _this$selectedSeedIte2;
            (_this$selectedSeedIte2 = this.selectedSeedItem) == null || _this$selectedSeedIte2.setSelected(false);
            this.selectedSeedItem = item;
          }
          item.setSelected(true);
          this.updateSelectPreview(item.seed_id);
        };
        _proto.selectFirstItem = function selectFirstItem() {
          var _this$findActiveSeedI,
            _this3 = this;
          (_this$findActiveSeedI = this.findActiveSeedItem(function (item) {
            _this3.selectSeedItem(item);
            return true;
          })) != null ? _this$findActiveSeedI : this.clearSeedItemSelection();
        };
        _proto.selectItemBySeedId = function selectItemBySeedId(seedId) {
          var _this$findActiveSeedI2,
            _this4 = this;
          return (_this$findActiveSeedI2 = this.findActiveSeedItem(function (item) {
            if (item.seed_id !== seedId) {
              return false;
            }
            _this4.selectSeedItem(item);
            return true;
          })) != null ? _this$findActiveSeedI2 : false;
        }

        /** 遍历可见列表项，fn 返回 true 时停止 */;
        _proto.findActiveSeedItem = function findActiveSeedItem(fn) {
          for (var i = 0; i < this.seedContent.children.length; i++) {
            var child = this.seedContent.children[i];
            if (!child.active) {
              continue;
            }
            var itemComp = child.getComponent(SeedItem);
            if (itemComp != null && fn(itemComp)) {
              return true;
            }
          }
          return null;
        };
        _proto.clearSeedItemSelection = function clearSeedItemSelection() {
          var _this$selectedSeedIte3;
          (_this$selectedSeedIte3 = this.selectedSeedItem) == null || _this$selectedSeedIte3.setSelected(false);
          this.selectedSeedItem = null;
          this.updateSelectPreview(null);
        };
        _proto.updateSelectPreview = function updateSelectPreview(seedId) {
          var visible = seedId != null;
          if (!visible) {
            this.selectNode.active = false;
            this.selectIcon.node.active = false;
            this.selectCostLabel.string = '';
            return;
          }
          oops.res.loadSpriteFrame(this.selectIcon, 'texture/farmSeed', 'farm_seed_' + seedId, Constant.bundle_type.Farm);
          var seed_cfg = oops.config.getSeedCfg(seedId);
          this.selectCostLabel.string = seed_cfg != null ? FormatUtil.convertGold(seed_cfg.price) : '';
          if (!this._pendingLayoutReveal) {
            this.revealSelectNodeIfNeeded();
          }
        };
        _proto.revealSelectNodeIfNeeded = function revealSelectNodeIfNeeded() {
          if (this.selectedSeedItem == null) {
            return;
          }
          this.selectNode.active = true;
          this.selectIcon.node.active = true;
        };
        _proto.syncSelectNodeLayout = function syncSelectNodeLayout() {
          if (this._seedUi == null || this._claimUi == null) {
            return;
          }
          var localY = this._seedUi.convertToNodeSpaceAR(this._claimUi.convertToWorldSpaceAR(v3(0, 22, 0))).y;
          var pos = this.selectNode.position;
          this.selectNode.setPosition(pos.x, localY, pos.z);
        };
        _proto.bindSelectNodeDrag = function bindSelectNodeDrag() {
          this.selectNode.on(NodeEventType.TOUCH_START, this._onSelectDragStart, this);
          this.selectNode.on(NodeEventType.TOUCH_MOVE, this._onSelectDragMove, this);
          this.selectNode.on(NodeEventType.TOUCH_END, this._onSelectDragEnd, this);
          this.selectNode.on(NodeEventType.TOUCH_CANCEL, this._onSelectDragEnd, this);
        };
        _proto.unbindSelectNodeDrag = function unbindSelectNodeDrag() {
          if (!this.selectNode.isValid) {
            return;
          }
          this.selectNode.off(NodeEventType.TOUCH_START, this._onSelectDragStart, this);
          this.selectNode.off(NodeEventType.TOUCH_MOVE, this._onSelectDragMove, this);
          this.selectNode.off(NodeEventType.TOUCH_END, this._onSelectDragEnd, this);
          this.selectNode.off(NodeEventType.TOUCH_CANCEL, this._onSelectDragEnd, this);
        };
        _proto._onSelectDragStart = function _onSelectDragStart(e) {
          this.dispatchSelectDrag(e, 'start');
        };
        _proto._onSelectDragMove = function _onSelectDragMove(e) {
          this.dispatchSelectDrag(e, 'move');
        };
        _proto._onSelectDragEnd = function _onSelectDragEnd(e) {
          this.dispatchSelectDrag(e, 'end');
        };
        _proto.dispatchSelectDrag = function dispatchSelectDrag(e, phase) {
          var item = this.selectedSeedItem;
          var handlers = this.dragHandlers;
          if (item == null || handlers == null) {
            return;
          }
          if (phase === 'start') {
            handlers.onStart(item, e);
          } else if (phase === 'move') {
            handlers.onMove(item, this.selectNode.worldPosition, e);
          } else {
            handlers.onEnd(item, e);
          }
        };
        _createClass(SeedNode, [{
          key: "isShowing",
          get: function get() {
            return this.node.active;
          }
        }]);
        return SeedNode;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "seedContent", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "seedItem", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "seedScrollView", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "selectNode", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "selectIcon", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "selectCostLabel", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "oneClickClaimNode", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SelectDateView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './DateDefines.ts', './LoopScroll.ts', './Oops.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, find, Widget, Label, Component, EarnMoneySelectDateViewType, YearListConfig, YearListConfig_1, MonthListConfig, DayListConfig, getDaysInMonth, LoopScroll, oops;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      find = module.find;
      Widget = module.Widget;
      Label = module.Label;
      Component = module.Component;
    }, function (module) {
      EarnMoneySelectDateViewType = module.EarnMoneySelectDateViewType;
      YearListConfig = module.YearListConfig;
      YearListConfig_1 = module.YearListConfig_1;
      MonthListConfig = module.MonthListConfig;
      DayListConfig = module.DayListConfig;
      getDaysInMonth = module.getDaysInMonth;
    }, function (module) {
      LoopScroll = module.default;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "bea6cv22GJJJrQnferSSWpx", "SelectDateView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var SelectDateView = exports('SelectDateView', (_dec = ccclass('SelectDateView'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SelectDateView, _Component);
        function SelectDateView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.bgNode = null;
          _this.YearLoopScroll = null;
          _this.MonthLoopScroll = null;
          _this.DayLoopScroll = null;
          _this.curSelectYear = 0;
          _this.curSelectMonth = 0;
          _this.curSelectDay = 0;
          _this.ConfirmFun = null;
          _this.curYearIdx = 0;
          _this.curMonthIdx = 0;
          _this.curDayIdx = 0;
          _this.showDateType = EarnMoneySelectDateViewType.YMD;
          return _this;
        }
        var _proto = SelectDateView.prototype;
        _proto.onLoad = function onLoad() {
          oops.log.logView("SelectDateView_onLoad");
          this.bgNode = find('bg', this.node);
          this.YearLoopScroll = find('YearLoopScroll', this.bgNode);
          this.MonthLoopScroll = find('MonthLoopScroll', this.bgNode);
          this.DayLoopScroll = find('DayLoopScroll', this.bgNode);
        };
        _proto.setScrollType = function setScrollType(type, openCurDate) {
          this.showDateType = type;
          this.DayLoopScroll.active = this.showDateType == EarnMoneySelectDateViewType.YMD;
          if (this.showDateType == EarnMoneySelectDateViewType.YMD) {
            this.YearLoopScroll.getComponent(Widget).left = 160;
            this.MonthLoopScroll.getComponent(Widget).horizontalCenter = 0;
            this.DayLoopScroll.getComponent(Widget).right = 160;
          } else {
            this.YearLoopScroll.getComponent(Widget).left = 210;
            var monthWidget = this.MonthLoopScroll.getComponent(Widget);
            // 只做“右对齐”，不要再设置 horizontalCenter，否则会被居中逻辑覆盖
            monthWidget.isAlignRight = true;
            monthWidget.right = 210;
            monthWidget.isAlignHorizontalCenter = false;
            monthWidget.updateAlignment();
          }
          this.setCurDateIndex(openCurDate);
          this.initDateScrollComponent();
        };
        _proto.initDateScrollComponent = function initDateScrollComponent() {
          var _this2 = this;
          var onUpdateDayItem = function onUpdateDayItem() {
            var days = getDaysInMonth(_this2.curSelectYear, _this2.curSelectMonth);
            // oops.log.logView(`${this.curSelectYear} 年 ${this.curSelectMonth} 月有 ${days} 天。`);

            var isScorll = _this2.DayLoopScroll.getComponent(LoopScroll).getIsScorllcurDayItem();
            if (_this2.curSelectDay > days && isScorll == false) {
              _this2.DayLoopScroll.getComponent(LoopScroll).setIsScorllcurDayItem(true);
              _this2.DayLoopScroll.getComponent(LoopScroll).scrollDayItem(_this2.curSelectDay - days);
            }
          };
          var onUpdateItem1 = function onUpdateItem1(data, curSelectData, item) {
            if (data == null) {
              item.active = false;
              return;
            }
            item.active = true;
            var label = item.getChildByName("numValue").getComponent(Label);
            label.string = data;
            oops.log.logView(curSelectData, "当前选择年份=============");
            _this2.curSelectYear = curSelectData;
          };
          var onUpdateItem2 = function onUpdateItem2(data, curSelectData, item) {
            if (data == null) {
              item.active = false;
              return;
            }
            item.active = true;
            var label = item.getChildByName("numValue").getComponent(Label);
            label.string = data;
            oops.log.logView(curSelectData, "当前选择月份=============");
            _this2.curSelectMonth = curSelectData;
          };
          var onUpdateItem3 = function onUpdateItem3(data, curSelectData, item) {
            if (data == null) {
              item.active = false;
              return;
            }
            item.active = true;
            var label = item.getChildByName("numValue").getComponent(Label);
            label.string = data;
            oops.log.logView(curSelectData, "当前选择天数=============");
            _this2.curSelectDay = curSelectData;
          };
          var yearConfig = this.showDateType == EarnMoneySelectDateViewType.YMD ? YearListConfig : YearListConfig_1;
          this.YearLoopScroll.getComponent(LoopScroll).initData(yearConfig, onUpdateDayItem, onUpdateItem1, this.curYearIdx);
          this.MonthLoopScroll.getComponent(LoopScroll).initData(MonthListConfig, onUpdateDayItem, onUpdateItem2, this.curMonthIdx);
          this.DayLoopScroll.getComponent(LoopScroll).initData(DayListConfig, onUpdateDayItem, onUpdateItem3, this.curDayIdx);
        };
        _proto.onEnable = function onEnable() {};
        _proto.onDisable = function onDisable() {};
        _proto.onDestroy = function onDestroy() {
          oops.log.logView("SelectDateView_onDestroy");
        };
        _proto.setConfirmFun = function setConfirmFun(fun) {
          this.ConfirmFun = fun;
        };
        _proto.onClickCloseBtn = function onClickCloseBtn() {
          this.node.destroy();
        };
        _proto.onClickConfirmBtn = function onClickConfirmBtn() {
          var strM = "-";
          var strD = "-";
          if (this.curSelectMonth > 0 && this.curSelectMonth < 10) {
            strM = "-0";
          }
          if (this.curSelectDay > 0 && this.curSelectDay < 10) {
            strD = "-0";
          }
          var selectDate = this.curSelectYear + strM + this.curSelectMonth + strD + this.curSelectDay;
          if (this.showDateType == EarnMoneySelectDateViewType.YM) {
            selectDate = this.curSelectYear + strM + this.curSelectMonth;
          }
          if (this.ConfirmFun) {
            this.ConfirmFun(selectDate);
            this.ConfirmFun = null;
          }
          this.onClickCloseBtn();
        }

        //显示当前年月日
        ;

        _proto.setCurDateIndex = function setCurDateIndex(openCurDate) {
          var parts = openCurDate.split("-");
          var year = Number(parts[0]);
          var month = Number(parts[1]);
          var yearConfig = this.showDateType == EarnMoneySelectDateViewType.YMD ? YearListConfig : YearListConfig_1;
          for (var i = 0; i < yearConfig.length; i++) {
            if (year == yearConfig[i]) {
              this.curYearIdx = i;
              break;
            }
          }
          for (var _i = 0; _i < MonthListConfig.length; _i++) {
            if (month == MonthListConfig[_i]) {
              this.curMonthIdx = _i;
              break;
            }
          }
          if (this.showDateType == EarnMoneySelectDateViewType.YMD) {
            var day = Number(parts[2]);
            for (var _i2 = 0; _i2 < DayListConfig.length; _i2++) {
              if (day == DayListConfig[_i2]) {
                this.curDayIdx = _i2;
                break;
              }
            }
          }
        }

        // public onClickDatetest() {
        //     oops.res.load("Hall", "ui/DateUtils/prefabs/SelectDateView", (err, prefab: Prefab) => {
        //         if (prefab) {
        //             let node = instantiate(prefab)
        //             node.parent = this.node;
        //             node.getComponent(SelectDateView).setScrollType(EarnMoneySelectDateViewType.YMD, getCurrentDateFormatted());
        //             node.getComponent(SelectDateView).setConfirmFun((selectDate: string) => {
        //                 oops.log.logView("回传选中的时间========", selectDate)
        //             })
        //         }
        //     })
        // }
        ;

        return SelectDateView;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SelectType.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ToggleGroup.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Component, ToggleGroup;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Component = module.Component;
    }, function (module) {
      ToggleGroup = module.ToggleGroup;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "e0fc1xt/ApGSruhnECfcaXC", "SelectType", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var SelectType = exports('SelectType', (_dec = ccclass('SelectType'), _dec2 = property(ToggleGroup), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(SelectType, _Component);
        function SelectType() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "dateGroup", _descriptor, _assertThisInitialized(_this));
          _this.currentIndex = 0;
          _this.isRefreshData = true;
          _this.onSelectType = void 0;
          return _this;
        }
        var _proto = SelectType.prototype;
        _proto.onLoad = function onLoad() {
          this.dateGroup.onClickToggleCb = this.onClickToggle.bind(this);
        };
        _proto.onClickClose = function onClickClose() {
          this.node.active = false;
        };
        _proto.onCloseCustom = function onCloseCustom() {
          this.isRefreshData = false;
          this.dateGroup.selectedIndex = this.currentIndex;
          this.isRefreshData = true;
        };
        _proto.onClickToggle = function onClickToggle() {
          if (!this.isRefreshData) {
            return;
          }
          this.currentIndex = this.dateGroup.selectedIndex;
          if (this.onSelectType) {
            this.onSelectType(this.currentIndex);
          }
        };
        _proto.show = function show() {
          this.node.active = true;
          this.isRefreshData = true;
        };
        return SelectType;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "dateGroup", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ShellAnimation.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './FormatUtil.ts', './FarmModel.ts', './index7.ts', './EffectFinishedRelease.ts', './EventMessage.ts', './Oops.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Color, Overflow, Sprite, Node, UITransform, tween, v3, isValid, UIOpacity, Tween, Component, FormatUtil, FarmModel, EffectFinishedRelease, InterEvt, oops;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Color = module.Color;
      Overflow = module.Overflow;
      Sprite = module.Sprite;
      Node = module.Node;
      UITransform = module.UITransform;
      tween = module.tween;
      v3 = module.v3;
      isValid = module.isValid;
      UIOpacity = module.UIOpacity;
      Tween = module.Tween;
      Component = module.Component;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, null, function (module) {
      EffectFinishedRelease = module.EffectFinishedRelease;
    }, function (module) {
      InterEvt = module.InterEvt;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "4b7f19FDfVFJriXpsUSet9x", "ShellAnimation", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var FLOAT_DURATION = 2;
      var FLOAT_RISE_WORLD = 180;
      var FLOAT_RISE_MAX = 320;
      /** 飞向金币：上飘 / 顶点停顿 / 飞行 三段占比（总和为 1） */
      var GOLD_RISE_END = 0.34;
      var GOLD_HOLD_END = 0.60;
      var GOLD_ANIM_DURATION = 1.15;
      var FLY_FADE_START = 0.75;
      var FLY_ARC_HEIGHT = 40;
      /** GetShell 根节点原始尺寸（与 prefab 一致，金币 + 数字布局基准） */
      var COIN_ROOT_WIDTH = 82;
      var COIN_ROOT_HEIGHT = 87;
      /** Label 相对根节点水平位置（在金币右侧） */
      var LABEL_OFFSET_X = 48.85;
      /** 金币子节点位置：略向下，与右侧数字视觉居中 */
      var COIN_ICON_X = -4;
      var COIN_ICON_Y = -10;
      var COIN_ICON_SIZE = 72;
      var ShellAnimation = exports('ShellAnimation', (_dec = ccclass('ShellAnimation'), _dec2 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ShellAnimation, _Component);
        function ShellAnimation() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "shellLabel", _descriptor, _assertThisInitialized(_this));
          _this._tweenTarget = null;
          _this._coinIconReady = false;
          return _this;
        }
        var _proto = ShellAnimation.prototype;
        _proto.playAnimation = function playAnimation(shell, claim, rate) {
          if (claim === void 0) {
            claim = false;
          }
          this.applyLabelStyle(shell, claim, rate);
          this.stopMotion();
          this.resetNodeTransform();
          this.disableAutoRelease();
          if (shell > 0 && FarmModel.inst.gold_pos != null) {
            this.playFloatAndFlyToGold();
          } else {
            this.playFloatOnly();
          }
        };
        _proto.applyLabelStyle = function applyLabelStyle(shell, claim, rate) {
          var fontSize = 70;
          var color = new Color(255, 204, 95, 255);
          var outlineColor = new Color(88, 26, 0, 255);
          var outlineWidth = 4;
          if (shell > 0) {
            if (claim) {
              fontSize = 106;
              color = new Color(255, 251, 148, 255);
              outlineColor = new Color(255, 75, 0, 255);
              outlineWidth = 5;
            } else if (rate != null && rate >= 20) {
              fontSize = 106;
              color = new Color(255, 251, 148, 255);
              outlineColor = new Color(255, 75, 0, 255);
              outlineWidth = 5;
            } else if (rate != null && rate >= 5) {
              fontSize = 86;
              color = new Color(255, 229, 36, 255);
              outlineColor = new Color(54, 28, 0, 255);
              outlineWidth = 4;
            }
            this.shellLabel.string = FormatUtil.convertGold(shell, false, true);
          } else {
            this.shellLabel.string = FormatUtil.convertGold(shell);
          }
          this.shellLabel.fontSize = fontSize;
          this.shellLabel.lineHeight = fontSize + outlineWidth * 2;
          this.shellLabel.color = color;
          this.shellLabel.enableOutline = true;
          this.shellLabel.outlineColor = outlineColor;
          this.shellLabel.outlineWidth = outlineWidth;
          this.shellLabel.overflow = Overflow.NONE;
          this.shellLabel.updateRenderData(true);
          this.ensureCoinIconNode();
          this.lockCoinSpriteSize();
          this.fitLabelSize(fontSize);
          this.alignLabelWithCoin(fontSize);
        }

        /**
         * 金币与数字分节点布局：根节点 Sprite 仅作 prefab 占位，运行时拆到 CoinIcon 子节点，
         * 可单独下移金币而不影响文字位置。
         */;
        _proto.ensureCoinIconNode = function ensureCoinIconNode() {
          var rootSprite = this.node.getComponent(Sprite);
          if (rootSprite == null || rootSprite.spriteFrame == null) {
            return;
          }
          var coinNode = this.node.getChildByName("CoinIcon");
          if (coinNode == null) {
            coinNode = new Node("CoinIcon");
            coinNode.layer = this.node.layer;
            coinNode.setParent(this.node);
            var ui = coinNode.addComponent(UITransform);
            ui.setAnchorPoint(0.5, 0.5);
            ui.setContentSize(COIN_ICON_SIZE, COIN_ICON_SIZE);
            var spr = coinNode.addComponent(Sprite);
            spr.spriteFrame = rootSprite.spriteFrame;
            spr.sizeMode = Sprite.SizeMode.TRIMMED;
          } else {
            var _spr = coinNode.getComponent(Sprite);
            if (_spr != null && _spr.spriteFrame == null) {
              _spr.spriteFrame = rootSprite.spriteFrame;
            }
          }
          coinNode.setPosition(COIN_ICON_X, COIN_ICON_Y, 0);
          rootSprite.enabled = false;
          this._coinIconReady = true;
        }

        /** 文字与金币垂直居中对齐（字号越大微调越多） */;
        _proto.alignLabelWithCoin = function alignLabelWithCoin(fontSize) {
          var y = (fontSize - 70) * 0.04;
          this.shellLabel.node.setPosition(LABEL_OFFSET_X, y, 0);
        }

        /** 仅扩展 Label 高度，根节点保持固定尺寸以免金币图标变形 */;
        _proto.fitLabelSize = function fitLabelSize(fontSize) {
          var labelTransform = this.shellLabel.getComponent(UITransform);
          if (labelTransform == null) {
            return;
          }
          var textHeight = Math.max(labelTransform.contentSize.height, fontSize + this.shellLabel.outlineWidth * 2);
          labelTransform.setContentSize(labelTransform.contentSize.width, textHeight);
        }

        /** 根节点与金币 Sprite 保持 prefab 固定尺寸（CUSTOM 填满 82×87，与数字配套） */;
        _proto.lockCoinSpriteSize = function lockCoinSpriteSize() {
          var rootTransform = this.node.getComponent(UITransform);
          if (rootTransform != null) {
            rootTransform.setContentSize(COIN_ROOT_WIDTH, COIN_ROOT_HEIGHT);
          }
          var sprite = this.node.getComponent(Sprite);
          if (sprite != null) {
            sprite.sizeMode = Sprite.SizeMode.CUSTOM;
          }
        }

        /** 仅上飘淡出（扣费、或无 goldPos 时） */;
        _proto.playFloatOnly = function playFloatOnly() {
          var _this2 = this;
          var startWorld = this.node.worldPosition.clone();
          var nodeOpacity = this.getNodeOpacity();
          this._tweenTarget = {
            t: 0
          };
          tween(this._tweenTarget).to(FLOAT_DURATION, {
            t: 1
          }, {
            easing: 'quadOut',
            onUpdate: function onUpdate() {
              var p = _this2._tweenTarget.t;
              var eased = 1 - (1 - p) * (1 - p);
              _this2.node.worldPosition = v3(startWorld.x, startWorld.y + FLOAT_RISE_WORLD * eased, startWorld.z);
              nodeOpacity.opacity = p < 0.85 ? 255 : Math.round(255 * (1 - (p - 0.85) / 0.15));
            }
          }).call(function () {
            return _this2.releaseNode();
          }).start();
        }

        /** 挂到金币栏同级 UI，避免被地图/土地遮挡 */;
        _proto.reparentToGoldLayer = function reparentToGoldLayer(goldPos) {
          var layer = goldPos.parent;
          if (layer == null || !isValid(layer, true)) {
            return;
          }
          var world = this.node.worldPosition.clone();
          this.node.setParent(layer);
          this.node.worldPosition = world;
          this.node.setSiblingIndex(layer.children.length - 1);
        }

        /** 上飘后飞向顶部金币栏 */;
        _proto.playFloatAndFlyToGold = function playFloatAndFlyToGold() {
          var _this3 = this;
          var goldPos = FarmModel.inst.gold_pos;
          if (goldPos == null || !isValid(goldPos, true)) {
            this.playFloatOnly();
            return;
          }
          this.reparentToGoldLayer(goldPos);
          var startWorld = this.node.worldPosition.clone();
          var targetWorld = goldPos.worldPosition.clone();
          var riseY = Math.min(FLOAT_RISE_MAX, Math.max(FLOAT_RISE_WORLD, (targetWorld.y - startWorld.y) * 0.18));
          var floatPeak = v3(startWorld.x, startWorld.y + riseY, startWorld.z);
          var nodeOpacity = this.getNodeOpacity();
          nodeOpacity.opacity = 255;
          this._tweenTarget = {
            t: 0
          };
          var applyGoldAnim = function applyGoldAnim() {
            var p = _this3._tweenTarget.t;
            targetWorld.set(goldPos.worldPosition);
            floatPeak.set(startWorld.x, startWorld.y + riseY, startWorld.z);
            if (p <= GOLD_RISE_END) {
              var riseP = p / GOLD_RISE_END;
              var eased = riseP * (2 - riseP);
              _this3.node.worldPosition = v3(startWorld.x, startWorld.y + riseY * eased, startWorld.z);
              nodeOpacity.opacity = 255;
              return;
            }
            if (p <= GOLD_HOLD_END) {
              _this3.node.worldPosition = floatPeak;
              nodeOpacity.opacity = 255;
              return;
            }
            var flyP = (p - GOLD_HOLD_END) / (1 - GOLD_HOLD_END);
            var x = floatPeak.x + (targetWorld.x - floatPeak.x) * flyP;
            var z = floatPeak.z + (targetWorld.z - floatPeak.z) * flyP;
            var arc = 4 * FLY_ARC_HEIGHT * flyP * (1 - flyP);
            var y = floatPeak.y + (targetWorld.y - floatPeak.y) * flyP + arc;
            _this3.node.worldPosition = v3(x, y, z);
            if (flyP < FLY_FADE_START) {
              nodeOpacity.opacity = 255;
              return;
            }
            var fadeP = (flyP - FLY_FADE_START) / (1 - FLY_FADE_START);
            nodeOpacity.opacity = Math.round(255 * (1 - fadeP));
          };
          tween(this._tweenTarget).to(GOLD_ANIM_DURATION, {
            t: 1
          }, {
            easing: 'sineInOut',
            onUpdate: applyGoldAnim
          })
          //金币刷新
          .call(function () {
            oops.log.logView("call update_gold");
            oops.message.dispatchEvent(InterEvt.update_gold);
            _this3.releaseNode();
          }).start();
        }

        /** 根节点挂 UIOpacity，同时淡出 Sprite 金币图标与 Label 数字 */;
        _proto.getNodeOpacity = function getNodeOpacity() {
          var _this$node$getCompone;
          return (_this$node$getCompone = this.node.getComponent(UIOpacity)) != null ? _this$node$getCompone : this.node.addComponent(UIOpacity);
        };
        _proto.disableAutoRelease = function disableAutoRelease() {
          var finishedRelease = this.getComponent(EffectFinishedRelease);
          if (finishedRelease != null) {
            finishedRelease.unscheduleAllCallbacks();
            finishedRelease.enabled = false;
          }
        };
        _proto.stopMotion = function stopMotion() {
          this.unscheduleAllCallbacks();
          if (this._tweenTarget != null) {
            Tween.stopAllByTarget(this._tweenTarget);
            this._tweenTarget = null;
          }
        };
        _proto.resetNodeTransform = function resetNodeTransform() {
          // 挂到 aniNode 等地图层时本地 (0,0) 不是地块位置，需保留已对齐的世界坐标
          var keepWorld = this.node.worldPosition.clone();
          this.node.setScale(0.8, 0.8, 1);
          this.node.worldPosition = keepWorld;
          this.lockCoinSpriteSize();
          if (this._coinIconReady) {
            var coinNode = this.node.getChildByName("CoinIcon");
            coinNode == null || coinNode.setPosition(COIN_ICON_X, COIN_ICON_Y, 0);
          }
          this.alignLabelWithCoin(this.shellLabel.fontSize);
          var nodeOpacity = this.node.getComponent(UIOpacity);
          if (nodeOpacity != null) {
            nodeOpacity.opacity = 255;
          }
          var labelOpacity = this.shellLabel.getComponent(UIOpacity);
          if (labelOpacity != null) {
            labelOpacity.opacity = 255;
          }
        };
        _proto.releaseNode = function releaseNode() {
          this.stopMotion();
          if (!isValid(this.node, true)) {
            return;
          }
          this.resetNodeTransform();
          oops.pool.put(this.node);
        };
        _proto.onDisable = function onDisable() {
          this.stopMotion();
        };
        return ShellAnimation;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "shellLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/TopCurrency.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './GameComponent.ts', './FormatUtil.ts', './GameUtil.ts', './EventMessage.ts', './index7.ts', './Oops.ts', './UIDef.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Sprite, GameComponent, FormatUtil, GameUtil, InterEvt, NetEvt, oops, UIDef;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      Sprite = module.Sprite;
    }, function (module) {
      GameComponent = module.GameComponent;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      GameUtil = module.GameUtil;
    }, function (module) {
      InterEvt = module.InterEvt;
      NetEvt = module.NetEvt;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      UIDef = module.UIDef;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9;
      cclegacy._RF.push({}, "a71e1NxHxZEf5gkum3UOhu8", "TopCurrency", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var TopCurrency = exports('TopCurrency', (_dec = ccclass('TopCurrency'), _dec2 = property(Label), _dec3 = property(Sprite), _dec4 = property(Label), _dec5 = property(Sprite), _dec6 = property(Label), _dec7 = property(Label), _dec8 = property(Sprite), _dec9 = property(Label), _dec10 = property(Sprite), _dec(_class = (_class2 = /*#__PURE__*/function (_GameComponent) {
        _inheritsLoose(TopCurrency, _GameComponent);
        function TopCurrency() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _GameComponent.call.apply(_GameComponent, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "nameLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "levelProgress", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "levelLabel", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "icon", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "goldLabel", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "playerNameLabel", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "playerLevelProgress", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "playerLevelLabel", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "playerIcon", _descriptor9, _assertThisInitialized(_this));
          _this.lastFarmLevel = 0;
          return _this;
        }
        var _proto = TopCurrency.prototype;
        _proto.start = function start() {
          this.enter();
          this.refreshMyInfo();
        };
        _proto.enter = function enter() {
          this.on(InterEvt.update_gold, this.updateGold, this);
          this.on(InterEvt.update_exp, this.updateExp, this);
          this.on(NetEvt.c2s_login, this.refreshMyInfo, this);
        }

        /** 刷新本人顶部信息（昵称、等级、金币、头像） */;
        _proto.refreshMyInfo = function refreshMyInfo() {
          var _oops$login;
          var info = (_oops$login = oops.login) == null ? void 0 : _oops$login.user_info;
          if (!info) {
            return;
          }
          if (this.nameLabel) {
            var _info$nickname;
            this.nameLabel.string = (_info$nickname = info.nickname) != null ? _info$nickname : "";
          }
          this.lastFarmLevel = Number(info.farm_level) || 0;
          if (this.levelLabel) {
            var _info$farm_level;
            this.levelLabel.string = String((_info$farm_level = info.farm_level) != null ? _info$farm_level : "");
          }
          if (this.goldLabel) {
            this.goldLabel.string = FormatUtil.convertGold(info.gold, true);
          }
          if (this.icon) {
            GameUtil.set_head_img(this.icon, info.img_url, info.face_id);
          }
          if (this.levelProgress) {
            this.showLevelProgress(info.farm_exp, info.farm_level, this.levelProgress);
          }
        };
        _proto.showPlayerInfo = function showPlayerInfo(data) {
          this.playerNameLabel.string = data.nickname;
          data.level = GameUtil.getFarmLevel(data.exp);
          this.playerLevelLabel.string = data.level;
          this.showLevelProgress(data.exp, data.level, this.playerLevelProgress);
          GameUtil.set_head_img(this.playerIcon, data.img_url, data.face_id);
        };
        _proto.showLevelProgress = function showLevelProgress(exp, level, progress) {
          var level_cfg = oops.config.getLevelCfg(level);
          if (level_cfg == null) {
            //已达到最大等级
            progress.fillRange = 1;
            return;
          }
          progress.fillRange = (exp - level_cfg.min) / (level_cfg.max - level_cfg.min);
        };
        _proto.updateGold = function updateGold() {
          this.goldLabel.string = FormatUtil.convertGold(oops.login.user_info.gold, true);
        };
        _proto.updateExp = function updateExp() {
          var curLevel = Number(oops.login.user_info.farm_level) || 0;
          //新增功能：如果等级提升了，弹出提示框，告诉用户已经升级了
          if (curLevel > this.lastFarmLevel) {
            oops.ui.showUI(UIDef.FarmLevelUp);
          }
          this.lastFarmLevel = curLevel;
          this.levelLabel.string = String(curLevel);
          this.showLevelProgress(oops.login.user_info.farm_exp, curLevel, this.levelProgress);
        };
        return TopCurrency;
      }(GameComponent), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "nameLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "levelProgress", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "levelLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "icon", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "goldLabel", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "playerNameLabel", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "playerLevelProgress", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "playerLevelLabel", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "playerIcon", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/UpgradeLandView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './FarmModel.ts', './Oops.ts', './FormatUtil.ts', './Constant.ts', './CommonHelper.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Sprite, Label, ToggleContainer, Node, FarmModel, oops, FormatUtil, Constant, CommonHelper, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Sprite = module.Sprite;
      Label = module.Label;
      ToggleContainer = module.ToggleContainer;
      Node = module.Node;
    }, null, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      FormatUtil = module.FormatUtil;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10;
      cclegacy._RF.push({}, "7ae39Xay/FJMIWAWFDurr84", "UpgradeLandView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var UpgradeLandView = exports('UpgradeLandView', (_dec = ccclass('UpgradeLandView'), _dec2 = property(Sprite), _dec3 = property(Sprite), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Sprite), _dec7 = property(Label), _dec8 = property(Label), _dec9 = property(Label), _dec10 = property(ToggleContainer), _dec11 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(UpgradeLandView, _BasePanel);
        function UpgradeLandView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "land", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "food", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "landName", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tips", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "landIcon", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "landNum", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "upgradeBtnLbl", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "tips2", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "toggleGroup", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "upgradeBtnMask", _descriptor10, _assertThisInitialized(_this));
          _this.tabIndex = 0;
          return _this;
        }
        var _proto = UpgradeLandView.prototype;
        _proto.onShow = function onShow(args) {
          this.switchTab(0);
        };
        _proto.updateLandInfo = function updateLandInfo() {
          var land_id = this.tabIndex + 2;
          var my_lands = FarmModel.inst.my_lands;
          var cur_num = 0;
          for (var i = 0; i < my_lands.length; i++) {
            if (my_lands[i].level == land_id) {
              cur_num += 1;
            }
          }
          this.landNum.string = "x" + cur_num;
        };
        _proto.switchTab = function switchTab(idx) {
          this.tabIndex = idx;
          var land_id = this.tabIndex + 2;
          var land_cfg = oops.config.getLandTypeCfg(land_id);

          //这里是0.9升级价格，需要修改
          this.tips.string = oops.language.getFormat("upgrade_land_des" + land_id, FormatUtil.convertGold(land_cfg.upgrade_score * 0.9));
          this.upgradeBtnLbl.string = oops.language.getFormat("upgrade_btn_name", oops.language.getLangByID("land_name_" + land_id));
          oops.res.loadSpriteFrame(this.landIcon, "texture/farmLand", "landtype" + land_id, Constant.bundle_type.Farm);
          this.landName.string = oops.language.getLangByID("land_name_" + land_id);
          this.tips2.string = oops.language.getFormat("upgrade_land_cost", oops.language.getLangByID("land_name_" + land_id), FormatUtil.convertGold(land_cfg.upgrade_score));
          this.updateLandInfo();
          var cur_upgade_land = FarmModel.inst.getUpgradeLandInfo(FarmModel.inst.my_lands);
          if (cur_upgade_land != null) {
            this.upgradeBtnMask.active = cur_upgade_land.level != this.tabIndex + 1;
          } else {
            this.upgradeBtnMask.active = true;
          }
          var food_id_ary = [1049, 1050, 1051, 1052, 1053, 1057];
          oops.res.loadSpriteFrame(this.food, "texture/farmFood", "food_2_" + food_id_ary[this.tabIndex], Constant.bundle_type.Farm);
          oops.res.loadSpriteFrame(this.land, "texture/farmLand", "landtype" + land_id, Constant.bundle_type.Farm);
        };
        _proto.onClickToggle = function onClickToggle(toggle, customData) {
          var index = this.toggleGroup.toggleItems.indexOf(toggle);
          if (index == this.tabIndex) {
            return;
          }
          this.switchTab(index);
        };
        _proto.onClickUpgrade = function onClickUpgrade() {
          var _this2 = this;
          var land_id = this.tabIndex + 2;
          var cur_upgade_land = FarmModel.inst.getUpgradeLandInfo(FarmModel.inst.my_lands);
          if (cur_upgade_land != null) {
            if (cur_upgade_land.level != land_id - 1) {
              return;
            }
            var land_cfg = oops.config.getLandTypeCfg(cur_upgade_land.level);
            if (land_cfg != null) {
              if (oops.login.getGold() < land_cfg.upgrade_score) {
                CommonHelper.toast("gold_insufficient_tips", true);
                CommonHelper.showRechargeView(oops.language.getLangByID("upgrade_land_gold_insufficient_recharge"), function () {
                  oops.log.logView("onClickUpgrade recharge");
                  _this2.close();
                }, oops.language.getLangByID("recharge_title"), true);
                return;
              }
            } else {
              oops.log.logView("onClickUpgrade land_cfg is nil " + JSON.stringify(cur_upgade_land));
            }
            //如果土地上有作物，需要提示
            if (cur_upgade_land.food_id != 0 && cur_upgade_land.state != Constant.land_state.empty) {
              CommonHelper.showMessageBoxBtn2(oops.language.getLangByID("upgrade_land_plant_tips"), function () {
                FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id);
              }, null, function () {}, null);
            } else {
              FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id);
            }
            //FarmModel.inst.reqFarmUpgradeLand(cur_upgade_land.id)
            this.close();
          }
        };
        return UpgradeLandView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "land", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "food", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "landName", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "tips", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "landIcon", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "landNum", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "upgradeBtnLbl", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "tips2", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "toggleGroup", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "upgradeBtnMask", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/Farm', 'chunks:///_virtual/Farm'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});