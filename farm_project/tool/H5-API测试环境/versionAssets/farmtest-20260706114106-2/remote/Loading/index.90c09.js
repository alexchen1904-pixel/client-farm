System.register("chunks:///_virtual/Loading", ['./LoadingView.ts', './LoginView.ts', './NetDisconnectView.ts', './NoticeView.ts', './PromptView.ts', './ToastView.ts', './WaitingView.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/LoadingView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index6.ts', './FarmEnterPreloader.ts', './FarmModel.ts', './EventMessage.ts', './Oops.ts', './GameUtil.ts', './CommonHelper.ts', './ShareModel.ts', './UIDef.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, ProgressBar, FarmEnterPreloader, FarmModel, NetEvt, oops, GameUtil, CommonHelper, ShareModel, UIDef, BasePanel;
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
      ProgressBar = module.ProgressBar;
    }, null, function (module) {
      FarmEnterPreloader = module.FarmEnterPreloader;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      GameUtil = module.GameUtil;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      ShareModel = module.ShareModel;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "037b9Q8t09Kab1ztynOG+m8", "LoadingView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** 资源加载失败后自动重试间隔（秒） */
      var LOAD_RETRY_DELAY_SEC = 2;
      /** 进度长时间无变化视为卡死（秒），略大于浏览器单请求超时 */
      var LOAD_STALL_TIMEOUT_SEC = 35;
      /** 卡死检测轮询间隔（秒） */
      var LOAD_STALL_CHECK_INTERVAL_SEC = 5;
      /** 阶段 A indeterminate 动画周期（秒） */
      var INDETERMINATE_CYCLE_SEC = 1.6;
      /** indeterminate 在 0~20% 区间内摆动的幅度 */
      var INDETERMINATE_SWING = 0.14;

      /** Loading 提示文案阶段（与进度/网络状态对应） */
      var LoadingPromptStage = /*#__PURE__*/function (LoadingPromptStage) {
        LoadingPromptStage[LoadingPromptStage["Config"] = 0] = "Config";
        LoadingPromptStage[LoadingPromptStage["FarmUI"] = 1] = "FarmUI";
        LoadingPromptStage[LoadingPromptStage["Textures"] = 2] = "Textures";
        LoadingPromptStage[LoadingPromptStage["Finishing"] = 3] = "Finishing";
        LoadingPromptStage[LoadingPromptStage["SyncData"] = 4] = "SyncData";
        return LoadingPromptStage;
      }(LoadingPromptStage || {});
      var LoadingView = exports('LoadingView', (_dec = ccclass('LoadingView'), _dec2 = property(Label), _dec3 = property(ProgressBar), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(LoadingView, _BasePanel);
        function LoadingView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "promptLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "progressBar", _descriptor2, _assertThisInitialized(_this));
          _this.progress = 0;
          _this.is_get_all_data = void 0;
          _this.is_load_res_complete = void 0;
          _this._indeterminate = false;
          _this._indeterminatePhase = 0;
          /** 当前提示阶段，避免同文案重复解析 langKey */
          _this._promptStage = -1;
          /** 上次进度变化时间，用于检测网络恢复后仍卡死 */
          _this._lastProgressAt = 0;
          _this._stallCheckCallback = null;
          return _this;
        }
        var _proto = LoadingView.prototype;
        _proto.start = function start() {
          this.is_get_all_data = FarmModel.inst.my_lands != null;
          this.loadRes();
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this.on(NetEvt.push_farm_info, this.s2cPushFarmInfo, this);
        };
        _proto.update = function update(dt) {
          if (!this._indeterminate || !this.isValid) {
            return;
          }
          this._indeterminatePhase += dt;
          var cycle = INDETERMINATE_CYCLE_SEC;
          var t = this._indeterminatePhase % cycle / cycle;
          var wave = 0.5 - 0.5 * Math.cos(t * Math.PI * 2);
          var earlyMax = FarmEnterPreloader.PROGRESS_EARLY_MAX;
          var center = earlyMax * 0.5;
          var halfSwing = Math.min(INDETERMINATE_SWING, center) * 0.9;
          var p = center - halfSwing + wave * (halfSwing * 2);
          this.progressBar.progress = p;
        };
        _proto.s2cPushFarmInfo = function s2cPushFarmInfo() {
          this.is_get_all_data = true;
          // 加载页期间切后台重连：push 已到即可关 waiting，不必等 15s fallback
          if (oops.login.isReconnectFromBackground()) {
            oops.login.finishBackgroundReconnect();
          }
          this.refreshLoadingPrompt(this.progress, this._indeterminate);
          this.tryEnterFarm();
        };
        _proto.loadRes = function loadRes() {
          var _this2 = this;
          this.setIndeterminate(false);
          this.progress = 0;
          this.progressBar.progress = 0;
          this._promptStage = -1;
          this.touchProgressActivity();
          this.startStallWatch();
          FarmEnterPreloader.ensureAssetsReady(function (finished, total) {
            if (!_this2.isValid || _this2._indeterminate) {
              return;
            }
            var ratio = FarmEnterPreloader.mapAssetsProgress(finished, total);
            if (ratio > _this2.progress) {
              _this2.progress = ratio;
              _this2.progressBar.progress = ratio;
              _this2.touchProgressActivity();
            }
            _this2.refreshLoadingPrompt(_this2.progress, false);
          }, function (waiting) {
            if (!_this2.isValid) {
              return;
            }
            _this2.setIndeterminate(waiting);
            if (!waiting && _this2.progress < FarmEnterPreloader.PROGRESS_EARLY_MAX) {
              _this2.progress = FarmEnterPreloader.PROGRESS_EARLY_MAX;
              _this2.progressBar.progress = _this2.progress;
              _this2.touchProgressActivity();
            }
            _this2.refreshLoadingPrompt(_this2.progress, waiting);
          }).then(function () {
            if (!_this2.isValid) {
              return;
            }
            _this2.stopStallWatch();
            _this2.setIndeterminate(false);
            if (_this2.progress < 1) {
              _this2.progress = 1;
              _this2.progressBar.progress = 1;
            }
            if (oops.login.user_info) {
              oops.login.user_info.farm_level = GameUtil.getFarmLevel(oops.login.user_info.farm_exp);
            }
            oops.log.logView("Loading complete");
            _this2.is_load_res_complete = true;
            _this2.refreshLoadingPrompt(1, false);
            _this2.tryEnterFarm();
          })["catch"](function (err) {
            _this2.onLoadResFailed(err);
          });
        }

        /** 按阶段 A/B 进度与农场数据就绪状态切换提示文案，并附带进度条百分比 */;
        _proto.refreshLoadingPrompt = function refreshLoadingPrompt(progressRatio, indeterminate) {
          var _this$promptLabel, _langKeys;
          if (!((_this$promptLabel = this.promptLabel) != null && _this$promptLabel.isValid)) {
            return;
          }
          var stage;
          if (indeterminate) {
            stage = LoadingPromptStage.Config;
          } else if (!this.is_load_res_complete) {
            if (progressRatio < 0.35) {
              stage = LoadingPromptStage.FarmUI;
            } else if (progressRatio < 0.75) {
              stage = LoadingPromptStage.Textures;
            } else {
              stage = LoadingPromptStage.Finishing;
            }
          } else if (!this.is_get_all_data) {
            stage = LoadingPromptStage.SyncData;
          } else {
            return;
          }
          var langKeys = (_langKeys = {}, _langKeys[LoadingPromptStage.Config] = "loading_load_config", _langKeys[LoadingPromptStage.FarmUI] = "loading_load_farm", _langKeys[LoadingPromptStage.Textures] = "loading_load_textures", _langKeys[LoadingPromptStage.Finishing] = "loading_load_textures", _langKeys[LoadingPromptStage.SyncData] = "loading_sync_data", _langKeys);
          var baseText = oops.language.getLangByID(langKeys[stage]);
          var percentText = indeterminate ? "" : " " + this.formatLoadingPercent(progressRatio);
          var text = baseText + percentText;
          if (stage === this._promptStage && text === this.promptLabel.string) {
            return;
          }
          this._promptStage = stage;
          this.promptLabel.string = text;
        };
        _proto.formatLoadingPercent = function formatLoadingPercent(progressRatio) {
          var percent = Math.min(100, Math.max(0, Math.floor(progressRatio * 100)));
          return percent + "%";
        };
        _proto.setIndeterminate = function setIndeterminate(active) {
          this._indeterminate = active;
          if (active) {
            this._indeterminatePhase = 0;
          }
        }

        /** 资源加载失败：提示用户并自动重试，避免永久卡在 Loading */;
        _proto.onLoadResFailed = function onLoadResFailed(err) {
          var _this3 = this;
          if (!this.isValid) {
            return;
          }
          this.stopStallWatch();
          oops.log.logView("Loading resource failed: " + String(err));
          FarmEnterPreloader.resetStuckPreload();
          this.setIndeterminate(false);
          this.is_load_res_complete = false;
          this.progress = 0;
          this.progressBar.progress = 0;
          this._promptStage = -1;
          CommonHelper.toast("unstable_network_login_1", true);
          this.promptLabel.string = oops.language.getLangByID("loading_and_waiting");
          this.scheduleOnce(function () {
            if (_this3.isValid) {
              _this3.loadRes();
            }
          }, LOAD_RETRY_DELAY_SEC);
        };
        _proto.touchProgressActivity = function touchProgressActivity() {
          this._lastProgressAt = Date.now();
        }

        /** 网络差导致 Cocos 加载无回调时，进度条会停住；超时后强制重试 */;
        _proto.startStallWatch = function startStallWatch() {
          var _this4 = this;
          this.stopStallWatch();
          this.touchProgressActivity();
          this._stallCheckCallback = function () {
            if (!_this4.isValid || _this4.is_load_res_complete) {
              _this4.stopStallWatch();
              return;
            }
            if (Date.now() - _this4._lastProgressAt >= LOAD_STALL_TIMEOUT_SEC * 1000) {
              oops.log.logView("Loading stalled, retrying after poor network");
              _this4.onLoadResFailed(new Error("loading stalled"));
              return;
            }
            _this4.scheduleOnce(_this4._stallCheckCallback, LOAD_STALL_CHECK_INTERVAL_SEC);
          };
          this.scheduleOnce(this._stallCheckCallback, LOAD_STALL_CHECK_INTERVAL_SEC);
        };
        _proto.stopStallWatch = function stopStallWatch() {
          if (this._stallCheckCallback) {
            this.unschedule(this._stallCheckCallback);
            this._stallCheckCallback = null;
          }
        };
        _proto.onDispose = function onDispose() {
          this.stopStallWatch();
          _BasePanel.prototype.onDispose.call(this);
        };
        _proto.tryEnterFarm = function tryEnterFarm() {
          if (!this.isValid) return;
          if (this.is_get_all_data && this.is_load_res_complete) {
            this.goToFarm();
          }
        };
        _proto.goToFarm = function goToFarm() {
          if (oops.login.isReconnectFromBackground()) {
            oops.login.finishBackgroundReconnect();
          }
          // 背包数据需在进农场前发起：播种等操作会立即触发 decProp，props 未初始化会崩溃
          oops.bag.reqBagpackData();
          ShareModel.inst.reqGetCustomerServiceConfig();
          oops.ui.hideUI(UIDef.UILoading);
          oops.ui.showUI(UIDef.Farm);
        };
        return LoadingView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "promptLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "progressBar", [_dec3], {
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

System.register("chunks:///_virtual/LoginView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index6.ts', './Oops.ts', './StringUtil.ts', './CommonHelper.ts', './EventMessage.ts', './UIDef.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, EditBox, Node, oops, StringUtil, CommonHelper, NetEvt, UIDef, BasePanel;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      EditBox = module.EditBox;
      Node = module.Node;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "7dd0dcfSlVMc6FT40+B+F7g", "LoginView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var LoginView = exports('LoginView', (_dec = ccclass('LoginView'), _dec2 = property(EditBox), _dec3 = property(EditBox), _dec4 = property(EditBox), _dec5 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(LoginView, _BasePanel);
        function LoginView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "editBox", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "webEditBox", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "protEditBox", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "gm_node", _descriptor4, _assertThisInitialized(_this));
          _this.key = "guest_openid_new1";
          _this.web_key = "guest_web_openid1";
          _this.port_key = "guest_port1";
          _this.game_ip = "192.168.1.83";
          _this.game_port = "11100";
          _this.token = "C4CA4238A0B923820DCC509A6F75849B";
          _this._game_port = "";
          _this._game_ip = "";
          return _this;
        }
        var _proto = LoginView.prototype;
        _proto.onShow = function onShow(args) {
          //默认测试地址和端口
          this.gm_node.active = true;
          this._game_ip = this.game_ip;
          this._game_port = this.game_port;
          this.setGameAddress(this._game_ip, this._game_port);
          var openid = oops.storage.get(this.key, "");
          if (openid != null && openid != "") {
            this.editBox.string = openid;
          }
          var server_ip = oops.storage.get(this.web_key, "");
          if (server_ip != null && server_ip != "") {
            this._game_ip = server_ip;
            this.webEditBox.string = this._game_ip;
            this.setGameAddress(this._game_ip, this._game_port);
          }
          var port = oops.storage.get(this.port_key, "");
          if (port != null && port != "") {
            this._game_port = port;
            this.protEditBox.string = this._game_port;
            this.setGameAddress(this._game_ip, this._game_port);
          }

          //这里修改成从链接里拿值比如192.168.1.146:7456?userid=50001
          var url = window.location.href;
          var params = StringUtil.parseUrl(url);
          var userid = params["userid"];
          if (userid != null && userid != "") {
            oops.login.testAccountLogin(userid, this.token);
            oops.log.logView("userid = ", userid);
          }
        };
        _proto.onClickLogin = function onClickLogin() {
          var openid = this.editBox.string;
          if (openid != null && openid != "") {
            oops.storage.set(this.key, openid);
            oops.login.openid = this.editBox.string;
          } else {
            //提示用户输入账号
            CommonHelper.toast("请输入账号", true);
            return;
          }
          oops.login.testAccountLogin(openid, this.token);
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
          this.on(NetEvt.c2s_login, this.C2SLogin, this);
        };
        _proto.setGameAddress = function setGameAddress(ip, port) {
          var address = "ws://" + ip + ":" + port + "/ws";
          oops.config.game.setGameAddress(address);
        };
        _proto.C2SLogin = function C2SLogin(event, args) {
          oops.log.logView("C2SLogin " + args.error_code);
          if (oops.net.checkErrorCodeOK(args.error_code)) {
            oops.ui.hideUI(UIDef.UILogin);
            oops.ui.showUI(UIDef.UILoading);
          }
        };
        _proto.onWebEditEnd = function onWebEditEnd(editBox, customEventData) {
          var server_ip_str = editBox.string;
          if (server_ip_str != null && server_ip_str != "") {
            this._game_ip = server_ip_str;
            oops.storage.set(this.web_key, server_ip_str);
            this.setGameAddress(this._game_ip, this._game_port);
          } else {
            oops.storage.set(this.web_key, "");
            this._game_ip = this.game_ip;
            this.setGameAddress(this._game_ip, this._game_port);
          }
        };
        _proto.onWebEditEnd1 = function onWebEditEnd1(editBox, customEventData) {
          var prot_ip_str = editBox.string;
          if (prot_ip_str != null && prot_ip_str != "") {
            oops.storage.set(this.port_key, prot_ip_str);
            this._game_port = prot_ip_str;
            this.setGameAddress(this._game_ip, this._game_port);
          } else {
            oops.storage.set(this.port_key, "");
            this._game_port = this.game_port;
            this.setGameAddress(this._game_ip, this._game_port);
          }
        };
        return LoginView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "editBox", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "webEditBox", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "protEditBox", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "gm_node", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/NetDisconnectView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index6.ts', './Oops.ts', './UIMgr.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, oops, BasePanel;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "bb7f8yXf35JXb+Obc/z8W9R", "NetDisconnectView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var NetDisconnectView = exports('NetDisconnectView', (_dec = ccclass('NetDisconnectView'), _dec(_class = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(NetDisconnectView, _BasePanel);
        function NetDisconnectView() {
          return _BasePanel.apply(this, arguments) || this;
        }
        var _proto = NetDisconnectView.prototype;
        _proto.start = function start() {};
        _proto.update = function update(deltaTime) {};
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
        };
        _proto.onClickClose = function onClickClose() {
          oops.ui.hideAll();
          oops.login.goToHall();
        };
        return NetDisconnectView;
      }(BasePanel)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/NoticeView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index6.ts', './LoginModel.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, LoginModel, BasePanel;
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
    }, null, function (module) {
      LoginModel = module.LoginModel;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "f84b23Ndn1EVZ2XmprS/rgS", "NoticeView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var NoticeView = exports('NoticeView', (_dec = ccclass('NoticeView'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(NoticeView, _BasePanel);
        function NoticeView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "titleLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "contentLabel", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeLabel", _descriptor3, _assertThisInitialized(_this));
          _this.data = null;
          return _this;
        }
        var _proto = NoticeView.prototype;
        _proto.onCreated = function onCreated(args) {
          this.data = args;
          this.titleLabel.string = this.data.title;
          this.contentLabel.string = this.data.content;
          this.timeLabel.string = this.data.time;
        };
        _proto.onInitEvent = function onInitEvent() {
          _BasePanel.prototype.onInitEvent.call(this);
        };
        _proto.onClickClose = function onClickClose(event, customEventData) {
          if (this.data.phase && this.data.phase == "maintaining") {
            LoginModel.inst.goToHall();
          }
          _BasePanel.prototype.onClickClose.call(this, event, customEventData);
        };
        return NoticeView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "titleLabel", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "contentLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "timeLabel", [_dec4], {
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

System.register("chunks:///_virtual/PromptView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index6.ts', './Oops.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Button, Node, Toggle, v3, UITransform, oops, BasePanel;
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
      Button = module.Button;
      Node = module.Node;
      Toggle = module.Toggle;
      v3 = module.v3;
      UITransform = module.UITransform;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12;
      cclegacy._RF.push({}, "c2f90p+kaRCG7sFeKJccw1k", "PromptView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var PromptView = exports('PromptView', (_dec = ccclass('PromptView'), _dec2 = property(Label), _dec3 = property(Label), _dec4 = property(Label), _dec5 = property(Label), _dec6 = property(Button), _dec7 = property(Button), _dec8 = property(Button), _dec9 = property(Node), _dec10 = property(Toggle), _dec11 = property(Node), _dec12 = property(Node), _dec13 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(PromptView, _BasePanel);
        function PromptView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "title", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "content", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "rightLabel", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "leftLabel", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "btnClose", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "btnRight", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "btnLeft", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "agreeToggleNode", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "agreeToggle", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "btnNode", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "lineNode", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "bgNode", _descriptor12, _assertThisInitialized(_this));
          _this.config = {};
          _this.is_close = false;
          /** 弹窗背景宽度（px），与 bgNode UITransform 宽度一致 */
          _this.width = 1000;
          /** 弹窗背景总高度基准（px）；随「不再提示」、底部按钮、分割线是否显示而扣减 */
          _this.total_height = 900;
          /** 「不再提示」勾选区域（agreeToggleNode）在纵向占用的估算高度 */
          _this.check_node_height = 110;
          /** 底部按钮区域（btnNode）在纵向占用的估算高度 */
          _this.btn_node_height = 100;
          /** 按钮区上方分割线（lineNode）在纵向占用的估算高度 */
          _this.line_node_height = 30;
          return _this;
        }
        var _proto = PromptView.prototype;
        _proto.start = function start() {};
        _proto.update = function update(deltaTime) {}

        /**
         *
         * @param args 参数
         * {
         *     title:      标题
         *     content:    内容
         *     leftWord:   左侧按钮上的文字
         *     leftFunc:   左侧按钮点击时执行的方法
         *     rightWord:  右侧按钮上的文字
         *     rightFunc:  右侧按钮点击时执行的方法
         *     needClose:  是否需要关闭按钮
         *     needDontShowAgain:  是否需要显示不再提示按钮
         * }
         */;
        _proto.onCreated = function onCreated(args) {
          var _this$bgNode$getCompo;
          _BasePanel.prototype.onCreated.call(this, args);
          this.config = args || {};
          this.title.string = this.config.title || oops.language.getLangByID("prompt_title");
          this.content.string = this.config.content;
          this.leftLabel.string = this.config.leftWord || oops.language.getLangByID("btn_ok");
          this.rightLabel.string = this.config.rightWord || oops.language.getLangByID("btn_cancel");
          this.btnLeft.node.active = this.config.leftFunc != null;
          this.btnRight.node.active = this.config.rightFunc != null;
          this.btnClose.node.active = this.config.needClose || false;
          this.agreeToggleNode.active = this.config.needDontShowAgain || false;

          // 计算弹窗背景总高度基准
          if (!this.config.needDontShowAgain) {
            this.total_height = this.total_height - this.check_node_height;
            this.content.node.position = v3(0, 110 - this.check_node_height / 2, 0);
          }
          if (!this.btnLeft.node.active && !this.btnRight.node.active) {
            this.total_height = this.total_height - this.btn_node_height;
            this.content.node.position = v3(0, 110 - this.btn_node_height / 2, 0);
          }
          if (!this.config.needDontShowAgain && !this.btnLeft.node.active && !this.btnRight.node.active) {
            this.total_height = this.total_height - this.line_node_height;
            this.content.node.position = v3(0, 110 - (this.line_node_height + this.btn_node_height + this.check_node_height) / 2, 0);
          }
          // 设置弹窗背景大小
          var bgUi = (_this$bgNode$getCompo = this.bgNode.getComponent(UITransform)) != null ? _this$bgNode$getCompo : this.bgNode.addComponent(UITransform);
          bgUi.setContentSize(this.width, this.total_height);
        };
        _proto.onClickClose = function onClickClose(event, customEventData) {
          if (!this.config.needClose) {
            return;
          }
          _BasePanel.prototype.onClickClose.call(this, event, customEventData);
        };
        _proto.onClickLeft = function onClickLeft(event, customEventData) {
          if (this.is_close) {
            return;
          }
          this.is_close = true;
          this.close();
          if (this.config.leftFunc) {
            this.config.leftFunc(this.agreeToggle.isChecked);
          }
        };
        _proto.onClickRight = function onClickRight(event, customEventData) {
          if (this.is_close) {
            return;
          }
          this.is_close = true;
          this.close();
          if (this.config.rightFunc) {
            this.config.rightFunc(this.agreeToggle.isChecked);
          }
        };
        _proto.onClickAgreeToggle = function onClickAgreeToggle(event, customEventData) {
          this.agreeToggle.isChecked = !this.agreeToggle.isChecked;
        };
        return PromptView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "title", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "content", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "rightLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "leftLabel", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "btnClose", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "btnRight", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "btnLeft", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "agreeToggleNode", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "agreeToggle", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "btnNode", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "lineNode", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "bgNode", [_dec13], {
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

System.register("chunks:///_virtual/ToastView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index6.ts', './Oops.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Animation, oops, BasePanel;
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
      Animation = module.Animation;
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "31468/mu0ZNW7od1GJmzvP+", "ToastView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var ToastView = exports('ToastView', (_dec = ccclass('ToastView'), _dec2 = property(Label), _dec3 = property(Animation), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(ToastView, _BasePanel);
        function ToastView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "lab_content", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "animation", _descriptor2, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = ToastView.prototype;
        _proto.onLoad = function onLoad() {
          if (this.animation) this.animation.on(Animation.EventType.FINISHED, this.onAnimationFinished, this);
        };
        _proto.onAnimationFinished = function onAnimationFinished() {
          this.close();
        };
        _proto.onCreated = function onCreated(args) {
          _BasePanel.prototype.onCreated.call(this, args);
          this.toast(args.content, args.useI18n);
        }

        /**
         * 显示提示
         * @param msg       文本
         * @param useI18n   设置为 true 时，使用多语言功能 msg 参数为多语言 key
         */;
        _proto.toast = function toast(msg, useI18n) {
          if (useI18n) {
            this.lab_content.string = oops.language.getLangByID(msg);
          } else {
            this.lab_content.string = msg;
          }
        };
        return ToastView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "lab_content", [_dec2], {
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

System.register("chunks:///_virtual/WaitingView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index6.ts', './Oops.ts', './UIDef.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Label, oops, UIDef, BasePanel;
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
    }, null, function (module) {
      oops = module.oops;
    }, function (module) {
      UIDef = module.UIDef;
    }, function (module) {
      BasePanel = module.BasePanel;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "849d1bj28lO9p1ouu4Gye2o", "WaitingView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var WaitingView = exports('WaitingView', (_dec = ccclass('WaitingView'), _dec2 = property(Node), _dec3 = property(Label), _dec(_class = (_class2 = /*#__PURE__*/function (_BasePanel) {
        _inheritsLoose(WaitingView, _BasePanel);
        function WaitingView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _BasePanel.call.apply(_BasePanel, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "loading", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "loading_text", _descriptor2, _assertThisInitialized(_this));
          _this.loading_rotate = 0;
          return _this;
        }
        var _proto = WaitingView.prototype;
        _proto.start = function start() {};
        _proto.update = function update(deltaTime) {
          this.loading_rotate += deltaTime * 220;
          this.loading.setRotationFromEuler(0, 0, this.loading_rotate % 360);
          if (this.loading_rotate >= 360) {
            this.loading_rotate = 0;
          }
        };
        _proto.onCreated = function onCreated(args) {
          var _args$content, _args$duration;
          _BasePanel.prototype.onCreated.call(this, args);
          var content = (_args$content = args == null ? void 0 : args.content) != null ? _args$content : '';
          if (args != null && args.useI18n) {
            this.loading_text.string = oops.language.getLangByID(content);
          } else {
            this.loading_text.string = content;
          }
          var duration = (_args$duration = args == null ? void 0 : args.duration) != null ? _args$duration : 0;
          if (duration > 0) {
            oops.timer.scheduleOnce(this.autoClose, duration);
          }
        };
        _proto.autoClose = function autoClose() {
          oops.ui.hideUI(UIDef.Waiting);
        };
        _proto.dispose = function dispose() {
          _BasePanel.prototype.dispose.call(this);
          oops.timer.unschedule(this.autoClose);
        };
        return WaitingView;
      }(BasePanel), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "loading", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "loading_text", [_dec3], {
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

(function(r) {
  r('virtual:///prerequisite-imports/Loading', 'chunks:///_virtual/Loading'); 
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