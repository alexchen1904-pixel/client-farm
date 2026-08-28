System.register("chunks:///_virtual/AnimatorAnimation.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AnimatorBase.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, Animation, AnimatorBase;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Animation = module.Animation;
    }, function (module) {
      AnimatorBase = module.default;
    }],
    execute: function () {
      var _dec, _dec2, _class;
      cclegacy._RF.push({}, "64571Qy/TlCEZI/28RxIG+E", "AnimatorAnimation", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        requireComponent = _decorator.requireComponent,
        disallowMultiple = _decorator.disallowMultiple,
        menu = _decorator.menu;

      /** 
       * Cocos Animation状态机组件
       */
      var AnimatorAnimation = exports('default', (_dec = requireComponent(Animation), _dec2 = menu('animator/AnimatorAnimation'), ccclass(_class = disallowMultiple(_class = _dec(_class = _dec2(_class = /*#__PURE__*/function (_AnimatorBase) {
        _inheritsLoose(AnimatorAnimation, _AnimatorBase);
        function AnimatorAnimation() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _AnimatorBase.call.apply(_AnimatorBase, [this].concat(args)) || this;
          /** Animation组件 */
          _this._animation = null;
          /** 当前的动画实例 */
          _this._animState = null;
          /** 记录初始的wrapmode */
          _this._wrapModeMap = new Map();
          return _this;
        }
        var _proto = AnimatorAnimation.prototype;
        _proto.start = function start() {
          if (!this.PlayOnStart || this._hasInit) {
            return;
          }
          this._hasInit = true;
          this._animation = this.getComponent(Animation);
          this._animation.on(Animation.EventType.FINISHED, this.onAnimFinished, this);
          this._animation.on(Animation.EventType.LASTFRAME, this.onAnimFinished, this);
          if (this.AssetRawUrl !== null) {
            this.initJson(this.AssetRawUrl.json);
          }
        }

        /**
         * 手动初始化状态机，可传入0-3个参数，类型如下
         * - onStateChangeCall 状态切换时的回调
         * - stateLogicMap 各个状态逻辑控制
         * - animationPlayer 自定义动画控制
         * @override
         */;
        _proto.onInit = function onInit() {
          if (this.PlayOnStart || this._hasInit) {
            return;
          }
          this._hasInit = true;
          this.initArgs.apply(this, arguments);
          this._animation = this.getComponent(Animation);
          this._animation.on(Animation.EventType.FINISHED, this.onAnimFinished, this);
          this._animation.on(Animation.EventType.LASTFRAME, this.onAnimFinished, this);
          if (this.AssetRawUrl !== null) {
            this.initJson(this.AssetRawUrl.json);
          }
        }

        /**
         * 播放动画
         * @override
         * @param animName 动画名
         * @param loop 是否循环播放
         */;
        _proto.playAnimation = function playAnimation(animName, loop) {
          if (!animName) {
            return;
          }
          this._animation.play(animName);
          this._animState = this._animation.getState(animName);
          if (!this._animState) {
            return;
          }
          if (!this._wrapModeMap.has(this._animState)) {
            this._wrapModeMap.set(this._animState, this._animState.wrapMode);
          }
          this._animState.wrapMode = loop ? 2 : this._wrapModeMap.get(this._animState);
        }

        /**
         * 缩放动画播放速率
         * @override
         * @param scale 缩放倍率
         */;
        _proto.scaleTime = function scaleTime(scale) {
          if (this._animState) {
            this._animState.speed = scale;
          }
        };
        return AnimatorAnimation;
      }(AnimatorBase)) || _class) || _class) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorBase.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AnimatorController.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, JsonAsset, Component, AnimatorController;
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
      JsonAsset = module.JsonAsset;
      Component = module.Component;
    }, function (module) {
      AnimatorController = module.default;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "7ff14NOug1NAIB1XgQlC9Gc", "AnimatorBase", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        executionOrder = _decorator.executionOrder,
        menu = _decorator.menu;

      /**
       * 自定义控制动画播放的接口
       */
      /**
       * 状态机组件基类 优先执行生命周期
       */
      var AnimatorBase = exports('default', (_dec = executionOrder(-1000), _dec2 = menu('animator/AnimatorBase'), _dec3 = property({
        type: JsonAsset,
        tooltip: '状态机json文件'
      }), _dec4 = property({
        tooltip: '是否在start中自动启动状态机'
      }), _dec5 = property({
        tooltip: '是否在update中自动触发状态机逻辑更新'
      }), ccclass(_class = _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(AnimatorBase, _Component);
        function AnimatorBase() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          /** ---------- 后续扩展代码 结束 ---------- */
          _initializerDefineProperty(_this, "AssetRawUrl", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "PlayOnStart", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "AutoUpdate", _descriptor3, _assertThisInitialized(_this));
          /** 是否初始化 */
          _this._hasInit = false;
          /** 状态机控制 */
          _this._ac = null;
          /** 各个状态逻辑控制，key为状态名 */
          _this._stateLogicMap = null;
          /** 状态切换时的回调 */
          _this._onStateChangeCall = null;
          /** 自定义的动画播放控制器 */
          _this._animationPlayer = null;
          return _this;
        }
        var _proto = AnimatorBase.prototype;
        /** ---------- 后续扩展代码 开始 ---------- */
        /** 三维骨骼动画动画帧自定义事件 */
        _proto.onFrameEvent = function onFrameEvent(param) {
          var _this$_animationPlaye;
          (_this$_animationPlaye = this._animationPlayer) == null || _this$_animationPlaye.onFrameEventCallback(param, this);
        };
        /** 获取指定状态 */
        _proto.getState = function getState(name) {
          return this._ac.states.get(name);
        }

        /**
         * 手动初始化状态机，可传入0-3个参数，类型如下
         * - onStateChangeCall 状态切换时的回调
         * - stateLogicMap 各个状态逻辑控制
         * - animationPlayer 自定义动画控制
         * @virtual
         */;
        _proto.onInit = function onInit() {}

        /**
         * 处理初始化参数
         */;
        _proto.initArgs = function initArgs() {
          var _this2 = this;
          for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
            args[_key2] = arguments[_key2];
          }
          args.forEach(function (arg) {
            if (!arg) {
              return;
            }
            if (typeof arg === 'function') {
              _this2._onStateChangeCall = arg;
            } else if (typeof arg === 'object') {
              if (arg instanceof Map) {
                _this2._stateLogicMap = arg;
              } else {
                _this2._animationPlayer = arg;
              }
            }
          });
        };
        _proto.updateAnimator = function updateAnimator() {
          // 混合当前动画播放速度
          var playSpeed = this._ac.curState.speed;
          if (this._ac.curState.multi) {
            var _this$_ac$params$getN;
            playSpeed *= (_this$_ac$params$getN = this._ac.params.getNumber(this._ac.curState.multi)) != null ? _this$_ac$params$getN : 1;
          }
          this.scaleTime(playSpeed);

          // 更新动画状态逻辑
          if (this._stateLogicMap) {
            var curLogic = this._stateLogicMap.get(this._ac.curState.name);
            curLogic && curLogic.onUpdate();
          }

          // 更新状态机逻辑
          this._ac.updateAnimator();
        };
        _proto.update = function update() {
          if (this._hasInit && this.AutoUpdate) {
            this.updateAnimator();
          }
        }

        /**
         * 手动调用更新
         */;
        _proto.manualUpdate = function manualUpdate() {
          if (this._hasInit && !this.AutoUpdate) {
            this.updateAnimator();
          }
        }

        /**
         * 解析状态机json文件
         */;
        _proto.initJson = function initJson(json) {
          this._ac = new AnimatorController(this, json);
        }

        /**
         * 动画结束的回调
         */;
        _proto.onAnimFinished = function onAnimFinished() {
          var _this$_animationPlaye2;
          this._ac.onAnimationComplete();
          (_this$_animationPlaye2 = this._animationPlayer) == null || _this$_animationPlaye2.onFinishedCallback(this);
        }

        /**
         * 播放动画
         * @virtual
         * @param animName 动画名
         * @param loop 是否循环播放
         */;
        _proto.playAnimation = function playAnimation(animName, loop) {}

        /**
         * 缩放动画播放速率
         * @virtual
         * @param scale 缩放倍率
         */;
        _proto.scaleTime = function scaleTime(scale) {}

        /** 
         * 状态切换时的逻辑（状态机内部方法，不能由外部直接调用）
         */;
        _proto.onStateChange = function onStateChange(fromState, toState) {
          this.playAnimation(toState.motion, toState.loop);
          var fromStateName = fromState ? fromState.name : '';
          if (this._stateLogicMap) {
            var fromLogic = this._stateLogicMap.get(fromStateName);
            fromLogic && fromLogic.onExit();
            var toLogic = this._stateLogicMap.get(toState.name);
            toLogic && toLogic.onEntry();
          }
          this._onStateChangeCall && this._onStateChangeCall(fromStateName, toState.name);
        }

        /**
         * 设置boolean类型参数的值
         */;
        _proto.setBool = function setBool(key, value) {
          this._ac.params.setBool(key, value);
        }

        /**
         * 获取boolean类型参数的值
         */;
        _proto.getBool = function getBool(key) {
          return this._ac.params.getBool(key) !== 0;
        }

        /**
         * 设置number类型参数的值
         */;
        _proto.setNumber = function setNumber(key, value) {
          this._ac.params.setNumber(key, value);
        }

        /**
         * 获取number类型参数的值
         */;
        _proto.getNumber = function getNumber(key) {
          return this._ac.params.getNumber(key);
        }

        /**
         * 设置trigger类型参数的值
         */;
        _proto.setTrigger = function setTrigger(key) {
          this._ac.params.setTrigger(key);
        }

        /**
         * 重置trigger类型参数的值
         */;
        _proto.resetTrigger = function resetTrigger(key) {
          this._ac.params.resetTrigger(key);
        }

        /**
         * 设置autoTrigger类型参数的值（autoTrigger类型参数不需要主动reset，每次状态机更新结束后会自动reset）
         */;
        _proto.autoTrigger = function autoTrigger(key) {
          this._ac.params.autoTrigger(key);
        }

        /**
         * 无视条件直接跳转状态
         * @param 状态名
         */;
        _proto.play = function play(stateName) {
          if (!this._hasInit) {
            return;
          }
          this._ac.play(stateName);
        };
        _createClass(AnimatorBase, [{
          key: "curStateName",
          get: /** 当前状态名 */
          function get() {
            return this._ac.curState.name;
          }
          /** 当前动画名 */
        }, {
          key: "curStateMotion",
          get: function get() {
            return this._ac.curState.motion;
          }
        }]);
        return AnimatorBase;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "AssetRawUrl", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "PlayOnStart", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "AutoUpdate", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      })), _class2)) || _class) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorCondition.ts", ['cc'], function (exports) {
  var cclegacy, error;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      error = module.error;
    }],
    execute: function () {
      cclegacy._RF.push({}, "8ade2h2C/ZA86thhI0NNuqu", "AnimatorCondition", undefined);
      /** 参数类型 */
      var ParamType = exports('ParamType', /*#__PURE__*/function (ParamType) {
        ParamType[ParamType["COMPLETE"] = 0] = "COMPLETE";
        ParamType[ParamType["BOOLEAN"] = 1] = "BOOLEAN";
        ParamType[ParamType["NUMBER"] = 2] = "NUMBER";
        ParamType[ParamType["TRIGGER"] = 3] = "TRIGGER";
        ParamType[ParamType["AUTO_TRIGGER"] = 4] = "AUTO_TRIGGER";
        return ParamType;
      }({}));

      /** 逻辑类型 */
      var LogicType = exports('LogicType', /*#__PURE__*/function (LogicType) {
        LogicType[LogicType["EQUAL"] = 0] = "EQUAL";
        LogicType[LogicType["NOTEQUAL"] = 1] = "NOTEQUAL";
        LogicType[LogicType["GREATER"] = 2] = "GREATER";
        LogicType[LogicType["LESS"] = 3] = "LESS";
        LogicType[LogicType["GREATER_EQUAL"] = 4] = "GREATER_EQUAL";
        LogicType[LogicType["LESS_EQUAL"] = 5] = "LESS_EQUAL";
        return LogicType;
      }({}));

      /**
       * 单项条件
       */
      var AnimatorCondition = exports('default', /*#__PURE__*/function () {
        function AnimatorCondition(data, ac) {
          this._ac = void 0;
          /** 此条件对应的参数名 */
          this._param = "";
          /** 此条件对应的值 */
          this._value = 0;
          /** 此条件与值比较的逻辑 */
          this._logic = LogicType.EQUAL;
          this._ac = ac;
          this._param = data.param;
          this._value = data.value;
          this._logic = data.logic;
        }
        var _proto = AnimatorCondition.prototype;
        _proto.getParamName = function getParamName() {
          return this._param;
        };
        _proto.getParamType = function getParamType() {
          return this._ac.params.getParamType(this._param);
        }

        /** 判断此条件是否满足 */;
        _proto.check = function check() {
          var type = this.getParamType();
          if (type === ParamType.BOOLEAN) {
            return this._ac.params.getBool(this._param) === this._value;
          } else if (type === ParamType.NUMBER) {
            var value = this._ac.params.getNumber(this._param);
            switch (this._logic) {
              case LogicType.EQUAL:
                return value === this._value;
              case LogicType.NOTEQUAL:
                return value !== this._value;
              case LogicType.GREATER:
                return value > this._value;
              case LogicType.LESS:
                return value < this._value;
              case LogicType.GREATER_EQUAL:
                return value >= this._value;
              case LogicType.LESS_EQUAL:
                return value <= this._value;
              default:
                return false;
            }
          } else if (type === ParamType.AUTO_TRIGGER) {
            return this._ac.params.getAutoTrigger(this._param) !== 0;
          } else if (type === ParamType.TRIGGER) {
            return this._ac.params.getTrigger(this._param) !== 0;
          } else {
            error("[AnimatorCondition.check] \u9519\u8BEF\u7684type: " + type);
            return false;
          }
        };
        return AnimatorCondition;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorController.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AnimatorParams.ts', './AnimatorState.ts'], function (exports) {
  var _createClass, cclegacy, error, AnimatorParams, AnimatorState;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      error = module.error;
    }, function (module) {
      AnimatorParams = module.default;
    }, function (module) {
      AnimatorState = module.default;
    }],
    execute: function () {
      cclegacy._RF.push({}, "01df9SMBjRCyYDE7SgbZxua", "AnimatorController", undefined);

      /**
       * 状态机控制类
       */
      var AnimatorController = exports('default', /*#__PURE__*/function () {
        function AnimatorController(player, json) {
          this._jsonData = null;
          this._animator = null;
          this._params = null;
          this._states = null;
          this._anyState = null;
          this._curState = null;
          /** 状态切换次数 */
          this._changeCount = 0;
          /** 对应animComplete的状态 */
          this.animCompleteState = null;
          /** 动画播放完毕的标记 */
          this.animComplete = false;
          this._animator = player;
          this._jsonData = json;
          this._states = new Map();
          this._params = new AnimatorParams(json.parameters);
          this.init(json);
        }

        /**
         * 初始化状态机所有动画状态
         */
        var _proto = AnimatorController.prototype;
        _proto.init = function init(json) {
          if (json.states.length <= 0) {
            error("[AnimatorController.init] \u72B6\u6001\u673Ajson\u9519\u8BEF");
            return;
          }
          var defaultState = json.defaultState;
          this._anyState = new AnimatorState(json.anyState, this);
          for (var i = 0; i < json.states.length; i++) {
            var state = new AnimatorState(json.states[i], this);
            this._states.set(state.name, state);
          }
          this.changeState(defaultState);
        };
        _proto.updateState = function updateState() {
          this._curState.checkAndTrans();
          if (this._curState !== this._anyState && this._anyState !== null) {
            this._anyState.checkAndTrans();
          }
        }

        /**
         * 更新状态机逻辑
         */;
        _proto.updateAnimator = function updateAnimator() {
          // 重置计数
          this._changeCount = 0;
          this.updateState();

          // 重置动画完成标记
          if (this.animComplete && this.animCompleteState.loop) {
            this.animComplete = false;
          }
          // 重置autoTrigger
          this.params.resetAllAutoTrigger();
        };
        _proto.onAnimationComplete = function onAnimationComplete() {
          this.animComplete = true;
          this.animCompleteState = this._curState;
          // cc.log(`animation complete: ${this._curState.name}`);
        }

        /**
         * 无视条件直接跳转状态
         * @param 状态名
         */;
        _proto.play = function play(stateName) {
          if (!this._states.has(stateName) || this._curState.name === stateName) {
            return;
          }

          // 重置动画完成标记
          this.animComplete = false;
          this.changeState(stateName);
        }

        /**
         * 切换动画状态
         */;
        _proto.changeState = function changeState(stateName) {
          this._changeCount++;
          if (this._changeCount > 1000) {
            error('[AnimatorController.changeState] error: 状态切换递归调用超过1000次，transition设置可能出错!');
            return;
          }
          if (this._states.has(stateName) && (this._curState === null || this._curState.name !== stateName)) {
            var oldState = this._curState;
            this._curState = this._states.get(stateName);
            this._animator.onStateChange(oldState, this._curState);
            this.updateState();
          } else {
            error("[AnimatorController.changeState] error state: " + stateName);
          }
        };
        _createClass(AnimatorController, [{
          key: "curState",
          get: /** 当前运行的状态 */
          function get() {
            return this._curState;
          }
        }, {
          key: "params",
          get: function get() {
            return this._params;
          }
        }, {
          key: "states",
          get: function get() {
            return this._states;
          }
        }]);
        return AnimatorController;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorCustomization.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AnimatorBase.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, AnimatorBase;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      AnimatorBase = module.default;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "fe7aemTdvFBeJlAmC+6XphU", "AnimatorCustomization", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu,
        disallowMultiple = _decorator.disallowMultiple;

      /** 
       * 自定义动画控制的状态机组件
       */
      var AnimatorCustomization = exports('default', (_dec = menu('animator/AnimatorCustomization'), _dec2 = property({
        override: true,
        visible: false
      }), ccclass(_class = disallowMultiple(_class = _dec(_class = (_class2 = /*#__PURE__*/function (_AnimatorBase) {
        _inheritsLoose(AnimatorCustomization, _AnimatorBase);
        function AnimatorCustomization() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _AnimatorBase.call.apply(_AnimatorBase, [this].concat(args)) || this;
          /** 此组件必须主动调用onInit初始化 */
          _initializerDefineProperty(_this, "PlayOnStart", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = AnimatorCustomization.prototype;
        /**
         * 手动初始化状态机，可传入0-3个参数，类型如下
         * - onStateChangeCall 状态切换时的回调
         * - stateLogicMap 各个状态逻辑控制
         * - animationPlayer 自定义动画控制
         * @override
         */
        _proto.onInit = function onInit() {
          if (this._hasInit) {
            return;
          }
          this._hasInit = true;
          this.initArgs.apply(this, arguments);
          if (this.AssetRawUrl !== null) {
            this.initJson(this.AssetRawUrl.json);
          }
        }

        /**
         * 播放动画
         * @override
         * @param animName 动画名
         * @param loop 是否循环播放
         */;
        _proto.playAnimation = function playAnimation(animName, loop) {
          if (this._animationPlayer && animName) {
            this._animationPlayer.playAnimation(animName, loop);
          }
        }

        /**
         * 缩放动画播放速率
         * @override
         * @param scale 缩放倍率
         */;
        _proto.scaleTime = function scaleTime(scale) {
          if (this._animationPlayer) {
            this._animationPlayer.scaleTime(scale);
          }
        };
        return AnimatorCustomization;
      }(AnimatorBase), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "PlayOnStart", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _class2)) || _class) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorDragonBones.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AnimatorBase.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, dragonBones, AnimatorBase;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      dragonBones = module.dragonBones;
    }, function (module) {
      AnimatorBase = module.default;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "dc324J03ptB8b2JV9Ljduzh", "AnimatorDragonBones", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        requireComponent = _decorator.requireComponent,
        disallowMultiple = _decorator.disallowMultiple;

      /** 
       * DragonBones状态机组件
       */
      var AnimatorDragonBones = exports('default', (_dec = requireComponent(dragonBones.ArmatureDisplay), ccclass(_class = disallowMultiple(_class = _dec(_class = /*#__PURE__*/function (_AnimatorBase) {
        _inheritsLoose(AnimatorDragonBones, _AnimatorBase);
        function AnimatorDragonBones() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _AnimatorBase.call.apply(_AnimatorBase, [this].concat(args)) || this;
          /** DragonBones组件 */
          _this._dragonBones = null;
          return _this;
        }
        var _proto = AnimatorDragonBones.prototype;
        _proto.start = function start() {
          if (!this.PlayOnStart || this._hasInit) {
            return;
          }
          this._hasInit = true;
          this._dragonBones = this.getComponent(dragonBones.ArmatureDisplay);
          this._dragonBones.addEventListener('complete', this.onAnimFinished, this);
          if (this.AssetRawUrl !== null) {
            this.initJson(this.AssetRawUrl.json);
          }
        }

        /**
         * 手动初始化状态机，可传入0-3个参数，类型如下
         * - onStateChangeCall 状态切换时的回调
         * - stateLogicMap 各个状态逻辑控制
         * - animationPlayer 自定义动画控制
         * @override
         */;
        _proto.onInit = function onInit() {
          if (this.PlayOnStart || this._hasInit) {
            return;
          }
          this._hasInit = true;
          this.initArgs.apply(this, arguments);
          this._dragonBones = this.getComponent(dragonBones.ArmatureDisplay);
          this._dragonBones.addEventListener('complete', this.onAnimFinished, this);
          if (this.AssetRawUrl !== null) {
            this.initJson(this.AssetRawUrl.json);
          }
        }

        /**
         * 播放动画
         * @override
         * @param animName 动画名
         * @param loop 是否循环播放
         */;
        _proto.playAnimation = function playAnimation(animName, loop) {
          if (animName) this._dragonBones.playAnimation(animName, loop ? 0 : -1);
        }

        /**
         * 缩放动画播放速率
         * @override
         * @param scale 缩放倍率
         */;
        _proto.scaleTime = function scaleTime(scale) {
          if (scale > 0) this._dragonBones.timeScale = scale;
        };
        return AnimatorDragonBones;
      }(AnimatorBase)) || _class) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorParams.ts", ['cc', './AnimatorCondition.ts'], function (exports) {
  var cclegacy, ParamType;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      ParamType = module.ParamType;
    }],
    execute: function () {
      cclegacy._RF.push({}, "13926xryDRPXJ50lCnLvy4J", "AnimatorParams", undefined);

      /**
       * 参数结构
       */
      /**
       * 状态机参数
       */
      var AnimatorParams = exports('default', /*#__PURE__*/function () {
        function AnimatorParams(dataArr) {
          var _this = this;
          this._paramMap = new Map();
          dataArr.forEach(function (data) {
            var param = {
              type: data.type,
              value: data.init
            };
            _this._paramMap.set(data.param, param);
          });
        }
        var _proto = AnimatorParams.prototype;
        _proto.getParamType = function getParamType(key) {
          var param = this._paramMap.get(key);
          if (param) {
            return param.type;
          } else {
            return null;
          }
        };
        _proto.setNumber = function setNumber(key, value) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.NUMBER) {
            param.value = value;
          }
        };
        _proto.setBool = function setBool(key, value) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.BOOLEAN) {
            param.value = value ? 1 : 0;
          }
        };
        _proto.setTrigger = function setTrigger(key) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.TRIGGER) {
            param.value = 1;
          }
        };
        _proto.resetTrigger = function resetTrigger(key) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.TRIGGER) {
            param.value = 0;
          }
        };
        _proto.autoTrigger = function autoTrigger(key) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.AUTO_TRIGGER) {
            param.value = 1;
          }
        };
        _proto.resetAutoTrigger = function resetAutoTrigger(key) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.AUTO_TRIGGER) {
            param.value = 0;
          }
        };
        _proto.resetAllAutoTrigger = function resetAllAutoTrigger() {
          this._paramMap.forEach(function (param, key) {
            if (param.type === ParamType.AUTO_TRIGGER) {
              param.value = 0;
            }
          });
        };
        _proto.getNumber = function getNumber(key) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.NUMBER) {
            return param.value;
          } else {
            return 0;
          }
        };
        _proto.getBool = function getBool(key) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.BOOLEAN) {
            return param.value;
          } else {
            return 0;
          }
        };
        _proto.getTrigger = function getTrigger(key) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.TRIGGER) {
            return param.value;
          } else {
            return 0;
          }
        };
        _proto.getAutoTrigger = function getAutoTrigger(key) {
          var param = this._paramMap.get(key);
          if (param && param.type === ParamType.AUTO_TRIGGER) {
            return param.value;
          } else {
            return 0;
          }
        };
        return AnimatorParams;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorSkeletal.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AnimatorAnimation.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, SkeletalAnimation, CCFloat, game, AnimatorAnimation;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      SkeletalAnimation = module.SkeletalAnimation;
      CCFloat = module.CCFloat;
      game = module.game;
    }, function (module) {
      AnimatorAnimation = module.default;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "8c545jBn4xF7LWXjl506avi", "AnimatorSkeletal", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        requireComponent = _decorator.requireComponent,
        disallowMultiple = _decorator.disallowMultiple,
        menu = _decorator.menu;
      var AnimatorSkeletal = exports('AnimatorSkeletal', (_dec = requireComponent(SkeletalAnimation), _dec2 = menu('animator/AnimatorSkeletal'), _dec3 = property({
        type: CCFloat,
        tooltip: "动画切换过度时间"
      }), ccclass(_class = disallowMultiple(_class = _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_AnimatorAnimation) {
        _inheritsLoose(AnimatorSkeletal, _AnimatorAnimation);
        function AnimatorSkeletal() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _AnimatorAnimation.call.apply(_AnimatorAnimation, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "duration", _descriptor, _assertThisInitialized(_this));
          _this.cross_duration = 0;
          // 防止切换动画时间少于间隔时间导致动画状态错乱的问题
          _this.current_time = 0;
          return _this;
        }
        var _proto = AnimatorSkeletal.prototype;
        // 上一次切换状态时间
        _proto.onLoad = function onLoad() {
          this.cross_duration = this.duration * 1000;
        }

        /**
          * 播放动画
          * @override
          * @param animName 动画名
          * @param loop 是否循环播放
          */;
        _proto.playAnimation = function playAnimation(animName, loop) {
          if (!animName) {
            return;
          }
          if (game.totalTime - this.current_time > this.cross_duration) {
            this._animation.crossFade(animName, this.duration);
          } else {
            this._animation.play(animName);
          }
          this.current_time = game.totalTime;
          this._animState = this._animation.getState(animName);
          if (!this._animState) {
            return;
          }
          if (!this._wrapModeMap.has(this._animState)) {
            this._wrapModeMap.set(this._animState, this._animState.wrapMode);
          }
          // this._animState.wrapMode = loop ? 2 : this._wrapModeMap.get(this._animState)!;
          this._animState.wrapMode = loop ? 2 : 1; // 2为循环播放，1为单次播放
        };

        return AnimatorSkeletal;
      }(AnimatorAnimation), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "duration", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.3;
        }
      }), _class2)) || _class) || _class) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorSpine.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AnimatorBase.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, sp, AnimatorBase;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      sp = module.sp;
    }, function (module) {
      AnimatorBase = module.default;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "7fde8yJEfxMMqzjg+V4UVkT", "AnimatorSpine", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        requireComponent = _decorator.requireComponent,
        disallowMultiple = _decorator.disallowMultiple;

      /** 
       * Spine状态机组件（主状态机），trackIndex为0
       */
      var AnimatorSpine = exports('default', (_dec = requireComponent(sp.Skeleton), ccclass(_class = disallowMultiple(_class = _dec(_class = /*#__PURE__*/function (_AnimatorBase) {
        _inheritsLoose(AnimatorSpine, _AnimatorBase);
        function AnimatorSpine() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _AnimatorBase.call.apply(_AnimatorBase, [this].concat(args)) || this;
          /** spine组件 */
          _this._spine = null;
          /** 动画完成的回调 */
          _this._completeListenerMap = new Map();
          /** 次状态机注册的回调 */
          _this._secondaryListenerMap = new Map();
          return _this;
        }
        var _proto = AnimatorSpine.prototype;
        _proto.start = function start() {
          if (!this.PlayOnStart || this._hasInit) {
            return;
          }
          this._hasInit = true;
          this._spine = this.getComponent(sp.Skeleton);
          this._spine.setEventListener(this.onSpineEvent.bind(this));
          this._spine.setCompleteListener(this.onSpineComplete.bind(this));
          if (this.AssetRawUrl !== null) {
            this.initJson(this.AssetRawUrl.json);
          }
        }

        /**
         * 手动初始化状态机，可传入0-3个参数，类型如下
         * - onStateChangeCall 状态切换时的回调
         * - stateLogicMap 各个状态逻辑控制
         * - animationPlayer 自定义动画控制
         * @override
         */;
        _proto.onInit = function onInit() {
          if (this.PlayOnStart || this._hasInit) {
            return;
          }
          this._hasInit = true;
          this.initArgs.apply(this, arguments);
          this._spine = this.getComponent(sp.Skeleton);
          this._spine.setEventListener(this.onSpineEvent.bind(this));
          this._spine.setCompleteListener(this.onSpineComplete.bind(this));
          if (this.AssetRawUrl !== null) {
            this.initJson(this.AssetRawUrl.json);
          }
        }

        /** ---------- 后续扩展代码 开始 ---------- */;
        _proto.getBone = function getBone(name) {
          var bone = this._spine.findBone(name);
          return bone;
        };
        _proto.onSpineEvent = function onSpineEvent(trackEntry, event) {
          var _this$_animationPlaye;
          var animationName = trackEntry.animation ? event.data.name : "";
          (_this$_animationPlaye = this._animationPlayer) == null || _this$_animationPlaye.onFrameEventCallback(animationName, this);
        }

        /** ---------- 后续扩展代码 结束 ---------- */;
        _proto.onSpineComplete = function onSpineComplete(entry) {
          entry.trackIndex === 0 && this.onAnimFinished();
          this._completeListenerMap.forEach(function (target, cb) {
            target ? cb.call(target, entry) : cb(entry);
          });
          this._secondaryListenerMap.forEach(function (target, cb) {
            entry.trackIndex === target.TrackIndex && cb.call(target, entry);
          });
        }

        /**
         * 播放动画
         * @override
         * @param animName 动画名
         * @param loop 是否循环播放
         */;
        _proto.playAnimation = function playAnimation(animName, loop) {
          if (animName) {
            this._spine.setAnimation(0, animName, loop);
          } else {
            this._spine.clearTrack(0);
          }
        }

        /**
         * 缩放动画播放速率
         * @override
         * @param scale 缩放倍率
         */;
        _proto.scaleTime = function scaleTime(scale) {
          if (scale > 0) this._spine.timeScale = scale;
        }

        /**
         * 注册次状态机动画结束的回调（状态机内部方法，不能由外部直接调用）
         */;
        _proto.addSecondaryListener = function addSecondaryListener(cb, target) {
          this._secondaryListenerMap.set(cb, target);
        }

        /**
         * 注册动画完成时的监听
         * @param cb 回调
         * @param target 调用回调的this对象
         */;
        _proto.addCompleteListener = function addCompleteListener(cb, target) {
          if (target === void 0) {
            target = null;
          }
          if (this._completeListenerMap.has(cb)) {
            return;
          }
          this._completeListenerMap.set(cb, target);
        }

        /**
         * 注销动画完成的监听
         * @param cb 回调
         */;
        _proto.removeCompleteListener = function removeCompleteListener(cb) {
          this._completeListenerMap["delete"](cb);
        }

        /**
         * 清空动画完成的监听
         */;
        _proto.clearCompleteListener = function clearCompleteListener() {
          this._completeListenerMap.clear;
        };
        return AnimatorSpine;
      }(AnimatorBase)) || _class) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorSpineSecondary.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AnimatorSpine.ts', './AnimatorBase.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, sp, AnimatorSpine, AnimatorBase;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      sp = module.sp;
    }, function (module) {
      AnimatorSpine = module.default;
    }, function (module) {
      AnimatorBase = module.default;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "e47112s9c9Kwo8XQQ4KSW0c", "AnimatorSpineSecondary", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        requireComponent = _decorator.requireComponent;

      /** 
       * Spine状态机组件（次状态机），同一节点可添加多个，用于在不同track中播放动画，trackIndex必须大于0
       */
      var AnimatorSpineSecondary = exports('default', (_dec = requireComponent(sp.Skeleton), _dec2 = property({
        tooltip: '动画播放的trackIndex，必须大于0'
      }), ccclass(_class = _dec(_class = (_class2 = /*#__PURE__*/function (_AnimatorBase) {
        _inheritsLoose(AnimatorSpineSecondary, _AnimatorBase);
        function AnimatorSpineSecondary() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _AnimatorBase.call.apply(_AnimatorBase, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "TrackIndex", _descriptor, _assertThisInitialized(_this));
          /** 主状态机 */
          _this._main = null;
          /** spine组件 */
          _this._spine = null;
          return _this;
        }
        var _proto = AnimatorSpineSecondary.prototype;
        _proto.start = function start() {
          if (!this.PlayOnStart || this._hasInit) {
            return;
          }
          this._hasInit = true;
          this._spine = this.getComponent(sp.Skeleton);
          this._main = this.getComponent(AnimatorSpine);
          this._main.addSecondaryListener(this.onAnimFinished, this);
          if (this.AssetRawUrl !== null) {
            this.initJson(this.AssetRawUrl.json);
          }
        }

        /**
         * 手动初始化状态机，可传入0-3个参数，类型如下
         * - onStateChangeCall 状态切换时的回调
         * - stateLogicMap 各个状态逻辑控制
         * - animationPlayer 自定义动画控制
         * @override
         */;
        _proto.onInit = function onInit() {
          if (this.PlayOnStart || this._hasInit) {
            return;
          }
          this._hasInit = true;
          this.initArgs.apply(this, arguments);
          this._spine = this.getComponent(sp.Skeleton);
          this._main = this.getComponent(AnimatorSpine);
          this._main.addSecondaryListener(this.onAnimFinished, this);
          if (this.AssetRawUrl !== null) {
            this.initJson(this.AssetRawUrl.json);
          }
        }

        /**
         * 播放动画
         * @override
         * @param animName 动画名
         * @param loop 是否循环播放
         */;
        _proto.playAnimation = function playAnimation(animName, loop) {
          if (animName) {
            this._spine.setAnimation(this.TrackIndex, animName, loop);
          } else {
            this._spine.clearTrack(this.TrackIndex);
          }
        };
        return AnimatorSpineSecondary;
      }(AnimatorBase), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "TrackIndex", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorState.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './AnimatorTransition.ts'], function (exports) {
  var _createClass, cclegacy, AnimatorTransition;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      AnimatorTransition = module.default;
    }],
    execute: function () {
      cclegacy._RF.push({}, "bd2d1/E71JL1Jj3HzsYH82H", "AnimatorState", undefined);

      /**
       * 状态管理类
       */
      var AnimatorState = exports('default', /*#__PURE__*/function () {
        function AnimatorState(data, ac) {
          this._name = "";
          this._motion = "";
          this._loop = false;
          this._speed = 1;
          this._multi = "";
          this._transitions = [];
          this._ac = null;
          this._name = data.state;
          this._motion = data.motion || '';
          this._loop = data.loop || false;
          this._speed = data.speed || 1;
          this._multi = data.multiplier || '';
          this._ac = ac;
          for (var i = 0; i < data.transitions.length; i++) {
            var transition = new AnimatorTransition(data.transitions[i], ac);
            transition.isValid() && this._transitions.push(transition);
          }
        }

        /**
         * 判断各个分支是否满足条件，满足则转换状态
         */
        var _proto = AnimatorState.prototype;
        _proto.checkAndTrans = function checkAndTrans() {
          for (var i = 0; i < this._transitions.length; i++) {
            var transition = this._transitions[i];
            if (transition && transition.check()) {
              transition.doTrans();
              return;
            }
          }
        };
        _createClass(AnimatorState, [{
          key: "name",
          get: /** 状态名 */
          function get() {
            return this._name;
          }
          /** 动画名 */
        }, {
          key: "motion",
          get: function get() {
            return this._motion;
          }
          /** 动画是否循环播放 */
        }, {
          key: "loop",
          get: function get() {
            return this._loop;
          }
          /** 动画播放速度的混合参数 */
        }, {
          key: "multi",
          get: function get() {
            return this._multi;
          }
          /** 动画播放速度 */
        }, {
          key: "speed",
          get: function get() {
            return this._speed;
          },
          set: function set(value) {
            this._speed = value;
          }
        }]);
        return AnimatorState;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorStateLogic.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "b06fbd3UdNKvooAUeDi9UTc", "AnimatorStateLogic", undefined);
      /**
       * 状态逻辑基类
       */
      var AnimatorStateLogic = exports('AnimatorStateLogic', /*#__PURE__*/function () {
        function AnimatorStateLogic() {}
        var _proto = AnimatorStateLogic.prototype;
        /**
         * 进入状态时调用
         * @virtual
         */
        _proto.onEntry = function onEntry() {}

        /**
         * 每次状态机逻辑更新时调用
         * @virtual
         */;
        _proto.onUpdate = function onUpdate() {}

        /**
         * 离开状态时调用
         * @virtual
         */;
        _proto.onExit = function onExit() {};
        return AnimatorStateLogic;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AnimatorTransition.ts", ['cc', './AnimatorCondition.ts'], function (exports) {
  var cclegacy, ParamType, AnimatorCondition;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      ParamType = module.ParamType;
      AnimatorCondition = module.default;
    }],
    execute: function () {
      cclegacy._RF.push({}, "39224xRIkpEG7hvPJlKoGDy", "AnimatorTransition", undefined);
      /**
       * 状态过渡类
       */
      var AnimatorTransition = exports('default', /*#__PURE__*/function () {
        function AnimatorTransition(data, ac) {
          this._toStateName = '';
          this._hasExitTime = false;
          this._conditions = [];
          this._ac = null;
          this._toStateName = data.toState;
          this._hasExitTime = data.hasExitTime;
          this._ac = ac;
          for (var i = 0; i < data.conditions.length; i++) {
            var condition = new AnimatorCondition(data.conditions[i], ac);
            this._conditions.push(condition);
          }
        }

        /**
         * 返回该transition是否有效，当未勾选hasExitTime以及没有添加任何condition时此transition无效并忽略
         */
        var _proto = AnimatorTransition.prototype;
        _proto.isValid = function isValid() {
          return this._hasExitTime || this._conditions.length > 0;
        }

        /**
         * 判断是否满足所有转换条件
         */;
        _proto.check = function check() {
          if (this._toStateName === this._ac.curState.name) {
            return false;
          }
          if (this._hasExitTime && (this._ac.curState !== this._ac.animCompleteState || !this._ac.animComplete)) {
            return false;
          }
          for (var i = 0; i < this._conditions.length; i++) {
            if (!this._conditions[i].check()) {
              return false;
            }
          }
          return true;
        }

        /**
         * 转换状态
         */;
        _proto.doTrans = function doTrans() {
          // 满足条件时重置动画播完标记
          if (this._hasExitTime) {
            this._ac.animComplete = false;
          }
          // 满足状态转换条件时重置trigger和autoTrigger
          for (var i = 0; i < this._conditions.length; i++) {
            var type = this._conditions[i].getParamType();
            var name = this._conditions[i].getParamName();
            if (type === ParamType.TRIGGER) {
              this._ac.params.resetTrigger(name);
            } else if (type === ParamType.AUTO_TRIGGER) {
              this._ac.params.resetAutoTrigger(name);
            }
          }
          this._ac.changeState(this._toStateName);
        };
        return AnimatorTransition;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AppEntry.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './index7.ts', './UILayer.ts', './ServerAddressModel.ts', './FarmEnterPreloader.ts', './LoadingDotsLabel.ts', './VersionLabel.ts', './Root.ts', './Oops.ts', './ModelMgr.ts', './EventMessage.ts', './UIDef.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, assetManager, GameUILayers, GameUILayerNames, ServerAddressModel, FarmEnterPreloader, LoadingDotsLabel, VersionLabel, Root, oops, ModelMgr, NetEvt, InterEvt, UIDef;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      assetManager = module.assetManager;
    }, null, function (module) {
      GameUILayers = module.GameUILayers;
      GameUILayerNames = module.GameUILayerNames;
    }, function (module) {
      ServerAddressModel = module.ServerAddressModel;
    }, function (module) {
      FarmEnterPreloader = module.FarmEnterPreloader;
    }, function (module) {
      LoadingDotsLabel = module.LoadingDotsLabel;
    }, function (module) {
      VersionLabel = module.VersionLabel;
    }, function (module) {
      Root = module.Root;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      ModelMgr = module.ModelMgr;
    }, function (module) {
      NetEvt = module.NetEvt;
      InterEvt = module.InterEvt;
    }, function (module) {
      UIDef = module.UIDef;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "01a3euYT0RKk7XZFxD2dhWM", "AppEntry", undefined);
      var ccclass = _decorator.ccclass;
      var COMMON_BUNDLE = "common";

      /**
       * 关注UICanvas上，通过InitStart.ts中加载UICanvas，并实例化
       */
      var AppEntry = exports('AppEntry', (_dec = ccclass('AppEntry'), _dec(_class = /*#__PURE__*/function (_Root) {
        _inheritsLoose(AppEntry, _Root);
        function AppEntry() {
          return _Root.apply(this, arguments) || this;
        }
        var _proto = AppEntry.prototype;
        /**
         * 派生类可以重写此方法，在 config.json 加载完成后执行初始化逻辑
         */
        _proto.onInit = function onInit() {
          this.initUISystem();
          this.initBusinessLogic();
        }

        /**
         * 初始化 UI 系统
         */;
        _proto.initUISystem = function initUISystem() {
          oops.ui.setup(this.node, GameUILayers.NUM, GameUILayerNames);
          VersionLabel.ensureOnCanvas(this.node); // 确保版本号标签在 overlay 层居底、距左 50px
        }

        /**
         * 初始化业务逻辑
         */;
        _proto.initBusinessLogic = function initBusinessLogic() {
          // 加载网络协议并启动业务流程
          this.loadNetworkProtocols();
        }

        /**
          * 加载网络协议并启动业务流程
          */;
        _proto.loadNetworkProtocols = function loadNetworkProtocols() {
          var _this = this;
          // 加载公用的 bundle
          assetManager.loadBundle(COMMON_BUNDLE, null, function (err, bundle) {
            oops.log.logBusiness("module:<" + COMMON_BUNDLE + ">loaded.");
            var protos = ["c2s", "s2c"];
            bundle.load(protos, function (err, data) {
              if (err) {
                oops.log.logBusiness(err);
                return;
              }
              oops.log.logBusiness("init network and models.");
              _this.initNetworkAndModels(data);
            });
          });
        }

        /**
         * 初始化网络和模型
         */;
        _proto.initNetworkAndModels = function initNetworkAndModels(data) {
          // 加载协议
          var c2s_arr = new Uint8Array(data[0].buffer());
          var s2c_arr = new Uint8Array(data[1].buffer());
          oops.net.init(c2s_arr, s2c_arr);
          ModelMgr.init(oops.net);

          // 释放协议缓存
          assetManager.releaseAsset(data[0]);
          assetManager.releaseAsset(data[1]);
          this.startBusinessFlow();
        }

        /**
         * 启动业务流程
         */;
        _proto.startBusinessFlow = function startBusinessFlow() {
          // 与登录/登录页展示并行预加载农场首屏资源（阶段 A）
          FarmEnterPreloader.startEarlyPreload();

          // 宿主注入 account_id + token 则自动登录，否则显示测试登录页
          if (oops.login.isThirdLogin()) {
            this.handleAutoLogin();
          } else {
            this.showLoginUI();
          }
        }

        /**
         * 处理自动登录：先 HTTP 拉取 WebSocket 地址，再连接并登录
         */;
        _proto.handleAutoLogin = function handleAutoLogin() {
          var _this2 = this;
          LoadingDotsLabel.setPrompt("loading_fetch_server");
          ServerAddressModel.inst.fetchAndApply(false, function () {
            oops.message.on(NetEvt.c2s_login, _this2.C2SLogin, _this2);
            oops.message.on(InterEvt.login_failed, _this2.onAutoLoginFailed, _this2);
            LoadingDotsLabel.setPrompt("loading_login");
            oops.login.gameApiLogin(oops.login.account_id, oops.login.token);
          });
        };
        _proto.onAutoLoginFailed = function onAutoLoginFailed() {
          this.cleanupAutoLoginListeners();
          LoadingDotsLabel.hide();
        };
        _proto.cleanupAutoLoginListeners = function cleanupAutoLoginListeners() {
          oops.message.off(NetEvt.c2s_login, this.C2SLogin, this);
          oops.message.off(InterEvt.login_failed, this.onAutoLoginFailed, this);
        }

        /**
         * 处理登录响应
         * @param evt 
         * @param args 
         */;
        _proto.C2SLogin = function C2SLogin(evt, args) {
          if (oops.net.checkErrorCodeOK(args.error_code)) {
            oops.log.logView("C2SLogin");
            this.cleanupAutoLoginListeners();
            LoadingDotsLabel.hide();
            oops.ui.showUI(UIDef.UILoading);
          }
        }

        /**
         * 显示登录界面
         */;
        _proto.showLoginUI = function showLoginUI() {
          LoadingDotsLabel.hide();
          oops.ui.showUI(UIDef.UILogin, {
            is_auto_login: true,
            is_show_notice: true
          });
        };
        return AppEntry;
      }(Root)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ArrayUtil.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, _extends, cclegacy;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _extends = module.extends;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "4613b2zY/dMSaGPBGo6eti3", "ArrayUtil", undefined);
      /** 数组工具 */
      var ArrayUtil = exports('ArrayUtil', /*#__PURE__*/function () {
        function ArrayUtil() {}
        /**
         * 数组去重，并创建一个新数组返回
         * @param arr  源数组
         */
        ArrayUtil.noRepeated = function noRepeated(arr) {
          var res = [arr[0]];
          for (var i = 1; i < arr.length; i++) {
            var repeat = false;
            for (var j = 0; j < res.length; j++) {
              if (arr[i] == res[j]) {
                repeat = true;
                break;
              }
            }
            if (!repeat) {
              res.push(arr[i]);
            }
          }
          return res;
        };
        ArrayUtil.clone = function clone(arr) {
          var res = [];
          if (arr == null) return res;
          for (var i = 0; i < arr.length; i++) {
            res.push(arr[i]);
          }
          return res;
        };
        ArrayUtil.deepClone = function deepClone(obj) {
          var _this = this;
          if (obj === null || typeof obj !== 'object') {
            return obj; // 基本数据类型直接返回
          }

          if (obj instanceof Date) {
            return new Date(obj); // 处理日期
          }

          if (Array.isArray(obj)) {
            var newArray = [];
            obj.forEach(function (item) {
              newArray.push(_this.deepClone(item)); // 递归处理数组
            });

            return newArray;
          }
          var newObj = {};
          for (var _key in obj) {
            if (obj.hasOwnProperty(_key)) {
              newObj[_key] = this.deepClone(obj[_key]); // 递归处理对象
            }
          }

          return newObj;
        }

        /**
         * 复制二维数组
         * @param array 目标数组 
         */;
        ArrayUtil.copy2DArray = function copy2DArray(array) {
          var newArray = [];
          for (var i = 0; i < array.length; i++) {
            newArray.push(array[i].concat());
          }
          return newArray;
        }

        /**
         * Fisher-Yates Shuffle 随机置乱算法
         * @param array 目标数组
         */;
        ArrayUtil.fisherYatesShuffle = function fisherYatesShuffle(array) {
          var count = array.length;
          while (count) {
            var index = Math.floor(Math.random() * count--);
            var temp = array[count];
            array[count] = array[index];
            array[index] = temp;
          }
          return array;
        }

        /**
         * 混淆数组
         * @param array 目标数组
         */;
        ArrayUtil.confound = function confound(array) {
          var result = array.slice().sort(function () {
            return Math.random() - .5;
          });
          return result;
        }

        /**
         * 数组扁平化
         * @param array 目标数组
         */;
        ArrayUtil.flattening = function flattening(array) {
          for (; array.some(function (v) {
            return Array.isArray(v);
          });) {
            // 判断 array 中是否有数组
            array = [].concat.apply([], array); // 压扁数组
          }

          return array;
        }

        /** 删除数组中指定项 */;
        ArrayUtil.removeItem = function removeItem(array, item) {
          var temp = array.concat();
          for (var i = 0; i < temp.length; i++) {
            var value = temp[i];
            if (item == value) {
              array.splice(i, 1);
              break;
            }
          }
        }

        /**
         * 合并数组
         * @param array1 目标数组1
         * @param array2 目标数组2
         */;
        ArrayUtil.combineArrays = function combineArrays(array1, array2) {
          var newArray = [].concat(array1, array2);
          return newArray;
        }

        /**
         * 获取随机数组成员
         * @param array 目标数组
         */;
        ArrayUtil.getRandomValueInArray = function getRandomValueInArray(array) {
          var newArray = array[Math.floor(Math.random() * array.length)];
          return newArray;
        };
        ArrayUtil.arrayToMap = function arrayToMap(array, key) {
          var map = new Map();
          if (key == null) {
            for (var i = 0; i < array.length; i++) {
              map.set(array[i], array[i]);
            }
          } else {
            for (var _i = 0; _i < array.length; _i++) {
              map.set(array[_i][key], array[_i]);
            }
          }
          return map;
        }

        /**
         * 深拷贝
         * @param source 原数据，可以是原始值、一般对象、数组、Map、Set、Date等
         */;
        ArrayUtil.deepCopy = function deepCopy(source) {
          var cache = new WeakMap();

          /**
           * 深拷贝数组
           * @param source
           */
          var copyArray = function copyArray(source) {
            var result = [];
            cache.set(source, result);
            source.forEach(function (item) {
              result.push(dfs(item));
            });
            return result;
          };

          /**
           * 深拷贝集合
           * @param source
           */
          var copySet = function copySet(source) {
            var result = new Set();
            cache.set(source, result);
            source.forEach(function (item) {
              result.add(dfs(item));
            });
            return result;
          };

          /**
           * 深拷贝映射
           * @param source
           */
          var copyMap = function copyMap(source) {
            var result = new Map();
            cache.set(source, result);
            source.forEach(function (value, key) {
              result.set(key, dfs(value));
            });
            return result;
          };

          /**
           * 拷贝正则表达式
           * @param source
           */
          var copyRegExp = function copyRegExp(source) {
            var result = new RegExp(source.source, source.flags);
            result.lastIndex = source.lastIndex;
            return result;
          };

          /**
           * 深拷贝对象
           * @param source
           */
          var copyObject = function copyObject(source) {
            if (source === null) {
              return null;
            }
            var Ctor = source.constructor;
            switch (Ctor) {
              case Array:
                {
                  return copyArray(source);
                }
              case Map:
                {
                  return copyMap(source);
                }
              case Set:
                {
                  return copySet(source);
                }
              case Date:
              case Number:
              case String:
                {
                  return copyByCtor(Ctor, source);
                }
              case Boolean:
                {
                  return copyByCtor(Ctor, source.valueOf());
                }
              case RegExp:
                {
                  return copyRegExp(source);
                }
            }
            var result = Object.create(Reflect.getPrototypeOf(source));
            cache.set(source, result);

            // 拷贝所有属性描述符
            for (var _iterator = _createForOfIteratorHelperLoose(Reflect.ownKeys(source)), _step; !(_step = _iterator()).done;) {
              var _key2 = _step.value;
              var descriptor = Reflect.getOwnPropertyDescriptor(source, _key2);
              var newDescriptor = _extends({}, descriptor);
              if ("value" in descriptor) {
                newDescriptor.value = dfs(source[_key2]);
              }
              Reflect.defineProperty(result, _key2, newDescriptor);
            }
            return result;
          };

          /**
           * 拷贝Date
           * @param Ctor
           * @param source
           */
          var copyByCtor = function copyByCtor(Ctor, source) {
            return new Ctor(source);
          };

          /**
           * 深度优先遍历
           * @param source
           */
          var dfs = function dfs(source) {
            if (typeof source !== "object") {
              return source;
            }
            if (cache.has(source)) {
              return cache.get(source);
            }
            return copyObject(source);
          };
          return dfs(source);
        };
        return ArrayUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AsyncQueue.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy, warn, log;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      warn = module.warn;
      log = module.log;
    }],
    execute: function () {
      cclegacy._RF.push({}, "8c48bBN521JzIxhITJunFji", "AsyncQueue", undefined);
      /**
       * 异步队列处理
       * @example
      var queue: AsyncQueue = new AsyncQueue();
      queue.push((next: NextFunction, params: any, args: any) => {
          oops.res.load("language/font/" + oops.language.current, next);
      });
      queue.push((next: NextFunction, params: any, args: any) => {
          oops.res.loadDir("common", next);
      });
      queue.complete =  () => {
          oops.log.logView("处理完成");
      };
      queue.play();
       */
      var AsyncQueue = exports('AsyncQueue', /*#__PURE__*/function () {
        function AsyncQueue(isRemove) {
          if (isRemove === void 0) {
            isRemove = true;
          }
          // 正在运行的任务
          this._runningAsyncTask = null;
          this._queues = [];
          // 正在执行的异步任务标识
          this._isProcessingTaskUUID = 0;
          this._enable = true;
          /**
           * 任务队列完成回调
           */
          this.complete = null;
          this.isRemove = true;
          this.isRemove = isRemove;
        }

        /** 是否开启可用 */
        var _proto = AsyncQueue.prototype;
        /**
         * 添加一个异步任务到队列中
         * @param callback  回调
         * @param params    参数
         */
        _proto.push = function push(callback, params) {
          if (params === void 0) {
            params = null;
          }
          var uuid = AsyncQueue._$uuid_count++;
          this._queues.push({
            uuid: uuid,
            callbacks: [callback],
            params: params
          });
          return uuid;
        }

        /**
         * 添加多个任务，多个任务函数会同时执行
         * @param params     参数据
         * @param callbacks  回调
         * @returns 
         */;
        _proto.pushMulti = function pushMulti(params) {
          var uuid = AsyncQueue._$uuid_count++;
          for (var _len = arguments.length, callbacks = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
            callbacks[_key - 1] = arguments[_key];
          }
          this._queues.push({
            uuid: uuid,
            callbacks: callbacks,
            params: params
          });
          return uuid;
        }

        /**
         * 移除一个还未执行的异步任务
         * @param uuid  任务唯一编号
         */;
        _proto.remove = function remove(uuid) {
          var _this$_runningAsyncTa;
          if (((_this$_runningAsyncTa = this._runningAsyncTask) == null ? void 0 : _this$_runningAsyncTa.uuid) === uuid) {
            warn("正在执行的任务不可以移除");
            return;
          }
          for (var i = 0; i < this._queues.length; i++) {
            if (this._queues[i].uuid === uuid) {
              this._queues.splice(i, 1);
              break;
            }
          }
        }

        /** 队列长度 */;
        _proto.isRunningTask = function isRunningTask(uuid) {
          var _this$_runningAsyncTa2;
          return ((_this$_runningAsyncTa2 = this._runningAsyncTask) == null ? void 0 : _this$_runningAsyncTa2.uuid) === uuid;
        }

        /** 队列是否已停止 */;
        /** 清空队列 */
        _proto.clear = function clear() {
          this._queues = [];
          this._isProcessingTaskUUID = 0;
          this._runningAsyncTask = null;
        }

        /** 跳过当前正在执行的任务 */;
        _proto.step = function step() {
          if (this.isProcessing) {
            this.next(this._isProcessingTaskUUID);
          }
        }

        /**
         * 开始运行队列
         * @param args  参数
         */;
        _proto.play = function play(args) {
          var _this = this;
          if (args === void 0) {
            args = null;
          }
          if (this.isProcessing) {
            return;
          }
          if (!this._enable) {
            return;
          }
          var actionData = this._queues.shift();
          if (actionData) {
            if (!this.isRemove) this._queues.push(actionData);
            this._runningAsyncTask = actionData;
            var taskUUID = actionData.uuid;
            this._isProcessingTaskUUID = taskUUID;
            var callbacks = actionData.callbacks;
            if (callbacks.length == 1) {
              var nextFunc = function nextFunc(nextArgs) {
                if (nextArgs === void 0) {
                  nextArgs = null;
                }
                _this.next(taskUUID, nextArgs);
              };
              callbacks[0](nextFunc, actionData.params, args);
            } else {
              // 多个任务函数同时执行
              var fnum = callbacks.length;
              var nextArgsArr = [];
              var _nextFunc = function _nextFunc(nextArgs) {
                if (nextArgs === void 0) {
                  nextArgs = null;
                }
                --fnum;
                nextArgsArr.push(nextArgs || null);
                if (fnum === 0) {
                  _this.next(taskUUID, nextArgsArr);
                }
              };
              var knum = fnum;
              for (var i = 0; i < knum; i++) {
                callbacks[i](_nextFunc, actionData.params, args);
              }
            }
          } else {
            this._isProcessingTaskUUID = 0;
            this._runningAsyncTask = null;
            if (this.complete) {
              this.complete(args);
            }
          }
        }

        /**
         * 往队列中push一个延时任务
         * @param time 毫秒时间
         * @param callback （可选参数）时间到了之后回调
         */;
        _proto.yieldTime = function yieldTime(time, callback) {
          if (callback === void 0) {
            callback = null;
          }
          var task = function task(next, params, args) {
            var _t = setTimeout(function () {
              clearTimeout(_t);
              if (callback) {
                callback();
              }
              next(args);
            }, time);
          };
          this.push(task, {
            des: "AsyncQueue.yieldTime"
          });
        };
        _proto.next = function next(taskUUID, args) {
          if (args === void 0) {
            args = null;
          }
          if (this._isProcessingTaskUUID === taskUUID) {
            this._isProcessingTaskUUID = 0;
            this._runningAsyncTask = null;
            this.play(args);
          } else {
            if (this._runningAsyncTask) {
              log(this._runningAsyncTask);
            }
          }
        }

        /**
         * 返回一个执行函数，执行函数调用count次后，next将触发
         * @param count 
         * @param next 
         * @return 返回一个匿名函数
         */;
        AsyncQueue.executeTimes = function executeTimes(count, next) {
          if (next === void 0) {
            next = null;
          }
          var fnum = count;
          var call = function call() {
            --fnum;
            if (fnum === 0) {
              next && next();
            }
          };
          return call;
        };
        _createClass(AsyncQueue, [{
          key: "queues",
          get: /** 任务队列 */
          function get() {
            return this._queues;
          }
        }, {
          key: "enable",
          get: function get() {
            return this._enable;
          }
          /** 是否开启可用 */,
          set: function set(val) {
            if (this._enable === val) {
              return;
            }
            this._enable = val;
            if (val && this.size > 0) {
              this.play();
            }
          }
        }, {
          key: "size",
          get: function get() {
            return this._queues.length;
          }

          /** 是否有正在处理的任务 */
        }, {
          key: "isProcessing",
          get: function get() {
            return this._isProcessingTaskUUID > 0;
          }
        }, {
          key: "isStop",
          get: function get() {
            if (this._queues.length > 0) {
              return false;
            }
            if (this.isProcessing) {
              return false;
            }
            return true;
          }

          /** 正在执行的任务参数 */
        }, {
          key: "runningParams",
          get: function get() {
            if (this._runningAsyncTask) {
              return this._runningAsyncTask.params;
            }
            return null;
          }
        }]);
        return AsyncQueue;
      }());
      // 任务task的唯一标识
      AsyncQueue._$uuid_count = 1;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AudioEffect.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, AudioClip, error, AudioSource, oops;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      AudioClip = module.AudioClip;
      error = module.error;
      AudioSource = module.AudioSource;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "da02anAhUdCFJcybhd7fYox", "AudioEffect", undefined);
      var ccclass = _decorator.ccclass,
        menu = _decorator.menu;

      /**
       * 注：用playOneShot播放的音乐效果，在播放期间暂时没办法即时关闭音乐
       */

      /** 游戏音效 */
      var AudioEffect = exports('AudioEffect', (_dec = ccclass('AudioEffect'), _dec(_class = /*#__PURE__*/function (_AudioSource) {
        _inheritsLoose(AudioEffect, _AudioSource);
        function AudioEffect() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _AudioSource.call.apply(_AudioSource, [this].concat(args)) || this;
          _this.effects = new Map();
          return _this;
        }
        var _proto = AudioEffect.prototype;
        /**
         * 加载音效并播放
         * @param url           音效资源地址
         * @param callback      资源加载完成并开始播放回调
         */
        _proto.load = function load(url, callback, bundleName) {
          var _this2 = this;
          oops.res.load(bundleName, url, AudioClip, function (err, data) {
            if (err) {
              error(err);
            }
            _this2.effects.set(url, data);
            _this2.playOneShot(data, _this2.volume);
            callback && callback();
          });
        };
        _proto.loadExcludeSame = function loadExcludeSame(url, bundleName) {
          var _this3 = this;
          oops.res.load(bundleName, url, AudioClip, function (err, data) {
            if (err) {
              error(err);
            }
            _this3.effects.set(url, data);
            if (!_this3.playing) {
              _this3.clip = data;
              _this3.play();
            }
          });
        }

        /** 释放所有已使用过的音效资源 */;
        _proto.release = function release() {
          for (var key in this.effects) {
            oops.res.release(key);
          }
          this.effects.clear();
        };
        return AudioEffect;
      }(AudioSource)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AudioManager.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './AudioEffect.ts', './AudioMusic.ts', './Constant.ts'], function (exports) {
  var _inheritsLoose, _createClass, cclegacy, Component, oops, AudioEffect, AudioMusic, Constant;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      Component = module.Component;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      AudioEffect = module.AudioEffect;
    }, function (module) {
      AudioMusic = module.AudioMusic;
    }, function (module) {
      Constant = module.Constant;
    }],
    execute: function () {
      cclegacy._RF.push({}, "df227ex2JdL7pz7NIwyrZ60", "AudioManager", undefined);
      var LOCAL_STORE_KEY = "game_audio";

      /** 
       * 音频管理
       * @example 
      // 模块功能通过 oops.audio 调用
      oops.audio.playMusic("audios/nocturne");
       */
      var AudioManager = exports('AudioManager', /*#__PURE__*/function (_Component) {
        _inheritsLoose(AudioManager, _Component);
        function AudioManager() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this.local_data = {};
          _this.music = void 0;
          _this.effect = void 0;
          _this.current_music = {
            "url": "",
            "bundleName": ""
          };
          _this._volume_music = 1;
          _this._volume_effect = 1;
          _this._switch_music = true;
          _this._switch_effect = true;
          return _this;
        }
        var _proto = AudioManager.prototype;
        /**
         * 设置背景音乐播放完成回调
         * @param callback 背景音乐播放完成回调
         */
        _proto.setMusicComplete = function setMusicComplete(callback) {
          if (callback === void 0) {
            callback = null;
          }
          this.music.onComplete = callback;
        }

        /**
         * 播放背景音乐
         * @param url        资源地址
         * @param callback   音乐播放完成事件
         */;
        _proto.playMusic = function playMusic(url, callback, bundleName) {
          if (this._switch_music) {
            this.music.load(url, callback, bundleName);
          }
        }

        /** 循环播放背景音乐 */;
        _proto.playerMusicLoop = function playerMusicLoop(url, bundleName) {
          bundleName = bundleName || Constant.bundle_type.Farm;
          this.current_music["url"] = url;
          this.current_music["bundleName"] = bundleName;
          if (this._switch_music) {
            this.music.loop = true;
            this.music.load(url, null, bundleName);
          }
        }

        /**
         * 获取背景音乐播放进度
         */;
        /**
         * 播放音效
         * @param url        资源地址
         */
        _proto.playEffect = function playEffect(url, bundleName) {
          bundleName = bundleName || Constant.bundle_type.loading;
          if (this._switch_effect) {
            this.effect.load(url, null, bundleName);
          }
        };
        _proto.playEffectExcludeSame = function playEffectExcludeSame(url, bundleName) {
          bundleName = bundleName || Constant.bundle_type.loading;
          if (this._switch_effect) {
            this.effect.loadExcludeSame(url, bundleName);
          }
        }

        /** 
         * 获取音效音量 
         */;
        /** 恢复当前暂停的音乐与音效播放 */
        _proto.resumeAll = function resumeAll() {
          if (this.switchMusic == false) return;
          if (this.music) {
            this.music.play();
            this.effect.play();
          }
        }

        /** 暂停当前音乐与音效的播放 */;
        _proto.pauseAll = function pauseAll() {
          if (this.switchMusic == false) return;
          if (this.music) {
            this.music.pause();
            this.effect.pause();
          }
        }

        /** 停止当前音乐与音效的播放 */;
        _proto.stopAll = function stopAll() {
          if (this.music) {
            this.music.stop();
            this.effect.stop();
          }
        }

        /** 保存音乐音效的音量、开关配置数据到本地 */;
        _proto.save = function save() {
          this.local_data.volume_music = this._volume_music;
          this.local_data.volume_effect = this._volume_effect;
          this.local_data.switch_music = this._switch_music;
          this.local_data.switch_effect = this._switch_effect;
          var data = JSON.stringify(this.local_data);
          oops.storage.set(LOCAL_STORE_KEY, data);
        }

        /** 本地加载音乐音效的音量、开关配置数据并设置到游戏中 */;
        _proto.load = function load() {
          var _this2 = this;
          var ensureAudioComponents = function ensureAudioComponents() {
            if (!_this2.node || !_this2.node.isValid) {
              return;
            }
            _this2.music = _this2.getComponent(AudioMusic) || _this2.addComponent(AudioMusic);
            _this2.effect = _this2.getComponent(AudioEffect) || _this2.addComponent(AudioEffect);
            _this2.applyLocalAudioSettings();
          };
          if (this.node.activeInHierarchy) {
            this.scheduleOnce(ensureAudioComponents, 0);
          } else {
            ensureAudioComponents();
          }
        };
        _proto.applyLocalAudioSettings = function applyLocalAudioSettings() {
          var data = oops.storage.get(LOCAL_STORE_KEY);
          if (data) {
            try {
              this.local_data = JSON.parse(data);
              this._volume_music = this.local_data.volume_music;
              this._volume_effect = this.local_data.volume_effect;
              this._switch_music = this.local_data.switch_music;
              this._switch_effect = this.local_data.switch_effect;
            } catch (e) {
              this.local_data = {};
              this._volume_music = 1;
              this._volume_effect = 1;
              this._switch_music = true;
              this._switch_effect = true;
            }
            if (this.music) this.music.volume = this._volume_music;
            if (this.effect) this.effect.volume = this._volume_effect;
          }
        };
        _createClass(AudioManager, [{
          key: "progressMusic",
          get: function get() {
            return this.music.progress;
          }
          /**
           * 设置背景乐播放进度
           * @param value     播放进度值
           */,
          set: function set(value) {
            this.music.progress = value;
          }

          /**
           * 获取背景音乐音量
           */
        }, {
          key: "volumeMusic",
          get: function get() {
            return this._volume_music;
          }
          /** 
           * 设置背景音乐音量
           * @param value     音乐音量值
           */,
          set: function set(value) {
            this._volume_music = value;
            this.music.volume = value;
          }

          /** 
           * 获取背景音乐开关值 
           */
        }, {
          key: "switchMusic",
          get: function get() {
            return this._switch_music;
          }
          /** 
           * 设置背景音乐开关值
           * @param value     开关值
           */,
          set: function set(value) {
            this._switch_music = value;
            if (value == false) this.music.stop();else {
              this.music.loop = true;
              this.music.load(this.current_music["url"], null, this.current_music["bundleName"]);
            }
          }
        }, {
          key: "volumeEffect",
          get: function get() {
            return this._volume_effect;
          }
          /**
           * 设置获取音效音量
           * @param value     音效音量值
           */,
          set: function set(value) {
            this._volume_effect = value;
            this.effect.volume = value;
          }

          /** 
           * 获取音效开关值 
           */
        }, {
          key: "switchEffect",
          get: function get() {
            return this._switch_effect;
          }
          /**
           * 设置音效开关值
           * @param value     音效开关值
           */,
          set: function set(value) {
            this._switch_effect = value;
            if (value == false) this.effect.stop();
          }
        }]);
        return AudioManager;
      }(Component));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/AudioMusic.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts'], function (exports) {
  var _inheritsLoose, _createClass, cclegacy, _decorator, AudioClip, error, AudioSource, oops;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      AudioClip = module.AudioClip;
      error = module.error;
      AudioSource = module.AudioSource;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "1616aVwfRNMCLOva4HVcF1C", "AudioMusic", undefined);
      var ccclass = _decorator.ccclass,
        menu = _decorator.menu;

      /** 背景音乐 */
      var AudioMusic = exports('AudioMusic', (_dec = ccclass('AudioMusic'), _dec(_class = /*#__PURE__*/function (_AudioSource) {
        _inheritsLoose(AudioMusic, _AudioSource);
        function AudioMusic() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _AudioSource.call.apply(_AudioSource, [this].concat(args)) || this;
          /** 背景音乐播放完成回调 */
          _this.onComplete = null;
          _this._progress = 0;
          _this._url = null;
          _this._isPlay = false;
          return _this;
        }
        var _proto = AudioMusic.prototype;
        /**
         * 加载音乐并播放
         * @param url          音乐资源地址
         * @param callback     加载完成回调
         */
        _proto.load = function load(url, callback, bundleName) {
          var _this2 = this;
          oops.res.load(bundleName, url, AudioClip, function (err, data) {
            if (err) {
              error(err);
            }
            if (_this2.playing) {
              _this2._isPlay = false;
              _this2.stop();
            }
            if (_this2._url) {
              oops.res.release(_this2._url);
            }
            _this2.enabled = true;
            _this2.clip = data;

            // 注：事件定义在这里，是为了在播放前设置初始播放位置数据
            callback && callback();
            _this2.play();
            _this2._url = url;
          });
        }

        /** cc.Component 生命周期方法，验证背景音乐播放完成逻辑，建议不要主动调用 */;
        _proto.update = function update(dt) {
          if (this.currentTime > 0) {
            this._isPlay = true;
          }
          if (this._isPlay && this.playing == false) {
            this._isPlay = false;
            this.enabled = false;
            this.onComplete && this.onComplete();
          }
        }

        /** 释放当前背景音乐资源 */;
        _proto.release = function release() {
          if (this._url) {
            oops.res.release(this._url);
            this._url = null;
          }
        };
        _createClass(AudioMusic, [{
          key: "progress",
          get: /** 获取音乐播放进度 */
          function get() {
            if (this.duration > 0) this._progress = this.currentTime / this.duration;
            return this._progress;
          }
          /**
           * 设置音乐当前播放进度
           * @param value     进度百分比0到1之间
           */,
          set: function set(value) {
            this._progress = value;
            this.currentTime = value * this.duration;
          }
        }]);
        return AudioMusic;
      }(AudioSource)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BagModel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './EventMessage.ts', './Constant.ts'], function (exports) {
  var _createClass, cclegacy, oops, NetEvt, Constant;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      Constant = module.Constant;
    }],
    execute: function () {
      cclegacy._RF.push({}, "e62c48teLVDY47a39kRFdIe", "BagModel", undefined);

      /** 背包道具条目：{ id: number, quantity: number } */

      // ── 协议回调 ──────────────────────────────────────────────

      var c2s = new Map([/** 请求背包数据 */
      ["req_backpack_data", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          var _data$props;
          BagModel.inst.props = (_data$props = data.props) != null ? _data$props : [];
          BagModel.inst.fertilizer_cd_end_time = data.fertilizer_cd_end_time;
          oops.message.dispatchEvent(NetEvt.req_backpack_data, data);
        }
      }]]);
      var s2c = new Map([]);
      var BagModel = exports('BagModel', /*#__PURE__*/function () {
        function BagModel() {
          // ── 背包状态 ──────────────────────────────────────────
          /** 非虚拟道具列表（金币走 login.gold，不在此数组） */
          this.props = [];
          /** 施肥冷却结束时间（服务器时间戳，秒） */
          this.fertilizer_cd_end_time = 0;
        }
        BagModel.registProto = function registProto(network) {
          network.addProtoFun(c2s, s2c);
        };
        var _proto = BagModel.prototype;
        // ── 网络请求 ──────────────────────────────────────────
        /** 向服务器拉取背包全量数据 */
        _proto.reqBagpackData = function reqBagpackData() {
          oops.net.sendData("req_backpack_data", null);
        }

        // ── 道具增减 ──────────────────────────────────────────
        ;

        _proto.ensureProps = function ensureProps() {
          if (this.props == null) {
            this.props = [];
          }
          return this.props;
        }

        /** 批量增加道具 */;
        _proto.addProps = function addProps(prop_list) {
          if (prop_list == null || prop_list.length === 0) {
            return;
          }
          for (var i = 0; i < prop_list.length; i++) {
            this.addProp(prop_list[i]);
          }
        }

        /**
         * 增加单个道具；已存在则累加 quantity，否则插入新条目。
         * 金币（virtual_item.gold）转交 login.addGold 处理。
         */;
        _proto.addProp = function addProp(prop) {
          if (prop.id == Constant.virtual_item.gold) {
            oops.login.addGold(prop.quantity);
            return;
          }
          var props = this.ensureProps();
          var find_prop = null;
          for (var i = 0; i < props.length; i++) {
            if (props[i].id == prop.id) {
              find_prop = props[i];
              break;
            }
          }
          if (find_prop == null) {
            props.push(prop);
          } else {
            find_prop.quantity += prop.quantity;
          }
        }

        /**
         * 扣除单个道具；数量归零时从列表移除。
         * 金币走 login.addGold（与 addProp 相同入口，由调用方传入正负 quantity）。
         */;
        _proto.decProp = function decProp(prop) {
          if (prop.id == Constant.virtual_item.gold) {
            oops.login.addGold(prop.quantity);
            return;
          }
          var props = this.ensureProps();
          var find_prop = null;
          var find_idx = -1;
          for (var i = 0; i < props.length; i++) {
            if (props[i].id == prop.id) {
              find_prop = props[i];
              find_idx = i;
              break;
            }
          }
          if (find_prop != null) {
            find_prop.quantity -= prop.quantity;
            if (find_prop.quantity < 0) {
              find_prop.quantity = 0;
              oops.log.logView("decProp quantity < 0 " + JSON.stringify(find_prop));
            }
            if (find_prop.quantity <= 0) {
              props.splice(find_idx, 1);
            }
          }
        }

        /** 查询指定道具数量，不存在返回 0 */;
        _proto.getPropNum = function getPropNum(id) {
          var props = this.props;
          if (props == null || props.length === 0) {
            return 0;
          }
          for (var i = 0; i < props.length; i++) {
            if (props[i].id == id) {
              return props[i].quantity;
            }
          }
          return 0;
        }

        /** 直接设置指定道具数量（仅更新已存在条目，不自动新增） */;
        _proto.setPropNum = function setPropNum(id, quantity) {
          var props = this.ensureProps();
          for (var i = 0; i < props.length; i++) {
            if (props[i].id == id) {
              props[i].quantity = quantity;
              break;
            }
          }
        }

        // ── 施肥 CD ───────────────────────────────────────────
        ;

        _proto.setFertilizerCDEndTime = function setFertilizerCDEndTime(end_time) {
          this.fertilizer_cd_end_time = end_time;
        };
        _proto.getFertilizerCDEndTime = function getFertilizerCDEndTime() {
          return this.fertilizer_cd_end_time;
        };
        _createClass(BagModel, null, [{
          key: "inst",
          get: function get() {
            if (this._inst == null) {
              this._inst = new BagModel();
            }
            return this._inst;
          }
        }]);
        return BagModel;
      }());
      BagModel._inst = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BreathingLightEffect.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, v3, tween, UIOpacity, Tween, Component;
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
      v3 = module.v3;
      tween = module.tween;
      UIOpacity = module.UIOpacity;
      Tween = module.Tween;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7;
      cclegacy._RF.push({}, "97cd1YqfFpNhaFyykJHW+kO", "BreathingLightEffect", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;

      /**
       * 呼吸灯动效：缩放 + 透明度循环，节点隐藏时自动停止。
       */
      var BreathingLightEffect = exports('BreathingLightEffect', (_dec = ccclass('BreathingLightEffect'), _dec2 = menu('ui/effect/BreathingLightEffect'), _dec3 = property({
        type: Node,
        tooltip: '动效目标节点，留空则使用挂载节点'
      }), _dec4 = property({
        tooltip: '相对初始缩放的最小倍率'
      }), _dec5 = property({
        tooltip: '相对初始缩放的最大倍率'
      }), _dec6 = property({
        tooltip: '半次呼吸时长（放大或缩小各一次）'
      }), _dec7 = property({
        tooltip: '是否叠加透明度呼吸'
      }), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(BreathingLightEffect, _Component);
        function BreathingLightEffect() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "target", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "minScale", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxScale", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "halfDuration", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "useOpacity", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "minOpacity", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "maxOpacity", _descriptor7, _assertThisInitialized(_this));
          _this._originScale = null;
          _this._uiOpacity = null;
          return _this;
        }
        var _proto = BreathingLightEffect.prototype;
        _proto.onLoad = function onLoad() {
          if (!this.target) {
            this.target = this.node;
          }
        };
        _proto.onEnable = function onEnable() {
          this.play();
        };
        _proto.onDisable = function onDisable() {
          this.stop();
        };
        _proto.onDestroy = function onDestroy() {
          this.stop();
        };
        _proto.play = function play() {
          var _this$target, _node$getComponent;
          var node = (_this$target = this.target) != null ? _this$target : this.node;
          if (!node || !node.isValid) {
            return;
          }
          this.stop();
          this._originScale = node.scale.clone();
          var min = v3(this._originScale.x * this.minScale, this._originScale.y * this.minScale, this._originScale.z);
          var max = v3(this._originScale.x * this.maxScale, this._originScale.y * this.maxScale, this._originScale.z);
          tween(node).to(this.halfDuration, {
            scale: max
          }, {
            easing: 'sineInOut'
          }).to(this.halfDuration, {
            scale: min
          }, {
            easing: 'sineInOut'
          }).union().repeatForever().start();
          if (!this.useOpacity) {
            return;
          }
          this._uiOpacity = (_node$getComponent = node.getComponent(UIOpacity)) != null ? _node$getComponent : node.addComponent(UIOpacity);
          this._uiOpacity.opacity = this.maxOpacity;
          tween(this._uiOpacity).to(this.halfDuration, {
            opacity: this.maxOpacity
          }, {
            easing: 'sineInOut'
          }).to(this.halfDuration, {
            opacity: this.minOpacity
          }, {
            easing: 'sineInOut'
          }).union().repeatForever().start();
        };
        _proto.stop = function stop() {
          var _this$target2;
          var node = (_this$target2 = this.target) != null ? _this$target2 : this.node;
          if (node && node.isValid) {
            Tween.stopAllByTarget(node);
            if (this._originScale) {
              node.setScale(this._originScale);
            }
          }
          if (this._uiOpacity && this._uiOpacity.isValid) {
            Tween.stopAllByTarget(this._uiOpacity);
            this._uiOpacity.opacity = this.maxOpacity;
          }
        };
        return BreathingLightEffect;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "target", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "minScale", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.92;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "maxScale", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1.08;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "halfDuration", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.8;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "useOpacity", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "minOpacity", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 130;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "maxOpacity", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 255;
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/BuildTimeConstants.ts", ['cc', './env'], function (exports) {
  var cclegacy, env;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      env = module;
    }],
    execute: function () {
      cclegacy._RF.push({}, "dd23cavbUlDRaYyqBJQZaf9", "BuildTimeConstants", undefined);
      var keys = Object.keys(env).sort();

      /* 游戏运行环境 */
      var BuildTimeConstants = exports('BuildTimeConstants', function BuildTimeConstants() {
        var padLeft = function padLeft(s, len, ch) {
          if (ch === void 0) {
            ch = ' ';
          }
          if (s.length >= len) return s;
          return ch.repeat(len - s.length) + s;
        };
        var keyNameMaxLen = keys.reduce(function (len, key) {
          return Math.max(len, key.length);
        }, 0);
        var enviroment = keys.map(function (key) {
          var value = env[key];
          var valueRep = typeof value === 'boolean' ? value ? 'true' : 'false' : String(value);
          return "\n" + padLeft(String(key), keyNameMaxLen, ' ') + " : " + valueRep;
        }).join('');
        console.log(enviroment);
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ButtonEffect.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './ButtonSimple.ts', './SoundNamePref.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, Enum, Tween, v3, tween, Sprite, oops, ButtonSimple, SoundNamePref;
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
      Enum = module.Enum;
      Tween = module.Tween;
      v3 = module.v3;
      tween = module.tween;
      Sprite = module.Sprite;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      ButtonSimple = module.default;
    }, function (module) {
      SoundNamePref = module.SoundNamePref;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "74004+9xydIIY3C1/O6KFjt", "ButtonEffect", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;
      var ButtonSoundType = /*#__PURE__*/function (ButtonSoundType) {
        ButtonSoundType[ButtonSoundType["NORMAL"] = 0] = "NORMAL";
        ButtonSoundType[ButtonSoundType["CANCLE"] = 1] = "CANCLE";
        ButtonSoundType[ButtonSoundType["TAB"] = 2] = "TAB";
        return ButtonSoundType;
      }(ButtonSoundType || {});
      Enum(ButtonSoundType);
      var get_audio_name_by_type = function get_audio_name_by_type(t) {
        if (t == ButtonSoundType.NORMAL) {
          return SoundNamePref.btn_click;
        } else if (t == ButtonSoundType.CANCLE) {
          return SoundNamePref.btn_cancel;
        } else if (t == ButtonSoundType.TAB) {
          return SoundNamePref.tab_switch;
        }
        return SoundNamePref.btn_click;
      };

      /** 与 Animator/anim/button_scale_*.anim 一致：按下 0.95，时长 0.08 */
      var PRESS_SCALE = 0.95;
      var SCALE_DURATION = 0.08;
      var ButtonEffect = exports('default', (_dec = ccclass("ButtonEffect"), _dec2 = menu('ui/button/ButtonEffect'), _dec3 = property({
        tooltip: "是否开启"
      }), _dec4 = property({
        type: ButtonSoundType,
        visible: true
      }), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_ButtonSimple) {
        _inheritsLoose(ButtonEffect, _ButtonSimple);
        function ButtonEffect() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ButtonSimple.call.apply(_ButtonSimple, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "disabledEffect", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "soundType", _descriptor2, _assertThisInitialized(_this));
          _this._originScale = null;
          return _this;
        }
        var _proto = ButtonEffect.prototype;
        _proto.onLoad = function onLoad() {
          _ButtonSimple.prototype.onLoad.call(this);
          this._originScale = this.node.scale.clone();
        };
        _proto.onDisable = function onDisable() {
          if (this.node && this.node.isValid) {
            Tween.stopAllByTarget(this.node);
            if (this._originScale) {
              this.node.setScale(this._originScale);
            }
          }
        };
        _proto.onDestroy = function onDestroy() {
          if (this.node && this.node.isValid) {
            Tween.stopAllByTarget(this.node);
          }
          _ButtonSimple.prototype.onDestroy.call(this);
        }

        /** 按钮禁用效果 */;
        _proto.playPressScale = function playPressScale(pressed) {
          if (!this.node || !this.node.isValid || !this._originScale) {
            return;
          }
          Tween.stopAllByTarget(this.node);
          var target = pressed ? v3(this._originScale.x * PRESS_SCALE, this._originScale.y * PRESS_SCALE, this._originScale.z) : this._originScale.clone();
          tween(this.node).to(SCALE_DURATION, {
            scale: target
          }).start();
        };
        _proto.onTouchStart = function onTouchStart(event) {
          if (!this.disabledEffect) {
            this.playPressScale(true);
          }
        };
        _proto.onTouchEnd = function onTouchEnd(event) {
          if (!this.disabledEffect) {
            this.playPressScale(false);
          }
          _ButtonSimple.prototype.onTouchEnd.call(this, event);
        };
        _proto.OnButtonClick = function OnButtonClick(event) {
          oops.audio.playEffect(get_audio_name_by_type(this.soundType), "Loading");
        };
        _createClass(ButtonEffect, [{
          key: "grayscale",
          get: function get() {
            return this.node.getComponent(Sprite).grayscale;
          },
          set: function set(value) {
            if (this.node.getComponent(Sprite)) {
              this.node.getComponent(Sprite).grayscale = value;
            }
          }
        }]);
        return ButtonEffect;
      }(ButtonSimple), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "disabledEffect", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "soundType", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return ButtonSoundType.NORMAL;
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ButtonSimple.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Button, game, Component;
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
      Button = module.Button;
      game = module.game;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "d257efksaRJAKcIh+pOh/yr", "ButtonSimple", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;
      var ButtonSimple = exports('default', (_dec = ccclass("ButtonSimple"), _dec2 = menu('ui/button/ButtonSimple'), _dec3 = property({
        tooltip: "是否只能触发一次"
      }), _dec4 = property({
        tooltip: "每次触发间隔"
      }), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ButtonSimple, _Component);
        function ButtonSimple() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "once", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "interval", _descriptor2, _assertThisInitialized(_this));
          _this.touchCount = 0;
          _this.touchEndTime = 0;
          return _this;
        }
        var _proto = ButtonSimple.prototype;
        _proto.onLoad = function onLoad() {
          this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
          this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
          this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
          this.node.on(Button.EventType.CLICK, this.OnButtonClick, this);
        }

        /** 触摸开始 */;
        _proto.onTouchStart = function onTouchStart(event) {}

        /** 触摸结束 */;
        _proto.onTouchEnd = function onTouchEnd(event) {
          if (this.once) {
            if (this.touchCount > 0) {
              event.propagationStopped = true;
              return;
            }
            this.touchCount++;
          }

          // 防连点500毫秒出发一次事件
          if (this.touchEndTime && game.totalTime - this.touchEndTime < this.interval) {
            event.propagationStopped = true;
          } else {
            this.touchEndTime = game.totalTime;
          }
        };
        _proto.OnButtonClick = function OnButtonClick(event) {};
        _proto.onDestroy = function onDestroy() {
          if (this.node && this.node.isValid) {
            this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
            this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
            this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
            this.node.off(Button.EventType.CLICK, this.OnButtonClick, this);
          }
        };
        return ButtonSimple;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "once", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "interval", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 500;
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ButtonSound.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Enum, Button, Component, oops;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Enum = module.Enum;
      Button = module.Button;
      Component = module.Component;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "fde401KBb1LpIp2yokOIcPZ", "ButtonSound", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;
      var ButtonSoundType = /*#__PURE__*/function (ButtonSoundType) {
        ButtonSoundType[ButtonSoundType["NORMAL"] = 0] = "NORMAL";
        ButtonSoundType[ButtonSoundType["CANCLE"] = 1] = "CANCLE";
        ButtonSoundType[ButtonSoundType["TAB"] = 2] = "TAB";
        return ButtonSoundType;
      }(ButtonSoundType || {});
      Enum(ButtonSoundType);
      var get_audio_name_by_type = function get_audio_name_by_type(t) {
        if (t == ButtonSoundType.NORMAL) {
          return "btn_click";
        } else if (t == ButtonSoundType.CANCLE) {
          return "btn_cancel";
        } else if (t == ButtonSoundType.TAB) {
          return "tab_switch";
        }
        return "btn_click";
      };
      var ButtonSound = exports('default', (_dec = ccclass("ButtonSound"), _dec2 = menu('ui/button/ButtonSound'), _dec3 = property({
        type: ButtonSoundType,
        visible: true
      }), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ButtonSound, _Component);
        function ButtonSound() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "soundType", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = ButtonSound.prototype;
        _proto.onLoad = function onLoad() {
          // this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
          // this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
          // this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
          this.node.on(Button.EventType.CLICK, this.OnButtonClick, this);
        };
        _proto.OnButtonClick = function OnButtonClick() {
          oops.audio.playEffect("audios/" + get_audio_name_by_type(this.soundType), "Loading");
        }

        // /** 触摸开始 */
        // protected onTouchStart(event: EventTouch) { 

        // }

        // /** 触摸结束 */
        // protected onTouchEnd(event: EventTouch) {

        // }
        ;

        _proto.onDestroy = function onDestroy() {
          // this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
          // this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
          // this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
          this.node.off(Button.EventType.CLICK, this.OnButtonClick, this);
        };
        return ButtonSound;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "soundType", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return ButtonSoundType.NORMAL;
        }
      }), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ButtonTouchLong.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ButtonEffect.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, EventHandler, ButtonEffect;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      EventHandler = module.EventHandler;
    }, function (module) {
      ButtonEffect = module.default;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "89e056FqwNGZY0Tj/yIXIfq", "ButtonTouchLong", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;
      var ButtonTouchLong = exports('ButtonTouchLong', (_dec = ccclass("ButtonTouchLong"), _dec2 = menu('ui/button/ButtonTouchLong'), _dec3 = property({
        tooltip: "长按时间（秒）"
      }), _dec4 = property({
        type: [EventHandler],
        tooltip: "长按时间（秒）"
      }), _dec5 = property({
        tooltip: "是否一直触发长按事件"
      }), _dec6 = property({
        tooltip: "短按事件"
      }), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_ButtonEffect) {
        _inheritsLoose(ButtonTouchLong, _ButtonEffect);
        function ButtonTouchLong() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ButtonEffect.call.apply(_ButtonEffect, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "time", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "clickEvents", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "isAlways", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "clickEvent", _descriptor4, _assertThisInitialized(_this));
          _this._passTime = 0;
          _this._isTouchLong = true;
          _this._event = null;
          return _this;
        }
        var _proto = ButtonTouchLong.prototype;
        _proto.onLoad = function onLoad() {
          this._isTouchLong = false;
          _ButtonEffect.prototype.onLoad.call(this);
        }

        /** 触摸开始 */;
        _proto.onTouchStart = function onTouchStart(event) {
          this._event = event;
          this._passTime = 0;
          _ButtonEffect.prototype.onTouchStart.call(this, event);
        }

        /** 触摸结束 */;
        _proto.onTouchEnd = function onTouchEnd(event) {
          if (this._passTime > this.time) {
            event.propagationStopped = true;
          } else {
            this.clickEvent.emit(null);
          }
          this._event = null;
          this._passTime = 0;
          this._isTouchLong = false;
          _ButtonEffect.prototype.onTouchEnd.call(this, event);
        };
        _proto.removeTouchLong = function removeTouchLong() {
          this._event = null;
          this._isTouchLong = false;
        }

        /** 引擎更新事件 */;
        _proto.update = function update(dt) {
          if (this._event && !this._isTouchLong) {
            this._passTime += dt;
            if (this._passTime >= this.time) {
              if (!this.isAlways) this._isTouchLong = true;
              this.clickEvents.forEach(function (event) {
                event.emit([event.customEventData]);
              });
              if (!this.isAlways) this.removeTouchLong();
            }
          }
        };
        return ButtonTouchLong;
      }(ButtonEffect), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "time", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "clickEvents", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "isAlways", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "clickEvent", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new EventHandler();
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/call_navive.mjs", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "27c333v47JE05jpYdSZNVJk", "call_navive", undefined);
      var navite_bridge = exports('navite_bridge', function () {
        var t = {};
        t.getAndroidId = function () {
          return JSCallBackInterface.getAndroidId();
        };
        // t.isInApk = function () {
        //     //if(defined(JSCallBackInterface)) {
        //     if (typeof JSCallBackInterface === 'undefined') {
        //         console.log("isInApk false")
        //         return false
        //     } else {
        //         console.log("isInApk true")
        //         return true
        //     }
        // }
        t.isInApk = function () {
          //if(defined(JSCallBackInterface)) {
          if (typeof G_JavaObject4H5 === 'undefined') {
            console.log("isInApk false");
            return false;
          } else {
            console.log("isInApk true");
            return true;
          }
        };
        t.saveToAlbum = function (data, imgName) {
          JSCallBackInterface.saveToAlbum(data, imgName);
        };

        // t.openUrl = function (url) {
        //     JSCallBackInterface.openUrl(url)
        // }
        t.fbq = function (name, event_name, params) {
          if (typeof fbq === 'undefined') {
            return;
          }
          fbq(name, event_name, params);
        };
        // t.copyTextToClipboard = function (txt) {
        //     JSCallBackInterface.copyTextToClipboard(txt)
        // }
        // t.getTextFromClipboard = function () {
        //     return JSCallBackInterface.getTextFromClipboard()
        // }

        t.openUrl = function (url) {
          var _G_JavaObject4H;
          (_G_JavaObject4H = G_JavaObject4H5) == null || _G_JavaObject4H.openUrl(url);
        };
        t.copyTextToClipboard = function (txt) {
          var _G_JavaObject4H2;
          (_G_JavaObject4H2 = G_JavaObject4H5) == null || _G_JavaObject4H2.copyText2Clipboard(txt);
        };
        t.getTextFromClipboard = function () {
          var _G_JavaObject4H5$read, _G_JavaObject4H3;
          return (_G_JavaObject4H5$read = (_G_JavaObject4H3 = G_JavaObject4H5) == null ? void 0 : _G_JavaObject4H3.readTextFromClipboard()) != null ? _G_JavaObject4H5$read : "";
        };
        t.navigateToPage = function (eventType) {
          var _G_JavaObject4H4;
          (_G_JavaObject4H4 = G_JavaObject4H5) == null || _G_JavaObject4H4.navigateToPage(eventType);
        };
        return t;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CameraUtil.ts", ['cc'], function (exports) {
  var cclegacy, Vec3, view;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      Vec3 = module.Vec3;
      view = module.view;
    }],
    execute: function () {
      cclegacy._RF.push({}, "95c77QQpp1EjKj8UBFCCdKu", "CameraUtil", undefined);

      /** 摄像机工具 */
      var CameraUtil = exports('CameraUtil', /*#__PURE__*/function () {
        function CameraUtil() {}
        /**
         * 当前世界坐标是否在摄像机显示范围内
         * @param camera    摄像机
         * @param worldPos  坐标
         */
        CameraUtil.isInView = function isInView(camera, worldPos) {
          var cameraPos = camera.node.getWorldPosition();
          var viewPos = camera.worldToScreen(worldPos);
          var dir = Vec3.normalize(new Vec3(), worldPos.subtract(cameraPos));
          var forward = camera.node.forward;
          var dot = Vec3.dot(forward, dir);
          var viewportRect = view.getViewportRect();

          // 判断物体是否在相机前面
          if (dot > 0
          // 判断物体是否在视窗内
          && viewPos.x <= viewportRect.width && viewPos.x >= 0 && viewPos.y <= viewportRect.height && viewPos.y >= 0) return true;else return false;
        };
        return CameraUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CaptureScreenComp.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './NativeHelper.ts', './CommonHelper.ts', './Oops.ts', './UIMgr.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Camera, Node, math, RenderTexture, UITransform, screen, view, sys, Component, NativeHelper, CommonHelper, oops, UIMgr;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Camera = module.Camera;
      Node = module.Node;
      math = module.math;
      RenderTexture = module.RenderTexture;
      UITransform = module.UITransform;
      screen = module.screen;
      view = module.view;
      sys = module.sys;
      Component = module.Component;
    }, function (module) {
      NativeHelper = module.NativeHelper;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      UIMgr = module.UIMgr;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "019a9ZJSPBClrZP+Rd7xYlR", "CaptureScreenComp", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      //(windowSize * devicePixelRatio) -> canvasSize -> scale -> visibleSize -> visibleSizePixel
      //截图组件
      var CaptureScreenComp = exports('CaptureScreenComp', (_dec = ccclass('CaptureScreenComp'), _dec2 = property(Camera), _dec3 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(CaptureScreenComp, _Component);
        function CaptureScreenComp() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "camera", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "targetNode", _descriptor2, _assertThisInitialized(_this));
          _this._renderTex = null;
          _this.width = void 0;
          _this.height = void 0;
          return _this;
        }
        var _proto = CaptureScreenComp.prototype;
        _proto.start = function start() {
          if (this.camera == null) {
            this.camera = this.node.addComponent(Camera);
            this.camera.orthoHeight = 960;
            this.camera.clearColor = new math.Color(0, 0, 0, 255);
            this.camera.projection = Camera.ProjectionType.ORTHO;
            this.camera.clearFlags = Camera.ClearFlag.SOLID_COLOR;
          }
          var renderTex = this._renderTex = new RenderTexture();
          var trans = this.node.getComponent(UITransform);
          //renderTex.resize(trans.width, trans.height)
          //都是全屏
          var winSize = screen.windowSize;
          this.width = winSize.width;
          this.height = winSize.height;
          renderTex.reset({
            width: this.width,
            height: this.height
          });
          this.camera.targetTexture = renderTex;
          this.camera.orthoHeight = UIMgr.inst.getOrthoHeight();
        };
        _proto.screenShot = function screenShot(node, texture) {
          var canvas = this.getCanvas(node, texture);
          var a = document.createElement("a");
          //a.download = String(Date.now()) + ".png";
          //a.href = canvas.toDataURL("image/png");
          if (NativeHelper.isApk()) {
            oops.log.logView("screenShot is in apk!");
            var data = canvas.toDataURL("image/jpg");
            var name = String(Date.now()) + ".jpg";
            var strings = data.split(',');
            //去掉 data:image/*;base64,
            NativeHelper.saveToAlbum(strings[1], name);
            CommonHelper.toast(oops.language.getLangByID("save_pic_success"));
            return;
          }
          a.download = String(Date.now()) + ".jpg";
          a.href = canvas.toDataURL("image/jpg");
          a.click();
          CommonHelper.toast(oops.language.getLangByID("save_pic_success"));
        }
        /**
        * 将相机图像渲染到canvas上
        * @param node 
        * @returns 
        */;
        _proto.getCanvas = function getCanvas(node, texture) {
          var show = node.active;
          node.active = true;
          var canvas = null;
          var width = this.width;
          var height = this.height;
          var x = 0;
          var y = 0;
          oops.log.logView("screnn info width:" + width + ", height:" + height + ", texW:" + texture.width + ", texH:" + texture.height);
          var visibleSize = view.getVisibleSize();
          oops.log.logView("visibleSize w:" + visibleSize.width + ", h:" + visibleSize.height);
          oops.log.logView("viewRect: " + view.getViewportRect().size.width + ", " + view.getViewportRect().size.height);
          oops.log.logView("orthoHeight: " + this.camera.orthoHeight);
          //指定了目标区域， 则只保存目标区域的像素
          //canvasSize = windowSize
          if (this.targetNode != null) {
            var trans = this.targetNode.getComponent(UITransform);
            // var worldPos = trans.convertToWorldSpaceAR(new Vec3(0, 0, 0))
            // var screenPoint = this.camera.worldToScreen(worldPos)
            // oops.log.logView(`worldPos:${worldPos.x},${worldPos.y},${worldPos.z}, screenPos:${screenPoint.x}, ${screenPoint.y}, ${screenPoint.z}`)
            //width = Math.floor(trans.width * view.getScaleX())
            //height = Math.floor(trans.height * view.getScaleY())
            //x = Math.floor(this.targetNode.position.x * view.getScaleX())
            //y = Math.floor(this.targetNode.position.y * view.getScaleY())
            //let dip = screen.devicePixelRatio
            var dip = 1;
            //designWith * scale = canvasSize
            //canvaseSize / dpi = widonwSize
            var withInPixel = Math.ceil(trans.width * view.getScaleX() / dip);
            var heighInPixel = Math.ceil(trans.height * view.getScaleY() / dip);
            width = withInPixel;
            height = heighInPixel;
            x = Math.ceil(this.targetNode.position.x * view.getScaleX() / dip + (this.width - withInPixel) / 2);
            y = Math.ceil(this.targetNode.position.y * view.getScaleX() / dip + (this.height - heighInPixel) / 2);
            //oops.log.logView(`物理 w:${withInPixel}, h:${heighInPixel}, x:${x}, y:${y}`)
          }

          if (canvas == null) {
            //创建canvas
            canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
          } else {
            //清理画布上指定矩形区域内的像素
            canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
          }
          //返回值 ctx 一个 CanvasRenderingContext2D 对象，使用它可以绘制到 Canvas 元素中。
          var ctx = canvas.getContext('2d');
          //readPixels 方法 从 render texture 读取像素数据
          oops.log.logView("getCanvas " + x + "," + y + "," + width + "," + height + ", getScaleX:" + view.getScaleX() + ", getScaleY:" + view.getScaleY() + ", getDevicePixelRatio:" + screen.devicePixelRatio);
          var data = texture.readPixels(x, y, width, height);
          //let data = texture.readPixels()
          //把从摄像机读取的像素 渲染到canvas画布上去
          var rowBytes = width * 4;
          for (var row = 0; row < height; row++) {
            var srow = row;
            var imageData = ctx.createImageData(width, 1); //创建新的空白 ImageData 对象
            var start = srow * width * 4;
            for (var i = 0; i < rowBytes; i++) {
              imageData.data[i] = data[start + i];
            }
            ctx.putImageData(imageData, 0, height - row - 1); //将图像数据拷贝回画布上
          }

          node.active = show;
          return canvas;
        };
        _proto.captureScreenData = function captureScreenData() {
          if (sys.isBrowser) {
            var canvas = this.getCanvas(this.node, this._renderTex);
            return canvas;
          }
        }
        /**
            * @description 截图
            * @param screenshotNode 截图节点
            * @returns 存放截图的本地路径
            * 注意1.全屏截图需要添加自适应组件
            *  2.带透明的需要存储png格式（会出现亮斑）
            *  3需要占用内存少，不被透明度营销就存储为.jpg格式
        */;
        _proto.captureScreen = function captureScreen() {
          if (sys.isBrowser) {
            this.screenShot(this.node, this._renderTex);
            return;
          }
          // return new Promise((resolve, reject) => {
          //     const renderTexture = _self._renderTex
          //     if (sys.isNative) {   //CC_JBS标志是原生平台
          //         const imgData = renderTexture.readPixels()
          //         const shareImgRootPath = `${native.fileUtils.getWritablePath()}ShareImg/`
          //         const imgFilePath = shareImgRootPath + "_shareImg.jpg"
          //         oops.log.logView(`imgFilePath:`, imgFilePath)
          //         //@ts-ignore
          //         const success = native.saveImageData(imgData, renderTexture.width, renderTexture.height, imgFilePath)
          //         //文件写成功之后，返回图片存储的路径
          //         if (success) {
          //             resolve(imgFilePath)
          //         }
          //         else {
          //             oops.log.logView(`save imgData failed! path:`, imgFilePath);
          //             reject(null)
          //         }
          //     }
          //     else {

          //     }
          // })
        };

        return CaptureScreenComp;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "camera", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "targetNode", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Collection.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _inheritsLoose, _createClass, _wrapNativeSuper, cclegacy;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createClass = module.createClass;
      _wrapNativeSuper = module.wrapNativeSuper;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "1dcf5AtQQVK3KQ/2jHHD5gi", "Collection", undefined);
      /** 支持Map与Array功能的集合对象 */
      var Collection = exports('Collection', /*#__PURE__*/function (_Map) {
        _inheritsLoose(Collection, _Map);
        function Collection() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Map.call.apply(_Map, [this].concat(args)) || this;
          _this._array = [];
          return _this;
        }
        var _proto = Collection.prototype;
        /**
         * 设置值
         * @param key       关键字
         * @param value     数据值
         */
        _proto.set = function set(key, value) {
          if (this.has(key)) {
            var old = this.get(key);
            var index = this._array.indexOf(old);
            this._array[index] = value;
          } else {
            this._array.push(value);
          }
          return _Map.prototype.set.call(this, key, value);
        }

        /**
         * 删除值
         * @param key       关键字
         */;
        _proto["delete"] = function _delete(key) {
          var value = this.get(key);
          if (value) {
            var index = this._array.indexOf(value);
            if (index > -1) this._array.splice(index, 1);
            return _Map.prototype["delete"].call(this, key);
          }
          return false;
        };
        _proto.clear = function clear() {
          this._array.splice(0, this._array.length);
          _Map.prototype.clear.call(this);
        };
        _createClass(Collection, [{
          key: "array",
          get: /** 获取数组对象 */
          function get() {
            return this._array;
          }
        }]);
        return Collection;
      }( /*#__PURE__*/_wrapNativeSuper(Map)));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CommonHelper.ts", ['cc', './Variable.ts', './Oops.ts', './NativeHelper.ts', './UIDef.ts'], function (exports) {
  var cclegacy, sys, Variable, oops, NativeHelper, UIDef;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      sys = module.sys;
    }, function (module) {
      Variable = module.Variable;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      NativeHelper = module.NativeHelper;
    }, function (module) {
      UIDef = module.UIDef;
    }],
    execute: function () {
      cclegacy._RF.push({}, "4be868+C11KDb8dZJFpdeSt", "CommonHelper", undefined);
      var CommonHelper = exports('CommonHelper', /*#__PURE__*/function () {
        function CommonHelper() {}
        CommonHelper.getUIElemBinder = function getUIElemBinder(go) {
          var uiElemBinder = go.getComponent(Variable);
          if (uiElemBinder != null) {
            uiElemBinder.initComponents();
            return uiElemBinder;
          }
        };
        CommonHelper.showRechargeView = function showRechargeView(content, callback, btnName, isShowClose, title) {
          var param = {
            title: title,
            content: content,
            leftWord: btnName,
            needClose: isShowClose,
            leftFunc: callback
          };
          oops.ui.showUI(UIDef.RechargePanel, param);
        };
        CommonHelper.showMessageBoxBtn1 = function showMessageBoxBtn1(content, callback, btnName, isShowClose, title) {
          var param = {
            title: title,
            content: content,
            leftWord: btnName,
            needClose: isShowClose,
            leftFunc: callback
          };
          oops.ui.showUI(UIDef.Prompt, param);
        };
        CommonHelper.showMessageBoxBtn2 = function showMessageBoxBtn2(content, callback1, btnName1, callback2, btnName2, isShowClose, title, needDontShowAgain) {
          var param = {
            title: title,
            content: content,
            leftWord: btnName1,
            rightWord: btnName2,
            needClose: isShowClose,
            leftFunc: callback1,
            rightFunc: callback2,
            needDontShowAgain: needDontShowAgain
          };
          oops.ui.showUI(UIDef.Prompt, param);
        };
        CommonHelper.toast = function toast(content, useI18n, duration) {
          if (useI18n === void 0) {
            useI18n = false;
          }
          if (duration === void 0) {
            duration = 2;
          }
          var param = {
            content: content,
            useI18n: useI18n,
            duration: duration
          };
          oops.ui.showUI(UIDef.Toast, param);
        };
        CommonHelper.hideToast = function hideToast() {
          oops.ui.hideUI(UIDef.Toast);
        };
        CommonHelper.showWaiting = function showWaiting(content, useI18n, duration) {
          if (content === void 0) {
            content = "";
          }
          if (useI18n === void 0) {
            useI18n = false;
          }
          if (duration === void 0) {
            duration = 0;
          }
          var param = {
            content: content,
            useI18n: useI18n,
            duration: duration
          };
          oops.ui.showUI(UIDef.Waiting, param);
        };
        CommonHelper.hideWaiting = function hideWaiting() {
          oops.ui.hideUI(UIDef.Waiting);
        }

        /**
         * 显示 Waiting 并打开 UI；prefab 实例化完成（loadPrefabFinishDeal）后关圈。
         * load 失败时同样关圈，避免转圈一直显示。
         * @param onReady 面板就绪回调（可选），在关圈之后触发
         */;
        CommonHelper.showUIWithWaiting = function showUIWithWaiting(def, args, onReady) {
          CommonHelper.showWaiting();
          oops.ui.showUI(def, args != null ? args : null, function (panel) {
            CommonHelper.hideWaiting();
            onReady == null || onReady(panel);
          }, function () {
            CommonHelper.hideWaiting();
          });
        };
        CommonHelper.showMaintenanceNotice = function showMaintenanceNotice(data) {
          oops.ui.showUI(UIDef.Notice, data);
        };
        CommonHelper.showReward = function showReward(gold, callback) {
          if (gold === void 0) {
            gold = 0;
          }
          if (callback === void 0) {
            callback = null;
          }
          var data = {};
          if (gold > 0) data["gold"] = gold;
          // if (shell > 0)
          //     data["shell"] = shell
          // if (gem > 0)
          //     data["gem"] = gem
          if (callback) data["callback"] = callback;
          oops.ui.showUI(UIDef.Reward, data);
        };
        CommonHelper.showRewards = function showRewards(props) {
          oops.ui.showUI(UIDef.Reward, {
            "props": props
          });
        };
        CommonHelper.getCurrentTimestamp = function getCurrentTimestamp() {
          return Math.floor(Date.now() / 1000);
        };
        CommonHelper.copyToClipboard = function copyToClipboard(text) {
          // oops.log.logView(sys.platform)
          switch (sys.platform) {
            case sys.Platform.EDITOR_PAGE:
              // @ts-ignore
              Editor.Clipboard.write("text", text);
              CommonHelper.toast("copy_success", true);
              break;
            case sys.Platform.DESKTOP_BROWSER:
            case sys.Platform.MOBILE_BROWSER:
              // navigator.clipboard.writeText(text).then(() => {
              //     CommonHelper.toast("copy_success", true)
              // })
              CommonHelper.copyToClipboradInBrowser(text);
              break;
            case sys.Platform.ANDROID:
              break;
            case sys.Platform.IOS:
              break;
          }
        }
        //设置剪切板
        ;

        CommonHelper.copyToClipboradInBrowser = function copyToClipboradInBrowser(text) {
          if (NativeHelper.isApk()) {
            NativeHelper.copyTextToClipboard(text);
            CommonHelper.toast("copy_success", true);
            return;
          }
          if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(function () {
              CommonHelper.toast("copy_success", true);
            })["catch"](function () {});
          } else {
            // 创建text area
            var textArea = document.createElement("textarea");
            textArea.value = text;
            // 使text area不在viewport，同时设置不可见
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            new Promise(function (resolve, reject) {
              // 执行复制命令并移除文本框
              document.execCommand("copy") ? resolve(true) : reject(new Error("出错了"));
              textArea.remove();
            }).then(function () {
              CommonHelper.toast("copy_success", true);
            }, function () {});
          }
        };
        CommonHelper.openUrl = function openUrl(url) {
          if (NativeHelper.isApk()) {
            NativeHelper.openUrl(url);
          } else sys.openURL(url);
        };
        CommonHelper.fbTrack = function fbTrack(event_name, params) {
          try {
            NativeHelper.fbq(event_name, params);
          } catch (e) {
            // Web 预览或未注入 Facebook Pixel 时跳过埋点
          }
        };
        return CommonHelper;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CommonParameter.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "72a91mfG1ZLqa0q1FaMwEF3", "CommonParameter", undefined);
      var Parameter = function Parameter() {
        // 键名
        this.key = void 0;
        // 描述
        this.des = void 0;
        // 值
        this.value = void 0;
      };
      var CommonParameter = exports('CommonParameter', function CommonParameter(config) {
        var _this = this;
        this.config = [];
        config.forEach(function (item) {
          var value = new Parameter();
          value.key = item.key;
          value.des = item.des;
          value.value = item.value;
          _this.config.push(value);
        });
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Config.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './LevelConfig.ts', './GuideConfig.ts', './LandTypeConfig.ts', './OpenLandConfig.ts', './SeedConfig.ts', './FarmTaskOnceConfig.ts', './FarmPropConfig.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, LevelConfig, GuideConfig, LandTypeConfig, OpenLandConfig, SeedConfig, FarmTaskOnceConfig, FarmPropConfig;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      LevelConfig = module.LevelConfig;
    }, function (module) {
      GuideConfig = module.GuideConfig;
    }, function (module) {
      LandTypeConfig = module.LandTypeConfig;
    }, function (module) {
      OpenLandConfig = module.OpenLandConfig;
    }, function (module) {
      SeedConfig = module.SeedConfig;
    }, function (module) {
      FarmTaskOnceConfig = module.FarmTaskOnceConfig;
    }, function (module) {
      FarmPropConfig = module.FarmPropConfig;
    }],
    execute: function () {
      cclegacy._RF.push({}, "ec13e+Ijw1O66Ox+TS9ASXR", "Config", undefined);
      var land_type_cfg_map;
      var land_open_cfg_map;
      var guide_map;
      var level_cfg_map;
      var seed_cfg_map;
      var config_map = new Map([
      //农场新手引导配置
      ["guide_config", function (json, _self) {
        var config = new GuideConfig(json);
        guide_map = new Map();
        for (var _iterator = _createForOfIteratorHelperLoose(config.config), _step; !(_step = _iterator()).done;) {
          var item = _step.value;
          guide_map.set(item.id, item);
        }
      }],
      //农场开垦土地配置
      ["farm_reclamation_config", function (json, _self) {
        var conf = new OpenLandConfig(json);
        _self["farm_reclamation_config"] = conf;
        land_open_cfg_map = new Map();
        for (var _iterator2 = _createForOfIteratorHelperLoose(conf.config), _step2; !(_step2 = _iterator2()).done;) {
          var item = _step2.value;
          land_open_cfg_map.set(item.id, item);
        }
      }],
      //农场升级土地配置
      ["farm_land_config", function (json, _self) {
        var conf = new LandTypeConfig(json);
        _self["farm_land_config"] = conf;
        land_type_cfg_map = new Map();
        for (var _iterator3 = _createForOfIteratorHelperLoose(conf.config), _step3; !(_step3 = _iterator3()).done;) {
          var item = _step3.value;
          land_type_cfg_map.set(item.id, item);
        }
      }],
      //农场等级配置
      ["farm_level_config", function (json, _self) {
        var conf = new LevelConfig(json);
        _self["farm_level_config"] = conf;
        level_cfg_map = new Map();
        for (var _iterator4 = _createForOfIteratorHelperLoose(conf.config), _step4; !(_step4 = _iterator4()).done;) {
          var item = _step4.value;
          level_cfg_map.set(item.id, item);
        }
      }],
      //农场任务配置
      ["farm_task_once_config", function (json, _self) {
        _self["farm_task_once_config"] = new FarmTaskOnceConfig(json);
      }],
      //种子配置
      ["farm_seed_config", function (json, _self) {
        var conf = new SeedConfig(json);
        _self["seed_config"] = conf;
        seed_cfg_map = new Map();
        for (var _iterator5 = _createForOfIteratorHelperLoose(conf.config), _step5; !(_step5 = _iterator5()).done;) {
          var item = _step5.value;
          seed_cfg_map.set(item.id, item);
        }
      }],
      //农场道具配置
      ["farm_prop_config", function (json, _self) {
        _self["farm_prop_config"] = new FarmPropConfig(json);
      }]]);

      /** 游戏配置静态访问类 */
      var Config = exports('Config', /*#__PURE__*/function () {
        function Config() {
          /** 环境常量 */
          this.btc = void 0;
          /** 游戏配置数据，版本号、支持语种等数据 */
          this.game = void 0;
          /** 浏览器查询参数 */
          this.query = void 0;
          //农场等级配置
          this.farm_level_config = void 0;
          //农场任务配置
          this.farm_task_once_config = void 0;
          //农场开垦土地配置
          this.farm_reclamation_config = void 0;
          //农场升级土地配置
          this.farm_land_config = void 0;
          //农场道具配置
          this.farm_prop_config = void 0;
          //种子配置
          this.seed_config = void 0;
        }
        var _proto = Config.prototype;
        //初始化配置
        _proto.init = function init(name, json) {
          if (config_map.has(name)) {
            if (this[name] == null) {
              config_map.get(name)(json, this);
            }
          }
        }
        //获取农场新手引导配置
        ;

        _proto.getGuideConfig = function getGuideConfig(id) {
          return guide_map.get(id);
        }
        //获取农场开垦土地配置
        ;

        _proto.getLandOpenCfg = function getLandOpenCfg(id) {
          return land_open_cfg_map.get(id);
        }
        //获取农场升级土地配置
        ;

        _proto.getLandTypeCfg = function getLandTypeCfg(id) {
          return land_type_cfg_map.get(id);
        }
        //获取农场等级配置
        ;

        _proto.getLevelCfg = function getLevelCfg(id) {
          return level_cfg_map.get(id);
        }
        //获取农场任务配置
        ;

        _proto.getFarmTaskOnceConfig = function getFarmTaskOnceConfig() {
          return this.farm_task_once_config.config;
        }
        //获取种子配置
        ;

        _proto.getSeedCfg = function getSeedCfg(id) {
          return seed_cfg_map.get(id);
        }
        //获取农场道具配置
        ;

        _proto.getFarmPropConfig = function getFarmPropConfig() {
          return this.farm_prop_config.config;
        };
        return Config;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Constant.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "e0fadBH09JPqISmmLuUSJ87", "Constant", undefined);
      var kick_user_reason = /*#__PURE__*/function (kick_user_reason) {
        kick_user_reason[kick_user_reason["load_data_failed"] = 1] = "load_data_failed";
        kick_user_reason[kick_user_reason["login_other_place"] = 2] = "login_other_place";
        kick_user_reason[kick_user_reason["inactive"] = 3] = "inactive";
        kick_user_reason[kick_user_reason["server_being_close"] = 4] = "server_being_close";
        kick_user_reason[kick_user_reason["banned_account"] = 5] = "banned_account";
        kick_user_reason[kick_user_reason["unknown_error"] = 6] = "unknown_error";
        kick_user_reason[kick_user_reason["gm_maintain"] = 7] = "gm_maintain";
        kick_user_reason[kick_user_reason["request_too_fast"] = 8] = "request_too_fast";
        kick_user_reason[kick_user_reason["kick_silent"] = 9] = "kick_silent";
        kick_user_reason[kick_user_reason["not_health_time"] = 10] = "not_health_time";
        kick_user_reason[kick_user_reason["servers_optimize"] = 11] = "servers_optimize";
        kick_user_reason[kick_user_reason["reg_nums_limit"] = 12] = "reg_nums_limit";
        kick_user_reason[kick_user_reason["password_err"] = 13] = "password_err";
        return kick_user_reason;
      }(kick_user_reason || {}); //密码错误
      var account_type = /*#__PURE__*/function (account_type) {
        account_type["test"] = "test";
        account_type["gameapi"] = "gameapi";
        return account_type;
      }(account_type || {});
      /** 货币类型（与服务端/协议枚举值保持一致） */
      var money_type = /*#__PURE__*/function (money_type) {
        money_type[money_type["gold"] = 1] = "gold";
        money_type[money_type["gem"] = 2] = "gem";
        money_type[money_type["shell"] = 3] = "shell";
        return money_type;
      }(money_type || {}); //贝壳
      var virtual_item = /*#__PURE__*/function (virtual_item) {
        virtual_item[virtual_item["gold"] = 1] = "gold";
        return virtual_item;
      }(virtual_item || {}); // 金币
      var bundle_type = /*#__PURE__*/function (bundle_type) {
        bundle_type["loading"] = "Loading";
        bundle_type["Farm"] = "Farm";
        return bundle_type;
      }(bundle_type || {});
      var land_state = /*#__PURE__*/function (land_state) {
        land_state[land_state["unopen"] = 0] = "unopen";
        land_state[land_state["empty"] = 1] = "empty";
        land_state[land_state["gowup"] = 2] = "gowup";
        land_state[land_state["mature"] = 3] = "mature";
        return land_state;
      }(land_state || {});
      var Constant = exports('Constant', function Constant() {});
      Constant.kick_user_reason = kick_user_reason;
      Constant.account_type = account_type;
      Constant.money_type = money_type;
      Constant.virtual_item = virtual_item;
      Constant.bundle_type = bundle_type;
      Constant.land_state = land_state;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/CryptoWrapper.ts", ['cc', './index.js'], function (exports) {
  var cclegacy, CryptoES;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      CryptoES = module.default;
    }],
    execute: function () {
      cclegacy._RF.push({}, "1392dV2XedImJfARrmch/pN", "CryptoWrapper", undefined);
      var CryptoWrapper = exports('CryptoWrapper', /*#__PURE__*/function () {
        function CryptoWrapper() {}
        /**
         * Base64 编码
         * @param text 原始字符串
         */
        CryptoWrapper.base64Encode = function base64Encode(text) {
          return CryptoES.enc.Base64.stringify(CryptoES.enc.Utf8.parse(text));
        }

        /**
         * Base64 解码
         * @param text 编码字符串
         */;
        CryptoWrapper.base64Decode = function base64Decode(text) {
          return CryptoES.enc.Base64.parse(text).toString(CryptoES.enc.Utf8);
        }

        /**
         * md5
         * @param text 字符串
         */;
        CryptoWrapper.md5 = function md5(text) {
          return CryptoES.MD5(text).toString();
        };
        return CryptoWrapper;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/DoublyLinkedList.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "8fcd48hNuFM84BqmxLx7/7C", "DoublyLinkedList", undefined);

      /**
       * @description: 双向链表通过 LinkedNode 类来定义节点，每个节点包含元素值 value，指向前一个节点的指针 prev 和指向下一个节点的指针 next
       * @return {*}
       */
      var LinkedNode = exports('LinkedNode', function LinkedNode(value) {
        /**每个节点包含元素值 */
        this.value = null;
        /**指向前一个节点的指针 */
        this.prev = null;
        /**指向下一个节点的指针 */
        this.next = null;
        this.value = value;
        this.prev = null;
        this.next = null;
      });
      var DoublyLinkedList = exports('DoublyLinkedList', /*#__PURE__*/function () {
        function DoublyLinkedList() {
          /**头部元素 */
          this.head = null;
          /**尾部元素 */
          this.tail = null;
          /**链表的长度 */
          this.length = null;
          this.head = null;
          this.tail = null;
          this.length = 0;
        }

        /**
         * @description: 在链表尾部追加元素
         * @param {*} value 值
         * @return {*}
         */
        var _proto = DoublyLinkedList.prototype;
        _proto.tailAppend = function tailAppend(value) {
          var newLinkedNode = new LinkedNode(value);
          if (!this.head) {
            this.head = newLinkedNode;
          } else {
            newLinkedNode.prev = this.tail;
            this.tail.next = newLinkedNode;
          }
          this.tail = newLinkedNode;
          this.length++;
        }

        /**
         * @description: 在链表头部追加元素
         * @param {T} value 值
         * @return {*}
         */;
        _proto.headAppend = function headAppend(value) {
          var newLinkedNode = new LinkedNode(value);
          if (!this.head) {
            this.head = newLinkedNode;
          } else {
            newLinkedNode.next = this.head;
            this.head.prev = newLinkedNode;
          }
          this.head = newLinkedNode;
          this.length++;
        }

        /**
         * @description: 遍历双向链表
         * @param {function} callbackfn
         * @param {any} thisArg
         * @return {*}
         */;
        _proto.forEach = function forEach(callbackfn, thisArg) {
          var currentNode = this.head;
          var index = 0;
          while (currentNode !== null) {
            callbackfn(currentNode.value, index, this);
            index++;
            currentNode = currentNode.next;
          }
        }

        /**
         * @description: 在指定位置插入元素
         * @param {number} position 位置索引
         * @param {T} value 值
         * @return {*}
         */;
        _proto.insert = function insert(position, value) {
          if (position < 0 || position > this.length) {
            return false;
          }
          var newLinkedNode = new LinkedNode(value);
          if (position === 0) {
            newLinkedNode.next = this.head;
            this.head.prev = newLinkedNode;
            this.head = newLinkedNode;
          } else if (position === this.length) {
            newLinkedNode.prev = this.tail;
            this.tail.next = newLinkedNode;
            this.tail = newLinkedNode;
          } else {
            var currentNode = this.head;
            for (var i = 0; i < position - 1; i++) {
              currentNode = currentNode.next;
            }
            newLinkedNode.prev = currentNode;
            newLinkedNode.next = currentNode.next;
            currentNode.next.prev = newLinkedNode;
            currentNode.next = newLinkedNode;
          }
          this.length++;
          return true;
        }

        /**
         * @description: 根据位置获取节点的值
         * @param {number} position 位置
         * @return {*}
         */;
        _proto.get = function get(position) {
          var index = this.indexJudge(position);
          if (index === null) {
            return null;
          }
          var middle = Math.floor(this.length / 2);
          var currentLinkedNode = null;
          if (index <= middle) {
            // 从头部开始遍历
            var currentNode = this.head;
            for (var i = 0; i < index; i++) {
              currentNode = currentNode.next;
            }
            currentLinkedNode = currentNode;
          } else {
            // 从尾部开始遍历
            var _currentNode = this.tail;
            for (var _i = this.length - 1; _i > index; _i--) {
              _currentNode = _currentNode.prev;
            }
            currentLinkedNode = _currentNode;
          }
          return currentLinkedNode.value;
        }

        /**
         * @description: 根据值查找节点的位置
         * @param {T} value 值
         * @return {*}
         */;
        _proto.indexOf = function indexOf(value) {
          var currentNode = this.head;
          for (var i = 0; i < this.length; i++) {
            if (currentNode.value === value) {
              return i;
            }
            currentNode = currentNode.next;
          }
          return -1;
        }

        /**
         * @description: 根据位置删除节点
         * @param {*} position 位置
         * @return {*}
         */;
        _proto.removeAt = function removeAt(position) {
          var index = this.indexJudge(position);
          if (index === null) {
            return null;
          }
          var removedItem = null;
          if (index === 0) {
            removedItem = this.head.value;
            this.head = this.head.next;
            if (this.head != null) {
              this.head.prev = null;
            }
            if (this.length === 1) {
              this.tail = null;
            }
          } else if (index === this.length - 1) {
            removedItem = this.tail.value;
            this.tail = this.tail.prev;
            this.tail.next = null;
          } else {
            var currentNode = this.head;
            for (var i = 0; i < index; i++) {
              currentNode = currentNode.next;
            }
            removedItem = currentNode.value;
            currentNode.prev.next = currentNode.next;
            currentNode.next.prev = currentNode.prev;
          }
          this.length--;
          return removedItem;
        }

        /**
         * @description: 获取第一个值
         * @return {*}
         */;
        /**
         * @description: 移除最后一者
         * @return {*}
         */
        _proto.popLast = function popLast() {
          return this.removeAt(-1);
        }

        /**
         * @description: 移除第一者
         * @return {*}
         */;
        _proto.popFirst = function popFirst() {
          return this.removeAt(0);
        }

        /**
         * @description: 索引值判断
         * @param {number} position
         * @return {*}
         */;
        _proto.indexJudge = function indexJudge(position) {
          var index = null;
          index = position >= 0 ? position : position + this.length;
          if (index < 0 || index >= this.length) {
            return null;
          }
          return index;
        }

        /**
         * @description: 根据值删除节点
         * @param {T} value 值
         * @return {*}
         */;
        _proto.remove = function remove(value) {
          var position = this.indexOf(value);
          return this.removeAt(position);
        }

        /**
         * @description: 判断链表是否为空
         * @return {*}
         */;
        _proto.isEmpty = function isEmpty() {
          return this.length === 0;
        }

        /**
         * @description: 获取链表长度
         * @return {*}
         */;
        _proto.size = function size() {
          return this.length;
        }

        /**
         * @description: 清空链表
         */;
        _proto.clear = function clear() {
          this.head = null;
          this.tail = null;
          this.length = 0;
        };
        _createClass(DoublyLinkedList, [{
          key: "First",
          get: function get() {
            return this.get(0);
          }

          /**
           * @description: 获取最后一个值
           * @return {*}
           */
        }, {
          key: "Last",
          get: function get() {
            return this.get(this.length - 1);
          }
        }]);
        return DoublyLinkedList;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/DownloadRemoteImg.ts", ['cc', './Oops.ts', './CryptoWrapper.ts'], function (exports) {
  var cclegacy, _decorator, isValid, sys, native, assetManager, Sprite, SpriteFrame, Texture2D, oops, CryptoWrapper;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      isValid = module.isValid;
      sys = module.sys;
      native = module.native;
      assetManager = module.assetManager;
      Sprite = module.Sprite;
      SpriteFrame = module.SpriteFrame;
      Texture2D = module.Texture2D;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      CryptoWrapper = module.CryptoWrapper;
    }],
    execute: function () {
      var _dec, _class, _class2;
      cclegacy._RF.push({}, "7395aQBJUdC1piXdxtvkNqS", "DownloadRemoteImg", undefined);
      var ccclass = _decorator.ccclass;

      /**
       * 远程图片下载与 Sprite 展示（头像等）。
       * H5 / WebView：assetManager.loadRemote；原生：XHR 落盘 + 本地读取。
       * 逻辑对齐 creator387 DownloadRemoteImg。
       */
      var DownloadRemoteImg = exports('DownloadRemoteImg', (_dec = ccclass('DownloadRemoteImg'), _dec(_class = (_class2 = /*#__PURE__*/function () {
        function DownloadRemoteImg() {}
        DownloadRemoteImg.setSpriteExpectedUrl = function setSpriteExpectedUrl(sprite, url) {
          if (!sprite || !url) {
            return;
          }
          this._spriteExpectedUrl.set(sprite, url);
        };
        DownloadRemoteImg.isSpriteExpectingUrl = function isSpriteExpectingUrl(sprite, url) {
          if (!sprite || !url || !isValid(sprite, true)) {
            return false;
          }
          return this._spriteExpectedUrl.get(sprite) === url;
        };
        DownloadRemoteImg.imageLoadTool = function imageLoadTool(url, spriteNode, callback, folderName) {
          var _this = this;
          if (folderName === void 0) {
            folderName = 'gameCommonImage';
          }
          if (!url) {
            callback == null || callback(false);
            return;
          }
          if (!spriteNode || !isValid(spriteNode, true)) {
            callback == null || callback(false);
            return;
          }
          if (!sys.isNative) {
            this.showLoadSprite(spriteNode, url, callback);
            return;
          }
          var dirpath = native.fileUtils.getWritablePath() + folderName + '/';
          var filepath = dirpath + CryptoWrapper.md5(url) + '.png';
          var loadEnd = function loadEnd() {
            assetManager.loadRemote(filepath, function (err, imageAsset) {
              if (err || !imageAsset) {
                oops.log.logView('加载本地缓存图片失败', filepath);
                _this.deleteLocalFile(filepath);
                callback == null || callback(false);
                return;
              }
              var sprite = spriteNode.getComponent(Sprite);
              if (!sprite) {
                callback == null || callback(false);
                return;
              }
              var spriteFrame = new SpriteFrame();
              var texture = new Texture2D();
              texture.image = imageAsset;
              spriteFrame.texture = texture;
              if (!_this.applySpriteFrameIfExpecting(sprite, url, spriteFrame)) {
                callback == null || callback(false);
                return;
              }
              callback == null || callback(true);
            });
          };
          if (native.fileUtils.isFileExist(filepath)) {
            loadEnd();
            return;
          }
          this.loadAndSaveImage(url, dirpath, filepath, loadEnd, function () {
            return callback == null ? void 0 : callback(false);
          });
        };
        DownloadRemoteImg.imageLoadSprite = function imageLoadSprite(url, sprite, callback, folderName) {
          if (folderName === void 0) {
            folderName = 'gameCommonImage';
          }
          if (!(sprite != null && sprite.node) || !isValid(sprite, true)) {
            callback == null || callback(false);
            return;
          }
          this.setSpriteExpectedUrl(sprite, url);
          this.imageLoadTool(url, sprite.node, callback, folderName);
        };
        DownloadRemoteImg.showLoadSprite = function showLoadSprite(sNode, urlStr, callback) {
          var _this2 = this;
          if (!sNode || !isValid(sNode, true)) {
            callback == null || callback(false);
            return;
          }
          var ext = this.guessImageExt(urlStr);
          var onLoaded = function onLoaded(err, resData) {
            if (err || !resData) {
              oops.log.logView("Remote image loadRemote failed: " + urlStr);
              callback == null || callback(false);
              return;
            }
            var sprite = sNode.getComponent(Sprite);
            if (!sprite) {
              callback == null || callback(false);
              return;
            }
            try {
              var spriteFrame = SpriteFrame.createWithImage(resData);
              if (!_this2.applySpriteFrameIfExpecting(sprite, urlStr, spriteFrame)) {
                callback == null || callback(false);
                return;
              }
              callback == null || callback(true);
            } catch (e) {
              oops.log.logView("Remote image createWithImage failed: " + urlStr + " " + e);
              callback == null || callback(false);
            }
          };
          if (ext) {
            assetManager.loadRemote(urlStr, {
              ext: ext
            }, onLoaded);
          } else {
            assetManager.loadRemote(urlStr, onLoaded);
          }
        };
        DownloadRemoteImg.loadRemoteRes = function loadRemoteRes(config) {
          if (config.url == "") {
            config.complete == null || config.complete(null);
            return;
          }
          var onLoaded = function onLoaded(err, resData) {
            if (err) {
              oops.log.logView(String(err));
              config.complete == null || config.complete(null);
              return;
            }
            config.complete == null || config.complete(resData);
          };
          if (config.ext) {
            assetManager.loadRemote(config.url, {
              ext: config.ext
            }, onLoaded);
          } else {
            assetManager.loadRemote(config.url, onLoaded);
          }
        };
        DownloadRemoteImg.loadAndSaveImage = function loadAndSaveImage(url, dirpath, filepath, loadEnd, onDownloadFailed) {
          var _this3 = this;
          var saveFile = function saveFile(data) {
            if (data != null) {
              if (!native.fileUtils.isDirectoryExist(dirpath)) {
                native.fileUtils.createDirectory(dirpath);
              }
              var bytes = new Uint8Array(data);
              if (native.fileUtils.writeDataToFile(bytes, filepath)) {
                oops.log.logView('Remote write file succeed.');
                loadEnd();
              } else {
                _this3.deleteLocalFile(filepath);
                oops.log.logView('Remote write file failed.');
                onDownloadFailed == null || onDownloadFailed();
              }
            } else {
              oops.log.logView("Remote download file failed: " + url);
              onDownloadFailed == null || onDownloadFailed();
            }
          };
          var finished = false;
          var done = function done(data) {
            if (finished) {
              return;
            }
            finished = true;
            saveFile(data);
          };
          var xhr = new XMLHttpRequest();
          xhr.responseType = 'arraybuffer';
          xhr.timeout = this.XHR_TIMEOUT_MS;
          xhr.ontimeout = function () {
            oops.log.logView("Remote download timeout: " + url);
            done(null);
          };
          xhr.onerror = function () {
            oops.log.logView("Remote download xhr error: " + url);
            done(null);
          };
          xhr.onreadystatechange = function () {
            if (xhr.readyState === 4) {
              if (xhr.status >= 200 && xhr.status < 300 && xhr.response) {
                done(xhr.response);
              } else {
                done(null);
              }
            }
          }.bind(this);
          xhr.open('GET', url, true);
          xhr.send();
        };
        DownloadRemoteImg.applySpriteFrameIfExpecting = function applySpriteFrameIfExpecting(sprite, url, spriteFrame) {
          if (!this.isSpriteExpectingUrl(sprite, url)) {
            return false;
          }
          sprite.spriteFrame = spriteFrame;
          return true;
        };
        DownloadRemoteImg.normalizeLocalPath = function normalizeLocalPath(filepath) {
          if (!filepath) return '';
          var normPath = filepath.replace(/\\/g, '/').replace(/\/+/g, '/');
          if (sys.isMobile && !normPath.startsWith(native.fileUtils.getWritablePath())) {
            normPath = native.fileUtils.getWritablePath() + normPath;
          }
          return normPath;
        };
        DownloadRemoteImg.deleteLocalFile = function deleteLocalFile(filepath) {
          var normPath = this.normalizeLocalPath(filepath);
          if (!normPath) {
            return true;
          }
          if (!native.fileUtils.isFileExist(normPath) || native.fileUtils.isDirectoryExist(normPath)) {
            return true;
          }
          return native.fileUtils.removeFile(normPath);
        };
        DownloadRemoteImg.guessImageExt = function guessImageExt(url) {
          var path = url.split('?')[0].split('#')[0];
          var match = path.match(/\.(png|jpe?g|webp|gif)$/i);
          return match ? match[0].toLowerCase() : undefined;
        };
        return DownloadRemoteImg;
      }(), _class2.XHR_TIMEOUT_MS = 30000, _class2._spriteExpectedUrl = new WeakMap(), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Dropdown.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './SoundNamePref.ts', './StringUtil.ts', './ListView.ts', './DropdownItem.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, Node, Component, oops, SoundNamePref, StringUtil, ListView, DropdownItem;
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
      oops = module.oops;
    }, function (module) {
      SoundNamePref = module.SoundNamePref;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, function (module) {
      ListView = module.ListView;
    }, function (module) {
      DropdownItem = module.DropdownItem;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "85916tdyHBM3LxF90VP888o", "Dropdown", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var Dropdown = exports('Dropdown', (_dec = ccclass("Dropdown"), _dec2 = property(Label), _dec3 = property(Node), _dec4 = property(Node), _dec5 = property(Node), _dec6 = property({
        tooltip: "下拉列表是否为滑动列表"
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Dropdown, _Component);
        function Dropdown() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "label", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "arrow", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "dropdownList", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "dropdownListItems", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "isListScroll", _descriptor5, _assertThisInitialized(_this));
          _this.isSelected = false;
          // private dropdown: Node = null!;
          _this.select_idx = 0;
          _this.names = [];
          _this.on_select_cb = null;
          _this.listView = null;
          _this.onUpdateDataFun = null;
          _this.isConvert = false;
          return _this;
        }
        var _proto = Dropdown.prototype;
        _proto.onClickClose = function onClickClose() {
          this.isSelected = false;
          this.refreshUI();
        };
        _proto.init = function init(select_idx, on_select_cb, names, onUpdateFun, isConvert) {
          var _this2 = this;
          this.select_idx = select_idx;
          this.on_select_cb = on_select_cb;
          if (isConvert === undefined) {
            if (onUpdateFun) {
              if (typeof onUpdateFun === "boolean") {
                this.isConvert = onUpdateFun;
              } else {
                this.onUpdateDataFun = onUpdateFun;
              }
            }
          } else {
            this.isConvert = isConvert;
            this.onUpdateDataFun = onUpdateFun;
          }
          // this.isConvert = isConvert;
          if (names != null) {
            this.updateNames(names);
          }
          // this.dropdown = this.dropdownListItems[select_idx];
          // this.dropdown.active = true;
          this.dropdownList.on(Node.EventType.TOUCH_END, this.onClickClose, this);
          if (this.isListScroll) {
            this.listView = this.dropdownList.getComponent(ListView);
            this.listView.setUpdateDataFun(this.onUpdateData.bind(this));
            this.listView.initDatas(names);
          } else {
            this.dropdownListItems.forEach(function (item, idx) {
              item.on(Node.EventType.TOUCH_END, _this2.onTouchEnd, _this2);
              item.getChildByName("check").active = idx == _this2.select_idx;
            });
          }
          this.refreshUI(true);
        };
        _proto.refreshUI = function refreshUI(isInit) {
          var _this3 = this;
          if (isInit === void 0) {
            isInit = false;
          }
          if (this.arrow != null) {
            if (this.isSelected) {
              this.arrow.setRotationFromEuler(0, 0, 180);
            } else {
              this.arrow.setRotationFromEuler(0, 0, 0);
            }
          }
          this.dropdownList.active = this.isSelected;
          if (this.names.length > 0) {
            if (this.isConvert) this.label.string = StringUtil.numberToThousand(parseInt(this.names[this.select_idx]));else this.label.string = this.names[this.select_idx];
          }
          if (this.isListScroll) {
            if (!isInit) this.listView.reloadDatas();
          } else {
            this.dropdownListItems.forEach(function (item, idx) {
              item.getChildByName("check").active = idx == _this3.select_idx;
            });
          }
        };
        _proto.updateNames = function updateNames(names) {
          this.names = names;
          if (!this.isListScroll) {
            for (var i = 0; i < this.names.length; i++) {
              var _item = this.dropdownListItems[i];
              if (this.isConvert) _item.getChildByName("label").getComponent(Label).string = StringUtil.numberToThousand(parseInt(this.names[i]));else _item.getChildByName("label").getComponent(Label).string = this.names[i];
            }
          }
          if (this.isConvert) this.label.string = StringUtil.numberToThousand(parseInt(this.names[this.select_idx]));else this.label.string = this.names[this.select_idx];
        };
        _proto.onTouchEnd = function onTouchEnd(event) {
          var pre_selected_idx = this.select_idx;
          this.isSelected = false;
          var idx = this.dropdownListItems.indexOf(event.currentTarget);
          this.select_idx = idx;
          this.refreshUI();
          if (pre_selected_idx != idx) {
            // this.label.string = this.names[idx];
            this.on_select_cb(idx);
          }
          oops.audio.playEffect(SoundNamePref.btn_click);
        };
        _proto.onClickDropGo = function onClickDropGo() {
          this.isSelected = !this.isSelected;
          this.refreshUI();
        };
        _proto.onDestroy = function onDestroy() {
          // this.dropdownListItems.forEach((item, idx) => {
          //     item.off(Node.EventType.TOUCH_END, this.onTouchEnd, this)
          // })
        };
        _proto.getSelectName = function getSelectName() {
          return this.names[this.select_idx];
        };
        _proto.onUpdateData = function onUpdateData(idx, data, item) {
          var comp = item.getComponent(DropdownItem);
          comp.onSelectCB = this.onSelectItem.bind(this);
          if (this.onUpdateDataFun != null) this.onUpdateDataFun(idx, data, item);
        };
        _proto.onSelectItem = function onSelectItem(idx) {
          var pre_selected_idx = this.select_idx;
          this.isSelected = false;
          this.select_idx = idx;
          this.refreshUI();
          if (pre_selected_idx != idx) {
            this.on_select_cb(idx);
          }
          oops.audio.playEffect(SoundNamePref.btn_click);
        };
        return Dropdown;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "label", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "arrow", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "dropdownList", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "dropdownListItems", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "isListScroll", [_dec6], {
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

System.register("chunks:///_virtual/DropdownItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './ScrollViewItem.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, ScrollViewItem;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      ScrollViewItem = module.ScrollViewItem;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "5a39er1+RZOfa3mdwGW52XT", "DropdownItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var DropdownItem = exports('DropdownItem', (_dec = ccclass('DropdownItem'), _dec(_class = /*#__PURE__*/function (_ScrollViewItem) {
        _inheritsLoose(DropdownItem, _ScrollViewItem);
        function DropdownItem() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ScrollViewItem.call.apply(_ScrollViewItem, [this].concat(args)) || this;
          _this.onSelectCB = null;
          _this.index = 0;
          _this.data = void 0;
          return _this;
        }
        var _proto = DropdownItem.prototype;
        _proto.onRefreshData = function onRefreshData(index, data, select_id) {
          this.index = index;
          this.data = data;
        };
        _proto.onClickItem = function onClickItem() {
          if (this.onSelectCB != null) {
            this.onSelectCB(this.index);
          }
        };
        return DropdownItem;
      }(ScrollViewItem)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/EditNumComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, CCFloat, CCInteger, EditBox, Component;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      CCFloat = module.CCFloat;
      CCInteger = module.CCInteger;
      EditBox = module.EditBox;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4;
      cclegacy._RF.push({}, "51cdf20XihGsqA/jSxeQcKa", "EditNumComponent", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var EditNumComponent = exports('EditNumComponent', (_dec = ccclass('EditNumComponent'), _dec2 = property({
        type: CCFloat,
        tooltip: "加减幅度"
      }), _dec3 = property({
        type: CCInteger,
        tooltip: "保留小数位"
      }), _dec4 = property(EditBox), _dec5 = property({
        type: CCFloat,
        tooltip: "最小数"
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(EditNumComponent, _Component);
        function EditNumComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "interval", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fixNum", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "inputEdit", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "minNum", _descriptor4, _assertThisInitialized(_this));
          //变更回调
          _this.editChangeCB = void 0;
          return _this;
        }
        var _proto = EditNumComponent.prototype;
        _proto.start = function start() {
          //this.inputEdit.editingDidEnded.push(this.onEditingDidEnded.bind(this))
        };
        _proto.onClickDec = function onClickDec() {
          var inputStr = this.inputEdit.string;
          if (inputStr == null || inputStr == "") {
            return;
          }
          var num = Number(inputStr);
          num = num - this.interval;
          if (num < 0) {
            num = 0;
          }
          this.inputEdit.string = num.toFixed(this.fixNum);
          if (this.editChangeCB != null) {
            this.editChangeCB(this.inputEdit.string);
          }
        };
        _proto.onClickAdd = function onClickAdd() {
          var inputStr = this.inputEdit.string;
          if (inputStr == null || inputStr == "") {
            return;
          }
          var num = Number(inputStr);
          num = num + this.interval;
          this.inputEdit.string = num.toFixed(this.fixNum);
          if (this.editChangeCB != null) {
            this.editChangeCB(this.inputEdit.string);
          }
        };
        _proto.onEditingDidEnded = function onEditingDidEnded() {
          if (this.editChangeCB != null) {
            if (this.fixNum != 0) {
              var num_str = this.inputEdit.string;
              if (num_str != null && num_str != "") {
                var nonNumbersRegex = /[^0-9.]/g;
                // 将非数字字符替换为空字符串
                var numbersOnly = num_str.replace(nonNumbersRegex, '');
                if (numbersOnly == "") {
                  this.inputEdit.string = "";
                } else {
                  var num = parseFloat(numbersOnly);
                  var percent = Math.pow(10, this.fixNum);
                  num = Math.round(num * percent) / percent;
                  if (this.minNum > 0 && num < this.minNum) {
                    num = this.minNum;
                  }
                  numbersOnly = num + "";
                  // 如果修改后的字符串与原始字符串不同，则说明有非数字输入，需要重置输入框的内容
                  if (num_str !== numbersOnly) {
                    // 设置输入框的内容为只包含数字的字符串
                    this.inputEdit.string = numbersOnly;
                  }
                }
              }
            } else {
              if (this.interval == 1) {
                //是整数
                var _num_str = this.inputEdit.string;
                var _num = parseInt(_num_str);
                if (_num == null || Number.isNaN(_num)) {
                  this.inputEdit.string = "";
                } else {
                  this.inputEdit.string = "" + _num;
                }
              }
            }
            this.editChangeCB(this.inputEdit.string);
          }
        };
        return EditNumComponent;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "interval", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "fixNum", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "inputEdit", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "minNum", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/EffectEvent.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "2d5e1NYfzJMMaRB0SP66qsd", "EffectEvent", undefined);
      /** 特效管理模块事件 */
      var EffectEvent = exports('EffectEvent', /*#__PURE__*/function (EffectEvent) {
        EffectEvent["Put"] = "EffectEvent_Put";
        return EffectEvent;
      }({}));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/EffectFinishedRelease.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './EffectEvent.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, sp, Animation, ParticleSystem, Component, oops, EffectEvent;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      sp = module.sp;
      Animation = module.Animation;
      ParticleSystem = module.ParticleSystem;
      Component = module.Component;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      EffectEvent = module.EffectEvent;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "500aap2TYxMTaAS4lx5TKhX", "EffectFinishedRelease", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** 动画播放完释放特效 - Animation、ParticleSystem */
      var EffectFinishedRelease = exports('EffectFinishedRelease', (_dec = ccclass('EffectFinishedRelease'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(EffectFinishedRelease, _Component);
        function EffectFinishedRelease() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          /** 动画最大播放时间 */
          _this.maxDuration = 0;
          return _this;
        }
        var _proto = EffectFinishedRelease.prototype;
        _proto.onEnable = function onEnable() {
          var _this2 = this;
          // SPINE动画
          var spine = this.getComponent(sp.Skeleton);
          if (spine) {
            // 播放第一个动画
            var json = spine.skeletonData.skeletonJson.animations;
            for (var name in json) {
              spine.setCompleteListener(this.onRecovery.bind(this));
              spine.setAnimation(0, name, false);
              break;
            }
          } else {
            // COCOS动画
            var anims = this.node.getComponentsInChildren(Animation);
            if (anims.length > 0) {
              anims.forEach(function (animator) {
                var _animator$defaultClip;
                var aniName = (_animator$defaultClip = animator.defaultClip) == null ? void 0 : _animator$defaultClip.name;
                if (aniName) {
                  var aniState = animator.getState(aniName);
                  if (aniState) {
                    var duration = aniState.duration;
                    _this2.maxDuration = duration > _this2.maxDuration ? duration : _this2.maxDuration;
                  }
                }
                animator.play();
              });
              this.scheduleOnce(this.onRecovery.bind(this), this.maxDuration);
            }
            // 粒子动画
            else if (ParticleSystem) {
              var particles = this.node.getComponentsInChildren(ParticleSystem);
              particles.forEach(function (particle) {
                particle.clear();
                particle.stop();
                particle.play();
                var duration = particle.duration;
                _this2.maxDuration = duration > _this2.maxDuration ? duration : _this2.maxDuration;
              });
              this.scheduleOnce(this.onRecovery.bind(this), this.maxDuration);
            }
          }
        };
        _proto.onRecovery = function onRecovery() {
          if (this.node.parent) oops.message.dispatchEvent(EffectEvent.Put, this.node);
        };
        return EffectFinishedRelease;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/EffectSingleCase.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './ViewUtil.ts', './EffectEvent.ts', './EffectFinishedRelease.ts'], function (exports) {
  var _asyncToGenerator, _regeneratorRuntime, _createClass, _inheritsLoose, cclegacy, Prefab, NodePool, sp, Animation, ParticleSystem, Component, oops, ViewUtil, EffectEvent, EffectFinishedRelease;
  return {
    setters: [function (module) {
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
      _createClass = module.createClass;
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Prefab = module.Prefab;
      NodePool = module.NodePool;
      sp = module.sp;
      Animation = module.Animation;
      ParticleSystem = module.ParticleSystem;
      Component = module.Component;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      ViewUtil = module.ViewUtil;
    }, function (module) {
      EffectEvent = module.EffectEvent;
    }, function (module) {
      EffectFinishedRelease = module.EffectFinishedRelease;
    }],
    execute: function () {
      cclegacy._RF.push({}, "7dd55RzWAZP0oky4pvDFs60", "EffectSingleCase", undefined);

      /** 效果数据 */
      var EffectData = /*#__PURE__*/function (_Component) {
        _inheritsLoose(EffectData, _Component);
        function EffectData() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          /** 资源路径 */
          _this.path = null;
          return _this;
        }
        return EffectData;
      }(Component);
      /** 特效参数 */
      /** 
       * 动画特效对象池管理器，加载动画后自动播放，播放完后自动回收到池中
       * 1、支持Spine动画
       * 2、支持Cocos Animation动画
       * 3、支持Cocos ParticleSystem粒子动画
       */
      var EffectSingleCase = exports('EffectSingleCase', /*#__PURE__*/function () {
        function EffectSingleCase() {
          this._speed = 1;
          /** 对象池集合 */
          this.effects = new Map();
          /** 正在使用中的显示对象集合 */
          this.effects_use = new Map();
          /** 对象池中用到的资源 - 这里只管理本对象加载的资源，预加载资源由其它对象自己施放 */
          this.res = new Map();
          oops.message.on(EffectEvent.Put, this.onHandler, this);
        }
        var _proto = EffectSingleCase.prototype;
        _proto.onHandler = function onHandler(event, args) {
          if (event == EffectEvent.Put) {
            this.put(args);
          }
        }

        /** 
         * 加载资源并现实特效 
         * @param path    预制资源路径
         * @param parent  父节点
         * @param pos     位置
         */;
        _proto.loadAndShow = function loadAndShow(path, parent, params) {
          var _this2 = this;
          return new Promise( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(resolve, reject) {
            var np, node;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  np = _this2.effects.get(path);
                  if (np == undefined) {
                    // 记录显示对象资源
                    _this2.res.set(path, true);
                    oops.res.load(params.bundleName, path, Prefab, function (err, prefab) {
                      if (err) {
                        console.error("\u540D\u4E3A\u3010" + path + "\u3011\u7684\u7279\u6548\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25");
                        return;
                      }
                      var node = _this2.show(path, parent, params);
                      resolve(node);
                    });
                  } else {
                    node = _this2.show(path, parent, params);
                    resolve(node);
                  }
                case 2:
                case "end":
                  return _context.stop();
              }
            }, _callee);
          })));
        }

        /** 
         * 显示预制对象
         * @param path    预制资源路径
         * @param parent  父节点
         * @param pos     位置
         */;
        _proto.show = function show(path, parent, params) {
          var np = this.effects.get(path);
          if (np == null) {
            np = new NodePool();
            this.effects.set(path, np);
          }
          var node;
          // 创建池中新显示对象
          if (np.size() == 0) {
            var bundleName = params && params.bundleName;
            node = ViewUtil.createPrefabNode(path, bundleName);
            node.addComponent(EffectData).path = path;
            if (params && params.isPlayFinishedRelease) {
              node.addComponent(EffectFinishedRelease);
            }
          }
          // 池中获取没使用的显示对象
          else {
            node = np.get();
            node.getComponent(EffectFinishedRelease);
          }

          // 设置动画播放速度
          this.setSpeed(node);

          // 设置显示对象位置
          if (params && params.pos) node.position = params.pos;

          // 显示到屏幕上
          if (parent) node.parent = parent;

          // 记录缓冲池中放出的节点
          this.effects_use.set(node, true);
          return node;
        }

        /**
         * 回收对象
         * @param name  预制对象名称
         * @param node  节点
         */;
        _proto.put = function put(node) {
          var name = node.getComponent(EffectData).path;
          var np = this.effects.get(name);
          if (np) {
            // 回收使用的节点
            this.effects_use["delete"](node);

            // 回到到池中
            np.put(node);
          }
        }

        /**
         * 清除对象池数据
         * @param path  参数为空时，清除所有对象池数据;指定名时，清楚指定数据
         */;
        _proto.clear = function clear(path) {
          if (path) {
            var np = this.effects.get(path);
            np.clear();
          } else {
            this.effects.forEach(function (np) {
              np.clear();
            });
            this.effects.clear();
          }
        }

        /**
         * 施放对象池中显示对象的资源内存
         * @param path 资源路径 
         */;
        _proto.release = function release(path) {
          if (path) {
            this.clear(path);
            oops.res.release(path);
          } else {
            this.clear();
            this.res.forEach(function (value, path) {
              oops.res.release(path);
            });
          }
        }

        /** 设置动画速度 */;
        _proto.setSpeed = function setSpeed(node) {
          var _this3 = this;
          // SPINE动画
          var spine = node.getComponent(sp.Skeleton);
          if (spine) {
            spine.timeScale = this.speed;
          } else {
            // COCOS动画
            var anims = node.getComponentsInChildren(Animation);
            if (anims.length > 0) {
              anims.forEach(function (animator) {
                var _animator$defaultClip;
                var aniName = (_animator$defaultClip = animator.defaultClip) == null ? void 0 : _animator$defaultClip.name;
                if (aniName) {
                  var aniState = animator.getState(aniName);
                  if (aniState) {
                    aniState.speed = _this3.speed;
                  }
                }
              });
            }
            // 粒子动画
            else if (ParticleSystem) {
              var particles = node.getComponentsInChildren(ParticleSystem);
              particles.forEach(function (particle) {
                particle.simulationSpeed = _this3.speed;
              });
            }
          }
        };
        _createClass(EffectSingleCase, [{
          key: "speed",
          get: /** 全局动画播放速度 */
          function get() {
            return this._speed;
          },
          set: function set(value) {
            var _this4 = this;
            this._speed = value;
            this.effects_use.forEach(function (value, key) {
              _this4.setSpeed(key);
            });
          }
        }], [{
          key: "instance",
          get: function get() {
            if (this._instance == null) {
              this._instance = new EffectSingleCase();
            }
            return this._instance;
          }
        }]);
        return EffectSingleCase;
      }());
      EffectSingleCase._instance = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/EncryptUtil.ts", ['cc', './index.js'], function (exports) {
  var cclegacy, CryptoES;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      CryptoES = module.default;
    }],
    execute: function () {
      cclegacy._RF.push({}, "46d12Bx4JdKnIYHhcvNk6S1", "EncryptUtil", undefined);

      /** 
       * CryptoES 加密库封装 
       * https://github.com/entronad/crypto-es
       * 
       * 安装第三方库生效
       * npm install -g yarn
       * yarn add crypto-es
       */
      var EncryptUtil = exports('EncryptUtil', /*#__PURE__*/function () {
        function EncryptUtil() {}
        /**
         * MD5加密
         * @param msg 加密信息
         */
        EncryptUtil.md5 = function md5(msg) {
          return CryptoES.MD5(msg).toString();
        }

        /** 初始化加密库 */;
        EncryptUtil.initCrypto = function initCrypto(key, iv) {
          this.key = key;
          this.iv = CryptoES.enc.Hex.parse(iv);
        }

        /**
         * AES 加密
         * @param msg 加密信息
         * @param key aes加密的key 
         * @param iv  aes加密的iv
         */;
        EncryptUtil.aesEncrypt = function aesEncrypt(msg, key, iv) {
          return CryptoES.AES.encrypt(msg, this.key, {
            iv: this.iv,
            format: this.JsonFormatter
          }).toString();
        }

        /**
         * AES 解密
         * @param str 解密字符串
         * @param key aes加密的key 
         * @param iv  aes加密的iv
         */;
        EncryptUtil.aesDecrypt = function aesDecrypt(str, key, iv) {
          try {
            var decrypted = CryptoES.AES.decrypt(str, this.key, {
              iv: this.iv,
              format: this.JsonFormatter
            });
            var result = decrypted.toString(CryptoES.enc.Utf8);
            return result || null;
          } catch (_unused) {
            return null;
          }
        };
        return EncryptUtil;
      }());
      EncryptUtil.key = null;
      EncryptUtil.iv = null;
      EncryptUtil.JsonFormatter = {
        stringify: function stringify(cipherParams) {
          var jsonObj = {
            ct: cipherParams.ciphertext.toString(CryptoES.enc.Base64)
          };
          if (cipherParams.iv) {
            jsonObj.iv = cipherParams.iv.toString();
          }
          if (cipherParams.salt) {
            jsonObj.s = cipherParams.salt.toString();
          }
          return JSON.stringify(jsonObj);
        },
        parse: function parse(jsonStr) {
          try {
            var jsonObj = JSON.parse(jsonStr);
            var cipherParams = CryptoES.lib.CipherParams.create({
              ciphertext: CryptoES.enc.Base64.parse(jsonObj.ct)
            });
            if (jsonObj.iv) {
              cipherParams.iv = CryptoES.enc.Hex.parse(jsonObj.iv);
            }
            if (jsonObj.s) {
              cipherParams.salt = CryptoES.enc.Hex.parse(jsonObj.s);
            }
            return cipherParams;
          } catch (_unused2) {
            return CryptoES.lib.CipherParams.create({
              ciphertext: CryptoES.lib.WordArray.create()
            });
          }
        }
      };
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Event.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "9e7618TmWJLsbYuD1VwhulC", "Event", undefined);
      /**
       * @zh 游戏全局的事件派发器
       * 
       *  */
      var Event = exports('Event', /*#__PURE__*/function () {
        function Event() {}
        Event.on = function on(event, cb, thisArg, args, once) {
          if (!event || !cb) {
            return;
          }
          var handlers = this._handlersMap[event];
          if (!handlers) {
            handlers = this._handlersMap[event] = [];
          }
          handlers.push({
            event: event,
            cb: cb,
            thisArg: thisArg,
            once: once,
            args: args
          });
        };
        Event.once = function once(event, cb, thisArg, args) {
          this.on(event, cb, thisArg, args, true);
        };
        Event.off = function off(event, cb, thisArg, once) {
          var handlers = this._handlersMap[event];
          if (!handlers) {
            return;
          }
          for (var i = 0; i < handlers.length; ++i) {
            var h = handlers[i];
            if (h.cb == cb && h.thisArg == thisArg && h.once == once) {
              handlers.splice(i, 1);
              return;
            }
          }
        };
        Event.clearAll = function clearAll(event) {
          if (event) {
            delete this._handlersMap[event];
          } else {
            this._handlersMap = {};
          }
        };
        Event.emit = function emit(event, arg0, arg1, arg2, arg3, arg4) {
          var handlers = this._handlersMap[event];
          if (!handlers || !handlers.length) {
            return;
          }
          var args = [arg0, arg1, arg2, arg3, arg4];
          for (var i = 0; i < handlers.length; ++i) {
            var h = handlers[i];
            if (h.event == event) {
              h.cb.apply(h.thisArg, args);
            }
          }
        };
        return Event;
      }());
      Event._handlersMap = {};
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/EventDispatcher.ts", ['cc', './MessageManager.ts'], function (exports) {
  var cclegacy, MessageEventData;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      MessageEventData = module.MessageEventData;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c680af5iPNKeIO4cArf/90m", "EventDispatcher", undefined);

      /* 事件对象基类，继承该类将拥有发送和接送事件的能力 */
      var EventDispatcher = exports('EventDispatcher', /*#__PURE__*/function () {
        function EventDispatcher() {
          this._msg = null;
        }
        var _proto = EventDispatcher.prototype;
        /**
         * 注册全局事件
         * @param event     事件名
         * @param listener  处理事件的侦听器函数
         * @param object    侦听函数绑定的作用域对象
         */
        _proto.on = function on(event, listener, object) {
          if (this._msg == null) {
            this._msg = new MessageEventData();
          }
          this._msg.on(event, listener, object);
        }

        /**
         * 移除全局事件
         * @param event      事件名
         */;
        _proto.off = function off(event) {
          if (this._msg) {
            this._msg.off(event);
          }
        }

        /** 
         * 触发全局事件 
         * @param event      事件名
         * @param args       事件参数
         */;
        _proto.dispatchEvent = function dispatchEvent(event, args) {
          if (args === void 0) {
            args = null;
          }
          if (this._msg == null) {
            this._msg = new MessageEventData();
          }
          this._msg.dispatchEvent(event, args);
        }

        /**
         * 销毁事件对象
         */;
        _proto.destroy = function destroy() {
          if (this._msg) {
            this._msg.clear();
          }
          this._msg = null;
        };
        return EventDispatcher;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/EventMessage.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "beea7u9xnJD4rMj6ua/LTcF", "EventMessage", undefined);
      /*
       * @Author: dgflash
       * @Date: 2021-07-03 16:13:17
       * @LastEditors: dgflash
       * @LastEditTime: 2022-09-02 11:03:08
       */
      /**
       * 全局事件监听方法
       * @param event      事件名
       * @param args       事件参数
       */
      /** 框架内部全局事件  */
      var EventMessage = exports('EventMessage', /*#__PURE__*/function (EventMessage) {
        EventMessage["GAME_ENTER"] = "EventMessage.GAME_ENTER";
        EventMessage["GAME_EXIT"] = "EventMessage.GAME_EXIT";
        EventMessage["GAME_RESIZE"] = "EventMessage.GAME_RESIZE";
        return EventMessage;
      }({}));
      var NetEvt = exports('NetEvt', /*#__PURE__*/function (NetEvt) {
        NetEvt["net_connect"] = "net_connect";
        NetEvt["c2s_login"] = "c2s_login";
        NetEvt["c2s_bind_email"] = "c2s_bind_email";
        NetEvt["req_modify_user_info"] = "req_modify_user_info";
        NetEvt["req_set_email_new_password"] = "req_set_email_new_password";
        NetEvt["req_upload_head_url"] = "req_upload_head_url";
        NetEvt["req_set_head_img"] = "req_set_head_img";
        NetEvt["req_modify_password"] = "req_modify_password";
        NetEvt["req_verification_email"] = "req_verification_email";
        NetEvt["adopt_by_invite"] = "adopt_by_invite";
        NetEvt["req_destroy_turtle"] = "req_destroy_turtle";
        NetEvt["req_buy_from_market"] = "req_buy_from_market";
        NetEvt["req_add_to_market"] = "req_add_to_market";
        NetEvt["req_remove_from_market"] = "req_remove_from_market";
        NetEvt["req_hide_game"] = "req_hide_game";
        NetEvt["req_turtle_feed"] = "req_turtle_feed";
        NetEvt["req_add_health"] = "req_add_health";
        NetEvt["req_send_turtle"] = "req_send_turtle";
        NetEvt["req_recall_turtle"] = "req_recall_turtle";
        NetEvt["req_market_list"] = "req_market_list";
        NetEvt["req_collect_res"] = "req_collect_res";
        NetEvt["req_market_search"] = "req_market_search";
        NetEvt["req_search_shell_auto_orders"] = "req_search_shell_auto_orders";
        NetEvt["req_my_market_list"] = "req_my_market_list";
        NetEvt["req_output_res"] = "req_output_res";
        NetEvt["req_sea_config"] = "req_sea_config";
        NetEvt["req_turtle_level_config"] = "req_turtle_level_config";
        NetEvt["req_buyout"] = "req_buyout";
        NetEvt["req_select_area"] = "req_select_area";
        NetEvt["req_open_egg"] = "req_open_egg";
        NetEvt["req_select_turtle_feed"] = "req_select_turtle_feed";
        NetEvt["req_incubate_market_list"] = "req_incubate_market_list";
        NetEvt["req_incubate_publish"] = "req_incubate_publish";
        NetEvt["req_incubate_cancle_publish"] = "req_incubate_cancle_publish";
        NetEvt["req_incubate_modify"] = "req_incubate_modify";
        NetEvt["req_incubate"] = "req_incubate";
        NetEvt["req_incubate_info"] = "req_incubate_info";
        NetEvt["recv_incubate_result"] = "recv_incubate_result";
        NetEvt["req_incubate_publish_record"] = "req_incubate_publish_record";
        NetEvt["req_swallow"] = "req_swallow";
        NetEvt["req_evolution"] = "req_evolution";
        NetEvt["req_money_flow"] = "req_money_flow";
        NetEvt["req_money_flow_failed"] = "req_money_flow_failed";
        NetEvt["s2c_kick_user"] = "s2c_kick_user";
        NetEvt["s2c_mail_list"] = "s2c_mail_list";
        NetEvt["sync_pet_event"] = "sync_pet_event";
        NetEvt["sync_turtle_value"] = "sync_turtle_value";
        NetEvt["sync_delete_mail"] = "sync_delete_mail";
        NetEvt["sync_incubate_result"] = "sync_incubate_result";
        NetEvt["req_store_publish"] = "req_store_publish";
        NetEvt["req_store_cancle_publish"] = "req_store_cancle_publish";
        NetEvt["req_store_info"] = "req_store_info";
        NetEvt["req_publish_gem"] = "req_publish_gem";
        NetEvt["req_cancle_publish_gem"] = "req_cancle_publish_gem";
        NetEvt["sync_store_change"] = "sync_store_change";
        NetEvt["req_market_item_detail"] = "req_market_item_detail";
        NetEvt["req_auto_order_publish"] = "req_auto_order_publish";
        NetEvt["req_my_auto_order"] = "req_my_auto_order";
        NetEvt["req_auto_order_cancle"] = "req_auto_order_cancle";
        NetEvt["req_shell_auto_orders"] = "req_shell_auto_orders";
        NetEvt["sync_player_prop"] = "sync_player_prop";
        NetEvt["sync_player_pet_change"] = "sync_player_pet_change";
        NetEvt["req_pet_detail"] = "req_pet_detail";
        NetEvt["req_hide_erea_info"] = "req_hide_erea_info";
        NetEvt["push_task_promotion"] = "push_task_promotion";
        NetEvt["req_get_promotion_task_reward"] = "req_get_promotion_task_reward";
        NetEvt["req_customer_service_config"] = "req_customer_service_config";
        NetEvt["req_skin_data"] = "req_skin_data";
        NetEvt["req_skin_buy"] = "req_skin_buy";
        NetEvt["req_wear_skin"] = "req_wear_skin";
        NetEvt["sync_market_auto_feed"] = "sync_market_auto_feed";
        NetEvt["sync_hide_settlement"] = "sync_hide_settlement";
        NetEvt["sync_hide_game_last_result"] = "sync_hide_game_last_result";
        NetEvt["sync_turtle_list"] = "sync_turtle_list";
        NetEvt["sync_egg_list"] = "sync_egg_list";
        NetEvt["req_update_turtle_pick_status"] = "req_update_turtle_pick_status";
        NetEvt["take_mail_reward"] = "take_mail_reward";
        NetEvt["open_mail"] = "open_mail";
        NetEvt["req_delete_mail"] = "req_delete_mail";
        NetEvt["s2c_sync_battle_royale_area_bet"] = "s2c_sync_battle_royale_area_bet";
        NetEvt["s2c_battle_royale_game_result"] = "s2c_battle_royale_game_result";
        NetEvt["s2c_battle_royale_status_changed"] = "s2c_battle_royale_status_changed";
        NetEvt["c2s_req_battle_royale_exit"] = "c2s_req_battle_royale_exit";
        NetEvt["c2s_req_battle_royale_area_bet"] = "c2s_req_battle_royale_area_bet";
        NetEvt["c2s_req_battle_royale_user_record"] = "c2s_req_battle_royale_user_record";
        NetEvt["c2s_req_battle_royale_rank"] = "c2s_req_battle_royale_rank";
        NetEvt["s2c_battle_royale_user_record"] = "s2c_battle_royale_user_record";
        NetEvt["c2s_req_battle_royale_enter"] = "req_battle_royale_enter";
        NetEvt["s2c_sync_battle_royale_rank_list"] = "s2c_sync_battle_royale_rank_list";
        NetEvt["c2s_req_shell_exchange_gem_info"] = "c2s_req_shell_exchange_gem_info";
        NetEvt["c2s_req_shell_exchange_gem"] = "c2s_req_shell_exchange_gem";
        NetEvt["req_detector_info"] = "req_detector_info";
        NetEvt["req_upgrade_detector"] = "req_upgrade_detector";
        NetEvt["req_merge_prop"] = "req_merge_prop";
        NetEvt["req_cd_key_reward"] = "req_cd_key_reward";
        NetEvt["req_backpack_data"] = "req_backpack_data";
        NetEvt["req_farm_user_info"] = "req_farm_user_info";
        NetEvt["req_farm_open_up"] = "req_farm_open_up";
        NetEvt["req_farm_open_up_batch"] = "req_farm_open_up_batch";
        NetEvt["req_farm_upgrade_land"] = "req_farm_upgrade_land";
        NetEvt["req_farm_sell_all_land"] = "req_farm_sell_all_land";
        NetEvt["req_farm_sell_all_land_info"] = "req_farm_sell_all_land_info";
        NetEvt["req_farm_sow"] = "req_farm_sow";
        NetEvt["req_farm_pick"] = "req_farm_pick";
        NetEvt["push_farm_info"] = "push_farm_info";
        NetEvt["req_get_farm_rank"] = "req_get_farm_rank";
        NetEvt["req_user_follow"] = "req_user_follow";
        NetEvt["req_follow_list"] = "req_follow_list";
        NetEvt["sync_broadcast_info"] = "sync_broadcast_info";
        NetEvt["req_commission_overview"] = "req_commission_overview";
        NetEvt["req_commission_daily_list"] = "req_commission_daily_list";
        NetEvt["req_commission_team_members"] = "req_commission_team_members";
        NetEvt["req_commission_config"] = "req_commission_config";
        NetEvt["push_farm_seed_visibility"] = "push_farm_seed_visibility";
        NetEvt["req_farm_pick_all"] = "req_farm_pick_all";
        NetEvt["req_farm_steal_all"] = "req_farm_steal_all";
        NetEvt["req_farm_use_fertilizer"] = "req_farm_use_fertilizer";
        NetEvt["req_commission_withdraw"] = "req_commission_withdraw";
        NetEvt["req_farm_team_panel"] = "req_farm_team_panel";
        NetEvt["req_farm_fund_page"] = "req_farm_fund_page";
        NetEvt["req_farm_fund_page_like"] = "req_farm_fund_page_like";
        NetEvt["req_user_follow_batch"] = "req_user_follow_batch";
        return NetEvt;
      }({})); //批量关注/取关用户
      var InterEvt = exports('InterEvt', /*#__PURE__*/function (InterEvt) {
        InterEvt["update_shell"] = "update_shell";
        InterEvt["update_gem"] = "update_gem";
        InterEvt["update_gold"] = "update_gold";
        InterEvt["update_exp"] = "update_exp";
        InterEvt["open_egg_feed_turtle_updata_bag"] = "open_egg_feed_turtle_updata_bag";
        InterEvt["disaster_map_click"] = "disaster_map_click";
        InterEvt["disaster_turtle_move"] = "disaster_turtle_move";
        InterEvt["bubble_trigger"] = "bubble_trigger";
        InterEvt["obtain_turtle_result"] = "obtain_turtle_result";
        InterEvt["updata_editbox_string"] = "updata_editbox_string";
        InterEvt["updata_radar_shell"] = "updata_radar_shell";
        InterEvt["open_land"] = "open_land";
        InterEvt["click_land_1"] = "click_land_1";
        InterEvt["click_land_2"] = "click_land_2";
        InterEvt["click_land_3"] = "click_land_3";
        InterEvt["click_rank_player"] = "click_rank_player";
        InterEvt["click_land_steal"] = "click_land_steal";
        InterEvt["guide_steal_success"] = "guide_steal_success";
        InterEvt["sow_seed_success"] = "sow_seed_success";
        InterEvt["plant_mature"] = "plant_mature";
        InterEvt["pick_up_success"] = "pick_up_success";
        InterEvt["farm_guide_closed"] = "farm_guide_closed";
        InterEvt["login_failed"] = "login_failed";
        InterEvt["on_net_disconnect"] = "on_net_disconnect";
        InterEvt["go_to_my_farm"] = "go_to_my_farm";
        return InterEvt;
      }({}));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmEnterPreloader.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './Constant.ts', './Platform.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, _asyncToGenerator, _regeneratorRuntime, cclegacy, SpriteFrame, Prefab, oops, Constant, Platform;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      SpriteFrame = module.SpriteFrame;
      Prefab = module.Prefab;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      Platform = module.Platform;
    }],
    execute: function () {
      cclegacy._RF.push({}, "4d235N7gQVLVpIml6qal9Y0", "FarmEnterPreloader", undefined);
      var FARM_BUNDLE = Constant.bundle_type.Farm;
      /** 农场主界面 prefab，进入游戏首屏唯一必需的 UI 资源 */
      var FARM_PANEL = "ui/FarmPanel";

      /**
       * 进入农场首屏所需的贴图目录（整目录预加载）。
       * farmHall 仅预加载首屏少量贴图，见 FARM_HALL_FIRST_SCREEN。
       */
      var FARM_TEXTURE_DIRS = ["texture/farmLand",
      // 各等级土地
      "texture/farmFood",
      // 作物生长/成熟/收割
      "texture/farmSeed" // 种子栏 / 拖拽图标（auto-atlas）
      ];

      /** 首屏动态加载的 farmHall 贴图（对应 loadSpriteFrame 的 path + name） */
      var FARM_HALL_FIRST_SCREEN = [{
        dir: "texture/farmHall",
        name: "head_def"
      },
      // TopCurrency 默认头像
      {
        dir: "texture/farmHall",
        name: "farm_main1"
      },
      // 自家成熟收割图标
      {
        dir: "texture/farmHall",
        name: "farm_main3"
      },
      // 访客偷取图标
      {
        dir: "texture/farmHall",
        name: "xing0_resized"
      },
      // 图标星光闪烁
      {
        dir: "texture/farmHall",
        name: "huaban"
      } // 图标星光旋转底板
      ];

      /** 进入农场前必须就绪的配置项（oops.config 上的属性名） */
      var REQUIRED_CONFIG_KEYS = ["farm_land_config", "seed_config", "farm_level_config"];

      /** 单次资源任务超时（网络差时 Cocos 回调可能永不触发） */
      var LOAD_TIMEOUT_MS = 30000;

      /** 进度回调：finished/total 表示阶段 B 细粒度进度（total 固定为 PHASE_B_PROGRESS_SCALE） */

      /** 阶段 A 等待回调：true 表示正在等待 config + bundle，LoadingView 可显示 indeterminate */

      /**
       * 农场进入前资源预加载器。
       *
       * 调用时机：
       * 1. AppEntry.startBusinessFlow —— startEarlyPreload（阶段 A），与 WS 连接/登录并行
       * 2. LoadingView.start —— ensureAssetsReady（阶段 B），进度条映射为 A 20% + B 80%
       *
       * 加载策略：
       * - 阶段 A：Json/Config 与 Farm bundle 并行下载（进度条前 20%，等待期间 indeterminate）
       * - 阶段 B：FarmPanel + farmLand/farmFood/farmSeed 目录 + farmHall 首屏贴图（进度条 20%~100%，按子任务权重与 onProgress 平滑推进）
       */
      var FarmEnterPreloader = exports('FarmEnterPreloader', /*#__PURE__*/function () {
        function FarmEnterPreloader() {}
        /** 是否预加载贴图 */
        FarmEnterPreloader.shouldPreloadTextures = function shouldPreloadTextures() {
          var _Platform$getInstance;
          //有token才预加载贴图
          var token = (_Platform$getInstance = Platform.getInstance().getwebInAppConfig()) == null ? void 0 : _Platform$getInstance.token;
          return token != null && token !== "";
        }

        /**
         * 无有效登录信息时跳过贴图预加载（如编辑器未登录预览）；
         * 已登录则预加载首屏必需贴图，避免闪图。
         */;
        FarmEnterPreloader.getTextureDirsToPreload = function getTextureDirsToPreload() {
          return this.shouldPreloadTextures() ? FARM_TEXTURE_DIRS : [];
        };
        FarmEnterPreloader.resetPhaseBProgress = function resetPhaseBProgress() {
          this._segmentProgress = {
            panel: 0,
            land: 0,
            food: 0,
            seed: 0,
            hall: 0
          };
          this._phaseBReported = 0;
          this.notifyPhaseBProgress(0);
        }

        /** 按子任务权重汇总阶段 B 进度并单调上报 */;
        FarmEnterPreloader.recomputePhaseBProgress = function recomputePhaseBProgress() {
          var ratio;
          if (!this.shouldPreloadTextures()) {
            ratio = this._segmentProgress.panel;
          } else {
            var w = this.PHASE_B_WEIGHTS;
            ratio = this._segmentProgress.panel * w.panel + this._segmentProgress.land * w.land + this._segmentProgress.food * w.food + this._segmentProgress.seed * w.seed + this._segmentProgress.hall * w.hall;
          }
          var finished = Math.min(this.PHASE_B_PROGRESS_SCALE, Math.floor(ratio * this.PHASE_B_PROGRESS_SCALE));
          if (finished <= this._phaseBReported) {
            return;
          }
          this._phaseBReported = finished;
          this.notifyPhaseBProgress(finished);
        };
        FarmEnterPreloader.notifyPhaseBProgress = function notifyPhaseBProgress(finished) {
          var total = this.PHASE_B_PROGRESS_SCALE;
          for (var _iterator = _createForOfIteratorHelperLoose(this._progressListeners), _step; !(_step = _iterator()).done;) {
            var listener = _step.value;
            listener(finished, total);
          }
        };
        FarmEnterPreloader.setSegmentProgress = function setSegmentProgress(segment, ratio) {
          this._segmentProgress[segment] = Math.min(1, Math.max(0, ratio));
          this.recomputePhaseBProgress();
        }

        /**
         * 提前启动阶段 A（幂等，仅首次有效）。
         * 在 AppEntry.startBusinessFlow 中调用，使 bundle 下载与网络握手重叠，缩短总等待时间。
         */;
        FarmEnterPreloader.startEarlyPreload = function startEarlyPreload() {
          var _this = this;
          if (this._earlyPromise) {
            return;
          }
          this._earlyPromise = this.runEarlyPreload()["catch"](function (err) {
            _this.onEarlyPreloadFailed(err);
            return Promise.reject(err);
          });
        }

        /**
         * 等待阶段 B 完成，进度条仅反映 FarmPanel + 贴图预加载。
         * 若阶段 A 尚未启动会自动补启；阶段 A 可能已在登录期间完成。
         */;
        FarmEnterPreloader.ensureAssetsReady = function ensureAssetsReady(onProgress, onEarlyWaiting) {
          var _this2 = this;
          if (!this._earlyPromise) {
            this.startEarlyPreload();
          }
          if (this._assetsApplied) {
            if (onEarlyWaiting) {
              onEarlyWaiting(false);
            }
            if (onProgress) {
              var scale = this.PHASE_B_PROGRESS_SCALE;
              onProgress(scale, scale);
            }
            return Promise.resolve();
          }
          var unsubscribeProgress = null;
          var unsubscribeEarly = null;
          if (onEarlyWaiting) {
            unsubscribeEarly = this.onEarlyWaiting(onEarlyWaiting);
          }
          if (onProgress) {
            unsubscribeProgress = this.onProgress(onProgress);
          }
          if (!this._assetsPromise) {
            this.resetPhaseBProgress();
            this._assetsPromise = this.runAssetsPreload()["catch"](function (err) {
              _this2.onAssetsPreloadFailed(err);
              return Promise.reject(err);
            });
          }
          var cleanup = function cleanup() {
            unsubscribeProgress == null || unsubscribeProgress();
            unsubscribeEarly == null || unsubscribeEarly();
          };
          return this._assetsPromise.then(function () {
            cleanup();
          }, function (err) {
            cleanup();
            return Promise.reject(err);
          });
        }

        /**
         * 等待全部预加载完成（阶段 A + B）。
         * @deprecated 请使用 ensureAssetsReady；保留以兼容旧调用
         */;
        FarmEnterPreloader.ensureReady = function ensureReady(onProgress) {
          return this.ensureAssetsReady(onProgress);
        }

        /** 将阶段 B 步进进度映射到 Loading 进度条 20%~100% */;
        FarmEnterPreloader.mapAssetsProgress = function mapAssetsProgress(finished, total) {
          var assetsRatio = total > 0 ? finished / total : 0;
          return this.PROGRESS_EARLY_MAX + this.PROGRESS_ASSETS_WEIGHT * assetsRatio;
        }

        /** 预加载是否已全部完成（阶段 A + B） */;
        FarmEnterPreloader.isComplete = function isComplete() {
          return this._earlyPromise != null && this._assetsApplied;
        }

        /**
         * 加载卡住时由 LoadingView 调用：作废进行中的 Promise，以便重新发起下载。
         * 网络恢复后若旧请求永不回调，ensureAssetsReady 会复用挂起的 Promise 导致永久卡死。
         */;
        FarmEnterPreloader.resetStuckPreload = function resetStuckPreload() {
          if (!this._earlyComplete && this._earlyPromise) {
            this.onEarlyPreloadFailed(new Error("stuck early preload"));
          }
          if (!this._assetsApplied && this._assetsPromise) {
            this.onAssetsPreloadFailed(new Error("stuck assets preload"));
          }
        }

        /** 阶段 A 失败：清空 Promise 以便重试 */;
        FarmEnterPreloader.onEarlyPreloadFailed = function onEarlyPreloadFailed(err) {
          console.error("FarmEnterPreloader early failed:", err);
          this._earlyGeneration++;
          this._earlyPromise = null;
          this._earlyComplete = false;
          this.setEarlyWaiting(false);
        }

        /** 阶段 B 失败：清空 Promise 以便 LoadingView 重试 */;
        FarmEnterPreloader.onAssetsPreloadFailed = function onAssetsPreloadFailed(err) {
          console.error("FarmEnterPreloader assets failed:", err);
          this._assetsGeneration++;
          this._assetsPromise = null;
          this._phaseBReported = 0;
          this._segmentProgress = {
            panel: 0,
            land: 0,
            food: 0,
            seed: 0,
            hall: 0
          };
        };
        FarmEnterPreloader.withLoadTimeout = function withLoadTimeout(label, promise, ms) {
          if (ms === void 0) {
            ms = LOAD_TIMEOUT_MS;
          }
          return new Promise(function (resolve, reject) {
            var timer = setTimeout(function () {
              reject(new Error("FarmEnterPreloader timeout: " + label));
            }, ms);
            promise.then(function (value) {
              clearTimeout(timer);
              resolve(value);
            }, function (err) {
              clearTimeout(timer);
              reject(err);
            });
          });
        }

        /** 注册进度监听，返回取消订阅函数 */;
        FarmEnterPreloader.onProgress = function onProgress(listener) {
          var _this3 = this;
          this._progressListeners.add(listener);
          listener(this._phaseBReported, this.PHASE_B_PROGRESS_SCALE);
          return function () {
            _this3._progressListeners["delete"](listener);
          };
        }

        /** 注册阶段 A 等待监听，返回取消订阅函数 */;
        FarmEnterPreloader.onEarlyWaiting = function onEarlyWaiting(listener) {
          var _this4 = this;
          this._earlyWaitingListeners.add(listener);
          listener(this._earlyWaiting);
          return function () {
            _this4._earlyWaitingListeners["delete"](listener);
          };
        };
        FarmEnterPreloader.setEarlyWaiting = function setEarlyWaiting(waiting) {
          if (this._earlyWaiting === waiting) {
            return;
          }
          this._earlyWaiting = waiting;
          for (var _iterator2 = _createForOfIteratorHelperLoose(this._earlyWaitingListeners), _step2; !(_step2 = _iterator2()).done;) {
            var listener = _step2.value;
            listener(waiting);
          }
        }

        /** 阶段 A：配置与 Farm bundle 并行加载 */;
        FarmEnterPreloader.runEarlyPreload = /*#__PURE__*/
        function () {
          var _runEarlyPreload = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
            var gen;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  gen = this._earlyGeneration;
                  this.setEarlyWaiting(true);
                  _context.next = 4;
                  return Promise.all([this.loadConfig(), this.loadFarmBundle()]);
                case 4:
                  if (!(gen !== this._earlyGeneration)) {
                    _context.next = 6;
                    break;
                  }
                  return _context.abrupt("return");
                case 6:
                  this._earlyComplete = true;
                  this.setEarlyWaiting(false);
                case 8:
                case "end":
                  return _context.stop();
              }
            }, _callee, this);
          }));
          function runEarlyPreload() {
            return _runEarlyPreload.apply(this, arguments);
          }
          return runEarlyPreload;
        }()
        /**
         * 阶段 B：等待 bundle 就绪后，并行加载主界面 prefab 与首屏贴图。
         * FarmPanel 失败会 reject；贴图目录 / farmHall 单资源失败不阻断整体流程，仅打 warn。
         */;

        FarmEnterPreloader.runAssetsPreload = /*#__PURE__*/
        function () {
          var _runAssetsPreload = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
            var gen, tasks, _iterator3, _step3, dir;
            return _regeneratorRuntime().wrap(function _callee2$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  gen = this._assetsGeneration;
                  if (!this._earlyComplete) {
                    this.setEarlyWaiting(true);
                  }
                  _context2.next = 4;
                  return this._earlyPromise;
                case 4:
                  if (!(gen !== this._assetsGeneration)) {
                    _context2.next = 6;
                    break;
                  }
                  return _context2.abrupt("return");
                case 6:
                  this.setEarlyWaiting(false);
                  tasks = [this.loadFarmPanel()];
                  if (this.shouldPreloadTextures()) {
                    for (_iterator3 = _createForOfIteratorHelperLoose(this.getTextureDirsToPreload()); !(_step3 = _iterator3()).done;) {
                      dir = _step3.value;
                      tasks.push(this.preloadTextureDir(dir));
                    }
                    if (FARM_HALL_FIRST_SCREEN.length > 0) {
                      tasks.push(this.preloadHallFirstScreen());
                    }
                  }
                  _context2.next = 11;
                  return Promise.all(tasks);
                case 11:
                  if (!(gen !== this._assetsGeneration)) {
                    _context2.next = 13;
                    break;
                  }
                  return _context2.abrupt("return");
                case 13:
                  this.setSegmentProgress("panel", 1);
                  if (this.shouldPreloadTextures()) {
                    this.setSegmentProgress("land", 1);
                    this.setSegmentProgress("food", 1);
                    this.setSegmentProgress("seed", 1);
                    this.setSegmentProgress("hall", 1);
                  }
                  this._assetsApplied = true;
                case 16:
                case "end":
                  return _context2.stop();
              }
            }, _callee2, this);
          }));
          function runAssetsPreload() {
            return _runAssetsPreload.apply(this, arguments);
          }
          return runAssetsPreload;
        }() /** 预加载贴图目录，onProgress 驱动 land/food/seed 段进度 */;
        FarmEnterPreloader.preloadTextureDir = function preloadTextureDir(dir) {
          var _this5 = this;
          var segment = this.textureDirToSegment(dir);
          var loadPromise = new Promise(function (resolve) {
            oops.res.preloadDir(FARM_BUNDLE, dir, SpriteFrame, function (finished, total) {
              _this5.setSegmentProgress(segment, total > 0 ? finished / total : 0);
            }, function (err) {
              if (err) {
                console.warn("FarmEnterPreloader preload failed: " + dir, err);
              }
              _this5.setSegmentProgress(segment, 1);
              resolve();
            });
          });
          return this.withLoadTimeout("preloadDir " + dir, loadPromise);
        };
        FarmEnterPreloader.textureDirToSegment = function textureDirToSegment(dir) {
          if (dir === "texture/farmLand") {
            return "land";
          }
          if (dir === "texture/farmSeed") {
            return "seed";
          }
          return "food";
        }

        /** 预加载 farmHall 首屏少量贴图（替代整目录 preloadDir） */;
        FarmEnterPreloader.preloadHallFirstScreen = function preloadHallFirstScreen() {
          var _this6 = this;
          var items = FARM_HALL_FIRST_SCREEN;
          var done = 0;
          this.setSegmentProgress("hall", 0);
          var loadPromise = Promise.all(items.map(function (_ref) {
            var dir = _ref.dir,
              name = _ref.name;
            return oops.res.loadAsync(FARM_BUNDLE, dir + "/" + name + "/spriteFrame", SpriteFrame)["catch"](function (error) {
              console.warn("FarmEnterPreloader preload failed: " + dir + "/" + name, error);
            }).then(function () {
              done++;
              _this6.setSegmentProgress("hall", done / items.length);
            });
          })).then(function () {
            return undefined;
          });
          return this.withLoadTimeout("farmHall first screen", loadPromise);
        }

        /** 校验关键配置表是否已注册到 oops.config */;
        FarmEnterPreloader.validateRequiredConfig = function validateRequiredConfig() {
          for (var _i = 0, _REQUIRED_CONFIG_KEYS = REQUIRED_CONFIG_KEYS; _i < _REQUIRED_CONFIG_KEYS.length; _i++) {
            var key = _REQUIRED_CONFIG_KEYS[_i];
            var cfg = oops.config[key];
            if (cfg == null || cfg.config == null) {
              throw new Error("FarmEnterPreloader: required config missing: " + key);
            }
          }
        }

        /** 加载 GameFrame/Json/Config 下的农场配置表并注册到 oops.config */;
        FarmEnterPreloader.loadConfig = function loadConfig() {
          var _this7 = this;
          if (this._configApplied) {
            return Promise.resolve();
          }
          var loadPromise = new Promise(function (resolve, reject) {
            oops.res.loadDir("GameFrame", "Json/Config", function (err, assets) {
              if (err) {
                reject(new Error("FarmEnterPreloader: config load error: " + err));
                return;
              }
              if (!assets || assets.length === 0) {
                reject(new Error("FarmEnterPreloader: config load empty"));
                return;
              }
              try {
                for (var _iterator4 = _createForOfIteratorHelperLoose(assets), _step4; !(_step4 = _iterator4()).done;) {
                  var asset = _step4.value;
                  oops.config.init(asset.name, asset.json);
                }
                _this7.validateRequiredConfig();
                _this7._configApplied = true;
                resolve();
              } catch (e) {
                reject(e);
              }
            });
          });
          return this.withLoadTimeout("config", loadPromise);
        }

        /** 仅下载 Farm bundle，不预加载内部资源 */;
        FarmEnterPreloader.loadFarmBundle = function loadFarmBundle() {
          return this.withLoadTimeout("Farm bundle", oops.res.loadBundle(FARM_BUNDLE).then(function () {
            return undefined;
          }));
        }

        /** 加载并校验 FarmPanel prefab 是否进入 bundle 缓存 */;
        FarmEnterPreloader.loadFarmPanel = /*#__PURE__*/
        function () {
          var _loadFarmPanel = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
            var prefab, bundle;
            return _regeneratorRuntime().wrap(function _callee3$(_context3) {
              while (1) switch (_context3.prev = _context3.next) {
                case 0:
                  this.setSegmentProgress("panel", 0);
                  _context3.next = 3;
                  return this.withLoadTimeout(FARM_PANEL, oops.res.loadAsync(FARM_BUNDLE, FARM_PANEL, Prefab));
                case 3:
                  prefab = _context3.sent;
                  if (!(prefab == null)) {
                    _context3.next = 6;
                    break;
                  }
                  throw new Error("FarmEnterPreloader: " + FARM_PANEL + " load failed");
                case 6:
                  bundle = oops.res.getBundle(FARM_BUNDLE);
                  if (!(bundle == null || bundle.get(FARM_PANEL) == null)) {
                    _context3.next = 9;
                    break;
                  }
                  throw new Error("FarmEnterPreloader: " + FARM_PANEL + " not in bundle cache");
                case 9:
                  this.setSegmentProgress("panel", 1);
                case 10:
                case "end":
                  return _context3.stop();
              }
            }, _callee3, this);
          }));
          function loadFarmPanel() {
            return _loadFarmPanel.apply(this, arguments);
          }
          return loadFarmPanel;
        }();
        return FarmEnterPreloader;
      }());
      /** Loading 进度条：阶段 A 占 0~20% */
      FarmEnterPreloader.PROGRESS_EARLY_MAX = 0.2;
      /** Loading 进度条：阶段 B 占 20%~100% */
      FarmEnterPreloader.PROGRESS_ASSETS_WEIGHT = 0.8;
      /** 阶段 B 对内进度刻度（finished/total，便于 LoadingView 细粒度刷新） */
      FarmEnterPreloader.PHASE_B_PROGRESS_SCALE = 100;
      /** 阶段 B 各子任务权重（有贴图预加载时，合计为 1） */
      FarmEnterPreloader.PHASE_B_WEIGHTS = {
        panel: 0.12,
        land: 0.32,
        food: 0.32,
        seed: 0.12,
        hall: 0.12
      };
      /** 阶段 A：配置 + bundle */
      FarmEnterPreloader._earlyPromise = null;
      /** 阶段 A 代次：超时重试时作废进行中的 runEarlyPreload */
      FarmEnterPreloader._earlyGeneration = 0;
      /** 阶段 B：FarmPanel + 贴图 */
      FarmEnterPreloader._assetsPromise = null;
      /** 阶段 B 代次：超时重试时作废进行中的 runAssetsPreload */
      FarmEnterPreloader._assetsGeneration = 0;
      /** 配置表是否已写入 oops.config（避免重复 init） */
      FarmEnterPreloader._configApplied = false;
      /** 阶段 A 是否已全部完成 */
      FarmEnterPreloader._earlyComplete = false;
      /** 阶段 B 是否已全部完成 */
      FarmEnterPreloader._assetsApplied = false;
      /** 阶段 B 各子任务进度 0~1 */
      FarmEnterPreloader._segmentProgress = {
        panel: 0,
        land: 0,
        food: 0,
        seed: 0,
        hall: 0
      };
      /** 阶段 B 已上报的对内进度 finished（单调递增） */
      FarmEnterPreloader._phaseBReported = 0;
      /** LoadingView 等订阅阶段 B 进度的回调集合 */
      FarmEnterPreloader._progressListeners = new Set();
      /** 阶段 A 等待状态订阅 */
      FarmEnterPreloader._earlyWaitingListeners = new Set();
      FarmEnterPreloader._earlyWaiting = false;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmModel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './EventMessage.ts', './Constant.ts', './CommonHelper.ts'], function (exports) {
  var _createClass, cclegacy, oops, NetEvt, Constant, CommonHelper;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      NetEvt = module.NetEvt;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }],
    execute: function () {
      cclegacy._RF.push({}, "d6b9aeIiBRPsKLws96pGuX7", "FarmModel", undefined);

      /** 土地列表按 id 升序排序 */
      var land_sort_fun = function land_sort_fun(a, b) {
        return a.id - b.id;
      };

      // ── 协议回调（C2S 响应）──────────────────────────────────────

      var c2s = new Map([/** 请求农场用户信息 */
      ["req_farm_user_info", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          FarmModel.inst.visit_bio = data;
          if (data.left_quota != null) {
            FarmModel.inst.setStealLeftQuota(data.left_quota);
          }
          oops.message.dispatchEvent(NetEvt.req_farm_user_info, data);
        } else {
          oops.message.dispatchEvent(NetEvt.req_farm_user_info, data);
        }
      }], /** 请求农场开垦（单块） */
      ["req_farm_open_up", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.exp != null) {
            oops.login.setExp(Number(data.exp));
          }
          if (data.land_id != null) {
            var my_lands = FarmModel.inst.my_lands;
            for (var i = 0; i < my_lands.length; i++) {
              var land = my_lands[i];
              if (Number(land.id) === Number(data.land_id)) {
                FarmModel.inst.applyOpenedLandState(land);
                break;
              }
            }
          }
          if (data.cost_gold != null) {
            oops.login.decGold(data.cost_gold);
          }
          CommonHelper.toast("farm_tips_reclamation", true);
          oops.message.dispatchEvent(NetEvt.req_farm_open_up, data);
        }
      }], /** 请求农场批量开垦（土地卷） */
      ["req_farm_open_up_batch", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.exp != null) {
            oops.login.setExp(Number(data.exp));
          }
          if (data.open_ids != null) {
            var my_lands = FarmModel.inst.my_lands;
            for (var j = 0; j < data.open_ids.length; j++) {
              var open_id = Number(data.open_ids[j]);
              for (var i = 0; i < my_lands.length; i++) {
                if (Number(my_lands[i].id) === open_id) {
                  FarmModel.inst.applyOpenedLandState(my_lands[i]);
                  break;
                }
              }
            }
          }
          if (data.ticket_used != null && data.ticket_used > 0) {
            oops.bag.decProp({
              id: 1201,
              quantity: data.ticket_used
            });
          }
          CommonHelper.toast("farm_tips_reclamation", true);
          oops.message.dispatchEvent(NetEvt.req_farm_open_up_batch, data);
        }
      }], /** 请求农场升级土地 */
      ["req_farm_upgrade_land", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          var my_lands = FarmModel.inst.my_lands;
          for (var i = 0; i < my_lands.length; i++) {
            var land = my_lands[i];
            if (land.id == data.land_id) {
              land.food_id = 0;
              land.state = Constant.land_state.empty;
              land.level = data.level;
              break;
            }
          }
          if (data.exp != null) {
            oops.login.setExp(Number(data.exp));
          }
          if (data.cost_gold != null) {
            oops.login.decGold(data.cost_gold);
          }
          CommonHelper.toast("farm_tips_upland", true);
          oops.message.dispatchEvent(NetEvt.req_farm_upgrade_land, data);
        } else {
          oops.message.dispatchEvent(NetEvt.req_farm_upgrade_land, data);
        }
      }], /** 请求农场出售所有土地 */
      ["req_farm_sell_all_land", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.exp != null && Number(data.exp) > 0) {
            oops.login.setExp(Number(data.exp));
          }
          if (data.land_list != null) {
            for (var j = 0; j < data.land_list.length; j++) {
              FarmModel.inst.updateLandInfo(data.land_list[j]);
            }
          }
          if (data.add_gold != null) {
            oops.login.addGold(data.add_gold);
          }
        }
        oops.message.dispatchEvent(NetEvt.req_farm_sell_all_land, data);
      }], /** 请求农场出售所有土地预览信息 */
      ["req_farm_sell_all_land_info", function (data) {
        oops.message.dispatchEvent(NetEvt.req_farm_sell_all_land_info, data);
      }], /** 请求农场播种 */
      ["req_farm_sow", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.land_info != null) {
            FarmModel.inst.updateLandInfo(data.land_info);
          }
          if (data.cost_gold != null) {
            oops.login.decGold(data.cost_gold);
          }
          if (data.exp != null) {
            oops.login.setExp(Number(data.exp));
          }
          if (data.food_id != null) {
            oops.bag.decProp({
              id: data.food_id,
              quantity: 1
            });
          }
          oops.message.dispatchEvent(NetEvt.req_farm_sow, data);
        } else {
          oops.message.dispatchEvent(NetEvt.req_farm_sow, data);
        }
      }], /** 请求农场收获（自己收获或偷取他人） */
      ["req_farm_pick", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.exp != null && Number(data.exp) > 0) {
            oops.login.setExp(Number(data.exp), false);
          }
          if (data.uid != null && data.uid != oops.login.user_info.uid) {
            FarmModel.inst.updateVisitLandInfo(data.land_info);
          } else if (data.land_info != null) {
            FarmModel.inst.updateLandInfo(data.land_info);
          }
          if (data.rward != null && data.rward.length > 0) {
            oops.bag.addProps(data.rward);
          }
          if (data.add_gold != null && data.add_gold > 0) {
            oops.login.addGold(data.add_gold, false);
          }
          if (data.uid != null && data.uid != oops.login.user_info.uid && data.left_quota != null) {
            FarmModel.inst.setStealLeftQuota(data.left_quota);
          }
          oops.message.dispatchEvent(NetEvt.req_farm_pick, data);
        } else {
          oops.message.dispatchEvent(NetEvt.req_farm_pick, data);
        }
      }], /** 请求农场排行榜 */
      ["req_get_farm_rank", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.index == 1) {
            FarmModel.inst.rank_list = data.datas;
            FarmModel.inst.rank_total_num = data.len;
          } else {
            FarmModel.inst.rank_list = FarmModel.inst.rank_list.concat(data.datas);
          }
          oops.message.dispatchEvent(NetEvt.req_get_farm_rank, data);
        }
      }], /** 请求用户关注/取关 */
      ["req_user_follow", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          var rank_list = FarmModel.inst.rank_list || [];
          for (var i = 0; i < rank_list.length; i++) {
            if (rank_list[i].user_bio.account_id == data.follow_id) {
              rank_list[i].is_follow = data.type == 1;
              break;
            }
          }
        }
        oops.message.dispatchEvent(NetEvt.req_user_follow, data);
      }], /** 请求关注列表（分页） */
      ["req_follow_list", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          FarmModel.inst.cur_page_follow_list = data;
          var follow_list = FarmModel.inst.follow_list;
          if (follow_list == null) {
            follow_list = [];
          }
          if (FarmModel.inst.cur_page_follow_list && FarmModel.inst.cur_page_follow_list.index == 1) {
            follow_list = data.follows || [];
          } else {
            follow_list = follow_list.concat(data.follows || []);
          }
          for (var i = 0; i < follow_list.length; i++) {
            var item = follow_list[i];
            // 分页追加时 item 可能已是 { user_bio, farm_level }，不可再次整项包进 user_bio
            var user_bio = item.user_bio != null ? item.user_bio : item;
            var farm_level = item.farm_level != null ? item.farm_level : user_bio.farm_level;
            follow_list[i] = {
              user_bio: user_bio,
              is_follow: true,
              farm_level: farm_level,
              rank: i + 1
            };
          }
          FarmModel.inst.follow_list = follow_list;
          oops.message.dispatchEvent(NetEvt.req_follow_list, data);
        } else {
          FarmModel.inst.cur_page_follow_list = null;
          FarmModel.inst.follow_list = [];
          oops.message.dispatchEvent(NetEvt.req_follow_list, data);
        }
      }], /** 请求佣金概览 */
      ["req_commission_overview", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          oops.message.dispatchEvent(NetEvt.req_commission_overview, data);
        }
      }], /** 请求佣金每日列表 */
      ["req_commission_daily_list", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          oops.message.dispatchEvent(NetEvt.req_commission_daily_list, data);
        }
      }], /** 请求佣金团队成员（分页） */
      ["req_commission_team_members", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          FarmModel.inst.cur_page_farm_members = data;
          if (FarmModel.inst.farm_members_isFirstReq) {
            FarmModel.inst.farm_members_list = data.items;
          } else {
            FarmModel.inst.farm_members_list = FarmModel.inst.farm_members_list.concat(data.items);
          }
        } else {
          FarmModel.inst.cur_page_farm_members = null;
          FarmModel.inst.farm_members_list = [];
        }
        oops.message.dispatchEvent(NetEvt.req_commission_team_members, data);
      }], /** 请求佣金配置 */
      ["req_commission_config", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          oops.message.dispatchEvent(NetEvt.req_commission_config, data);
        }
      }], /** 请求农场一键收获（自己土地） */
      ["req_farm_pick_all", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.exp != null && Number(data.exp) > 0) {
            oops.login.setExp(Number(data.exp), false);
          }
          if (data.land_list != null && data.land_list.length > 0) {
            for (var i = 0; i < data.land_list.length; i++) {
              FarmModel.inst.updateLandInfo(data.land_list[i]);
            }
          }
          if (data.add_gold != null && Number(data.add_gold) > 0) {
            oops.login.addGold(data.add_gold, false);
          }
        }
        oops.message.dispatchEvent(NetEvt.req_farm_pick_all, data);
      }], /** 请求农场一键偷取（他人土地） */
      ["req_farm_steal_all", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.exp != null && Number(data.exp) > 0) {
            oops.login.setExp(Number(data.exp), false);
          }
          if (data.land_list != null && data.land_list.length > 0) {
            for (var i = 0; i < data.land_list.length; i++) {
              FarmModel.inst.updateVisitLandInfo(data.land_list[i]);
            }
          }
          if (data.add_gold != null && Number(data.add_gold) > 0) {
            oops.login.addGold(data.add_gold, false);
          }
          if (data.left_quota != null) {
            FarmModel.inst.setStealLeftQuota(data.left_quota);
          }
        }
        oops.message.dispatchEvent(NetEvt.req_farm_steal_all, data);
      }], /** 请求农场使用化肥 */
      ["req_farm_use_fertilizer", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.land_list != null && data.land_list.length > 0) {
            for (var i = 0; i < data.land_list.length; i++) {
              FarmModel.inst.updateLandInfo(data.land_list[i]);
            }
          }
        }
        oops.message.dispatchEvent(NetEvt.req_farm_use_fertilizer, data);
      }], /** 请求佣金提现 */
      ["req_commission_withdraw", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          if (data.gold != null && data.gold > 0) {
            oops.login.setGold(data.gold);
          }
          CommonHelper.toast("farm_commission_withdraw_success", true);
        }
        oops.message.dispatchEvent(NetEvt.req_commission_withdraw, data);
      }], /** 请求农场团队面板 */
      ["req_farm_team_panel", function (data) {
        oops.message.dispatchEvent(NetEvt.req_farm_team_panel, data);
      }], /** 请求农场资金页 */
      ["req_farm_fund_page", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          oops.message.dispatchEvent(NetEvt.req_farm_fund_page, data);
        }
      }], /** 请求农场资金页点赞 */
      ["req_farm_fund_page_like", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          oops.message.dispatchEvent(NetEvt.req_farm_fund_page_like, data);
        }
      }], /** 请求批量关注/取关用户 */
      ["req_user_follow_batch", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          oops.message.dispatchEvent(NetEvt.req_user_follow_batch, data);
        }
      }]]);

      // ── 协议回调（S2C 推送）──────────────────────────────────────

      var s2c = new Map([
      /**
       * 推送农场全量信息（自己或他人）。
       * 进入/切换农场、重连恢复时由服务端下发；本地会校正生长中→成熟状态。
       */
      ["push_farm_info", function (data) {
        data.land.sort(land_sort_fun);
        var is_my = data.uid == oops.login.user_info.uid;
        var is_reconnect_visit = FarmModel.inst.isReconnectingVisit();
        if (!is_my || !is_reconnect_visit) {
          FarmModel.inst.cur_uid = data.uid;
          FarmModel.inst.is_my_farm = is_my;
        }
        var cur_sever_t = oops.timer.getServerTime();
        for (var i = 0; i < data.land.length; i++) {
          if (data.land[i].enabled == 1) {
            var land_info = data.land[i];
            if (land_info.state == Constant.land_state.gowup) {
              var left_time = land_info.end_time - cur_sever_t;
              if (left_time <= 0) {
                land_info.state = Constant.land_state.mature;
              }
            }
          }
        }
        if (is_my) {
          if (!is_reconnect_visit) {
            FarmModel.inst.visit_bio = null;
            FarmModel.inst.visit_lands = [];
            FarmModel.inst.setStealLeftQuota(null);
          }
          var my_lands = [];
          for (var _i = 0; _i < data.land.length; _i++) {
            if (data.land[_i].enabled == 1) {
              my_lands.push(data.land[_i]);
            }
          }
          FarmModel.inst.my_lands = my_lands;
        } else {
          FarmModel.inst.visit_lands = data.land;
          if (is_reconnect_visit) {
            FarmModel.inst.clearReconnectVisitRestore();
          }
        }
        oops.message.dispatchEvent(NetEvt.push_farm_info, data);
      }], /** 推送膨胀种子显示状态、可否卖地等 user_info 扩展字段 */
      ["push_farm_seed_visibility", function (data) {
        var user_info = oops.login.user_info;
        if (user_info != null && user_info.uid == data.uid) {
          user_info.show_inflate_seed = data.show_inflate_seed;
          user_info.can_sell_land = data.can_sell_land;
          oops.message.dispatchEvent(NetEvt.push_farm_seed_visibility, data);
        }
      }]]);
      var FarmModel = exports('FarmModel', /*#__PURE__*/function () {
        function FarmModel() {
          // ── 农场场景状态 ──────────────────────────────────────
          /** 收获动画种子落点（UI 节点引用） */
          this.seed_pos = void 0;
          /** 收获动画金币落点（UI 节点引用） */
          this.gold_pos = void 0;
          /** 当前所在农场的 uid */
          this.cur_uid = "";
          /** 当前是否在自己的农场 */
          this.is_my_farm = true;
          /** 自己已开放的土地列表 */
          this.my_lands = void 0;
          /** 拜访他人农场时的用户摘要信息 */
          this.visit_bio = void 0;
          /** 拜访他人农场时的土地列表 */
          this.visit_lands = [];
          /** 拜访他人农场时的剩余偷取次数 */
          this.steal_left_quota = null;
          /** 断线重连期间正在恢复拜访他人农场（此期间忽略 push 自己农场） */
          this.is_reconnect_visit_pending = false;
          // ── 社交 / 排行榜 / 佣金列表 ──────────────────────────
          this.follow_list = void 0;
          /** 关注列表当前分页元信息 */
          this.cur_page_follow_list = void 0;
          this.rank_list = void 0;
          /** 排行榜总条数（服务端字段 len） */
          this.rank_total_num = void 0;
          /** 佣金团队成员列表 */
          this.farm_members_list = [];
          /** 佣金成员当前分页元信息 */
          this.cur_page_farm_members = void 0;
          this.farm_members_page_size = 30;
          this.farm_members_isFirstReq = true;
        }
        FarmModel.registProto = function registProto(network) {
          network.addProtoFun(c2s, s2c);
        }

        // ── 重置 ──────────────────────────────────────────────

        /** 登出/切场景时清空农场相关缓存 */;
        var _proto = FarmModel.prototype;
        _proto.onClear = function onClear() {
          this.seed_pos = null;
          this.gold_pos = null;
          this.cur_uid = "";
          this.is_my_farm = true;
          this.my_lands = null;
          this.visit_bio = null;
          this.visit_lands = [];
          this.steal_left_quota = null;
          this.follow_list = null;
          this.cur_page_follow_list = null;
          this.rank_list = null;
          this.rank_total_num = null;
          this.farm_members_list = [];
          this.cur_page_farm_members = null;
          this.farm_members_isFirstReq = true;
          this.is_reconnect_visit_pending = false;
        };
        // ── 土地本地同步 ──────────────────────────────────────
        /** 按服务端数据更新自己某块土地 */
        _proto.updateLandInfo = function updateLandInfo(change_land) {
          var my_lands = this.my_lands;
          var is_find = false;
          for (var i = 0; i < my_lands.length; i++) {
            var land = my_lands[i];
            if (land.id == change_land.id) {
              is_find = true;
              land.pre_food_id = land.food_id;
              land.level = change_land.level;
              land.food_id = change_land.food_id;
              land.begin_time = change_land.begin_time;
              land.end_time = change_land.end_time;
              land.output_score = change_land.output_score;
              land.valid_score = change_land.valid_score;
              land.can_steal = change_land.can_steal;
              land.state = change_land.state;
              break;
            }
          }
          if (!is_find) {
            oops.log.logModel("updateLandInfo not find " + JSON.stringify(change_land));
          }
        }

        /** 按服务端数据更新拜访农场某块土地 */;
        _proto.updateVisitLandInfo = function updateVisitLandInfo(change_land) {
          if (change_land == null) {
            oops.log.logModel("updateVisitLandInfo change_land is null");
            return;
          }
          var visit_lands = this.visit_lands;
          if (!Array.isArray(visit_lands)) {
            oops.log.logModel("updateVisitLandInfo visit_lands is invalid: " + JSON.stringify(visit_lands));
            return;
          }
          var is_find = false;
          for (var i = 0; i < visit_lands.length; i++) {
            var land = visit_lands[i];
            if (land.id == change_land.id) {
              is_find = true;
              land.pre_food_id = land.food_id;
              land.level = change_land.level;
              land.food_id = change_land.food_id;
              land.begin_time = change_land.begin_time;
              land.end_time = change_land.end_time;
              land.output_score = change_land.output_score;
              land.valid_score = change_land.valid_score;
              land.can_steal = change_land.can_steal;
              land.state = change_land.state;
              break;
            }
          }
          if (!is_find) {
            oops.log.logModel("updateVisitLandInfo not find " + JSON.stringify(change_land));
          }
        }

        /** 本地对齐「已开垦空地」状态（与 FarmLand.onOpenLand 一致） */;
        _proto.applyOpenedLandState = function applyOpenedLandState(land) {
          if (land == null) {
            return;
          }
          land.state = Constant.land_state.empty;
          land.level = 1;
          land.food_id = 0;
        }

        /** 获取第一块未开垦土地的 id，无则返回 0 */;
        _proto.getOpenLandId = function getOpenLandId(land_infos) {
          for (var i = 0; i < land_infos.length; i++) {
            var info = land_infos[i];
            if (info.state == Constant.land_state.unopen) {
              return info.id;
            }
          }
          return 0;
        }

        /**
         * 获取建议升级的土地：level 最小；同 level 时取 id 最小。
         * 已达最高等级配置时返回 undefined。
         */;
        _proto.getUpgradeLandInfo = function getUpgradeLandInfo(land_infos) {
          var farm_land_config = oops.config.farm_land_config.config;
          var pre_level = land_infos[0].level;
          var pre_land_info = land_infos[0];
          for (var i = 1; i < land_infos.length; i++) {
            var info = land_infos[i];
            if (pre_level > info.level || pre_level == info.level && pre_land_info.id > info.id) {
              pre_land_info = info;
              pre_level = info.level;
            }
          }
          if (pre_level < farm_land_config.length) {
            return pre_land_info;
          }
          return;
        }

        // ── UI 动画锚点 ───────────────────────────────────────
        ;

        _proto.setSeedPos = function setSeedPos(seed_pos) {
          this.seed_pos = seed_pos;
        };
        _proto.setGoldPos = function setGoldPos(gold_pos) {
          this.gold_pos = gold_pos;
        }

        // ── 关注分页 / 批量操作 ─────────────────────────────────

        /** 关注列表下一页页码；无更多数据时回到 1 */;
        _proto.getFollowNextPageIdx = function getFollowNextPageIdx() {
          if (this.cur_page_follow_list == null) {
            return 1;
          }
          if (this.cur_page_follow_list.index * this.cur_page_follow_list.page_size >= this.cur_page_follow_list.total) {
            return 1;
          }
          return this.cur_page_follow_list.index + 1;
        }

        /** type=1 已关注 id 列表，type=其他 未关注 id 列表 */;
        _proto.getUserFollowBatchIds = function getUserFollowBatchIds(type) {
          var follow_list = this.follow_list;
          if (follow_list == null) {
            return [];
          }
          if (type == 1) {
            return follow_list.filter(function (item) {
              return item.is_follow;
            }).map(function (item) {
              return item.user_bio.account_id;
            });
          }
          return follow_list.filter(function (item) {
            return !item.is_follow;
          }).map(function (item) {
            return item.user_bio.account_id;
          });
        }

        // ── 断线重连拜访恢复 ───────────────────────────────────
        ;

        _proto.beginReconnectVisitRestore = function beginReconnectVisitRestore() {
          this.is_reconnect_visit_pending = true;
        };
        _proto.clearReconnectVisitRestore = function clearReconnectVisitRestore() {
          this.is_reconnect_visit_pending = false;
        };
        _proto.isReconnectingVisit = function isReconnectingVisit() {
          return this.is_reconnect_visit_pending;
        }

        // ── 偷取次数 ───────────────────────────────────────────
        ;

        _proto.setStealLeftQuota = function setStealLeftQuota(quota) {
          this.steal_left_quota = quota == null ? null : Number(quota);
        }

        // ── 网络请求：农场基础 ─────────────────────────────────
        ;

        _proto.reqFarmUserInfo = function reqFarmUserInfo(account_id) {
          oops.net.sendData("req_farm_user_info", {
            account_id: account_id
          });
        };
        _proto.reqFarmOpenUp = function reqFarmOpenUp(land_id) {
          oops.net.sendData("req_farm_open_up", {
            land_id: land_id
          });
        }

        /** 批量使用土地卷开垦（空请求，由服务端按卷数量连续开垦） */;
        _proto.reqFarmOpenUpBatch = function reqFarmOpenUpBatch() {
          oops.net.sendData("req_farm_open_up_batch", null);
        };
        _proto.reqFarmUpgradeLand = function reqFarmUpgradeLand(land_id) {
          oops.net.sendData("req_farm_upgrade_land", {
            land_id: land_id
          });
        };
        _proto.reqFarmSellAllLand = function reqFarmSellAllLand() {
          oops.net.sendData("req_farm_sell_all_land", null);
        };
        _proto.reqFarmSellAllLandInfo = function reqFarmSellAllLandInfo() {
          oops.net.sendData("req_farm_sell_all_land_info", null);
        }

        // ── 网络请求：种植收获 ─────────────────────────────────
        ;

        _proto.reqFarmSow = function reqFarmSow(land_id, food_id) {
          oops.net.sendData("req_farm_sow", {
            land_id: land_id,
            food_id: food_id
          });
        };
        _proto.reqFarmPick = function reqFarmPick(uid, land_id) {
          oops.net.sendData("req_farm_pick", {
            uid: uid,
            land_id: land_id
          });
        };
        _proto.reqFarmPickAll = function reqFarmPickAll() {
          oops.net.sendData("req_farm_pick_all", null);
        };
        _proto.reqFarmStealAll = function reqFarmStealAll(uid) {
          oops.net.sendData("req_farm_steal_all", {
            uid: uid
          });
        };
        _proto.reqFarmUseFertilizer = function reqFarmUseFertilizer(prop_id) {
          if (prop_id === void 0) {
            prop_id = 3001;
          }
          oops.net.sendData("req_farm_use_fertilizer", {
            prop_id: prop_id
          });
        }

        // ── 网络请求：社交 ─────────────────────────────────────
        ;

        _proto.reqFarmRank = function reqFarmRank(page, refresh) {
          if (refresh === void 0) {
            refresh = false;
          }
          oops.net.sendData("req_get_farm_rank", {
            index: page,
            refresh: refresh
          });
        };
        _proto.reqUserFollow = function reqUserFollow(account_id, type) {
          oops.net.sendData("req_user_follow", {
            follow_id: account_id,
            type: type
          });
        };
        _proto.reqFollowList = function reqFollowList() {
          oops.net.sendData("req_follow_list", {
            index: this.getFollowNextPageIdx()
          });
        };
        _proto.reqUserFollowBatch = function reqUserFollowBatch(type) {
          var follow_ids = this.getUserFollowBatchIds(type);
          if (follow_ids.length == 0) {
            return;
          }
          oops.net.sendData("req_user_follow_batch", {
            follow_ids: follow_ids,
            type: type
          });
        }

        // ── 网络请求：佣金 / 团队 / 资金页 ─────────────────────
        ;

        _proto.reqCommissionOverview = function reqCommissionOverview() {
          oops.net.sendData("req_commission_overview", null);
        };
        _proto.reqCommissionDailyList = function reqCommissionDailyList(month) {
          oops.net.sendData("req_commission_daily_list", {
            month: month
          });
        };
        _proto.reqCommissionTeamMembers = function reqCommissionTeamMembers(idx, page_size, member_uid, query_date, sort_field, sort_order) {
          if (page_size === void 0) {
            page_size = FarmModel.inst.farm_members_page_size;
          }
          if (member_uid === void 0) {
            member_uid = null;
          }
          if (query_date === void 0) {
            query_date = null;
          }
          if (sort_field === void 0) {
            sort_field = 0;
          }
          if (sort_order === void 0) {
            sort_order = 0;
          }
          this.farm_members_isFirstReq = idx == 0;
          oops.net.sendData("req_commission_team_members", {
            idx: idx,
            page_size: page_size,
            member_uid: member_uid,
            query_date: query_date,
            sort_field: sort_field,
            sort_order: sort_order
          });
        };
        _proto.reqCommissionConfig = function reqCommissionConfig() {
          oops.net.sendData("req_commission_config", null);
        };
        _proto.reqCommissionWithdraw = function reqCommissionWithdraw() {
          oops.net.sendData("req_commission_withdraw", null);
        };
        _proto.reqFarmTeamPanel = function reqFarmTeamPanel() {
          oops.net.sendData("req_farm_team_panel", null);
        };
        _proto.reqFarmFundPage = function reqFarmFundPage() {
          oops.net.sendData("req_farm_fund_page", null);
        };
        _proto.reqFarmFundPageLike = function reqFarmFundPageLike() {
          oops.net.sendData("req_farm_fund_page_like", null);
        };
        _createClass(FarmModel, null, [{
          key: "inst",
          get: function get() {
            if (this._inst == null) {
              this._inst = new FarmModel();
            }
            return this._inst;
          }
        }]);
        return FarmModel;
      }());
      FarmModel._inst = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmPropConfig.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "bac69B6lENMQ7LUX5jS+Fxn", "FarmPropConfig", undefined);
      var PropConfig = function PropConfig() {
        //道具id
        this.prop_id = void 0;
        // 道具类型 1=seed,2=land_ticket,3=fertilizer,9=other
        this.prop_kind = void 0;
        // 冷却时间（秒） 
        this.cooldown_seconds = void 0;
      };
      var FarmPropConfig = exports('FarmPropConfig', function FarmPropConfig(config) {
        var _this = this;
        this.config = [];
        config.forEach(function (item) {
          var value = new PropConfig();
          value.prop_id = item.prop_id;
          value.prop_kind = item.prop_kind;
          value.cooldown_seconds = item.cooldown_seconds;
          _this.config.push(value);
        });
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FarmTaskOnceConfig.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "90dc9teyr1PYrFGbRnhMRH8", "FarmTaskOnceConfig", undefined);
      var FarmTaskOnceTask = function FarmTaskOnceTask() {
        /** 任务ID */
        this.task_id = void 0;
        /** 标题（兜底文案） */
        this.title = void 0;
        /** 事件类型（与后端上报/统计口径一致） */
        this.event_type = void 0;
        /** 道具奖励类型 1=seed,2=land_ticket,3=fertilizer,9=other */
        this.reward_prop_kind = void 0;
        /** 道具奖励ID */
        this.reward_prop_id = void 0;
        /** 道具奖励数量 */
        this.reward_prop_qty = void 0;
        /** 是否启用：1启用 0禁用 */
        this.enabled = void 0;
        /** 排序值（从小到大） */
        this.sort_order = void 0;
        /** 完成状态  0=未完成 1=可领取 2=已领取 */
        this.status = void 0;
        /** 完成数量 */
        this.count = void 0;
        /** 目标值（完成所需数量） */
        this.target_value = void 0;
      };
      var FarmTaskOnceConfig = exports('FarmTaskOnceConfig', function FarmTaskOnceConfig(config) {
        var _this = this;
        this.config = [];
        config.forEach(function (item) {
          var value = new FarmTaskOnceTask();
          value.task_id = item.task_id;
          value.title = item.title;
          value.event_type = item.event_type;
          value.target_value = item.target_value;
          value.reward_prop_id = item.reward_prop_id;
          value.reward_prop_qty = item.reward_prop_qty;
          value.enabled = item.enabled;
          value.sort_order = item.sort_order;
          _this.config.push(value);
        });
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FlowModel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './EventMessage.ts'], function (exports) {
  var _createClass, cclegacy, oops, NetEvt;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      NetEvt = module.NetEvt;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c17cb9fvf5DG7LMNL32oXJS", "FlowModel", undefined);

      // ── 协议回调 ──────────────────────────────────────────────

      var c2s = new Map([
      /**
       * 请求资金流水。
       * 成功时按 change_type 写入/追加 flows；失败时清空缓存并派发 req_money_flow_failed。
       */
      ["req_money_flow", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          FlowModel.inst.cur_page_money_flows = data;
          var money_flows = FlowModel.inst.money_flows;
          if (money_flows == null) {
            money_flows = {};
          }
          if (FlowModel.inst.isFirstReq) {
            money_flows[data.change_type] = data.flows || [];
          } else {
            var existed = money_flows[data.change_type] || [];
            var incoming = data.flows || [];
            money_flows[data.change_type] = existed.concat(incoming);
          }
          oops.message.dispatchEvent(NetEvt.req_money_flow, data);
        } else {
          FlowModel.inst.money_flows = {};
          FlowModel.inst.cur_page_money_flows = null;
          oops.message.dispatchEvent(NetEvt.req_money_flow_failed, data.error_code);
        }
      }]]);
      var s2c = new Map([]);
      var FlowModel = exports('FlowModel', /*#__PURE__*/function () {
        function FlowModel() {
          // ── 流水缓存 ──────────────────────────────────────────
          /**
           * 按 change_type 索引的流水列表。
           * change_type：0 全部 / 1 收入 / 2 支出（与 GameHistoryView 筛选一致）。
           */
          this.money_flows = {};
          /** 当前页响应元信息（idx、HasMore、flows 等） */
          this.cur_page_money_flows = void 0;
          /** 每页条数，默认 20 */
          this.page_size = 20;
          /** idx == 0 时为 true，表示覆盖而非追加当前 change_type 的列表 */
          this.isFirstReq = true;
        }
        FlowModel.registProto = function registProto(network) {
          network.addProtoFun(c2s, s2c);
        };
        var _proto = FlowModel.prototype;
        // ── 重置 ──────────────────────────────────────────────
        /** 登出/切场景时清空流水缓存 */
        _proto.onClear = function onClear() {
          this.money_flows = {};
          this.cur_page_money_flows = null;
          this.isFirstReq = true;
        }

        // ── 查询 ──────────────────────────────────────────────

        /** 获取指定筛选类型的已缓存流水列表 */;
        _proto.getMoneyFlows = function getMoneyFlows(change_type) {
          return this.money_flows[change_type];
        }

        /**
         * 下一页请求用的 idx；无更多数据时返回 0。
         * HasMore 由服务端在当前页响应中返回。
         */;
        _proto.getNextPageIdx = function getNextPageIdx() {
          if (this.cur_page_money_flows == null || this.cur_page_money_flows.HasMore == 0) {
            return 0;
          }
          return this.cur_page_money_flows.idx;
        }

        // ── 网络请求 ──────────────────────────────────────────

        /**
         * 请求资金流水。
         * @param money_type  货币类型（如 Constant.money_type.gold）
         * @param idx         分页游标，首屏传 0
         * @param change_type 筛选类型：0 全部 / 1 收入 / 2 支出
         * @param query_day   查询日期截止时间戳（字符串）
         */;
        _proto.reqMoneyFlow = function reqMoneyFlow(money_type, idx, change_type, query_day, page_size) {
          if (page_size === void 0) {
            page_size = this.page_size;
          }
          this.isFirstReq = idx == 0;
          oops.net.sendData("req_money_flow", {
            money_type: money_type,
            idx: idx,
            change_type: change_type,
            query_day: query_day,
            page_size: page_size
          });
        };
        _createClass(FlowModel, null, [{
          key: "inst",
          get: function get() {
            if (this._inst == null) {
              this._inst = new FlowModel();
            }
            return this._inst;
          }
        }]);
        return FlowModel;
      }());
      FlowModel._inst = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FormatUtil.ts", ['cc', './Oops.ts'], function (exports) {
  var cclegacy, oops;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c57b31ostZNdYH7TibVxRAa", "FormatUtil", undefined);
      var FormatUtil = exports('FormatUtil', /*#__PURE__*/function () {
        function FormatUtil() {}
        FormatUtil.padLeft = function padLeft(str, targetLength, padStr) {
          if (padStr === void 0) {
            padStr = "0";
          }
          var s = String(str);
          var len = Math.max(0, targetLength - s.length);
          if (len === 0) return s;
          var pad = "";
          while (pad.length < len) pad += padStr;
          if (pad.length > len) pad = pad.slice(0, len);
          return pad + s;
        };
        FormatUtil.padRight = function padRight(str, targetLength, padStr) {
          if (padStr === void 0) {
            padStr = "0";
          }
          var s = String(str);
          var len = Math.max(0, targetLength - s.length);
          if (len === 0) return s;
          var pad = "";
          while (pad.length < len) pad += padStr;
          if (pad.length > len) pad = pad.slice(0, len);
          return s + pad;
        };
        FormatUtil.formatTimesNumber = function formatTimesNumber(num) {
          if (num >= 1000000000) {
            return this.removeDotZero((num / 1000000000).toFixed(2)) + "B";
          } else if (num >= 1000000) {
            return this.removeDotZero((num / 1000000).toFixed(2)) + "M";
          } else if (num >= 1000) {
            return this.removeDotZero((num / 1000).toFixed(2)) + "K";
          } else {
            return this.removeDotZero(num.toFixed(2));
          }
        };
        FormatUtil.formatTimesNumberNoDot = function formatTimesNumberNoDot(num) {
          if (num >= 1000000000) {
            return (num / 1000000000).toFixed(0) + "B";
          } else if (num >= 1000000) {
            return (num / 1000000).toFixed(0) + "M";
          } else if (num >= 1000) {
            return (num / 1000).toFixed(0) + "K";
          } else {
            return num.toString();
          }
        };
        FormatUtil.formatNumberUnit = function formatNumberUnit(num, isDivide, start) {
          if (isDivide === void 0) {
            isDivide = true;
          }
          if (start === void 0) {
            start = 10;
          }
          var temp1 = num / Math.pow(10, start + 3);
          var temp2 = num / Math.pow(10, start);
          var unit_num = num;
          var unit = "";
          if (temp1 > 1) {
            var temp3 = num / 1000000;
            unit_num = Math.floor(temp3);
            unit = "M";
          } else if (temp2 > 1) {
            var _temp = num / 1000;
            unit_num = Math.floor(_temp);
            unit = "K";
          }
          if (isDivide) {
            return this.formatThreeDotNumber(unit_num) + unit;
          } else return unit_num.toString() + unit;
        }

        // 格式化数字，每隔三位加逗号
        ;

        FormatUtil.formatThreeDotNumber = function formatThreeDotNumber(num, fixed) {
          if (fixed === void 0) {
            fixed = 0;
          }
          if (fixed != 0) {
            return num.toFixed(fixed).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
          }
          return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        }

        /**
         * 移除小数末尾的0 包括1.00和1.20这样的情况，都会移除非0位后的所有0
         * @param num
         */;
        FormatUtil.removeDotZero = function removeDotZero(num) {
          return num.replace(/\.?0+$/, '');
        };
        FormatUtil.formatNum2 = function formatNum2(num) {
          if (num < 10) {
            return "0" + num;
          } else {
            return "" + num;
          }
        };
        FormatUtil.formatTime = function formatTime(second) {
          second = Math.floor(second);
          var H = Math.floor(second / 3600);
          second = second - H * 3600;
          var M = Math.floor(second / 60);
          second = second - M * 60;
          if (H > 0) {
            return FormatUtil.formatNum2(H) + ":" + FormatUtil.formatNum2(M) + ":" + FormatUtil.formatNum2(second);
          } else {
            return FormatUtil.formatNum2(M) + ":" + FormatUtil.formatNum2(second);
          }
        };
        FormatUtil.formatDate = function formatDate(timestamp, style) {
          if (style === void 0) {
            style = "yyyy-MM-dd HH:mm:ss";
          }
          if (timestamp == null) return "";
          switch (typeof timestamp) {
            case "string":
              timestamp = new Date(timestamp.replace(/-/g, "/"));
              break;
            case "number":
              timestamp = new Date(timestamp * 1000);
              break;
          }
          if (timestamp instanceof Date) {
            var dict = {
              "yyyy": timestamp.getFullYear(),
              "yy": ("0" + timestamp.getFullYear() % 100).slice(-2),
              "M": timestamp.getMonth() + 1,
              "d": timestamp.getDate(),
              "H": timestamp.getHours(),
              "m": timestamp.getMinutes(),
              "s": timestamp.getSeconds(),
              "MM": ("0" + (timestamp.getMonth() + 1)).slice(-2),
              "dd": ("0" + timestamp.getDate()).slice(-2),
              "HH": ("0" + timestamp.getHours()).slice(-2),
              "mm": ("0" + timestamp.getMinutes()).slice(-2),
              "ss": ("0" + timestamp.getSeconds()).slice(-2)
            };
            return style.replace(/(yyyy|yy?|MM?|dd?|HH?|ss?|mm?)/g, function (str) {
              return dict[str];
            });
          }
        }

        // 获取当前日期0点的时间戳
        ;

        FormatUtil.getZeroTimestamp = function getZeroTimestamp(date) {
          if (date == null) {
            date = new Date();
          } else {
            switch (typeof date) {
              case "number":
                date = new Date(date * 1000);
                break;
              case "string":
                date = new Date(date.replace(/-/g, "/"));
                break;
            }
          }
          date.setHours(0, 0, 0, 0);
          return Math.floor(date.getTime() / 1000);
        }

        // 获取当前日期24点的时间戳
        ;

        FormatUtil.getDayEndTimestamp = function getDayEndTimestamp(date) {
          if (date == null) {
            date = new Date();
            // date.setHours(23, 59, 59, 999)// 设置为当天23:59:59:999
          } else {
            switch (typeof date) {
              case "number":
                date = new Date(date * 1000);
                break;
              case "string":
                date = new Date(date.replace(/-/g, "/"));
                break;
            }
            date.setHours(23, 59, 59, 999); // 设置为当天23:59:59:999
          }

          return Math.floor(date.getTime() / 1000);
        }

        /**
         * 获取时区 格式为(GMT+08:00)
         */;
        FormatUtil.getTimezoneOffset = function getTimezoneOffset() {
          var offset = new Date().getTimezoneOffset();
          var hours = Math.abs(Math.floor(offset / 60));
          var minutes = Math.abs(offset % 60);
          var sign = offset > 0 ? '-' : '+';
          return "(GMT" + sign + FormatUtil.padLeft(hours.toString(), 2, "0") + ":" + FormatUtil.padLeft(minutes.toString(), 2, "0") + ")";
        };
        FormatUtil.reverseConvertDiamond = function reverseConvertDiamond(num) {
          return Math.floor(num * 1000000);
        };
        FormatUtil.convertDiamondByNumber = function convertDiamondByNumber(num) {
          return num / 1000000;
        }

        /** 服务端金币整型 -> 展示用数值 */;
        FormatUtil.convertGoldByNumber = function convertGoldByNumber(num) {
          return num / 100;
        };
        FormatUtil.convertShellByNumber = function convertShellByNumber(num) {
          return num / 1000000;
        };
        FormatUtil.convertDiamond = function convertDiamond(num, isFixed, fixedNum) {
          if (isFixed === void 0) {
            isFixed = true;
          }
          if (fixedNum === void 0) {
            fixedNum = 2;
          }
          if (isFixed) {
            var result = (num / 1000000).toFixed(fixedNum);
            if (result.match(/\.0+$/)) {
              return Math.floor(num / 1000000 + 0.1).toString();
            }
            return result;
          }
          // return (num / 1_000_000).toFixed(2);
          return (num / 1000000).toString();
        };
        FormatUtil.reverseConvertShell = function reverseConvertShell(num) {
          return Math.floor(num * 1000000);
        };
        FormatUtil.convertShell = function convertShell(num, isFixed, fixedNum) {
          if (isFixed === void 0) {
            isFixed = true;
          }
          if (fixedNum === void 0) {
            fixedNum = 2;
          }
          if (isFixed) {
            var result = (num / 1000000).toFixed(fixedNum);
            // 使用正则表达式判断小数点后0的个数
            if (result.match(/\.0+$/)) {
              return Math.floor(num / 1000000 + 0.1).toString();
            }
            return result;
          }
          return (num / 1000000).toString();
        };
        FormatUtil.convertShellNoDot = function convertShellNoDot(num, isFixed, dotNum) {
          if (isFixed === void 0) {
            isFixed = true;
          }
          if (isFixed) {
            var result = (num / 1000000).toFixed(dotNum);
            return result.endsWith(".00") ? Math.floor(num / 1000000).toString() : result;
          }
          return (num / 1000000).toString();
        }

        /** 服务端金币整型 -> 展示用字符串（除以 100，可选千分位、符号在货币前、货币符号） */;
        FormatUtil.convertGold = function convertGold(num, withCommas, showPlus, withCurrency) {
          if (withCommas === void 0) {
            withCommas = false;
          }
          if (showPlus === void 0) {
            showPlus = false;
          }
          if (withCurrency === void 0) {
            withCurrency = false;
          }
          var value = num / 100;
          if (withCurrency) {
            var currency = oops.config.game.currency;
            var numberStr = withCommas ? FormatUtil.formatWithCommas(Math.abs(value)) : Math.abs(value).toString();
            if (value > 0 && showPlus) {
              return '+' + currency + numberStr;
            }
            if (value < 0) {
              return '-' + currency + numberStr;
            }
            return currency + numberStr;
          }
          var result = withCommas ? FormatUtil.formatWithCommas(value) : value.toString();
          if (showPlus && value > 0) {
            result = '+' + result;
          }
          return result;
        };
        FormatUtil.toFixedNum = function toFixedNum(num, power_num) {
          // 1. 入参校验：非数字/负数位数 → 返回原数（或自定义默认值）
          if (typeof num !== 'number' || isNaN(num)) return num;
          var power = Math.max(Math.floor(Number(power_num)), 0); // 确保位数≥0

          // 2. 转为字符串，按小数点拆分，避免浮点数误差
          var numStr = num.toString();
          var _numStr$split = numStr.split("."),
            integerPart = _numStr$split[0],
            _numStr$split$ = _numStr$split[1],
            decimalPart = _numStr$split$ === void 0 ? "" : _numStr$split$;

          // 3. 处理小数部分：截取指定长度，不足补0
          var fixedDecimal = FormatUtil.padRight(decimalPart, power, "0").slice(0, power);

          // 4. 拼接结果：整数部分 + 小数点 + 处理后的小数部分
          var resultStr = power === 0 ? integerPart : integerPart + "." + fixedDecimal;

          // 5. 转回数字（确保类型正确）
          return Number(resultStr);
        };
        FormatUtil.formatTimestamp = function formatTimestamp(timestamp) {
          var date = new Date(timestamp * 1000);
          //月份从0开始
          var month = date.getMonth() + 1 < 10 ? '0' + (date.getMonth() + 1) : date.getMonth() + 1;
          var day = date.getDate() < 10 ? '0' + date.getDate() : date.getDate();
          var hours = date.getHours();
          var minutes = date.getMinutes();
          var seconds = date.getSeconds();
          return date.getFullYear() + "." + month + "." + day + " " + hours + ":" + minutes + ":" + seconds;
        };
        FormatUtil.isEmailValid = function isEmailValid(email) {
          var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(email);
        };
        FormatUtil.formatString = function formatString(str) {
          for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
            args[_key - 1] = arguments[_key];
          }
          return str.replace(/\{(\d+)\}/g, function (match, index) {
            return typeof args[index] !== "undefined" ? args[index] : match;
          });
        }

        /** 数字千分位格式化，如 1234567.89 -> 1,234,567.89 */;
        FormatUtil.formatWithCommas = function formatWithCommas(number) {
          var parts = number.toString().split('.');
          parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          return parts.join('.');
        };
        FormatUtil.getShowGoldStr = function getShowGoldStr(number) {
          number = number / 100;
          return FormatUtil.formatWithCommas(number);
        };
        return FormatUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/FuntionMap.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "3a40dsQRP9M7pkcvTTS6aBD", "FuntionMap", undefined);
      var ANDROID_CLASS = "com/cocos/game/AppActivity";
      var IOS_CLASS = "NativeOcClass";
      var ANDROID_FUNTION = {
        GET_MACHINE_CODE: {
          name: 'getMachineCode',
          sign: '()Ljava/lang/String;'
        },
        //获取设备码
        GET_WEBAPI_URL: {
          name: 'getWebApiUrl',
          sign: '()Ljava/lang/String;'
        },
        //获取接口域名
        GET_PACKAGE_CHANNL: {
          name: 'getPackageChannl',
          sign: '()I'
        },
        //获取渠道
        PHONE_VIBRATE: {
          name: 'phoneVibrate',
          sign: '(F)V'
        },
        //手机震动
        GET_GOOGLE_GAID: {
          name: 'getGoogleAdIdByTs',
          sign: '()Ljava/lang/String;'
        },
        //获取google广告id
        GET_ADJUST_ADID: {
          name: 'getAdjustAdId',
          sign: '()Ljava/lang/String;'
        },
        //获取adjust广告id
        UPLOAD_ADJUST_EVENT: {
          name: 'sendAdjustEvent',
          sign: '(Ljava/lang/String;)V'
        },
        //adjust 事件上报
        GET_ADJUST_NETWORK: {
          name: 'getAdjustNetWork',
          sign: '()Ljava/lang/String;'
        },
        //adjust 获取归因
        READ_TEXT_CLIPBOARD: {
          name: 'readTextFromClipboard',
          sign: '()Ljava/lang/String;'
        },
        //读取剪贴板内容
        GET_COMMON_INFO: {
          name: 'getCommonInfo',
          sign: '()Ljava/lang/String;'
        },
        //获取包Common
        GET_ROOT_SYSTEM: {
          name: 'getIsRootSystem',
          sign: '()Z'
        },
        //获取手机root状态
        GET_VPN_USED: {
          name: 'getIsVpnUsed',
          sign: '()Z'
        },
        //获取手机vpn开启状态
        GET_PKG_NAME: {
          name: 'getThisPackageName',
          sign: '()Ljava/lang/String;'
        },
        //获取包名

        OPEN_SHARE_URL: {
          name: 'openURL',
          sign: '(Ljava/lang/String;)V'
        },
        //打开分享链接 fb tg wa 用的都是同一个Android接口
        OPEN_NATIVESHARE_TEXT: {
          name: 'nativeShareText',
          sign: '(Ljava/lang/String;Ljava/lang/String;)V'
        },
        //打开Android原生分享

        // AF
        UPLOAD_AF_EVENT: {
          name: 'sendAppsFlyerEvent',
          sign: '(Ljava/lang/String;Ljava/lang/String;)V'
        },
        //AF 事件上报
        GET_AF_NETWORK: {
          name: 'getAppsFlyerNetWork',
          sign: '()Ljava/lang/String;'
        },
        //AF 获取归因
        GET_AF_ID: {
          name: 'getAppsflyerId',
          sign: '()Ljava/lang/String;'
        },
        //AFid

        GET_AF_OR_AD: {
          name: 'getUseSdkAfOrAd',
          sign: '()I'
        },
        //获取是AF或者AD

        GET_NET_WORK_MCC: {
          name: 'getMcc',
          sign: '()I'
        },
        //获取mcc号

        GET_FBC_INFO: {
          name: 'getFbcInfo',
          sign: '()Ljava/lang/String;'
        },
        //获取fbc号

        GET_FBP_INFO: {
          name: 'getFbpInfo',
          sign: '()Ljava/lang/String;'
        },
        //获取fbp号

        GET_GAMEID_INFO: {
          name: 'getGameIdInfo',
          sign: '()Ljava/lang/String;'
        },
        //获取gameid

        GET_APP_ONESIGNAL_ID: {
          name: 'getAppOneSignalID',
          sign: '()Ljava/lang/String;'
        },
        //获取AppOneSignalID

        GET_USER_ONESIGNAL_ID: {
          name: 'getUserOneSignalID',
          sign: '()Ljava/lang/String;'
        },
        //获取用户推送OneSignalID

        GET_SIM_CARD_COUNT: {
          name: 'getSimCardCount',
          sign: '()I'
        },
        //获取有几张SIM卡

        SEND_SMS: {
          name: 'sendSMS',
          sign: '(ILjava/lang/String;Ljava/lang/String;)V'
        },
        //发送短信

        SAVE_IMAGE: {
          name: 'SaveImageToPhoto',
          sign: '(Ljava/lang/String;)V'
        },
        //存图片

        GET_LANGUAGE_OPERATOR: {
          name: "getLanguageEnv",
          sign: "()Ljava/lang/String;"
        },
        IS_LUNAR_SETTING: {
          name: "isLunarSetting",
          sign: "()Z"
        },
        GET_SIM_OPERATOR: {
          name: "getSimOperator",
          sign: "()Ljava/lang/String;"
        },
        GET_NETWORK_OPERATOR: {
          name: "getNetworkOperator",
          sign: "()Ljava/lang/String;"
        },
        GET_COMMONINFO_JSON: {
          name: "getCommonInfoJson",
          sign: "()Ljava/lang/String;"
        },
        OPEN_YAP_SDK: {
          name: "openYapsdk",
          sign: "(Ljava/lang/String;)V"
        },
        GALLERY_GET_BASE64: {
          name: "openNativeGallery",
          sign: "()V"
        },
        //录音功能 用于录制和播放接口
        VOICE_START: {
          name: "startVoiceRecord",
          sign: "()V"
        },
        VOICE_STOP: {
          name: "stopVoiceRecord",
          sign: "(Ljava/lang/String;)V"
        },
        //参数为上传音频文件的服务器接口地址,空字符串代表删除录音(即取消录音操作)
        VOICE_PLAY: {
          name: "playVoiceRecord",
          sign: "(Ljava/lang/String;)V"
        },
        //参数为服务器上播放的音频地址

        //根据经纬度获取位置
        GET_MAPS_LOCATION: {
          name: "getAddressFromLocation",
          sign: "(Ljava/lang/String;Ljava/lang/String;)Ljava/lang/String;"
        }
      };
      var IOS_FUNTION = {
        GET_MACHINE_CODE: {
          name: "getMachineCode",
          sign: "()Ljava/lang/String;"
        }
      };
      var FunctionMap = exports('FunctionMap', {
        ANDROID_CLASS: ANDROID_CLASS,
        IOS_CLASS: IOS_CLASS,
        ANDROID_FUNTION: ANDROID_FUNTION,
        IOS_FUNTION: IOS_FUNTION
      });
      var NativeCallback = exports('NativeCallback', {
        GALLERY_GET_BASE64: 3001
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameComponent.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './EventDispatcher.ts', './ViewUtil.ts'], function (exports) {
  var _inheritsLoose, _createClass, cclegacy, _decorator, Component, oops, EventDispatcher, ViewUtil;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Component = module.Component;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      EventDispatcher = module.EventDispatcher;
    }, function (module) {
      ViewUtil = module.ViewUtil;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "e4fd2kGoTJGK4zcQQX8kDUx", "GameComponent", undefined);
      var ccclass = _decorator.ccclass;

      /** 游戏显示对象组件模板 */
      var GameComponent = exports('GameComponent', (_dec = ccclass("GameComponent"), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(GameComponent, _Component);
        function GameComponent() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          //#region 全局事件管理
          _this._event = null;
          //#endregion
          //#region 预制节点管理
          /** 摊平的节点集合（不能重名） */
          _this.nodes = new Map();
          //#endregion
          //#region 资源加载管理
          /** 资源路径 */
          _this.resPaths = new Map();
          _this.resPathsDir = new Map();
          return _this;
        }
        var _proto = GameComponent.prototype;
        /**
         * 注册全局事件
         * @param event       事件名
         * @param listener    处理事件的侦听器函数
         * @param object      侦听函数绑定的this对象
         */
        _proto.on = function on(event, listener, object) {
          this.event.on(event, listener, object);
        }

        /**
         * 移除全局事件
         * @param event      事件名
         */;
        _proto.off = function off(event) {
          this.event.off(event);
        }

        /**
         * 触发全局事件
         * @param event      事件名
         * @param args       事件参数
         */;
        _proto.dispatchEvent = function dispatchEvent(event, args) {
          if (args === void 0) {
            args = null;
          }
          this.event.dispatchEvent(event, args);
        };
        /** 通过节点名获取预制上的节点，整个预制不能有重名节点 */
        _proto.getNode = function getNode(name) {
          return this.nodes.get(name);
        }

        /** 平摊所有节点存到Map<string, Node>中通过get(name: string)方法获取 */;
        _proto.nodeTreeInfoLite = function nodeTreeInfoLite() {
          ViewUtil.nodeTreeInfoLite(this.node, this.nodes);
        };
        /**
         * 获取资源
         * @param path          资源路径
         * @param type          资源类型
         * @param bundleName    远程资源包名
         */
        _proto.getRes = function getRes(path, type, bundleName) {
          return oops.res.get(path, type, bundleName);
        }

        /** 异步加载资源 */;
        _proto.loadAsync = function loadAsync(bundleName, paths, type) {
          var _this2 = this;
          if (paths instanceof Array) {
            paths.forEach(function (path) {
              _this2.resPaths.set(path, oops.res.defaultBundleName);
            });
          } else {
            this.resPaths.set(bundleName, oops.res.defaultBundleName);
          }
          return oops.res.loadAsync(bundleName, paths, type);
        }

        /** 加载资源 */;
        _proto.load = function load(bundleName, paths, type, onProgress, onComplete) {
          var _this3 = this;
          if (paths instanceof Array) {
            paths.forEach(function (path) {
              _this3.resPaths.set(path, oops.res.defaultBundleName);
            });
          } else {
            this.resPaths.set(bundleName, oops.res.defaultBundleName);
          }
          oops.res.load(bundleName, paths, type, onProgress, onComplete);
        }

        /** 加载文件名中资源 */;
        _proto.loadDir = function loadDir(bundleName, dir, type, onProgress, onComplete) {
          if (typeof dir === "string") {
            this.resPathsDir.set(dir, oops.res.defaultBundleName);
          } else {
            this.resPathsDir.set(bundleName, oops.res.defaultBundleName);
          }
          oops.res.loadDir(bundleName, dir, type, onProgress, onComplete);
        }

        /** 释放一个资源 */;
        _proto.release = function release() {
          this.resPaths.forEach(function (value, key) {
            oops.res.release(key, value);
          });
          this.resPaths.clear();
          this.resPaths = null;
        }

        /** 释放一个文件夹的资源 */;
        _proto.releaseDir = function releaseDir() {
          this.resPathsDir.forEach(function (value, key) {
            oops.res.releaseDir(key, value);
          });
          this.resPathsDir.clear();
          this.resPathsDir = null;
        }
        //#endregion

        //#region 音频播放管理
        /**
         * 循环播放背景音乐 - 音频资源会在对象释放时自动释放
         * @param url       资源地址
         */;
        _proto.playMusic = function playMusic(url) {
          this.resPaths.set(url, oops.res.defaultBundleName);
          oops.audio.playerMusicLoop(url);
        }

        /**
         * 播放音效 - 音频资源会在对象释放时自动释放
         * @param url        资源地址
         */;
        _proto.playEffect = function playEffect(url) {
          this.resPaths.set(url, oops.res.defaultBundleName);
          oops.audio.playEffect(url);
        }
        //#endregion
        ;

        _proto.destroyEvent = function destroyEvent() {
          if (this._event) {
            this._event.destroy();
            this._event = null;
          }
        };
        _proto.onDestroy = function onDestroy() {
          // 释放消息对象
          this.destroyEvent();
          // 节点引用数据清除
          this.nodes.clear();

          // 自动释放资源
          this.release();
          this.releaseDir();
        };
        _createClass(GameComponent, [{
          key: "event",
          get: /** 全局事件管理器 */
          function get() {
            if (this._event == null) this._event = new EventDispatcher();
            return this._event;
          }
        }]);
        return GameComponent;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameConfig.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './env', './Oops.ts'], function (exports) {
  var _createClass, cclegacy, DEBUG, oops;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      DEBUG = module.DEBUG;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      cclegacy._RF.push({}, "1cddfbvxlNEHo5iGyfz33h8", "GameConfig", undefined);

      /* 游戏配置解析，对应 resources/config/config.json 配置 */
      var GameConfig = exports('GameConfig', /*#__PURE__*/function () {
        function GameConfig(config) {
          this.gameIP = void 0;
          this._channel = null;
          this._data = null;
          var data = config.json;
          this._data = Object.freeze(data);
          oops.log.logConfig(this._data, "游戏配置");
        }
        var _proto = GameConfig.prototype;
        _proto.setGameAddress = function setGameAddress(ip) {
          if (ip == null || ip == "") this.gameIP = this.websocketServer;else this.gameIP = ip;
        };
        _proto.getGameAddress = function getGameAddress() {
          return this.gameIP;
        }

        /** 支付渠道类型 */;
        _createClass(GameConfig, [{
          key: "version",
          get: /** 客户端版本号配置 */
          function get() {
            return this._data["config"]["version"];
          }
          /** 包名 */
        }, {
          key: "package",
          get: function get() {
            return this._data["config"]["package"];
          }
          /** 游戏每秒传输帧数 */
        }, {
          key: "frameRate",
          get: function get() {
            return this._data.config.frameRate;
          }
          /** 本地存储内容加密 key */
        }, {
          key: "localDataKey",
          get: function get() {
            return this._data.config.localDataKey;
          }
          /** 本地存储内容加密 iv */
        }, {
          key: "localDataIv",
          get: function get() {
            return this._data.config.localDataIv;
          }
          /** Http 服务器地址 */
        }, {
          key: "httpServer",
          get: function get() {
            return this._data.config.httpServer;
          }
          /** websocket 服务器地址 */
        }, {
          key: "websocketServer",
          get: function get() {
            return this._data.config.websocketServer;
          }
          /** 测试环境 Http 服务器地址（config.serverTest 为 true 时拉取 WS 列表） */
        }, {
          key: "httpServerTest",
          get: function get() {
            return this._data.config.httpServerTest;
          }
          /** 测试环境 websocket 服务器地址（config.serverTest 为 true 时 HTTP 失败兜底） */
        }, {
          key: "websocketServerTest",
          get: function get() {
            return this._data.config.websocketServerTest;
          }
          /** Http 请求超时时间 */
        }, {
          key: "httpTimeout",
          get: function get() {
            return this._data.config.httpTimeout;
          }
        }, {
          key: "channel",
          get: /** 客户端渠道号 */
          function get() {
            if (this._channel == null) this._channel = this._data.config.channel;
            return this._channel;
          }
          /** 是否 GM/调试能力（跟随 Cocos 构建：调试包 true，发布包 false） */,
          set: function set(channel) {
            this._channel = channel;
          }
        }, {
          key: "gm",
          get: function get() {
            return DEBUG;
          }
          /** 是否连测试服：读 config.serverTest */
        }, {
          key: "isTestServer",
          get: function get() {
            var _this$_data;
            var cfg = (_this$_data = this._data) == null || (_this$_data = _this$_data.config) == null ? void 0 : _this$_data.serverTest;
            if (typeof cfg === 'boolean') {
              return cfg;
            }
            return false;
          }
          /** 货币类型 */
        }, {
          key: "currency",
          get: function get() {
            return this._data.config.currency;
          }
          /** 获取当前客户端支持的语言类型 */
        }, {
          key: "language",
          get: function get() {
            return this._data.language.type || ["en"];
          }
          /** 获取当前客户端支持的语言 Json 配置路径 */
        }, {
          key: "languagePathJson",
          get: function get() {
            return this._data.language.path.json || "language/json";
          }
          /** 获取当前客户端支持的语言纹理配置路径 */
        }, {
          key: "languagePathTexture",
          get: function get() {
            return this._data.language.path.texture || "language/texture";
          }
          /** 是否启用远程资源 */
        }, {
          key: "bundleEnable",
          get: function get() {
            return this._data.bundle.enable;
          }
          /** 远程资源服务器地址 */
        }, {
          key: "bundleServer",
          get: function get() {
            return this._data.bundle.server;
          }
          /** 远程资源名 */
        }, {
          key: "bundleName",
          get: function get() {
            return this._data.bundle.name;
          }
          /** 远程资源版本号 */
        }, {
          key: "bundleVersion",
          get: function get() {
            return this._data.bundle.version;
          }
        }, {
          key: "data",
          get: /** 游戏配置数据 */
          function get() {
            return this._data;
          }
        }, {
          key: "isWebViewInApp",
          get: function get() {
            return this._data.config.isWebViewInApp;
          }
        }]);
        return GameConfig;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameFrame", ['./EffectEvent.ts', './EffectFinishedRelease.ts', './EffectSingleCase.ts', './MoveTo.ts', './AnimatorAnimation.ts', './AnimatorCustomization.ts', './AnimatorDragonBones.ts', './AnimatorSkeletal.ts', './AnimatorSpine.ts', './AnimatorSpineSecondary.ts', './AnimatorBase.ts', './AnimatorCondition.ts', './AnimatorController.ts', './AnimatorParams.ts', './AnimatorState.ts', './AnimatorStateLogic.ts', './AnimatorTransition.ts', './AppEntry.ts', './AudioEffect.ts', './AudioMusic.ts', './AsyncQueue.ts', './Collection.ts', './BreathingLightEffect.ts', './ButtonEffect.ts', './ButtonSimple.ts', './ButtonSound.ts', './ButtonTouchLong.ts', './CaptureScreenComp.ts', './Dropdown.ts', './DropdownItem.ts', './EditNumComponent.ts', './GameComponent.ts', './GridListView.ts', './IconSparkleHighlightEffect.ts', './LabelChange.ts', './LabelNumber.ts', './LabelTime.ts', './ListView.ts', './LoadingDotsLabel.ts', './SimpleListView.ts', './ToggleGroup.ts', './UIQRCode.ts', './VersionLabel.ts', './ZECLabel.ts', './index.ts', './DoublyLinkedList.ts', './GridScrollViewItem.ts', './ScrollViewItem.ts', './VirtualList.ts', './BuildTimeConstants.ts', './CommonParameter.ts', './Config.ts', './FarmPropConfig.ts', './FarmTaskOnceConfig.ts', './GameConfig.ts', './GameQueryConfig.ts', './GuideConfig.ts', './LandTypeConfig.ts', './LevelConfig.ts', './OpenLandConfig.ts', './PropConfig.ts', './SeedConfig.ts', './Constant.ts', './Event.ts', './EventDispatcher.ts', './EventMessage.ts', './MessageManager.ts', './index2.ts', './Language.ts', './LanguageData.ts', './LanguagePack.ts', './index6.ts', './FarmEnterPreloader.ts', './ResLoader.ts', './Logger.ts', './AudioManager.ts', './CommonHelper.ts', './RandomManager.ts', './StorageManager.ts', './TimerManager.ts', './index3.ts', './BagModel.ts', './FarmModel.ts', './FlowModel.ts', './LoginModel.ts', './ModelClear.ts', './ModelMgr.ts', './PingModel.ts', './ServerAddressModel.ts', './ShareModel.ts', './index5.ts', './CryptoWrapper.ts', './DownloadRemoteImg.ts', './FuntionMap.ts', './NativeHelper.ts', './NavigatePage.ts', './Platform.ts', './ScreenshotManager.ts', './call_navive.mjs', './index9.ts', './HttpRequest.ts', './NetInterface.ts', './NetMgr.ts', './WebSock.ts', './index4.ts', './netutils.mjs', './sproto.mjs', './Oops.ts', './Root.ts', './SoundNamePref.ts', './Timer.ts', './UIDef.ts', './UILayer.ts', './ResolutionAutoFit.ts', './UIInfo.ts', './UIMgr.ts', './index8.ts', './ArrayUtil.ts', './CameraUtil.ts', './EncryptUtil.ts', './FormatUtil.ts', './GameUtil.ts', './ImageUtil.ts', './JsonUtil.ts', './LayerUtil.ts', './MathUtil.ts', './ObjectUtil.ts', './OpenImgFile.ts', './PhysicsUtil.ts', './PlatformUtil.ts', './RegexUtil.ts', './RotateUtil.ts', './StringUtil.ts', './TimeUtil.ts', './Vec3Util.ts', './ViewUtil.ts', './index10.ts', './Variable.ts', './index7.ts'], function () {
  return {
    setters: [null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null],
    execute: function () {}
  };
});

System.register("chunks:///_virtual/GameQueryConfig.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './StringUtil.ts'], function (exports) {
  var _createClass, cclegacy, sys, oops, StringUtil;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      sys = module.sys;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      StringUtil = module.StringUtil;
    }],
    execute: function () {
      cclegacy._RF.push({}, "9c7a4EI3ExOY6Nbk+wjWSlb", "GameQueryConfig", undefined);

      /**
       * 获取和处理浏览器地址栏参数
       * @example
       * config.query.data.username
       */
      var GameQueryConfig = exports('GameQueryConfig', /*#__PURE__*/function () {
        /** 构造函数 */
        function GameQueryConfig() {
          this._data = null;
          if (!sys.isBrowser) {
            this._data = {};
            return;
          }
          this._data = this.parseUrl();
          if (!this._data["username"]) {
            this._data["username"] = StringUtil.guid();
          }
          oops.log.logConfig(this._data, "查询参数");
        }
        var _proto = GameQueryConfig.prototype;
        _proto.parseUrl = function parseUrl() {
          if (typeof window !== "object") return {};
          if (!window.document) return {};
          var url = window.document.location.href.toString();
          var u = url.split("?");
          if (typeof u[1] == "string") {
            u = u[1].split("&");
            var get = {};
            for (var i = 0, l = u.length; i < l; ++i) {
              var j = u[i];
              var x = j.indexOf("=");
              if (x < 0) {
                continue;
              }
              var key = j.substring(0, x);
              var value = j.substring(x + 1);
              get[decodeURIComponent(key)] = value && decodeURIComponent(value);
            }
            return get;
          } else {
            return {};
          }
        };
        _createClass(GameQueryConfig, [{
          key: "debug",
          get: /** 调试模式开关 */
          function get() {
            return this._data["debug"];
          }

          /** 玩家帐号名 */
        }, {
          key: "username",
          get: function get() {
            return this._data["username"];
          }

          /** 语言 */
        }, {
          key: "lang",
          get: function get() {
            return this._data["lang"] || "en";
          }
        }, {
          key: "data",
          get: /** 浏览器地址栏原始参数 */
          function get() {
            return this._data;
          }
        }]);
        return GameQueryConfig;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GameUtil.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './Constant.ts', './DownloadRemoteImg.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, isValid, oops, Constant, DownloadRemoteImg;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      isValid = module.isValid;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      DownloadRemoteImg = module.DownloadRemoteImg;
    }],
    execute: function () {
      cclegacy._RF.push({}, "bf682DBEFdI2Z1069rDVNj+", "GameUtil", undefined);
      var GameUtil = exports('GameUtil', /*#__PURE__*/function () {
        function GameUtil() {}
        GameUtil.set_sprite = function set_sprite(icon, name) {
          if (icon.spriteAtlas != null) {
            icon.changeSpriteFrameFromAtlas(name);
            //icon.spriteFrame = icon.spriteAtlas.getSpriteFrame(name)
          } else {
            console.error("set_sprite spriteAtlas is null");
          }
        };
        GameUtil.set_gender = function set_gender(icon, gender) {
          var name = gender == 1 ? "X_xb_nan" : "X_xb_nv";
          icon.changeSpriteFrameFromAtlas(name);
        };
        GameUtil.get_share_medal_level = function get_share_medal_level(level) {
          var name = "X_xunzhang_xiao_" + level;
          return name;
        };
        GameUtil.get_share_medal_level_big = function get_share_medal_level_big(level) {
          var name = "X_xunzhang_" + level;
          return name;
        };
        GameUtil.get_my_inviter_way_icon = function get_my_inviter_way_icon(way) {
          var name = this.my_inviter_way_icon[way];
          return name;
        };
        GameUtil.loadDefaultHeadSprite = function loadDefaultHeadSprite(icon, bundleName, fallbackGen) {
          if (bundleName === void 0) {
            bundleName = Constant.bundle_type.Farm;
          }
          if (!icon || !isValid(icon, true)) {
            return;
          }
          oops.res.loadSpriteFrame(icon, GameUtil.DEFAULT_HEAD_DIR, GameUtil.DEFAULT_HEAD_NAME, bundleName, fallbackGen == null ? undefined : function () {
            return GameUtil.canApplyHeadFallback(icon, fallbackGen);
          });
        };
        GameUtil.nextHeadFallbackGen = function nextHeadFallbackGen(icon) {
          var _GameUtil$_headFallba;
          var next = ((_GameUtil$_headFallba = GameUtil._headFallbackGen.get(icon)) != null ? _GameUtil$_headFallba : 0) + 1;
          GameUtil._headFallbackGen.set(icon, next);
          return next;
        };
        GameUtil.canApplyHeadFallback = function canApplyHeadFallback(icon, gen) {
          return GameUtil._headFallbackGen.get(icon) === gen;
        };
        GameUtil.invalidateHeadFallback = function invalidateHeadFallback(icon) {
          GameUtil.nextHeadFallbackGen(icon);
        };
        GameUtil.set_head_img = function set_head_img(icon, img_url, _face_id, bundleName) {
          if (bundleName === void 0) {
            bundleName = Constant.bundle_type.Farm;
          }
          if (!icon || !isValid(icon, true)) {
            return;
          }
          var fallback = {
            bundleName: bundleName
          };
          var url = img_url != null ? String(img_url).trim() : "";
          if (url === "") {
            GameUtil._spriteLoadedUrl["delete"](icon);
            var fallbackGen = GameUtil.nextHeadFallbackGen(icon);
            GameUtil.loadDefaultHeadSprite(icon, bundleName, fallbackGen);
            return;
          }
          var loadedUrl = GameUtil._spriteLoadedUrl.get(icon);
          if (loadedUrl === url && icon.spriteFrame) {
            return;
          }
          DownloadRemoteImg.setSpriteExpectedUrl(icon, url);
          if (loadedUrl !== url) {
            var _fallbackGen = GameUtil.nextHeadFallbackGen(icon);
            GameUtil.loadDefaultHeadSprite(icon, bundleName, _fallbackGen);
          }
          this.set_sprite_by_url(icon, url, fallback);
        };
        GameUtil.set_head_img_bio = function set_head_img_bio(icon, user_bio) {
          this.set_head_img(icon, user_bio.img_url, user_bio.face_id);
        };
        GameUtil.set_sprite_by_url = function set_sprite_by_url(icon, img_url, fallback) {
          if (!icon || !isValid(icon, true) || !icon.node || !isValid(icon.node, true)) {
            return;
          }
          DownloadRemoteImg.setSpriteExpectedUrl(icon, img_url);
          DownloadRemoteImg.imageLoadSprite(img_url, icon, function (success) {
            if (!isValid(icon, true)) {
              return;
            }
            if (success) {
              GameUtil._spriteLoadedUrl.set(icon, img_url);
              GameUtil.invalidateHeadFallback(icon);
              return;
            }
            GameUtil._spriteLoadedUrl["delete"](icon);
            if (fallback) {
              var gen = GameUtil.nextHeadFallbackGen(icon);
              GameUtil.loadDefaultHeadSprite(icon, fallback.bundleName, gen);
            }
          });
        }

        //分享背景
        ;

        GameUtil.get_share_bg_icon = function get_share_bg_icon(id) {
          return "pro_share_" + id;
        };
        GameUtil.getFarmLevel = function getFarmLevel(exp) {
          var _oops$config;
          exp = exp || 0;
          var list = (_oops$config = oops.config) == null || (_oops$config = _oops$config.farm_level_config) == null ? void 0 : _oops$config.config;
          if (!list || list.length === 0) return 1;

          // 直接遍历配置，避免用 length 推导 id（配置里可能包含 level=0 或不连续）
          var maxLevel = 1;
          for (var _iterator = _createForOfIteratorHelperLoose(list), _step; !(_step = _iterator()).done;) {
            var cfg = _step.value;
            if (!cfg) continue;
            // 0 级通常是占位/初始档，按需跳过
            if (cfg.id != null && cfg.id > maxLevel) maxLevel = cfg.id;
            if (cfg.id == null || cfg.id <= 0) continue;
            if (cfg.max == null) continue;
            if (exp < cfg.max) {
              return cfg.id;
            }
          }
          // 经验超过最后一档上限时，返回最大等级
          return maxLevel;
        };
        return GameUtil;
      }());
      /** 默认头像：Farm bundle texture/farmHall/head_def */
      GameUtil.DEFAULT_HEAD_DIR = "texture/farmHall";
      GameUtil.DEFAULT_HEAD_NAME = "head_def";
      /** 防止默认头像异步加载完成后覆盖已成功的远程图 */
      GameUtil._headFallbackGen = new WeakMap();
      /** 本会话已成功展示的远程头像 URL，避免重复 set_head_img 时闪回默认图 */
      GameUtil._spriteLoadedUrl = new WeakMap();
      GameUtil.my_inviter_way_icon = new Map([[1, "R_rj_fj"], [2, "R_rj_wx"], [3, "R_rj_zalo"]]);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GridListView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './GridScrollViewItem.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, Prefab, Node, ScrollView, NodePool, UITransform, Vec3, sys, instantiate, Component, GridScrollViewItem;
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
      Prefab = module.Prefab;
      Node = module.Node;
      ScrollView = module.ScrollView;
      NodePool = module.NodePool;
      UITransform = module.UITransform;
      Vec3 = module.Vec3;
      sys = module.sys;
      instantiate = module.instantiate;
      Component = module.Component;
    }, function (module) {
      GridScrollViewItem = module.GridScrollViewItem;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6;
      cclegacy._RF.push({}, "6c724/FdnxCqqzWezW4BDtF", "GridListView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var GridListView = exports('GridListView', (_dec = property(Prefab), _dec2 = property(Node), _dec3 = property(ScrollView), ccclass(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(GridListView, _Component);
        function GridListView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "itemTemplate", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "itemTempNode", _descriptor2, _assertThisInitialized(_this));
          /**
           * 滚动视图
           */
          _initializerDefineProperty(_this, "scrollView", _descriptor3, _assertThisInitialized(_this));
          /**
           * 用来约定item 之间的间距
           */
          _initializerDefineProperty(_this, "spacing", _descriptor4, _assertThisInitialized(_this));
          /**
           * 用来约定超过可见区域的额外显示项数,可以调整滚动时的平滑性.
           * 比可见元素多缓存3个, 缓存越多,快速滑动越流畅,但同时初始化越慢.
           */
          _initializerDefineProperty(_this, "spawnCount", _descriptor5, _assertThisInitialized(_this));
          /**
           * 设置ScrollView组件的滚动方向,即可自动适配 竖向/横向滚动.
           */
          _this.horizontal = false;
          /**
           * 是否需要自动初始化
           * 部分listview 需要动态设置template，等设置好后再手动调用init初始化
           */
          _initializerDefineProperty(_this, "initOnLoad", _descriptor6, _assertThisInitialized(_this));
          _this.content = null;
          _this.view = null;
          _this._items = new NodePool();
          // 记录当前填充在树上的索引. 用来快速查找哪些位置缺少item了.
          _this._filledIds = {};
          // 初始时即计算item的高度.因为布局时要用到.
          _this._itemHeight = 1;
          _this._itemWidth = 1;
          _this._itemsVisible = 1;
          _this.lastStartIndex = -1;
          _this.scrollTopNotifyed = false;
          _this.scrollBottomNotifyed = false;
          _this.pullDownCallback = null;
          _this.pullUpCallback = null;
          _this.onUpdateChildDateCB = void 0;
          _this.onUpdateDateCB = void 0;
          _this.rowCount = 0;
          _this.initialize = false;
          _this.dataSet = void 0;
          return _this;
        }
        var _proto = GridListView.prototype;
        _proto.onLoad = function onLoad() {
          if (this.initOnLoad) {
            this.init();
          }
        };
        _proto.start = function start() {};
        _proto.init = function init() {
          if (!this.initialize) {
            this.initView();
            this.addEvent();
            this.initialize = true;
          }
        };
        _proto.initView = function initView() {
          if (this.scrollView) {
            this.content = this.scrollView.content;
            this.view = this.scrollView.view;
            this.horizontal = this.scrollView.horizontal;
            var parentTransform = this.content.getParent().getComponent(UITransform);
            if (this.horizontal) {
              this.scrollView.vertical = false;
              this.content.getComponent(UITransform).anchorX = 0;
              this.content.getComponent(UITransform).anchorY = parentTransform.anchorY;
              this.content.position = new Vec3(0 - parentTransform.width * parentTransform.anchorX, 0, 0);
            } else {
              this.scrollView.vertical = true;
              this.content.getComponent(UITransform).anchorX = parentTransform.anchorX;
              this.content.getComponent(UITransform).anchorY = 1;
              this.content.position = new Vec3(0, parentTransform.height * parentTransform.anchorY, 0);
            }
          }
          var itemOne = this.getItem();
          this._items.put(itemOne);
          this._itemHeight = itemOne.getComponent(UITransform).height || 10;
          this._itemWidth = itemOne.getComponent(UITransform).width || 10;
          if (this.horizontal) {
            this._itemsVisible = Math.ceil(this.content.getParent().getComponent(UITransform).width / this._itemWidth);
          } else {
            this._itemsVisible = Math.ceil(this.content.getParent().getComponent(UITransform).height / this._itemHeight);
          }
        };
        _proto.getItemIndex = function getItemIndex(height) {
          return Math.floor(Math.abs(height / (this._itemHeight + this.spacing)));
        };
        _proto.getPositionInView = function getPositionInView(item) {
          var worldPos = item.getParent().getComponent(UITransform).convertToWorldSpaceAR(item.position);
          var viewPos = this.scrollView.node.getComponent(UITransform).convertToNodeSpaceAR(worldPos);
          return viewPos;
        }

        // 数据变更了需要进行更新UI显示, 可只更新某一条.
        ;

        _proto.notifyUpdate = function notifyUpdate(updateIndex) {
          var _this2 = this;
          if (this.content == null) {
            console.log("notifyUpdate", "this.content is null");
            return;
          }
          if (updateIndex && updateIndex.length > 0) {
            updateIndex.forEach(function (i) {
              if (_this2._filledIds.hasOwnProperty(i)) {
                delete _this2._filledIds[i];
              }
            });
          } else {
            Object.keys(this._filledIds).forEach(function (key) {
              delete _this2._filledIds[key];
            });
          }
          this.recycleAll();
          this.lastStartIndex = -1;
          if (this.horizontal) {
            var width = this.getDataCount() * (this._itemWidth + this.spacing) + this.spacing;
            if (width < this.view.width) this.content.getComponent(UITransform).width = this.view.width;else this.content.getComponent(UITransform).width = width;
          } else {
            var height = this.getDataCount() * (this._itemHeight + this.spacing) + this.spacing;
            if (height < this.view.height) this.content.getComponent(UITransform).height = this.view.height;else this.content.getComponent(UITransform).height = height;
            // this.content.getComponent(UITransform).height = this.getDataCount() * (this._itemHeight + this.spacing) + this.spacing; // get total content height
          }

          this.scrollView.scrollToTop();
        };
        _proto.scrollToTop = function scrollToTop(anim) {
          if (anim === void 0) {
            anim = false;
          }
          this.scrollView.scrollToTop(anim ? 1 : 0);
        };
        _proto.scrollToBottom = function scrollToBottom(anim) {
          if (anim === void 0) {
            anim = false;
          }
          this.scrollView.scrollToBottom(anim ? 1 : 0);
        };
        _proto.scrollToLeft = function scrollToLeft(anim) {
          if (anim === void 0) {
            anim = false;
          }
          this.scrollView.scrollToLeft(anim ? 1 : 0);
        };
        _proto.scrollToRight = function scrollToRight(anim) {
          if (anim === void 0) {
            anim = false;
          }
          this.scrollView.scrollToRight(anim ? 1 : 0);
        }

        // 下拉事件.
        ;

        _proto.pullDown = function pullDown(callback, this$) {
          this.pullDownCallback = callback.bind(this$);
        }

        // 上拉事件.
        ;

        _proto.pullUp = function pullUp(callback, this$) {
          this.pullUpCallback = callback.bind(this$);
        };
        _proto.update = function update(dt) {
          var startIndex = this.checkNeedUpdate();
          if (startIndex >= 0) {
            this.updateView(startIndex);
          }
        }

        // 向某位置添加一个item.
        ;

        _proto._layoutVertical = function _layoutVertical(child, posIndex) {
          this.content.addChild(child);
          // 增加一个tag 属性用来存储child的位置索引.
          child["_tag"] = posIndex;
          this._filledIds[posIndex] = posIndex;
          var trans = child.getComponent(UITransform);
          var height = trans.height;
          var posY = height * (1 - trans.anchorY);
          posY += posIndex * height;
          child.setPosition(0, -posY - this.spacing * (posIndex + 1));
          if (this.onUpdateChildDateCB != null) {
            this.onUpdateDateCB(posIndex, null, child);
            var _item = child.getComponent(GridScrollViewItem);
            for (var i = 0; i < this.rowCount; i++) {
              var index = posIndex * this.rowCount + i;
              if (posIndex < this.dataSet.length) {
                this.onUpdateChildDateCB(index, this.dataSet[index], _item.childItems[i]);
              } else {
                this.onUpdateChildDateCB(index, null, _item.childItems[i]);
              }
            }
          }
        }

        // 向某位置添加一个item.
        ;

        _proto._layoutHorizontal = function _layoutHorizontal(child, posIndex) {
          this.content.addChild(child);
          // 增加一个tag 属性用来存储child的位置索引.
          child["_tag"] = posIndex;
          this._filledIds[posIndex] = posIndex;
          var trans = child.getComponent(UITransform);
          var width = trans.width;
          var posX = width * (trans.anchorX + posIndex);
          child.setPosition(posX + this.spacing * posIndex, 0);
          if (this.onUpdateChildDateCB != null) {
            this.onUpdateDateCB(posIndex, null, child);
            var _item2 = child.getComponent(GridScrollViewItem);
            for (var i = 0; i < this.rowCount; i++) {
              var index = posIndex * this.rowCount + i;
              if (posIndex < this.dataSet.length) {
                this.onUpdateChildDateCB(index, this.dataSet[index], _item2.childItems[i]);
              } else {
                this.onUpdateChildDateCB(index, null, _item2.childItems[i]);
              }
            }
          }
        }

        // 获取可回收item
        ;

        _proto.getRecycleItems = function getRecycleItems(beginIndex, endIndex) {
          var _this3 = this;
          if (this.content == null) {
            return;
          }
          var children = this.content.children;
          var recycles = [];
          children.forEach(function (item) {
            if (item["_tag"] < beginIndex || item["_tag"] > endIndex) {
              recycles.push(item);
              delete _this3._filledIds[item["_tag"]];
            }
          });
          return recycles;
        };
        _proto.recycleAll = function recycleAll() {
          var _this4 = this;
          var children = this.content.children;
          if (children == undefined || children == null) {
            return;
          }
          this.content.removeAllChildren();
          children.forEach(function (item) {
            _this4._items.put(item);
          });
        }

        // 填充View.
        ;

        _proto.updateView = function updateView(startIndex) {
          var _this5 = this;
          var itemStartIndex = startIndex;
          // 比实际元素多3个.
          var itemEndIndex = itemStartIndex + this._itemsVisible + (this.spawnCount || 2);
          var totalCount = this.getDataCount();
          if (itemStartIndex >= totalCount) {
            return;
          }
          if (itemEndIndex > totalCount) {
            itemEndIndex = totalCount;
            if (itemStartIndex > 0 && !this.scrollBottomNotifyed) {
              this.notifyScrollToBottom();
              this.scrollBottomNotifyed = true;
            }
          } else {
            this.scrollBottomNotifyed = false;
          }

          // 回收需要回收的元素位置.向上少收一个.向下少收2个.
          var recyles = this.getRecycleItems(itemStartIndex - (this.spawnCount || 2), itemEndIndex);
          if (recyles != null) {
            recyles.forEach(function (item) {
              _this5._items.put(item);
            });
          }

          // 查找需要更新的元素位置.
          var updates = this.findUpdateIndex(itemStartIndex, itemEndIndex);

          // 更新位置.
          for (var _iterator = _createForOfIteratorHelperLoose(updates), _step; !(_step = _iterator()).done;) {
            var index = _step.value;
            var child = this.getItemNode(index);
            this.horizontal ? this._layoutHorizontal(child, index) : this._layoutVertical(child, index);
          }
        };
        _proto.getContentStartPos = function getContentStartPos() {
          var trans = this.content.getParent().getComponent(UITransform);
          if (this.horizontal) {
            return trans.width * trans.anchorX;
          } else {
            return trans.height * trans.anchorY;
          }
        }

        // 检测是否需要更新UI.
        ;

        _proto.checkNeedUpdate = function checkNeedUpdate() {
          var scroll = 0;
          var startPos = this.getContentStartPos();
          if (this.horizontal) {
            scroll = -this.content.position.x - startPos;
          } else {
            scroll = this.content.position.y - startPos;
          }
          var itemStartIndex = Math.floor(scroll / ((this.horizontal ? this._itemWidth : this._itemHeight) + this.spacing));
          if (itemStartIndex < 0 && !this.scrollTopNotifyed) {
            this.notifyScrollToTop();
            this.scrollTopNotifyed = true;
            return itemStartIndex;
          }
          // 防止重复触发topNotify.仅当首item不可见后才能再次触发
          if (itemStartIndex > 0) {
            this.scrollTopNotifyed = false;
          }
          if (this.lastStartIndex != itemStartIndex) {
            this.lastStartIndex = itemStartIndex;
            return itemStartIndex;
          }
          return -1;
        }

        // 查找需要补充的元素索引.
        ;

        _proto.findUpdateIndex = function findUpdateIndex(itemStartIndex, itemEndIndex) {
          var d = [];
          for (var i = itemStartIndex; i < itemEndIndex; i++) {
            if (this._filledIds.hasOwnProperty(i)) {
              continue;
            }
            d.push(i);
          }
          return d;
        };
        _proto.notifyScrollToTop = function notifyScrollToTop() {
          if (this.getDataCount() <= 0) {
            return;
          }
          if (this.pullDownCallback) {
            this.pullDownCallback();
          }
        };
        _proto.notifyScrollToBottom = function notifyScrollToBottom() {
          if (this.getDataCount() <= 0) {
            return;
          }
          if (this.pullUpCallback) {
            this.pullUpCallback();
          }
        };
        _proto.addEvent = function addEvent() {
          var _this6 = this;
          this.content.on(this.isMobile() ? Node.EventType.TOUCH_END : Node.EventType.MOUSE_UP, function () {
            _this6.scrollTopNotifyed = false;
            _this6.scrollBottomNotifyed = false;
          }, this);
          this.content.on(this.isMobile() ? Node.EventType.TOUCH_CANCEL : Node.EventType.MOUSE_LEAVE, function () {
            _this6.scrollTopNotifyed = false;
            _this6.scrollBottomNotifyed = false;
          }, this);
        };
        _proto.isMobile = function isMobile() {
          return sys.isMobile;
        };
        _proto.setUpdateDataFun = function setUpdateDataFun(cb, cb_child, rowCount) {
          this.onUpdateDateCB = cb;
          this.onUpdateChildDateCB = cb_child;
          this.rowCount = rowCount;
        };
        _proto.initDatas = function initDatas(datas) {
          this.dataSet = datas;
          this.notifyUpdate();
          this.updateView(0);
          //const startIndex = this.checkNeedUpdate();
          // if (startIndex >= 0) {
          //     this.updateView(startIndex);
          // }
        };

        _proto.reloadDatas = function reloadDatas() {
          this.notifyUpdate();
          this.updateView(0);
        };
        _proto.getDataCount = function getDataCount() {
          if (this.dataSet == null) {
            return 0;
          }
          return Math.ceil(this.dataSet.length / this.rowCount);
        };
        _proto.getItem = function getItem() {
          var item = this._items.get();
          if (item != null) {
            return item;
          }
          if (this.itemTemplate != null) {
            var itemNode = instantiate(this.itemTemplate);
            //itemNode.setParent(this.content)
            return itemNode;
          }
          if (this.itemTempNode != null) {
            var itemNode = instantiate(this.itemTempNode);
            //itemNode.setParent(this.content)
            return itemNode;
          }
          console.error("ListView getItem node is nul");
          return null;
        };
        _proto.getItemNode = function getItemNode(idx) {
          return this.getItem();
        };
        return GridListView;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "itemTemplate", [_dec], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "itemTempNode", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "scrollView", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "spacing", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "spawnCount", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "initOnLoad", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GridScrollViewItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Node, Component;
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
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "9a507mjrJlCqKugbrTT0kTd", "GridScrollViewItem", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var GridScrollViewItem = exports('GridScrollViewItem', (_dec = ccclass('GridScrollViewItem'), _dec2 = property(Node), _dec(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(GridScrollViewItem, _Component);
        function GridScrollViewItem() {
          var _this;
          for (var _len3 = arguments.length, args = new Array(_len3), _key3 = 0; _key3 < _len3; _key3++) {
            args[_key3] = arguments[_key3];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "childItems", _descriptor, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = GridScrollViewItem.prototype;
        /**索引 */
        //private index: number = 0;
        /**自己的索引 */
        //private selfIndex: number = 0;
        /**点击回调 */
        //private clickCallback: VirtualScrollViewClickCallback = null;
        /**
         * @description: 当附加到一个激活的节点上或者其节点第一次激活时候调用
         * @return {*}
         */
        _proto.onLoad = function onLoad() {
          this.node.on(Node.EventType.TOUCH_END, this.onHander, this);
        }

        /**
         * @description: 点击事件
         * @param {cc} event
         * @return {*}
         */;
        _proto.onHander = function onHander(event) {
          //const name: string = event.target.name;
        }

        // /**
        //  * @description: 生命周期方法
        //  * @param {number} index
        //  * @param {*} data
        //  * @param {VirtualScrollViewClickCallback} clickCallback
        //  * @return {*}
        //  */
        // public virtualScrollViewData(index: number, data: {}, clickCallback: VirtualScrollViewClickCallback) {
        //     this.index = index;
        //     this.clickCallback = clickCallback;
        //     this.node.getChildByName('itemLabel').getComponent(cc.Label).string = String(this.index);
        // }
        ;

        _proto.onUpdateData = function onUpdateData(index, data) {
          //this.index = index;
          //this.data = data;
        };
        return GridScrollViewItem;
      }(Component), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "childItems", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/GuideConfig.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "271a4teoLNECJdEuSQFAYem", "GuideConfig", undefined);
      var Guide = function Guide() {
        // ID
        this.id = void 0;
        // 引导次数
        this.count = void 0;
        // 引导语句1
        this.word1 = void 0;
        // 引导语句2
        this.word2 = void 0;
        // 引导类型
        this.type = void 0;
        // 下一步引导
        this.next = void 0;
        // 箭头朝向（1向上，2向下, 0没有）
        this.direction = void 0;
        // 延迟时间
        this.delay = void 0;
        // 框对应所在面板
        this.name = void 0;
        // 点击区域对应的名字
        this.guideName = void 0;
      };
      var GuideConfig = exports('GuideConfig', function GuideConfig(config) {
        var _this = this;
        this.config = [];
        config.forEach(function (item) {
          var value = new Guide();
          value.id = item.id;
          value.count = item.count;
          value.word1 = item.word1;
          value.word2 = item.word2;
          value.type = item.type;
          value.next = item.next;
          value.direction = item.direction;
          value.delay = item.delay;
          value.name = item.name;
          value.guideName = item.guideName;
          _this.config.push(value);
        });
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/HttpRequest.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, error, warn;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      error = module.error;
      warn = module.warn;
    }],
    execute: function () {
      cclegacy._RF.push({}, "689b1EGqCpG4o5pb8RR2NSI", "HttpRequest", undefined);

      /** 当前请求地址集合 */
      var urls = {};
      /** 请求参数 */
      var reqparams = {};
      /** 请求事件 */
      var HttpEvent = exports('HttpEvent', /*#__PURE__*/function (HttpEvent) {
        HttpEvent["NO_NETWORK"] = "http_request_no_network";
        HttpEvent["UNKNOWN_ERROR"] = "http_request_unknown_error";
        HttpEvent["TIMEOUT"] = "http_request_timout";
        return HttpEvent;
      }({}));

      /**
       * HTTP请求返回值
       */
      var HttpReturn = exports('HttpReturn', function HttpReturn() {
        /** 是否请求成功 */
        this.isSucc = false;
        /** 请求返回数据 */
        this.res = void 0;
        /** 请求错误数据 */
        this.err = void 0;
      });
      var HttpMethod = /*#__PURE__*/function (HttpMethod) {
        HttpMethod["GET"] = "GET";
        HttpMethod["POST"] = "POST";
        HttpMethod["PUT"] = "PUT";
        return HttpMethod;
      }(HttpMethod || {});
      /** HTTP请求 */
      var HttpRequest = exports('HttpRequest', /*#__PURE__*/function () {
        function HttpRequest() {
          /** 服务器地址 */
          this.server = "";
          /** 请求超时时间 */
          this.timeout = 10000;
          /** 自定义请求头信息 */
          this.header = new Map();
          this.formData = void 0;
        }
        var _proto = HttpRequest.prototype;
        /**
         * 添加自定义请求头信息
         * @param name  信息名
         * @param value 信息值
         */
        _proto.addHeader = function addHeader(name, value) {
          this.header.set(name, value);
        };
        _proto.setFormData = function setFormData(data) {
          this.formData = data;
        }

        /**
         * HTTP GET请求
         * @param name                  协议名
         * @param onComplete            请求完整回调方法
         * @param params                查询参数
         * @example
        var param = '{"uid":12345}'
        var complete = (ret: HttpReturn) => {
            console.log(ret.res);
        }
        oops.http.getWithParams(name, complete, param);
         */;
        _proto.get = function get(name, onComplete, params) {
          if (params === void 0) {
            params = null;
          }
          this.sendRequest(name, params, HttpMethod.GET, onComplete);
        }

        /**
         * HTTP GET请求
         * @param name                  协议名
         * @param params                查询参数
         * @example 
        var txt = await oops.http.getAsync(name);
        if (txt.isSucc) {
            console.log(txt.res);
        }
         */;
        _proto.getAsync = function getAsync(name, params) {
          var _this = this;
          if (params === void 0) {
            params = null;
          }
          return new Promise(function (resolve, reject) {
            _this.sendRequest(name, params, HttpMethod.GET, function (ret) {
              resolve(ret);
            });
          });
        }

        /**
         * HTTP GET请求非文本格式数据
         * @param name                  协议名
         * @param onComplete            请求完整回调方法
         * @param params                查询参数
         */;
        _proto.getByArraybuffer = function getByArraybuffer(name, onComplete, params) {
          if (params === void 0) {
            params = null;
          }
          this.sendRequest(name, params, HttpMethod.GET, onComplete, 'arraybuffer', false);
        }

        /**
         * HTTP GET请求非文本格式数据
         * @param name                  协议名
         * @param params                查询参数
         * @returns Promise<any>
         */;
        _proto.getAsyncByArraybuffer = function getAsyncByArraybuffer(name, params) {
          var _this2 = this;
          if (params === void 0) {
            params = null;
          }
          return new Promise(function (resolve, reject) {
            _this2.sendRequest(name, params, HttpMethod.GET, function (ret) {
              resolve(ret);
            }, 'arraybuffer', false);
          });
        }

        /**
         * HTTP POST请求
         * @param name                  协议名
         * @param params                查询参数
         * @param onComplete      请求完整回调方法
         * @example
        var param = '{"LoginCode":"donggang_dev","Password":"e10adc3949ba59abbe56e057f20f883e"}'
        var complete = (ret: HttpReturn) => {
            console.log(ret.res);
        }
        oops.http.post(name, complete, param);
         */;
        _proto.post = function post(name, onComplete, params) {
          if (params === void 0) {
            params = null;
          }
          this.sendRequest(name, params, HttpMethod.POST, onComplete);
        }

        /**
         * HTTP POST请求
         * @param name                  协议名
         * @param params                查询参数
         */;
        _proto.postAsync = function postAsync(name, params) {
          var _this3 = this;
          if (params === void 0) {
            params = null;
          }
          return new Promise(function (resolve, reject) {
            _this3.sendRequest(name, params, HttpMethod.POST, function (ret) {
              resolve(ret);
            });
          });
        };
        _proto.put = function put(name, onComplete) {
          this.sendRequest(name, null, HttpMethod.PUT, onComplete);
        }

        /**
         * 取消请求中的请求
         * @param name     协议名
         */;
        _proto.abort = function abort(name) {
          var xhr = urls[this.server + name];
          if (xhr) {
            xhr.abort();
          }
        }

        /**
         * 获得字符串形式的参数
         * @param params 参数对象
         * @returns 参数字符串
         */;
        _proto.getParamString = function getParamString(params) {
          var result = "";
          for (var name in params) {
            var data = params[name];
            if (data instanceof Object) {
              for (var key in data) result += key + "=" + data[key] + "&";
            } else {
              result += name + "=" + data + "&";
            }
          }
          return result.substring(0, result.length - 1);
        }

        /**
         * Http请求
         * @param name(string)              请求地址
         * @param params(JSON)              请求参数
         * @param method(string)            是否为POST方式
         * @param callback(function)        请求成功回调
         * @param responseType(string)      响应类型
         * @param isOpenTimeout(boolean)    是否触发请求超时错误
         */;
        _proto.sendRequest = function sendRequest(name, params, method, onComplete, responseType, isOpenTimeout) {
          var _this4 = this;
          if (isOpenTimeout === void 0) {
            isOpenTimeout = true;
          }
          if (name == null || name == '') {
            error("请求地址不能为空");
            return;
          }
          var url,
            newUrl,
            paramsStr = "";
          if (name.toLocaleLowerCase().indexOf("http") == 0) {
            url = name;
          } else {
            url = this.server + name;
          }
          if (params) {
            paramsStr = this.getParamString(params);
            if (url.indexOf("?") > -1) newUrl = url + "&" + paramsStr;else newUrl = url + "?" + paramsStr;
          } else {
            newUrl = url;
          }
          if (urls[newUrl] != null && reqparams[newUrl] == paramsStr) {
            warn("\u5730\u5740\u3010" + url + "\u3011\u5DF2\u6B63\u5728\u8BF7\u6C42\u4E2D\uFF0C\u4E0D\u80FD\u91CD\u590D\u8BF7\u6C42");
            return;
          }
          var xhr = new XMLHttpRequest();

          // 防重复请求功能
          urls[newUrl] = xhr;
          reqparams[newUrl] = paramsStr;
          if (method == HttpMethod.GET) {
            xhr.open("GET", newUrl);
          } else if (method == HttpMethod.POST) {
            xhr.open("POST", url);
          } else {
            xhr.open(method, url);
          }

          // 添加自定义请求头信息
          for (var _iterator = _createForOfIteratorHelperLoose(this.header), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              key = _step$value[0],
              value = _step$value[1];
            xhr.setRequestHeader(key, value);
          }

          // 请求超时
          if (isOpenTimeout) {
            xhr.timeout = this.timeout;
            xhr.ontimeout = function () {
              _this4.deleteCache(newUrl);
              ret.isSucc = false;
              ret.err = HttpEvent.TIMEOUT; // 超时
              onComplete(ret);
            };
          }

          // 响应结果
          var ret = new HttpReturn();
          xhr.onloadend = function () {
            if (xhr.status == 500) {
              _this4.deleteCache(newUrl);
              ret.isSucc = false;
              ret.err = HttpEvent.NO_NETWORK; // 断网
              onComplete(ret);
            }
          };
          xhr.onerror = function () {
            _this4.deleteCache(newUrl);
            ret.isSucc = false;
            if (xhr.readyState == 0 || xhr.readyState == 1 || xhr.status == 0) {
              ret.err = HttpEvent.NO_NETWORK; // 断网
              if (typeof window !== "undefined" && window.location) {
                warn("[HttpRequest] NO_NETWORK origin=" + window.location.origin + " url=" + newUrl);
              }
            } else {
              ret.err = HttpEvent.UNKNOWN_ERROR; // 未知错误
            }

            onComplete(ret);
          };
          xhr.onreadystatechange = function () {
            if (xhr.readyState != 4) return;
            _this4.deleteCache(newUrl);
            if (xhr.status == 200 && onComplete) {
              ret.isSucc = true;
              if (responseType == 'arraybuffer') {
                xhr.responseType = responseType; // 加载非文本格式
                ret.res = xhr.response;
              } else {
                ret.res = JSON.parse(xhr.response);
              }
              onComplete(ret);
            }
          };

          // 发送请求（GET 参数已在 URL 上，不可再 send body；部分手机 WebView 对 GET+body 会直接失败）
          if (method == HttpMethod.GET) {
            xhr.send();
          } else if (this.formData != null) {
            xhr.send(this.formData);
          } else if (params == null || params == "") {
            xhr.send();
          } else {
            xhr.send(paramsStr);
          }
        };
        _proto.deleteCache = function deleteCache(url) {
          delete urls[url];
          delete reqparams[url];
        };
        return HttpRequest;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/IconSparkleHighlightEffect.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './Constant.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, _createClass, cclegacy, _decorator, Node, SpriteFrame, Tween, UITransform, UIOpacity, Sprite, v3, tween, Graphics, isValid, Component, Color, oops, Constant;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      SpriteFrame = module.SpriteFrame;
      Tween = module.Tween;
      UITransform = module.UITransform;
      UIOpacity = module.UIOpacity;
      Sprite = module.Sprite;
      v3 = module.v3;
      tween = module.tween;
      Graphics = module.Graphics;
      isValid = module.isValid;
      Component = module.Component;
      Color = module.Color;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _dec12, _dec13, _dec14, _dec15, _dec16, _dec17, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10, _descriptor11, _descriptor12, _descriptor13, _descriptor14, _descriptor15;
      cclegacy._RF.push({}, "5263cMNg3REfbXB0rDGDArT", "IconSparkleHighlightEffect", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;
      var STAR_BUNDLE = Constant.bundle_type.Farm;
      var STAR_TEXTURE_PATH = 'texture/farmHall';
      var STAR_SPRITE_NAME = 'xing0_resized';
      var BACK_PLATE_SPRITE_NAME = 'huaban';
      /**
       * 图标星光闪烁挂件：huaban 底板在图标最下层旋转，星星在上层闪烁。
       * 组件挂在图标旁空节点；可选指定 Icon Node 为图标 Sprite。
       */
      var IconSparkleHighlightEffect = exports('IconSparkleHighlightEffect', (_dec = ccclass('IconSparkleHighlightEffect'), _dec2 = menu('ui/effect/IconSparkleHighlightEffect'), _dec3 = property({
        type: Node,
        tooltip: '图标 Sprite 节点，底板会渲染在它下面一层'
      }), _dec4 = property({
        type: SpriteFrame,
        tooltip: '星光贴图，留空则自动加载 xing0_resized'
      }), _dec5 = property({
        tooltip: '同时存在的星星数量'
      }), _dec6 = property({
        tooltip: '单颗星光显示尺寸（像素）'
      }), _dec7 = property({
        tooltip: '星光整体缩放'
      }), _dec8 = property({
        tooltip: '星光分布半径（相对挂载点中心）'
      }), _dec9 = property({
        tooltip: '出现时长（秒）'
      }), _dec10 = property({
        tooltip: '消失时长（秒）'
      }), _dec11 = property({
        tooltip: '最亮停留时长（秒）'
      }), _dec12 = property({
        tooltip: '两次闪烁之间的间隔（秒）'
      }), _dec13 = property({
        tooltip: '星光颜色（贴图加载失败时的备用绘制）'
      }), _dec14 = property({
        type: SpriteFrame,
        tooltip: '底板贴图，留空则自动加载 huaban'
      }), _dec15 = property({
        tooltip: '是否显示 huaban 旋转底板（取消勾选则不加载、不显示）'
      }), _dec16 = property({
        tooltip: '底板显示尺寸（像素）',
        visible: function visible() {
          return this.enableBackPlate;
        }
      }), _dec17 = property({
        tooltip: '底板旋转一圈时长（秒）',
        visible: function visible() {
          return this.enableBackPlate;
        }
      }), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(IconSparkleHighlightEffect, _Component);
        function IconSparkleHighlightEffect() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "iconNode", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "starSpriteFrame", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "starCount", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "starSize", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "starScale", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "highlightRadius", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fadeInDuration", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fadeOutDuration", _descriptor8, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "holdDuration", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "twinkleInterval", _descriptor10, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "starColor", _descriptor11, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "backPlateSpriteFrame", _descriptor12, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "enableBackPlate", _descriptor13, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "backPlateSize", _descriptor14, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "backPlateRotateDuration", _descriptor15, _assertThisInitialized(_this));
          _this._fxRoot = null;
          _this._backPlateNode = null;
          _this._sparkles = [];
          _this._resolvedStarFrame = null;
          _this._resolvedBackPlateFrame = null;
          _this._playing = false;
          _this._started = false;
          return _this;
        }
        var _proto = IconSparkleHighlightEffect.prototype;
        _proto.onLoad = function onLoad() {
          this.preloadSprites();
        };
        _proto.start = function start() {
          if (!this._started) {
            this.play();
          }
        };
        _proto.onEnable = function onEnable() {
          this.play();
        };
        _proto.onDisable = function onDisable() {
          this.stop();
        };
        _proto.onDestroy = function onDestroy() {
          this.stop();
        }

        /** 开始播放闪烁效果 */;
        _proto.play = function play() {
          var _this$node,
            _this2 = this;
          if (!((_this$node = this.node) != null && _this$node.isValid)) {
            return;
          }
          this._started = true;
          this.stop();
          this._playing = true;
          this.ensureSprites(function () {
            var _this2$node;
            if (!_this2._playing || !((_this2$node = _this2.node) != null && _this2$node.isValid)) {
              return;
            }
            _this2.spawnSparkles();
          });
        }

        /** 是否正在显示 huaban 底板 */;
        /** 显示 huaban 旋转底板（不影响星星闪烁） */
        _proto.showBackPlate = function showBackPlate() {
          this.setBackPlateVisible(true);
        }

        /** 隐藏 huaban 旋转底板（不影响星星闪烁） */;
        _proto.hideBackPlate = function hideBackPlate() {
          this.setBackPlateVisible(false);
        }

        /**
         * 开关 huaban 底板显示。
         * @param visible true 显示，false 隐藏
         * @param rebuild 隐藏后再次显示时是否立即重建（默认 true）
         */;
        _proto.setBackPlateVisible = function setBackPlateVisible(visible, rebuild) {
          var _this$_backPlateNode,
            _this3 = this;
          if (rebuild === void 0) {
            rebuild = true;
          }
          this.enableBackPlate = visible;
          if (!visible) {
            this.destroyBackPlate();
            return;
          }
          if (!this._playing || !rebuild) {
            return;
          }
          if ((_this$_backPlateNode = this._backPlateNode) != null && _this$_backPlateNode.isValid) {
            this._backPlateNode.active = true;
            return;
          }
          this.ensureBackPlateSprite(function () {
            var _this3$node, _this3$_backPlateNode;
            if (!_this3._playing || !_this3.enableBackPlate || !((_this3$node = _this3.node) != null && _this3$node.isValid)) {
              return;
            }
            if (!((_this3$_backPlateNode = _this3._backPlateNode) != null && _this3$_backPlateNode.isValid)) {
              _this3.createBackPlateUnderIcon();
            }
          });
        }

        /** 停止并清理效果 */;
        _proto.stop = function stop() {
          var _this$_fxRoot;
          this._playing = false;
          this.destroyBackPlate();
          for (var _iterator = _createForOfIteratorHelperLoose(this._sparkles), _step; !(_step = _iterator()).done;) {
            var _item$node;
            var item = _step.value;
            if ((_item$node = item.node) != null && _item$node.isValid) {
              Tween.stopAllByTarget(item.node);
              Tween.stopAllByTarget(item.opacity);
            }
          }
          this._sparkles.length = 0;
          if ((_this$_fxRoot = this._fxRoot) != null && _this$_fxRoot.isValid) {
            Tween.stopAllByTarget(this._fxRoot);
            this._fxRoot.destroy();
          }
          this._fxRoot = null;
        };
        _proto.preloadSprites = function preloadSprites() {
          var _this4 = this;
          this.preloadSprite(STAR_SPRITE_NAME, function (sf) {
            if (sf && !_this4.starSpriteFrame) {
              _this4._resolvedStarFrame = sf;
            }
          });
          if (this.enableBackPlate) {
            this.preloadSprite(BACK_PLATE_SPRITE_NAME, function (sf) {
              if (sf && !_this4.backPlateSpriteFrame) {
                _this4._resolvedBackPlateFrame = sf;
              }
            });
          }
        };
        _proto.destroyBackPlate = function destroyBackPlate() {
          var _this$_backPlateNode2;
          if ((_this$_backPlateNode2 = this._backPlateNode) != null && _this$_backPlateNode2.isValid) {
            Tween.stopAllByTarget(this._backPlateNode);
            this._backPlateNode.destroy();
          }
          this._backPlateNode = null;
        };
        _proto.ensureBackPlateSprite = function ensureBackPlateSprite(onReady) {
          var _this5 = this;
          if (!this.enableBackPlate) {
            onReady();
            return;
          }
          this.loadSprite(BACK_PLATE_SPRITE_NAME, this.backPlateSpriteFrame, this._resolvedBackPlateFrame, function (sf) {
            _this5._resolvedBackPlateFrame = sf;
            onReady();
          });
        };
        _proto.preloadSprite = function preloadSprite(name, onLoaded) {
          var resPath = STAR_TEXTURE_PATH + "/" + name + "/spriteFrame";
          var cached = oops.res.get(resPath, SpriteFrame, STAR_BUNDLE);
          if (cached) {
            onLoaded == null || onLoaded(cached);
            return;
          }
          oops.res.load(STAR_BUNDLE, resPath, SpriteFrame, function (err, spriteFrame) {
            if (!err && spriteFrame) {
              onLoaded == null || onLoaded(spriteFrame);
            }
          });
        };
        _proto.loadSprite = function loadSprite(name, assigned, cached, onReady) {
          var _this6 = this;
          if (assigned) {
            onReady(assigned);
            return;
          }
          if (cached != null && cached.isValid) {
            onReady(cached);
            return;
          }
          var resPath = STAR_TEXTURE_PATH + "/" + name + "/spriteFrame";
          var fromBundle = oops.res.get(resPath, SpriteFrame, STAR_BUNDLE);
          if (fromBundle) {
            onReady(fromBundle);
            return;
          }
          oops.res.load(STAR_BUNDLE, resPath, SpriteFrame, function (err, spriteFrame) {
            if (!_this6._playing) {
              return;
            }
            if (err || !spriteFrame) {
              oops.log.logView("IconSparkleHighlightEffect: load " + name + " failed");
              onReady(null);
              return;
            }
            onReady(spriteFrame);
          });
        };
        _proto.ensureSprites = function ensureSprites(onReady) {
          var _this7 = this;
          var starReady = false;
          var plateReady = !this.enableBackPlate;
          var tryFinish = function tryFinish() {
            if (starReady && plateReady) {
              onReady();
            }
          };
          this.loadSprite(STAR_SPRITE_NAME, this.starSpriteFrame, this._resolvedStarFrame, function (sf) {
            _this7._resolvedStarFrame = sf;
            starReady = true;
            tryFinish();
          });
          if (!this.enableBackPlate) {
            return;
          }
          this.loadSprite(BACK_PLATE_SPRITE_NAME, this.backPlateSpriteFrame, this._resolvedBackPlateFrame, function (sf) {
            _this7._resolvedBackPlateFrame = sf;
            plateReady = true;
            tryFinish();
          });
        };
        _proto.spawnSparkles = function spawnSparkles() {
          var _this$node2;
          if (!((_this$node2 = this.node) != null && _this$node2.isValid)) {
            return;
          }
          this._fxRoot = new Node('IconSparkleFX');
          this._fxRoot.layer = this.node.layer;
          var rootUi = this._fxRoot.addComponent(UITransform);
          rootUi.setContentSize(this.highlightRadius * 2.5, this.highlightRadius * 2.5);
          this._fxRoot.setPosition(this.getIconAnchorLocal());
          this.node.addChild(this._fxRoot);
          this._fxRoot.setSiblingIndex(this.node.children.length - 1);
          if (this.enableBackPlate) {
            this.createBackPlateUnderIcon();
          }
          for (var i = 0; i < this.starCount; i++) {
            var starNode = this.createStarNode();
            this._fxRoot.addChild(starNode);
            var item = {
              node: starNode,
              opacity: starNode.getComponent(UIOpacity)
            };
            this._sparkles.push(item);
            this.playTwinkleCycle(item, Math.random() * this.twinkleInterval);
          }
        }

        /** 取图标节点：优先 Inspector，其次子节点 icon，再退回第一个 Sprite 子节点 */;
        _proto.resolveIconNode = function resolveIconNode() {
          var _this$iconNode;
          if ((_this$iconNode = this.iconNode) != null && _this$iconNode.isValid) {
            return this.iconNode;
          }
          var namedIcon = this.node.getChildByName('icon');
          if (namedIcon != null && namedIcon.isValid) {
            return namedIcon;
          }
          for (var _iterator2 = _createForOfIteratorHelperLoose(this.node.children), _step2; !(_step2 = _iterator2()).done;) {
            var child = _step2.value;
            if (child.getComponent(Sprite)) {
              return child;
            }
          }
          var parent = this.node.parent;
          if (!(parent != null && parent.isValid)) {
            return null;
          }
          var myIndex = this.node.getSiblingIndex();
          if (myIndex > 0) {
            var _parent$children;
            return (_parent$children = parent.children[myIndex - 1]) != null ? _parent$children : null;
          }
          return null;
        };
        _proto.getIconAnchorLocal = function getIconAnchorLocal() {
          var icon = this.resolveIconNode();
          if (icon != null && icon.isValid && icon.parent === this.node) {
            return icon.position.clone();
          }
          return v3(0, 0, 0);
        }

        /** huaban 挂在按钮节点内、图标正下方一层（图标挡住底板） */;
        _proto.createBackPlateUnderIcon = function createBackPlateUnderIcon() {
          var _this$backPlateSprite;
          var spriteFrame = (_this$backPlateSprite = this.backPlateSpriteFrame) != null ? _this$backPlateSprite : this._resolvedBackPlateFrame;
          if (!spriteFrame) {
            return;
          }
          var icon = this.resolveIconNode();
          var anchor = this.getIconAnchorLocal();
          var plateNode = new Node('BackPlate');
          plateNode.layer = this.node.layer;
          var size = this.backPlateSize;
          plateNode.addComponent(UITransform).setContentSize(size, size);
          var sprite = plateNode.addComponent(Sprite);
          sprite.spriteFrame = spriteFrame;
          sprite.sizeMode = Sprite.SizeMode.CUSTOM;
          this.node.addChild(plateNode);
          plateNode.setPosition(anchor);
          if (icon != null && icon.isValid && icon.parent === this.node) {
            plateNode.setSiblingIndex(icon.getSiblingIndex());
          } else {
            plateNode.setSiblingIndex(0);
          }
          this._backPlateNode = plateNode;
          var duration = Math.max(0.5, this.backPlateRotateDuration);
          tween(plateNode).by(duration, {
            eulerAngles: v3(0, 0, -360)
          }).repeatForever().start();
        };
        _proto.createStarNode = function createStarNode() {
          var _this$starSpriteFrame;
          var starNode = new Node('Star');
          starNode.layer = this._fxRoot.layer;
          var size = this.starSize;
          var ui = starNode.addComponent(UITransform);
          ui.setContentSize(size, size);
          starNode.setScale(this.starScale, this.starScale, 1);
          var opacity = starNode.addComponent(UIOpacity);
          opacity.opacity = 0;
          var spriteFrame = (_this$starSpriteFrame = this.starSpriteFrame) != null ? _this$starSpriteFrame : this._resolvedStarFrame;
          if (spriteFrame) {
            var sprite = starNode.addComponent(Sprite);
            sprite.spriteFrame = spriteFrame;
            sprite.sizeMode = Sprite.SizeMode.CUSTOM;
          } else {
            var g = starNode.addComponent(Graphics);
            this.drawCrossStar(g, size * 0.5, this.starColor);
          }
          return starNode;
        };
        _proto.drawCrossStar = function drawCrossStar(g, radius, color) {
          var arm = radius * 0.28;
          g.clear();
          g.fillColor = color;
          g.rect(-arm * 0.5, -radius, arm, radius * 2);
          g.fill();
          g.rect(-radius, -arm * 0.5, radius * 2, arm);
          g.fill();
          g.circle(0, 0, arm * 0.8);
          g.fill();
        };
        _proto.playTwinkleCycle = function playTwinkleCycle(item, startDelay) {
          var _item$node2,
            _this$_fxRoot2,
            _this8 = this;
          if (!((_item$node2 = item.node) != null && _item$node2.isValid) || !((_this$_fxRoot2 = this._fxRoot) != null && _this$_fxRoot2.isValid)) {
            return;
          }
          this.randomizeStarPosition(item);
          item.opacity.opacity = 0;
          var wait = this.twinkleInterval * (0.6 + Math.random() * 0.8);
          var dimScale = this.starScale * 0.55;
          var peakScale = this.starScale;
          item.node.setScale(dimScale, dimScale, 1);
          tween(item.node).delay(startDelay).to(this.fadeInDuration, {
            scale: v3(peakScale, peakScale, 1)
          }, {
            easing: 'quadOut'
          }).delay(this.holdDuration).to(this.fadeOutDuration, {
            scale: v3(dimScale, dimScale, 1)
          }, {
            easing: 'quadIn'
          }).delay(wait).call(function () {
            return _this8.playTwinkleCycle(item, 0);
          }).start();
          tween(item.opacity).delay(startDelay).to(this.fadeInDuration, {
            opacity: 255
          }, {
            easing: 'quadOut'
          }).delay(this.holdDuration).to(this.fadeOutDuration, {
            opacity: 0
          }, {
            easing: 'quadIn'
          }).start();
        };
        _proto.randomizeStarPosition = function randomizeStarPosition(item) {
          if (!isValid(item.node)) {
            return;
          }
          var angle = Math.random() * Math.PI * 2;
          var dist = this.highlightRadius * (0.55 + Math.random() * 0.45);
          item.node.setPosition(Math.cos(angle) * dist, Math.sin(angle) * dist, 0);
        };
        _createClass(IconSparkleHighlightEffect, [{
          key: "isBackPlateVisible",
          get: function get() {
            var _this$_backPlateNode3;
            return ((_this$_backPlateNode3 = this._backPlateNode) == null ? void 0 : _this$_backPlateNode3.isValid) === true && this._backPlateNode.active;
          }
        }]);
        return IconSparkleHighlightEffect;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "iconNode", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "starSpriteFrame", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "starCount", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 3;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "starSize", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 32;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "starScale", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1.15;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "highlightRadius", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 40;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "fadeInDuration", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.22;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "fadeOutDuration", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.28;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "holdDuration", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.35;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "twinkleInterval", [_dec12], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0.5;
        }
      }), _descriptor11 = _applyDecoratedDescriptor(_class2.prototype, "starColor", [_dec13], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(255, 248, 120, 255);
        }
      }), _descriptor12 = _applyDecoratedDescriptor(_class2.prototype, "backPlateSpriteFrame", [_dec14], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor13 = _applyDecoratedDescriptor(_class2.prototype, "enableBackPlate", [_dec15], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      }), _descriptor14 = _applyDecoratedDescriptor(_class2.prototype, "backPlateSize", [_dec16], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 140;
        }
      }), _descriptor15 = _applyDecoratedDescriptor(_class2.prototype, "backPlateRotateDuration", [_dec17], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 8;
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ImageUtil.ts", ['cc'], function (exports) {
  var cclegacy, Color, Texture2D;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      Color = module.Color;
      Texture2D = module.Texture2D;
    }],
    execute: function () {
      cclegacy._RF.push({}, "ebdf3rRnEdIYpKgGdW8gSmZ", "ImageUtil", undefined);

      /**
       * 图像工具
       */
      var ImageUtil = exports('ImageUtil', /*#__PURE__*/function () {
        function ImageUtil() {}
        /**
         * 获取纹理中指定像素的颜色，原点为左上角，从像素 (1, 1) 开始。
         * @param texture 纹理
         * @param x x 坐标
         * @param y y 坐标
         * @example
        // 获取纹理左上角第一个像素的颜色
        const color = ImageUtil.getPixelColor(texture, 1, 1);
        cc.color(50, 100, 123, 255);
         */
        ImageUtil.getPixelColor = function getPixelColor(texture, x, y) {
          var canvas = document.createElement('canvas');
          var ctx = canvas.getContext('2d');
          canvas.width = texture.width;
          canvas.height = texture.height;
          var image = texture.getHtmlElementObj();
          ctx.drawImage(image, 0, 0, texture.width, texture.height);
          var imageData = ctx.getImageData(0, 0, texture.width, texture.height);
          var pixelIndex = (y - 1) * texture.width * 4 + (x - 1) * 4;
          var pixelData = imageData.data.slice(pixelIndex, pixelIndex + 4);
          var color = new Color(pixelData[0], pixelData[1], pixelData[2], pixelData[3]);
          image.remove();
          canvas.remove();
          return color;
        }

        /**
         * 将图像转为 Base64 字符（仅 png、jpg 或 jpeg 格式资源）（有问题）
         * @param url 图像地址
         * @param callback 完成回调
         */;
        ImageUtil.imageToBase64 = function imageToBase64(url, callback) {
          return new Promise(function (res) {
            var _exec;
            var extname = (_exec = /\.png|\.jpg|\.jpeg/.exec(url)) == null ? void 0 : _exec[0];
            //@ts-ignore
            if (['.png', '.jpg', '.jpeg'].includes(extname)) {
              var canvas = document.createElement('canvas');
              var ctx = canvas.getContext('2d');
              var image = new Image();
              image.src = url;
              image.onload = function () {
                canvas.height = image.height;
                canvas.width = image.width;
                ctx.drawImage(image, 0, 0);
                extname = extname === '.jpg' ? 'jpeg' : extname.replace('.', '');
                var dataURL = canvas.toDataURL("image/" + extname);
                callback && callback(dataURL);
                res(dataURL);
                image.remove();
                canvas.remove();
              };
            } else {
              console.warn('Not a jpg/jpeg or png resource!');
              callback && callback("");
              res("");
            }
          });
        }

        /**
         * 将 Base64 字符转为 cc.Texture2D 资源（有问题）
         * @param base64 Base64 字符
         */;
        ImageUtil.base64ToTexture = function base64ToTexture(base64) {
          var image = document.createElement('img');
          image.src = base64;
          var texture = new Texture2D();
          //@ts-ignore
          texture.initWithElement(image);
          image.remove();
          return texture;
        }

        /**
         * 将 Base64 字符转为二进制数据（有问题）
         * @param base64 Base64 字符
         */;
        ImageUtil.base64ToBlob = function base64ToBlob(base64) {
          var strings = base64.split(',');
          //@ts-ignore
          var type = /image\/\w+|;/.exec(strings[0])[0];
          var data = window.atob(strings[1]);
          var arrayBuffer = new ArrayBuffer(data.length);
          var uint8Array = new Uint8Array(arrayBuffer);
          for (var i = 0; i < data.length; i++) {
            uint8Array[i] = data.charCodeAt(i) & 0xff;
          }
          return new Blob([uint8Array], {
            type: type
          });
        };
        return ImageUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index.ts", ['cc', './BreathingLightEffect.ts', './IconSparkleHighlightEffect.ts', './ButtonEffect.ts', './ButtonSimple.ts', './ButtonSound.ts', './ButtonTouchLong.ts', './CaptureScreenComp.ts', './Dropdown.ts', './DropdownItem.ts', './EditNumComponent.ts', './GameComponent.ts', './GridListView.ts', './LabelChange.ts', './LoadingDotsLabel.ts', './VersionLabel.ts', './LabelNumber.ts', './LabelTime.ts', './ListView.ts', './SimpleListView.ts', './ToggleGroup.ts', './UIQRCode.ts', './ZECLabel.ts', './DoublyLinkedList.ts', './GridScrollViewItem.ts', './ScrollViewItem.ts', './VirtualList.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      exports('BreathingLightEffect', module.BreathingLightEffect);
    }, function (module) {
      exports('IconSparkleHighlightEffect', module.IconSparkleHighlightEffect);
    }, function (module) {
      exports('ButtonEffect', module.default);
    }, function (module) {
      exports('ButtonSimple', module.default);
    }, function (module) {
      exports('ButtonSound', module.default);
    }, function (module) {
      exports('ButtonTouchLong', module.ButtonTouchLong);
    }, function (module) {
      exports('CaptureScreenComp', module.CaptureScreenComp);
    }, function (module) {
      exports('Dropdown', module.Dropdown);
    }, function (module) {
      exports('DropdownItem', module.DropdownItem);
    }, function (module) {
      exports('EditNumComponent', module.EditNumComponent);
    }, function (module) {
      exports('GameComponent', module.GameComponent);
    }, function (module) {
      exports('GridListView', module.GridListView);
    }, function (module) {
      exports('LabelChange', module.LabelChange);
    }, function (module) {
      exports('LoadingDotsLabel', module.LoadingDotsLabel);
    }, function (module) {
      exports('VersionLabel', module.VersionLabel);
    }, function (module) {
      exports('LabelNumber', module.default);
    }, function (module) {
      exports('LabelTime', module.default);
    }, function (module) {
      exports('ListView', module.ListView);
    }, function (module) {
      exports('SimpleListView', module.SimpleListView);
    }, function (module) {
      exports('ToggleGroup', module.ToggleGroup);
    }, function (module) {
      exports('UIQRCode', module.default);
    }, function (module) {
      exports('ZECLabel', module.ZECLabel);
    }, function (module) {
      var _setter = {};
      _setter.DoublyLinkedList = module.DoublyLinkedList;
      _setter.LinkedNode = module.LinkedNode;
      exports(_setter);
    }, function (module) {
      exports('GridScrollViewItem', module.GridScrollViewItem);
    }, function (module) {
      exports('ScrollViewItem', module.ScrollViewItem);
    }, function (module) {
      var _setter = {};
      _setter.VirtualList = module.VirtualList;
      _setter.virtualScrollViewFunc = module.virtualScrollViewFunc;
      exports(_setter);
    }],
    execute: function () {
      cclegacy._RF.push({}, "543bcUquPBGlY+UnpM9xmgf", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index10.ts", ['cc', './ArrayUtil.ts', './CameraUtil.ts', './EncryptUtil.ts', './FormatUtil.ts', './GameUtil.ts', './ImageUtil.ts', './JsonUtil.ts', './LayerUtil.ts', './MathUtil.ts', './ObjectUtil.ts', './OpenImgFile.ts', './PhysicsUtil.ts', './PlatformUtil.ts', './RegexUtil.ts', './RotateUtil.ts', './StringUtil.ts', './TimeUtil.ts', './Vec3Util.ts', './ViewUtil.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      exports('ArrayUtil', module.ArrayUtil);
    }, function (module) {
      exports('CameraUtil', module.CameraUtil);
    }, function (module) {
      exports('EncryptUtil', module.EncryptUtil);
    }, function (module) {
      exports('FormatUtil', module.FormatUtil);
    }, function (module) {
      exports('GameUtil', module.GameUtil);
    }, function (module) {
      exports('ImageUtil', module.ImageUtil);
    }, function (module) {
      exports('JsonUtil', module.JsonUtil);
    }, function (module) {
      var _setter = {};
      _setter.LayerItem = module.LayerItem;
      _setter.LayerUtil = module.LayerUtil;
      exports(_setter);
    }, function (module) {
      exports('MathUtil', module.MathUtil);
    }, function (module) {
      exports('ObjectUtil', module.ObjectUtil);
    }, function (module) {
      exports('OpenImgFile', module.default);
    }, function (module) {
      var _setter = {};
      _setter.GroupItem = module.GroupItem;
      _setter.PhysicsUtil = module.PhysicsUtil;
      exports(_setter);
    }, function (module) {
      exports('PlatformUtil', module.PlatformUtil);
    }, function (module) {
      exports('RegexUtil', module.RegexUtil);
    }, function (module) {
      exports('RotateUtil', module.RotateUtil);
    }, function (module) {
      exports('StringUtil', module.StringUtil);
    }, function (module) {
      exports('TimeUtil', module.TimeUtil);
    }, function (module) {
      exports('Vec3Util', module.Vec3Util);
    }, function (module) {
      exports('ViewUtil', module.ViewUtil);
    }],
    execute: function () {
      cclegacy._RF.push({}, "7536fi33yFEXoONAq1inIXW", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index2.ts", ['cc', './EventMessage.ts', './MessageManager.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      var _setter = {};
      _setter.EventMessage = module.EventMessage;
      _setter.InterEvt = module.InterEvt;
      _setter.NetEvt = module.NetEvt;
      exports(_setter);
    }, function (module) {
      var _setter = {};
      _setter.MessageEventData = module.MessageEventData;
      _setter.MessageManager = module.MessageManager;
      _setter.eventsOnEnable = module.eventsOnEnable;
      _setter.eventsOnLoad = module.eventsOnLoad;
      _setter.message = module.message;
      _setter.preloadEvent = module.preloadEvent;
      exports(_setter);
    }],
    execute: function () {
      cclegacy._RF.push({}, "69bfaoZqUBA3qX6noK9AD+6", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index3.ts", ['cc', './AudioManager.ts', './CommonHelper.ts', './RandomManager.ts', './StorageManager.ts', './TimerManager.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      exports('AudioManager', module.AudioManager);
    }, function (module) {
      exports('CommonHelper', module.CommonHelper);
    }, function (module) {
      exports('RandomManager', module.RandomManager);
    }, function (module) {
      exports('StorageManager', module.StorageManager);
    }, function (module) {
      exports('TimerManager', module.TimerManager);
    }],
    execute: function () {
      cclegacy._RF.push({}, "7957bcMRJxBwpsPWiNbrjLV", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index4.ts", ['cc', './NetMgr.ts', './NetInterface.ts', './HttpRequest.ts', './WebSock.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      var _setter = {};
      _setter.NetMgr = module.NetMgr;
      _setter.NetNodeState = module.NetNodeState;
      _setter.maxAutoReconnectCount = module.maxAutoReconnectCount;
      exports(_setter);
    }, null, function (module) {
      var _setter = {};
      _setter.HttpEvent = module.HttpEvent;
      _setter.HttpRequest = module.HttpRequest;
      _setter.HttpReturn = module.HttpReturn;
      exports(_setter);
    }, function (module) {
      exports('WebSock', module.WebSock);
    }],
    execute: function () {
      cclegacy._RF.push({}, "7b6afWrmUNOram7rf3edHaF", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index5.ts", ['cc', './BagModel.ts', './FarmModel.ts', './FlowModel.ts', './LoginModel.ts', './ModelClear.ts', './ModelMgr.ts', './PingModel.ts', './ShareModel.ts', './ServerAddressModel.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      exports('BagModel', module.BagModel);
    }, function (module) {
      exports('FarmModel', module.FarmModel);
    }, function (module) {
      exports('FlowModel', module.FlowModel);
    }, function (module) {
      exports('LoginModel', module.LoginModel);
    }, function (module) {
      var _setter = {};
      _setter.clearModels = module.clearModels;
      _setter.shutdownGameSession = module.shutdownGameSession;
      exports(_setter);
    }, function (module) {
      exports('ModelMgr', module.ModelMgr);
    }, function (module) {
      exports('PingModel', module.PingModel);
    }, function (module) {
      exports('ShareModel', module.ShareModel);
    }, function (module) {
      exports('ServerAddressModel', module.ServerAddressModel);
    }],
    execute: function () {
      cclegacy._RF.push({}, "894aciLrX5G/p4AvjBVQ1Sw", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index6.ts", ['cc', './Language.ts', './LanguageData.ts', './LanguagePack.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      var _setter = {};
      _setter.LanguageEvent = module.LanguageEvent;
      _setter.LanguageManager = module.LanguageManager;
      exports(_setter);
    }, function (module) {
      exports('LanguageData', module.LanguageData);
    }, function (module) {
      exports('LanguagePack', module.LanguagePack);
    }],
    execute: function () {
      cclegacy._RF.push({}, "ac5bcRDV9dG4ZFmC7Yn3ZFI", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index7.ts", ['cc', './Oops.ts', './Constant.ts', './Event.ts', './index2.ts', './Timer.ts', './UILayer.ts', './UIDef.ts', './SoundNamePref.ts', './index8.ts', './index4.ts', './index6.ts', './index3.ts', './index10.ts', './index.ts', './index5.ts', './index9.ts', './ResolutionAutoFit.ts', './UIInfo.ts', './EventMessage.ts', './MessageManager.ts', './UIMgr.ts', './NetMgr.ts', './HttpRequest.ts', './WebSock.ts', './Language.ts', './LanguageData.ts', './LanguagePack.ts', './AudioManager.ts', './CommonHelper.ts', './RandomManager.ts', './StorageManager.ts', './TimerManager.ts', './OpenImgFile.ts', './ArrayUtil.ts', './CameraUtil.ts', './EncryptUtil.ts', './FormatUtil.ts', './GameUtil.ts', './ImageUtil.ts', './JsonUtil.ts', './LayerUtil.ts', './MathUtil.ts', './ObjectUtil.ts', './PhysicsUtil.ts', './PlatformUtil.ts', './RegexUtil.ts', './RotateUtil.ts', './StringUtil.ts', './TimeUtil.ts', './Vec3Util.ts', './ViewUtil.ts', './ButtonEffect.ts', './ButtonSimple.ts', './ButtonSound.ts', './LabelNumber.ts', './LabelTime.ts', './UIQRCode.ts', './BreathingLightEffect.ts', './IconSparkleHighlightEffect.ts', './ButtonTouchLong.ts', './CaptureScreenComp.ts', './Dropdown.ts', './DropdownItem.ts', './EditNumComponent.ts', './GameComponent.ts', './GridListView.ts', './LabelChange.ts', './LoadingDotsLabel.ts', './VersionLabel.ts', './ListView.ts', './SimpleListView.ts', './ToggleGroup.ts', './ZECLabel.ts', './DoublyLinkedList.ts', './GridScrollViewItem.ts', './ScrollViewItem.ts', './VirtualList.ts', './BagModel.ts', './FarmModel.ts', './FlowModel.ts', './LoginModel.ts', './ModelClear.ts', './ModelMgr.ts', './PingModel.ts', './ShareModel.ts', './ServerAddressModel.ts', './NativeHelper.ts', './NavigatePage.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      exports('oops', module.oops);
    }, function (module) {
      exports('Constant', module.Constant);
    }, function (module) {
      exports('Event', module.Event);
    }, null, function (module) {
      exports('Timer', module.Timer);
    }, function (module) {
      var _setter = {};
      _setter.GameUILayerNames = module.GameUILayerNames;
      _setter.GameUILayers = module.GameUILayers;
      exports(_setter);
    }, function (module) {
      exports('UIDef', module.UIDef);
    }, function (module) {
      exports('SoundNamePref', module.SoundNamePref);
    }, null, null, null, null, null, null, null, null, function (module) {
      exports('ResolutionAutoFit', module.ResolutionAutoFit);
    }, function (module) {
      exports('UIInfo', module.UIInfo);
    }, function (module) {
      var _setter = {};
      _setter.EventMessage = module.EventMessage;
      _setter.InterEvt = module.InterEvt;
      _setter.NetEvt = module.NetEvt;
      exports(_setter);
    }, function (module) {
      var _setter = {};
      _setter.MessageEventData = module.MessageEventData;
      _setter.MessageManager = module.MessageManager;
      _setter.eventsOnEnable = module.eventsOnEnable;
      _setter.eventsOnLoad = module.eventsOnLoad;
      _setter.message = module.message;
      _setter.preloadEvent = module.preloadEvent;
      exports(_setter);
    }, function (module) {
      var _setter = {};
      _setter.BasePanel = module.BasePanel;
      _setter.UIMgr = module.UIMgr;
      exports(_setter);
    }, function (module) {
      var _setter = {};
      _setter.NetMgr = module.NetMgr;
      _setter.NetNodeState = module.NetNodeState;
      _setter.maxAutoReconnectCount = module.maxAutoReconnectCount;
      exports(_setter);
    }, function (module) {
      var _setter = {};
      _setter.HttpEvent = module.HttpEvent;
      _setter.HttpRequest = module.HttpRequest;
      _setter.HttpReturn = module.HttpReturn;
      exports(_setter);
    }, function (module) {
      exports('WebSock', module.WebSock);
    }, function (module) {
      var _setter = {};
      _setter.LanguageEvent = module.LanguageEvent;
      _setter.LanguageManager = module.LanguageManager;
      exports(_setter);
    }, function (module) {
      exports('LanguageData', module.LanguageData);
    }, function (module) {
      exports('LanguagePack', module.LanguagePack);
    }, function (module) {
      exports('AudioManager', module.AudioManager);
    }, function (module) {
      exports('CommonHelper', module.CommonHelper);
    }, function (module) {
      exports('RandomManager', module.RandomManager);
    }, function (module) {
      exports('StorageManager', module.StorageManager);
    }, function (module) {
      exports('TimerManager', module.TimerManager);
    }, function (module) {
      exports('OpenImgFile', module.default);
    }, function (module) {
      exports('ArrayUtil', module.ArrayUtil);
    }, function (module) {
      exports('CameraUtil', module.CameraUtil);
    }, function (module) {
      exports('EncryptUtil', module.EncryptUtil);
    }, function (module) {
      exports('FormatUtil', module.FormatUtil);
    }, function (module) {
      exports('GameUtil', module.GameUtil);
    }, function (module) {
      exports('ImageUtil', module.ImageUtil);
    }, function (module) {
      exports('JsonUtil', module.JsonUtil);
    }, function (module) {
      var _setter = {};
      _setter.LayerItem = module.LayerItem;
      _setter.LayerUtil = module.LayerUtil;
      exports(_setter);
    }, function (module) {
      exports('MathUtil', module.MathUtil);
    }, function (module) {
      exports('ObjectUtil', module.ObjectUtil);
    }, function (module) {
      var _setter = {};
      _setter.GroupItem = module.GroupItem;
      _setter.PhysicsUtil = module.PhysicsUtil;
      exports(_setter);
    }, function (module) {
      exports('PlatformUtil', module.PlatformUtil);
    }, function (module) {
      exports('RegexUtil', module.RegexUtil);
    }, function (module) {
      exports('RotateUtil', module.RotateUtil);
    }, function (module) {
      exports('StringUtil', module.StringUtil);
    }, function (module) {
      exports('TimeUtil', module.TimeUtil);
    }, function (module) {
      exports('Vec3Util', module.Vec3Util);
    }, function (module) {
      exports('ViewUtil', module.ViewUtil);
    }, function (module) {
      exports('ButtonEffect', module.default);
    }, function (module) {
      exports('ButtonSimple', module.default);
    }, function (module) {
      exports('ButtonSound', module.default);
    }, function (module) {
      exports('LabelNumber', module.default);
    }, function (module) {
      exports('LabelTime', module.default);
    }, function (module) {
      exports('UIQRCode', module.default);
    }, function (module) {
      exports('BreathingLightEffect', module.BreathingLightEffect);
    }, function (module) {
      exports('IconSparkleHighlightEffect', module.IconSparkleHighlightEffect);
    }, function (module) {
      exports('ButtonTouchLong', module.ButtonTouchLong);
    }, function (module) {
      exports('CaptureScreenComp', module.CaptureScreenComp);
    }, function (module) {
      exports('Dropdown', module.Dropdown);
    }, function (module) {
      exports('DropdownItem', module.DropdownItem);
    }, function (module) {
      exports('EditNumComponent', module.EditNumComponent);
    }, function (module) {
      exports('GameComponent', module.GameComponent);
    }, function (module) {
      exports('GridListView', module.GridListView);
    }, function (module) {
      exports('LabelChange', module.LabelChange);
    }, function (module) {
      exports('LoadingDotsLabel', module.LoadingDotsLabel);
    }, function (module) {
      exports('VersionLabel', module.VersionLabel);
    }, function (module) {
      exports('ListView', module.ListView);
    }, function (module) {
      exports('SimpleListView', module.SimpleListView);
    }, function (module) {
      exports('ToggleGroup', module.ToggleGroup);
    }, function (module) {
      exports('ZECLabel', module.ZECLabel);
    }, function (module) {
      var _setter = {};
      _setter.DoublyLinkedList = module.DoublyLinkedList;
      _setter.LinkedNode = module.LinkedNode;
      exports(_setter);
    }, function (module) {
      exports('GridScrollViewItem', module.GridScrollViewItem);
    }, function (module) {
      exports('ScrollViewItem', module.ScrollViewItem);
    }, function (module) {
      var _setter = {};
      _setter.VirtualList = module.VirtualList;
      _setter.virtualScrollViewFunc = module.virtualScrollViewFunc;
      exports(_setter);
    }, function (module) {
      exports('BagModel', module.BagModel);
    }, function (module) {
      exports('FarmModel', module.FarmModel);
    }, function (module) {
      exports('FlowModel', module.FlowModel);
    }, function (module) {
      exports('LoginModel', module.LoginModel);
    }, function (module) {
      var _setter = {};
      _setter.clearModels = module.clearModels;
      _setter.shutdownGameSession = module.shutdownGameSession;
      exports(_setter);
    }, function (module) {
      exports('ModelMgr', module.ModelMgr);
    }, function (module) {
      exports('PingModel', module.PingModel);
    }, function (module) {
      exports('ShareModel', module.ShareModel);
    }, function (module) {
      exports('ServerAddressModel', module.ServerAddressModel);
    }, function (module) {
      exports('NativeHelper', module.NativeHelper);
    }, function (module) {
      var _setter = {};
      _setter.FarmTaskNavigatePage = module.FarmTaskNavigatePage;
      _setter.NativeNavigatePage = module.NativeNavigatePage;
      exports(_setter);
    }],
    execute: function () {
      cclegacy._RF.push({}, "b09b16fn6JEeqhX4BRoJTZN", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index8.ts", ['cc', './UIMgr.ts', './UIInfo.ts', './ResolutionAutoFit.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      var _setter = {};
      _setter.BasePanel = module.BasePanel;
      _setter.UIMgr = module.UIMgr;
      exports(_setter);
    }, function (module) {
      exports('UIInfo', module.UIInfo);
    }, function (module) {
      exports('ResolutionAutoFit', module.ResolutionAutoFit);
    }],
    execute: function () {
      cclegacy._RF.push({}, "be14bi5N9lPVL6IYBJrGrrV", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/index9.ts", ['cc', './NativeHelper.ts', './NavigatePage.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      exports('NativeHelper', module.NativeHelper);
    }, function (module) {
      var _setter = {};
      _setter.FarmTaskNavigatePage = module.FarmTaskNavigatePage;
      _setter.NativeNavigatePage = module.NativeNavigatePage;
      exports(_setter);
    }],
    execute: function () {
      cclegacy._RF.push({}, "e613ezepaNOwJVGHPJn/ATX", "index", undefined);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/JsonUtil.ts", ['cc', './Oops.ts'], function (exports) {
  var cclegacy, JsonAsset, oops;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      JsonAsset = module.JsonAsset;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      cclegacy._RF.push({}, "1a24ank4nRC46jfzaIfOmtQ", "JsonUtil", undefined);

      /** 资源路径 */
      var path = "config/game/";

      /** 数据缓存 */
      var data = new Map();

      /** JSON数据表工具 */
      var JsonUtil = exports('JsonUtil', /*#__PURE__*/function () {
        function JsonUtil() {}
        /**
         * 通知资源名从缓存中获取一个Json数据表
         * @param name  资源名
         */
        JsonUtil.get = function get(name) {
          if (data.has(name)) return data.get(name);
        }

        /**
         * 通知资源名加载Json数据表
         * @param name      资源名
         * @param callback  资源加载完成回调
         */;
        JsonUtil.load = function load(name, callback) {
          if (data.has(name)) callback(data.get(name));else {
            var url = path + name;
            oops.res.load(url, JsonAsset, function (err, content) {
              if (err) {
                console.warn(err.message);
                callback(null);
              } else {
                data.set(name, content.json);
                callback(content.json);
              }
            });
          }
        }

        /**
         * 异步加载Json数据表
         * @param name 资源名
         */;
        JsonUtil.loadAsync = function loadAsync(name) {
          return new Promise(function (resolve, reject) {
            if (data.has(name)) {
              resolve(data.get(name));
            } else {
              var url = path + name;
              oops.res.load(url, JsonAsset, function (err, content) {
                if (err) {
                  console.warn(err.message);
                  resolve(null);
                } else {
                  data.set(name, content.json);
                  resolve(content.json);
                }
              });
            }
          });
        }

        /**
         * 通过指定资源名释放资源
         * @param name 资源名
         */;
        JsonUtil.release = function release(name) {
          var url = path + name;
          data["delete"](name);
          oops.res.release(url);
        };
        return JsonUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LabelChange.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './LabelNumber.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, LabelNumber;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
    }, function (module) {
      LabelNumber = module.default;
    }],
    execute: function () {
      var _dec, _dec2, _class, _class2, _descriptor;
      cclegacy._RF.push({}, "fff0fLwVNhNe59VirWTCPFJ", "LabelChange", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;

      /** 数值变化动画标签组件 */
      var LabelChange = exports('LabelChange', (_dec = ccclass("LabelChange"), _dec2 = menu('ui/label/LabelChange'), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_LabelNumber) {
        _inheritsLoose(LabelChange, _LabelNumber);
        function LabelChange() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _LabelNumber.call.apply(_LabelNumber, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "isInteger", _descriptor, _assertThisInitialized(_this));
          _this.duration = 0;
          // 持续时间
          _this.callback = void 0;
          // 完成回调
          _this.isBegin = false;
          // 是否开始
          _this.speed = 0;
          // 变化速度
          _this.end = 0;
          return _this;
        }
        var _proto = LabelChange.prototype;
        // 最终值
        /**
         * 变化到某值,如果从当前开始的begin传入null
         * @param {number} duration 
         * @param {number} end 
         * @param {Function} [callback]
         */
        _proto.changeTo = function changeTo(duration, end, callback) {
          if (duration == 0) {
            if (callback) callback();
            return;
          }
          this.playAnim(duration, this.num, end, callback);
        }

        /**
         * 变化值,如果从当前开始的begin传入null
         * @param {number} duration 
         * @param {number} value 
         * @param {Function} [callback] 
         * @memberof LabelChange
         */;
        _proto.changeBy = function changeBy(duration, value, callback) {
          if (duration == 0) {
            if (callback) callback();
            return;
          }
          this.playAnim(duration, this.num, this.num + value, callback);
        }

        /** 立刻停止 */;
        _proto.stop = function stop(excCallback) {
          if (excCallback === void 0) {
            excCallback = true;
          }
          this.num = this.end;
          this.isBegin = false;
          if (excCallback && this.callback) this.callback();
        }

        /** 播放动画 */;
        _proto.playAnim = function playAnim(duration, begin, end, callback) {
          this.duration = duration;
          this.end = end;
          this.callback = callback;
          this.speed = (end - begin) / duration;
          this.num = begin;
          this.isBegin = true;
        }

        /** 是否已经结束 */;
        _proto.isEnd = function isEnd(num) {
          if (this.speed > 0) {
            return num >= this.end;
          } else {
            return num <= this.end;
          }
        };
        _proto.update = function update(dt) {
          if (this.isBegin) {
            if (this.num == this.end) {
              this.isBegin = false;
              if (this.callback) this.callback();
              return;
            }
            var num = this.num + dt * this.speed;
            if (this.isInteger) {
              if (this.end < this.num) {
                num = Math.floor(num);
              } else {
                num = Math.ceil(num);
              }
            }
            // else {
            //     num = parseFloat(num.toFixed(2));
            // }

            /** 变化完成 */
            if (this.isEnd(num)) {
              num = this.end;
              this.isBegin = false;
              if (this.callback) this.callback();
            }
            this.num = num;
          }
        };
        return LabelChange;
      }(LabelNumber), _descriptor = _applyDecoratedDescriptor(_class2.prototype, "isInteger", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LabelNumber.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, error, Label;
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
      error = module.error;
      Label = module.Label;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3;
      cclegacy._RF.push({}, "f7b43F70BhPlrz4IPhZGmsL", "LabelNumber", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;

      /** 只能显示数字的标签组件 */
      var LabelNumber = exports('default', (_dec = ccclass("LabelNumber"), _dec2 = menu('ui/label/LabelNumber'), _dec3 = property({
        tooltip: "数字"
      }), _dec4 = property({
        tooltip: "数字"
      }), _dec5 = property({
        tooltip: "货币符号"
      }), _dec6 = property({
        tooltip: "保留小数点位数"
      }), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_Label) {
        _inheritsLoose(LabelNumber, _Label);
        function LabelNumber() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Label.call.apply(_Label, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "_num", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "symbol", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fixed", _descriptor3, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = LabelNumber.prototype;
        _proto.start = function start() {
          this.updateLabel();
        }

        /** 刷新文本 */;
        _proto.updateLabel = function updateLabel() {
          if (typeof this._num != "number") {
            error("[LabelNumber] num不是一个合法数字");
          }
          if (this.fixed > 0) {
            var result = this.num.toFixed(this.fixed);
            if (result.match(/\.0+$/)) {
              this.string = Math.floor(this.num + 0.1) + this.symbol;
            } else {
              this.string = this.num.toFixed(this.fixed) + this.symbol;
            }
            return;
          }
          this.string = this.num.toString() + this.symbol;
        };
        _createClass(LabelNumber, [{
          key: "num",
          get: function get() {
            return this._num;
          },
          set: function set(value) {
            this._num = value;
            this.updateLabel();
          }
        }]);
        return LabelNumber;
      }(Label), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "_num", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _applyDecoratedDescriptor(_class2.prototype, "num", [_dec4], Object.getOwnPropertyDescriptor(_class2.prototype, "num"), _class2.prototype), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "symbol", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "";
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "fixed", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LabelTime.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label;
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
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "a2d2cx0QAdJW4AtvEdDR0wj", "LabelTime", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;
      var LabelTime = exports('default', (_dec = ccclass("LabelTime"), _dec2 = menu('ui/label/LabelTime'), _dec3 = property({
        tooltip: "到计时间总时间（单位秒）"
      }), _dec4 = property({
        tooltip: "天数数据格式化"
      }), _dec5 = property({
        tooltip: "时间格式化"
      }), _dec6 = property({
        tooltip: "是否有00"
      }), _dec7 = property({
        tooltip: "是否只显示秒数"
      }), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_Label) {
        _inheritsLoose(LabelTime, _Label);
        function LabelTime() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Label.call.apply(_Label, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "countDown", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "dayFormat", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "timeFormat", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "zeroize", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "isOnlySecond", _descriptor5, _assertThisInitialized(_this));
          _this.dateDisable = void 0;
          _this.result = void 0;
          _this.endTime = 0;
          /** 每秒触发事件 */
          _this.onSecond = null;
          /** 倒计时完成事件 */
          _this.onComplete = null;
          /** 是否倒计时 */
          _this.isDescend = true;
          /** 是否格式化 */
          _this.isFormat = true;
          return _this;
        }
        var _proto = LabelTime.prototype;
        _proto.replace = function replace(value) {
          for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
            args[_key2 - 1] = arguments[_key2];
          }
          return value.replace(/\{(\d+)\}/g, function (m, i) {
            return args[i];
          });
        }

        /** 格式化字符串 */;
        _proto.format = function format() {
          if (!this.isFormat) return;
          if (this.isOnlySecond) {
            this.result = this.countDown.toString();
          } else {
            var c = this.countDown;
            var date = Math.floor(c / 86400);
            c = c - date * 86400;
            var hours = Math.floor(c / 3600);
            c = c - hours * 3600;
            var minutes = Math.floor(c / 60);
            c = c - minutes * 60;
            var seconds = c;
            this.dateDisable = this.dateDisable || false;
            if (date == 0 && hours == 0 && minutes == 0 && seconds == 0) {
              if (this.zeroize) {
                this.result = this.replace(this.timeFormat, "00", "00", "00");
              } else {
                this.result = this.replace(this.timeFormat, "0", "0", "0");
              }
            } else if (date > 0 && !this.dateDisable) {
              var dataFormat = this.dayFormat;
              var index = dataFormat.indexOf("{1}");
              if (hours == 0 && index > -1) {
                dataFormat = dataFormat.substring(0, index - 1);
              }
              var df = dataFormat;
              if (date > 1 && dataFormat.indexOf("days") < 0) {
                df = df.replace("day", "days");
              }
              if (date < 2) {
                df = df.replace("days", "day");
              }
              this.result = this.replace(df, date, hours); // 如果天大于1，则显示 "1 Day..."
            } else {
              hours += date * 24;
              if (this.zeroize) {
                this.result = this.replace(this.timeFormat, this.coverString(hours), this.coverString(minutes), this.coverString(seconds)); // 否则显示 "01:12:24"
              } else {
                this.result = this.replace(this.timeFormat, hours, minutes, seconds);
              }
            }
          }
          this.string = this.result;
        }

        /** 个位数的时间数据将字符串补位 */;
        _proto.coverString = function coverString(value) {
          if (value < 10) return "0" + value;
          return value.toString();
        }

        /** 设置时间能否由天数显示 */;
        _proto.setDateDisable = function setDateDisable(flag) {
          this.dateDisable = flag;
        }

        /** 设置倒计时时间 */;
        _proto.setTime = function setTime(second) {
          this.countDown = second; // 倒计时，初始化显示字符串
          this.timing_end();
          this.timing_start();
        }

        /** 设置持续时间时间与结束时间 */;
        _proto.setTime2 = function setTime2(second, endTime) {
          this.countDown = second;
          this.endTime = endTime;
          this.timing_end();
          this.timing_start();
        };
        _proto.start = function start() {
          // this.timing_start();
        };
        _proto.onScheduleSecond = function onScheduleSecond() {
          if (this.isDescend) this.countDown--;else this.countDown++;
          this.format();
          if (this.onSecond) this.onSecond(this.countDown);
          if (this.isDescend) {
            if (this.countDown <= 0) {
              this.onScheduleComplete();
            }
          } else {
            if (this.countDown >= this.endTime) {
              this.onScheduleComplete();
            }
          }
        };
        _proto.onScheduleComplete = function onScheduleComplete() {
          this.timing_end();
          if (this.onComplete) this.onComplete(this.node);
        }

        /** 开始计时 */;
        _proto.timing_start = function timing_start() {
          this.schedule(this.onScheduleSecond, 1);
          this.format();
        };
        _proto.timing_end = function timing_end() {
          this.unscheduleAllCallbacks();
          this.format();
        };
        return LabelTime;
      }(Label), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "countDown", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1000;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "dayFormat", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "{0} day";
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "timeFormat", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "{0}:{1}:{2}";
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "zeroize", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "isOnlySecond", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LandTypeConfig.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "1653bnHssJEJp3asRJUr8SL", "LandTypeConfig", undefined);
      var LandType = function LandType() {
        // 地id
        this.id = void 0;
        // 升级所需积分
        this.upgrade_score = void 0;
        // 经验值（暂时没有用到，保留字段）
        this.exp = void 0;
      };
      var LandTypeConfig = exports('LandTypeConfig', function LandTypeConfig(config) {
        var _this = this;
        this.config = [];
        config.forEach(function (item) {
          var value = new LandType();
          value.id = item.id;
          value.upgrade_score = item.upgrade_score;
          value.exp = item.experience;
          _this.config.push(value);
        });
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Language.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './EventDispatcher.ts', './LanguageData.ts', './LanguagePack.ts', './Oops.ts', './Constant.ts'], function (exports) {
  var _inheritsLoose, _createClass, cclegacy, SpriteFrame, EventDispatcher, LanguageData, LanguagePack, oops, Constant;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      SpriteFrame = module.SpriteFrame;
    }, function (module) {
      EventDispatcher = module.EventDispatcher;
    }, function (module) {
      LanguageData = module.LanguageData;
    }, function (module) {
      LanguagePack = module.LanguagePack;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Constant = module.Constant;
    }],
    execute: function () {
      cclegacy._RF.push({}, "3757cxZqLZObIdvP/gQ6Yuj", "Language", undefined);
      var LanguageEvent = exports('LanguageEvent', /*#__PURE__*/function (LanguageEvent) {
        LanguageEvent["CHANGE"] = "LanguageEvent.CHANGE";
        LanguageEvent["RELEASE_RES"] = "LanguageEvent.RELEASE_RES";
        return LanguageEvent;
      }({}));
      var LanguageManager = exports('LanguageManager', /*#__PURE__*/function (_EventDispatcher) {
        _inheritsLoose(LanguageManager, _EventDispatcher);
        // 默认语言

        function LanguageManager() {
          var _this;
          _this = _EventDispatcher.call(this) || this;
          _this._languages = ["en", "zh"];
          // 支持的语言
          _this._languagePack = new LanguagePack();
          // 语言包
          _this._defaultLanguage = "en";
          var configLanguages = oops.config.game.language;
          if (configLanguages != null && configLanguages.length) {
            _this._languages = configLanguages.slice();
            _this._defaultLanguage = configLanguages[0];
          }
          // 正式包 config 通常仅 ["en"]；DEBUG 农场 Toggle 需可切 zh 验 Variable
          if (_this._languages.indexOf("zh") < 0) {
            _this._languages.push("zh");
          }

          // 以 config.json 配置为准，不读本地缓存（避免 DEBUG 切换语言后影响正式包）
          var lan = _this._defaultLanguage;
          // oops.storage.set("language", lan);
          //强制使用英文
          oops.storage.set("language", "en");

          // 设置语言包路径
          _this.pack.json = oops.config.game.languagePathJson;
          _this.pack.texture = oops.config.game.languagePathTexture;

          // 加载语言包资源
          _this.setLanguage(lan, function (success) {});
          return _this;
        }

        /** 支持的多种语言列表 */
        var _proto = LanguageManager.prototype;
        _proto.isExist = function isExist(lang) {
          return this.languages.indexOf(lang) > -1;
        }

        /**
         * 获取下一个语种
         */;
        _proto.getNextLang = function getNextLang() {
          var supportLangs = this.languages;
          var index = supportLangs.indexOf(LanguageData.current);
          var newLanguage = supportLangs[(index + 1) % supportLangs.length];
          return newLanguage;
        }

        /**
         * 改变语种，会自动下载对应的语种，下载完成回调
         * @param language
         * @param callback
         */;
        _proto.setLanguage = function setLanguage(language, callback) {
          var _this2 = this;
          oops.log.logView("setLanguage:");
          oops.log.logView(language);
          if (language == null || language == "") {
            language = this._defaultLanguage;
          } else {
            language = language.toLowerCase();
          }
          var index = this.languages.indexOf(language);
          if (index < 0) {
            oops.log.logView("\u5F53\u524D\u4E0D\u652F\u6301\u3010" + language + "\u3011\u8BED\u8A00\uFF0C\u5C06\u81EA\u52A8\u5207\u6362\u5230\u3010" + this._defaultLanguage + "\u3011\u8BED\u8A00");
            language = this._defaultLanguage;
          }
          if (language === LanguageData.current) {
            if (callback) callback(false);
            return;
          }
          this.loadLanguageAssets(language, function (lang) {
            oops.log.logConfig("\u5F53\u524D\u8BED\u8A00\u4E3A\u3010" + language + "\u3011");
            LanguageData.current = language;
            // this._languagePack.updateLanguage(language);
            _this2.dispatchEvent(LanguageEvent.CHANGE, lang);
            oops.storage.set("language", lang);
            if (callback) callback(true);
          }).then(function (r) {});
        }

        /**
         * 根据data获取对应语种的字符
         * @param labId 
         * @param arr 
         */;
        _proto.getLangByID = function getLangByID(labId) {
          return LanguageData.getLangByID(labId);
        };
        _proto.getFormat = function getFormat(labId) {
          for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
            args[_key - 1] = arguments[_key];
          }
          var str = this.getLangByID(labId);
          return str.replace(/{(\d+)}/gm, function (ms, p1) {
            return typeof args[p1] == 'undefined' ? ms : args[p1];
          });
        };
        _proto.setLanSprite = function setLanSprite(sprite, name, bundleName) {
          if (bundleName === void 0) {
            bundleName = Constant.bundle_type.Farm;
          }
          oops.res.load(bundleName, LanguageData.current + "/" + name + "/spriteFrame", SpriteFrame, function (err, spriteFrame) {
            if (err) {
              console.error(err.message);
              return;
            }
            if (sprite != null) {
              sprite.spriteFrame = spriteFrame;
            }
          });
        }

        /**
         * 下载语言包素材资源
         * 包括语言json配置和语言纹理包
         * @param lang 
         * @param callback 
         */;
        _proto.loadLanguageAssets = function loadLanguageAssets(lang, callback) {
          lang = lang.toLowerCase();
          return this._languagePack.loadLanguageAssets(lang, callback);
        }

        /**
         * 释放不需要的语言包资源
         * @param lang 
         */;
        _proto.releaseLanguageAssets = function releaseLanguageAssets(lang) {
          lang = lang.toLowerCase();
          this._languagePack.releaseLanguageAssets(lang);
          this.dispatchEvent(LanguageEvent.RELEASE_RES, lang);
        };
        _createClass(LanguageManager, [{
          key: "languages",
          get: function get() {
            return this._languages;
          },
          set: function set(languages) {
            this._languages = languages;
          }

          /** 设置的当前语言列表中没有配置时，使用默认语言 */
        }, {
          key: "default",
          set: function set(lang) {
            this._defaultLanguage = lang || "en";
          }

          /** 获取当前语种 */
        }, {
          key: "current",
          get: function get() {
            return LanguageData.current;
          }

          /** 语言包 */
        }, {
          key: "pack",
          get: function get() {
            return this._languagePack;
          }
        }]);
        return LanguageManager;
      }(EventDispatcher));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LanguageData.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "27fb3sjD81JlIP2KFTSWUp4", "LanguageData", undefined);
      var LanguageData = exports('LanguageData', /*#__PURE__*/function () {
        function LanguageData() {}
        /** 
         * 通过多语言关键字获取语言文本 
         * 
         * 注：
         * 
         * 1、先获取language/json中的配置数据，如果没有者获取config/game/Language配置表中的多语言数据
         * 
         * 2、config/game/Language配置表可选使用，不用时不创建同名配置表即可
         * 
         * 3、config/game/Language配置表使用oops-plugin-excel-to-json插件生成，点击项目根目录下载update-oops-plugin-framework.bat或update-oops-plugin-framework.sh脚本下载插件
         */
        LanguageData.getLangByID = function getLangByID(labId) {
          var text = this.json[labId];
          if (text) {
            return text;
          }
          if (this.excel) {
            var record = this.excel[labId];
            if (record) {
              return record[this.current];
            }
          }
          return labId;
        };
        return LanguageData;
      }());
      /** 当前语言 */
      LanguageData.current = "";
      /** 语言JSON配置数据 */
      LanguageData.json = {};
      /** 语言EXCEL中的配置数据 */
      LanguageData.excel = null;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LanguagePack.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './JsonUtil.ts', './LanguageData.ts'], function (exports) {
  var _asyncToGenerator, _regeneratorRuntime, cclegacy, error, JsonAsset, TTFFont, oops, JsonUtil, LanguageData;
  return {
    setters: [function (module) {
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      error = module.error;
      JsonAsset = module.JsonAsset;
      TTFFont = module.TTFFont;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      JsonUtil = module.JsonUtil;
    }, function (module) {
      LanguageData = module.LanguageData;
    }],
    execute: function () {
      cclegacy._RF.push({}, "2ffebyj59xIc4v4BZty8SDm", "LanguagePack", undefined);
      var LanguagePack = exports('LanguagePack', /*#__PURE__*/function () {
        function LanguagePack() {
          /** JSON资源目录 */
          this.json = "Json/Language";
          /** 纹理资源目录 */
          this.texture = "language/texture";
          /** SPINE资源目录 */
          this.spine = "language/spine";
          this.isLoadFont = false;
          // 支持的语言对应的json文件名
          this._lanJsonMap = new Map([["en", "LanguageEN"], ["zh", "LanguageZH"]]);
        }
        var _proto = LanguagePack.prototype;
        /**
         * 下载对应语言包资源
         * @param lang 语言标识
         * @param callback 下载完成回调
         */
        _proto.loadLanguageAssets = /*#__PURE__*/
        function () {
          var _loadLanguageAssets = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(lang, callback) {
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  _context.next = 2;
                  return this.loadJson(lang);
                case 2:
                  // await this.loadTable(lang);

                  if (callback != null) {
                    callback(lang);
                  }
                case 3:
                case "end":
                  return _context.stop();
              }
            }, _callee, this);
          }));
          function loadLanguageAssets(_x, _x2) {
            return _loadLanguageAssets.apply(this, arguments);
          }
          return loadLanguageAssets;
        }() /** 多语言Excel配置表数据 */;
        _proto.loadTable = function loadTable(lang) {
          return new Promise( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(resolve, reject) {
            return _regeneratorRuntime().wrap(function _callee2$(_context2) {
              while (1) switch (_context2.prev = _context2.next) {
                case 0:
                  _context2.next = 2;
                  return JsonUtil.loadAsync("Language");
                case 2:
                  LanguageData.excel = _context2.sent;
                  if (LanguageData.excel) {
                    oops.log.logConfig("config/game/Language", "下载语言包 excel 资源");
                  }
                  resolve(null);
                case 5:
                case "end":
                  return _context2.stop();
              }
            }, _callee2);
          })));
        }

        /** 纹理多语言资源 */;
        _proto.loadTexture = function loadTexture(lang) {
          var _this = this;
          return new Promise(function (resolve, reject) {
            var path = _this.texture + "/" + lang;
            oops.res.loadDir(path, function (err, assets) {
              if (err) {
                error(err);
                resolve(null);
                return;
              }
              oops.log.logConfig(path, "下载语言包 textures 资源");
              resolve(null);
            });
          });
        }

        /** Json格式多语言资源 */;
        _proto.loadJson = function loadJson(lang) {
          var _this2 = this;
          return new Promise(function (resolve, reject) {
            var path = _this2.json + "/" + _this2._lanJsonMap.get(lang);
            oops.res.load(path, JsonAsset, function (err, asset) {
              if (err) {
                error(err);
                resolve(null);
                return;
              }
              LanguageData.json = asset.json;
              oops.log.logConfig(path, "下载语言包 json 资源");
              if (_this2.isLoadFont) {
                oops.res.load(path, TTFFont, function (err) {
                  if (err == null) oops.log.logConfig(path, "下载语言包 ttf 资源");
                  resolve(null);
                });
              } else {
                resolve(null);
              }
            });
          });
        }

        /** SPINE动画多语言资源 */;
        _proto.loadSpine = function loadSpine(lang) {
          var _this3 = this;
          return new Promise(function (resolve, reject) {
            var path = _this3.spine + "/" + lang;
            oops.res.loadDir(path, function (err, assets) {
              if (err) {
                error(err);
                resolve(null);
                return;
              }
              oops.log.logConfig(path, "下载语言包 spine 资源");
              resolve(null);
            });
          });
        }

        /**
         * 释放某个语言的语言包资源包括json
         * @param lang 
         */;
        _proto.releaseLanguageAssets = function releaseLanguageAssets(lang) {
          var langTexture = this.texture + "/" + lang;
          oops.res.releaseDir(langTexture);
          oops.log.logView(langTexture, "释放语言 texture 资源");
          var langJson = this.json + "/" + lang;
          oops.res.release(langJson);
          oops.log.logView(langJson, "释放语言文字资源");
          var langSpine = this.spine + "/" + lang;
          oops.res.release(langSpine);
          oops.log.logView(langSpine, "释放语言 spine 资源");
        };
        return LanguagePack;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LayerUtil.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "b7a864Zpb5N4Zm7onWE1i9D", "LayerUtil", undefined);
      /** 游戏摄像机层数据 */
      var LayerItem = exports('LayerItem', /*#__PURE__*/function () {
        function LayerItem(value, name) {
          this._value = void 0;
          this._name = void 0;
          this._value = value;
          this._name = name;
        }
        _createClass(LayerItem, [{
          key: "value",
          get: function get() {
            return this._value;
          }
        }, {
          key: "name",
          get: function get() {
            return this._name;
          }
        }, {
          key: "mask",
          get: function get() {
            return 1 << this._value;
          }
        }]);
        return LayerItem;
      }());

      /***
       * 游戏摄像机层管理工具
       */
      var LayerUtil = exports('LayerUtil', /*#__PURE__*/function () {
        function LayerUtil() {}
        /**
         * 设置节点层
         * @param item 层数据
         * @param node 节点
         */
        LayerUtil.setNodeLayer = function setNodeLayer(item, node) {
          node.layer = item.mask;
          node.children.forEach(function (n) {
            n.layer = item.mask;
            LayerUtil.setNodeLayer(item, n);
          });
        };
        return LayerUtil;
      }());
      /** 地图对象层 */
      LayerUtil.MAP = new LayerItem(0, 'MAP');
      /** 替身对象层 */
      LayerUtil.AVATAR = new LayerItem(1, 'AVATAR');
      LayerUtil.IGNORE_RAYCAST = new LayerItem(20, 'IGNORE_RAYCAST');
      LayerUtil.GIZMOS = new LayerItem(21, 'GIZMOS');
      /** 编辑器对象层 */
      LayerUtil.EDITOR = new LayerItem(22, 'EDITOR');
      /** 三维对象层 */
      LayerUtil.UI_3D = new LayerItem(23, 'UI_3D');
      LayerUtil.SCENE_GIZMO = new LayerItem(24, 'SCENE_GIZMO');
      /** 二维对象层 */
      LayerUtil.UI_2D = new LayerItem(25, 'UI_2D');
      /** 引擎分析工具层 */
      LayerUtil.PROFILTER = new LayerItem(28, 'PROFILTER');
      /** 默认对象层 */
      LayerUtil.DEFAULT = new LayerItem(30, 'DEFAULT');
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LevelConfig.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "b6b16a6GQFJEb5YTN5gjSz/", "LevelConfig", undefined);
      var Level = function Level() {
        // 等级
        this.id = void 0;
        // 所需经验
        this.exp = void 0;
        // 总经验(达到升下一级)
        this.max = void 0;
        // No Description
        this.min = void 0;
        //每日偷取次数上限
        this.daily_steal_limit = void 0;
      };
      var LevelConfig = exports('LevelConfig', function LevelConfig(config) {
        var _this = this;
        this.config = [];
        config.forEach(function (item) {
          var value = new Level();
          value.id = item.level;
          value.exp = item.exp;
          value.max = item.max_exp;
          value.min = item.min_exp;
          value.daily_steal_limit = item.daily_steal_limit;
          _this.config.push(value);
        });
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ListView.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, cclegacy, _decorator, Prefab, Node, ScrollView, NodePool, UITransform, Vec3, sys, instantiate, Component;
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
      Prefab = module.Prefab;
      Node = module.Node;
      ScrollView = module.ScrollView;
      NodePool = module.NodePool;
      UITransform = module.UITransform;
      Vec3 = module.Vec3;
      sys = module.sys;
      instantiate = module.instantiate;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6;
      cclegacy._RF.push({}, "2124cO5sLFDOJXDlv+tunqO", "ListView", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var ListView = exports('ListView', (_dec = property(Prefab), _dec2 = property(Node), _dec3 = property(ScrollView), ccclass(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ListView, _Component);
        function ListView() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "itemTemplate", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "itemTempNode", _descriptor2, _assertThisInitialized(_this));
          /**
           * 滚动视图
           */
          _initializerDefineProperty(_this, "scrollView", _descriptor3, _assertThisInitialized(_this));
          /**
           * 用来约定item 之间的间距
           */
          _initializerDefineProperty(_this, "spacing", _descriptor4, _assertThisInitialized(_this));
          /**
           * 用来约定超过可见区域的额外显示项数,可以调整滚动时的平滑性.
           * 比可见元素多缓存3个, 缓存越多,快速滑动越流畅,但同时初始化越慢.
           */
          _initializerDefineProperty(_this, "spawnCount", _descriptor5, _assertThisInitialized(_this));
          /**
           * 设置ScrollView组件的滚动方向,即可自动适配 竖向/横向滚动.
           */
          _this.horizontal = false;
          /**
           * 是否需要自动初始化
           * 部分listview 需要动态设置template，等设置好后再手动调用init初始化
           */
          _initializerDefineProperty(_this, "initOnLoad", _descriptor6, _assertThisInitialized(_this));
          _this.content = null;
          _this.view = null;
          _this._items = new NodePool();
          // 记录当前填充在树上的索引. 用来快速查找哪些位置缺少item了.
          _this._filledIds = {};
          // 初始时即计算item的高度.因为布局时要用到.
          _this._itemHeight = 1;
          _this._itemWidth = 1;
          _this._itemsVisible = 1;
          _this.lastStartIndex = -1;
          _this.scrollTopNotifyed = false;
          _this.scrollBottomNotifyed = false;
          _this.pullDownCallback = null;
          _this.pullUpCallback = null;
          _this.onUpdateDateCB = void 0;
          _this.initialize = false;
          _this.dataSet = void 0;
          return _this;
        }
        var _proto = ListView.prototype;
        _proto.onLoad = function onLoad() {
          if (this.initOnLoad) {
            this.init();
          }
        };
        _proto.start = function start() {};
        _proto.init = function init() {
          if (!this.initialize) {
            this.initView();
            this.addEvent();
            this.initialize = true;
          }
        };
        _proto.initView = function initView() {
          if (this.scrollView) {
            this.content = this.scrollView.content;
            this.view = this.scrollView.view;
            this.horizontal = this.scrollView.horizontal;
            var parentTransform = this.content.getParent().getComponent(UITransform);
            if (this.horizontal) {
              this.scrollView.vertical = false;
              this.content.getComponent(UITransform).anchorX = 0;
              this.content.getComponent(UITransform).anchorY = parentTransform.anchorY;
              this.content.position = new Vec3(0 - parentTransform.width * parentTransform.anchorX, 0, 0);
            } else {
              this.scrollView.vertical = true;
              this.content.getComponent(UITransform).anchorX = parentTransform.anchorX;
              this.content.getComponent(UITransform).anchorY = 1;
              this.content.position = new Vec3(0, parentTransform.height * parentTransform.anchorY, 0);
            }
          }
          var itemOne = this.getItem();
          this._items.put(itemOne);
          this._itemHeight = itemOne.getComponent(UITransform).height || 10;
          this._itemWidth = itemOne.getComponent(UITransform).width || 10;
          if (this.horizontal) {
            this._itemsVisible = Math.ceil(this.content.getParent().getComponent(UITransform).width / this._itemWidth);
          } else {
            this._itemsVisible = Math.ceil(this.content.getParent().getComponent(UITransform).height / this._itemHeight);
          }
        };
        _proto.getItemIndex = function getItemIndex(height) {
          return Math.floor(Math.abs(height / (this._itemHeight + this.spacing)));
        };
        _proto.getPositionInView = function getPositionInView(item) {
          var worldPos = item.getParent().getComponent(UITransform).convertToWorldSpaceAR(item.position);
          var viewPos = this.scrollView.node.getComponent(UITransform).convertToNodeSpaceAR(worldPos);
          return viewPos;
        }

        // 数据变更了需要进行更新UI显示, 可只更新某一条.
        ;

        _proto.notifyUpdate = function notifyUpdate(updateIndex) {
          var _this2 = this;
          if (this.content == null) {
            console.log("notifyUpdate", "this.content is null");
            return;
          }
          if (updateIndex && updateIndex.length > 0) {
            updateIndex.forEach(function (i) {
              if (_this2._filledIds.hasOwnProperty(i)) {
                delete _this2._filledIds[i];
              }
            });
          } else {
            Object.keys(this._filledIds).forEach(function (key) {
              delete _this2._filledIds[key];
            });
          }
          this.recycleAll();
          this.lastStartIndex = -1;
          if (this.horizontal) {
            var width = this.getDataCount() * (this._itemWidth + this.spacing) + this.spacing;
            if (width < this.view.width) this.content.getComponent(UITransform).width = this.view.width;else this.content.getComponent(UITransform).width = width;
          } else {
            var height = this.getDataCount() * (this._itemHeight + this.spacing) + this.spacing;
            if (height < this.view.height) this.content.getComponent(UITransform).height = this.view.height;else this.content.getComponent(UITransform).height = height;
            // this.content.getComponent(UITransform).height = this.getDataCount() * (this._itemHeight + this.spacing) + this.spacing; // get total content height
          }

          this.scrollView.scrollToTop();
        };
        _proto.scrollToTop = function scrollToTop(anim) {
          if (anim === void 0) {
            anim = false;
          }
          this.scrollView.scrollToTop(anim ? 1 : 0);
        };
        _proto.scrollToBottom = function scrollToBottom(anim) {
          if (anim === void 0) {
            anim = false;
          }
          this.scrollView.scrollToBottom(anim ? 1 : 0);
        };
        _proto.scrollToLeft = function scrollToLeft(anim) {
          if (anim === void 0) {
            anim = false;
          }
          this.scrollView.scrollToLeft(anim ? 1 : 0);
        };
        _proto.scrollToRight = function scrollToRight(anim) {
          if (anim === void 0) {
            anim = false;
          }
          this.scrollView.scrollToRight(anim ? 1 : 0);
        }

        // 下拉事件.
        ;

        _proto.pullDown = function pullDown(callback, this$) {
          this.pullDownCallback = callback.bind(this$);
        }

        // 上拉事件.
        ;

        _proto.pullUp = function pullUp(callback, this$) {
          this.pullUpCallback = callback.bind(this$);
        };
        _proto.update = function update(dt) {
          var startIndex = this.checkNeedUpdate();
          if (startIndex >= 0) {
            this.updateView(startIndex);
          }
        }

        // 向某位置添加一个item.
        ;

        _proto._layoutVertical = function _layoutVertical(child, posIndex) {
          this.content.addChild(child);
          // 增加一个tag 属性用来存储child的位置索引.
          child["_tag"] = posIndex;
          this._filledIds[posIndex] = posIndex;
          var trans = child.getComponent(UITransform);
          var height = trans.height;
          var posY = height * (1 - trans.anchorY);
          posY += posIndex * height;
          child.setPosition(0, -posY - this.spacing * (posIndex + 1));
          if (this.onUpdateDateCB != null) {
            this.onUpdateDateCB(posIndex, this.dataSet[posIndex], child);
          }
        }

        // 向某位置添加一个item.
        ;

        _proto._layoutHorizontal = function _layoutHorizontal(child, posIndex) {
          this.content.addChild(child);
          // 增加一个tag 属性用来存储child的位置索引.
          child["_tag"] = posIndex;
          this._filledIds[posIndex] = posIndex;
          var trans = child.getComponent(UITransform);
          var width = trans.width;
          var posX = width * (trans.anchorX + posIndex);
          child.setPosition(posX + this.spacing * posIndex, 0);
          if (this.onUpdateDateCB != null) {
            this.onUpdateDateCB(posIndex, this.dataSet[posIndex], child);
          }
        }

        // 获取可回收item
        ;

        _proto.getRecycleItems = function getRecycleItems(beginIndex, endIndex) {
          var _this3 = this;
          if (this.content == null) {
            return;
          }
          var children = this.content.children;
          var recycles = [];
          children.forEach(function (item) {
            if (item["_tag"] < beginIndex || item["_tag"] > endIndex) {
              recycles.push(item);
              delete _this3._filledIds[item["_tag"]];
            }
          });
          return recycles;
        };
        _proto.recycleAll = function recycleAll() {
          var _this4 = this;
          var children = this.content.children;
          if (!children || children.length === 0) {
            return;
          }
          var toRecycle = children.slice();
          toRecycle.forEach(function (item) {
            _this4._items.put(item);
          });
        }

        // 填充View.
        ;

        _proto.updateView = function updateView(startIndex) {
          var _this5 = this;
          var itemStartIndex = startIndex;
          // 比实际元素多3个.
          var itemEndIndex = itemStartIndex + this._itemsVisible + (this.spawnCount || 2);
          var totalCount = this.getDataCount();
          if (itemStartIndex >= totalCount) {
            return;
          }
          if (itemEndIndex > totalCount) {
            itemEndIndex = totalCount;
            if (itemStartIndex > 0 && !this.scrollBottomNotifyed) {
              this.notifyScrollToBottom();
              this.scrollBottomNotifyed = true;
            }
          } else {
            this.scrollBottomNotifyed = false;
          }

          // 回收需要回收的元素位置.向上少收一个.向下少收2个.
          var recyles = this.getRecycleItems(itemStartIndex - (this.spawnCount || 2), itemEndIndex);
          if (recyles != null) {
            recyles.forEach(function (item) {
              _this5._items.put(item);
            });
          }

          // 查找需要更新的元素位置.
          var updates = this.findUpdateIndex(itemStartIndex, itemEndIndex);

          // 更新位置.
          for (var _iterator = _createForOfIteratorHelperLoose(updates), _step; !(_step = _iterator()).done;) {
            var index = _step.value;
            var child = this.getItemNode(index);
            this.horizontal ? this._layoutHorizontal(child, index) : this._layoutVertical(child, index);
          }
        };
        _proto.getContentStartPos = function getContentStartPos() {
          var trans = this.content.getParent().getComponent(UITransform);
          if (this.horizontal) {
            return trans.width * trans.anchorX;
          } else {
            return trans.height * trans.anchorY;
          }
        }

        // 检测是否需要更新UI.
        ;

        _proto.checkNeedUpdate = function checkNeedUpdate() {
          var scroll = 0;
          var startPos = this.getContentStartPos();
          if (this.horizontal) {
            scroll = -this.content.position.x - startPos;
          } else {
            scroll = this.content.position.y - startPos;
          }
          var itemStartIndex = Math.floor(scroll / ((this.horizontal ? this._itemWidth : this._itemHeight) + this.spacing));
          if (itemStartIndex < 0 && !this.scrollTopNotifyed) {
            this.notifyScrollToTop();
            this.scrollTopNotifyed = true;
            return -1;
          }
          // 防止重复触发topNotify.仅当首item不可见后才能再次触发
          if (itemStartIndex > 0) {
            this.scrollTopNotifyed = false;
          }
          if (this.lastStartIndex != itemStartIndex) {
            this.lastStartIndex = itemStartIndex;
            return itemStartIndex;
          }
          return -1;
        }

        // 查找需要补充的元素索引.
        ;

        _proto.findUpdateIndex = function findUpdateIndex(itemStartIndex, itemEndIndex) {
          var d = [];
          for (var i = itemStartIndex; i < itemEndIndex; i++) {
            if (this._filledIds.hasOwnProperty(i)) {
              continue;
            }
            d.push(i);
          }
          return d;
        };
        _proto.notifyScrollToTop = function notifyScrollToTop() {
          if (this.getDataCount() <= 0) {
            return;
          }
          if (this.pullDownCallback) {
            this.pullDownCallback();
          }
        };
        _proto.notifyScrollToBottom = function notifyScrollToBottom() {
          if (this.getDataCount() <= 0) {
            return;
          }
          if (this.pullUpCallback) {
            this.pullUpCallback();
          }
        };
        _proto.addEvent = function addEvent() {
          var _this6 = this;
          this.content.on(this.isMobile() ? Node.EventType.TOUCH_END : Node.EventType.MOUSE_UP, function () {
            _this6.scrollTopNotifyed = false;
            _this6.scrollBottomNotifyed = false;
          }, this);
          this.content.on(this.isMobile() ? Node.EventType.TOUCH_CANCEL : Node.EventType.MOUSE_LEAVE, function () {
            _this6.scrollTopNotifyed = false;
            _this6.scrollBottomNotifyed = false;
          }, this);
        };
        _proto.isMobile = function isMobile() {
          return sys.isMobile;
        };
        _proto.setUpdateDataFun = function setUpdateDataFun(cb) {
          this.onUpdateDateCB = cb;
        };
        _proto.initDatas = function initDatas(datas) {
          this.dataSet = datas;
          this.notifyUpdate();
          this.updateView(0);
          //const startIndex = this.checkNeedUpdate();
          // if (startIndex >= 0) {
          //     this.updateView(startIndex);
          // }
        }

        /**
         * 向现有数据末尾追加新数据，不清理旧视图
         * @param datas 要追加的新数据
         */;
        _proto.appendDatas = function appendDatas(datas) {
          var _this7 = this;
          if (!datas || datas.length === 0) return;

          // 保存追加前的数据总数
          var oldDataCount = this.getDataCount();
          this.dataSet = datas;
          this.lastStartIndex = -1;

          // 重新计算内容大小
          if (this.horizontal) {
            var width = this.getDataCount() * (this._itemWidth + this.spacing) + this.spacing;
            if (width < this.view.width) {
              this.content.getComponent(UITransform).width = this.view.width;
            } else {
              this.content.getComponent(UITransform).width = width;
            }
          } else {
            var height = this.getDataCount() * (this._itemHeight + this.spacing) + this.spacing;
            if (height < this.view.height) {
              this.content.getComponent(UITransform).height = this.view.height;
            } else {
              this.content.getComponent(UITransform).height = height;
            }
          }

          // 计算需要渲染的新数据的起始索引
          var startAppendIndex = oldDataCount;

          // 数据变更后刷新当前可见项，避免虚拟列表复用旧展示
          this.refreshShownItems();

          // 检查新追加的数据是否在当前可见区域内，如果是则渲染它们
          this.scheduleOnce(function () {
            // 获取当前可见区域的起始和结束索引
            var visibleStartIndex = Math.max(0, _this7.getFirstVisibleIndex() - (_this7.spawnCount || 2));
            var visibleEndIndex = Math.min(_this7.getDataCount(), visibleStartIndex + _this7._itemsVisible + 2 * (_this7.spawnCount || 2));

            // 如果有新追加的数据在可见区域内，渲染这些数据
            if (startAppendIndex < visibleEndIndex) {
              // 确定需要渲染的追加数据的范围
              var appendRenderStart = Math.max(startAppendIndex, visibleStartIndex);
              var appendRenderEnd = visibleEndIndex;

              // 渲染可见的追加数据
              for (var i = appendRenderStart; i < appendRenderEnd; i++) {
                // 检查该索引是否已有对应的项，如果没有则创建新项
                if (!_this7._filledIds.hasOwnProperty(i)) {
                  var child = _this7.getItemNode(i);
                  if (child) {
                    _this7.horizontal ? _this7._layoutHorizontal(child, i) : _this7._layoutVertical(child, i);
                  }
                }
              }
            }

            // 确保当前可见区域的项都正确渲染
            var startIndex = _this7.checkNeedUpdate();
            if (startIndex >= 0) {
              _this7.updateView(startIndex);
            }
          }, 0.1);
        };
        _proto.reloadDatas = function reloadDatas() {
          this.notifyUpdate();
          this.updateView(0);
        };
        _proto.getDataCount = function getDataCount() {
          if (this.dataSet == null) {
            return 0;
          }
          return this.dataSet.length;
        }
        /**
         * 获取当前第一个可见的项目索引
         */;
        _proto.getFirstVisibleIndex = function getFirstVisibleIndex() {
          var scroll = 0;
          var startPos = this.getContentStartPos();
          if (this.horizontal) {
            scroll = -this.content.position.x - startPos;
          } else {
            scroll = this.content.position.y - startPos;
          }

          // 计算当前第一个可见项目的索引
          var firstVisibleIndex = Math.floor(scroll / ((this.horizontal ? this._itemWidth : this._itemHeight) + this.spacing));

          // 确保索引有效
          return Math.max(0, Math.min(firstVisibleIndex, this.getDataCount() - 1));
        };
        _proto.getItem = function getItem() {
          var item = this._items.get();
          if (item != null) {
            return item;
          }
          if (this.itemTemplate != null) {
            var itemNode = instantiate(this.itemTemplate);
            //itemNode.setParent(this.content)
            // if (itemNode != null) {
            //     let variable = itemNode.getComponent(Variable);
            //     if (variable != null) {
            //         variable.updateLanguage()
            //     }
            // }
            return itemNode;
          }
          if (this.itemTempNode != null) {
            var itemNode = instantiate(this.itemTempNode);
            // let variable = itemNode.getComponent(Variable);
            // if (variable != null) {
            //     variable.updateLanguage()
            // }
            //itemNode.setParent(this.content)
            return itemNode;
          }
          console.error("ListView getItem node is nul");
          return null;
        };
        _proto.getItemNode = function getItemNode(idx) {
          return this.getItem();
        };
        _proto.refreshShownItems = function refreshShownItems() {
          var _this8 = this;
          var children = this.content.children;
          children.forEach(function (child, index) {
            var posIndex = child["_tag"];
            if (_this8.onUpdateDateCB != null) {
              _this8.onUpdateDateCB(posIndex, _this8.dataSet[posIndex], child);
            }
          });
        };
        return ListView;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "itemTemplate", [_dec], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "itemTempNode", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "scrollView", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "spacing", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 1;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "spawnCount", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "initOnLoad", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LoadingDotsLabel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './Language.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, macro, Component, oops, LanguageEvent;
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
      macro = module.macro;
      Component = module.Component;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      LanguageEvent = module.LanguageEvent;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _class3;
      cclegacy._RF.push({}, "af302l1s35Di6HdcYgxJfZ/", "LoadingDotsLabel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;
      var DOTS = ["", ".", "..", "..."];

      /** UICanvas 底部 loading 提示：省略号动画 + 可切换多语言 key */
      var LoadingDotsLabel = exports('LoadingDotsLabel', (_dec = ccclass("LoadingDotsLabel"), _dec2 = menu("ui/label/LoadingDotsLabel"), _dec3 = property(Label), _dec(_class = _dec2(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(LoadingDotsLabel, _Component);
        function LoadingDotsLabel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "label", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "defaultLangKey", _descriptor2, _assertThisInitialized(_this));
          _this._langKey = "";
          _this._suffix = "";
          _this._dot = 0;
          return _this;
        }
        LoadingDotsLabel.setPrompt = function setPrompt(langKey, suffix) {
          var _LoadingDotsLabel$_in;
          if (suffix === void 0) {
            suffix = "";
          }
          (_LoadingDotsLabel$_in = LoadingDotsLabel._inst) == null || _LoadingDotsLabel$_in.setLangKey(langKey, suffix);
        };
        LoadingDotsLabel.show = function show() {
          if (LoadingDotsLabel._inst) LoadingDotsLabel._inst.node.active = true;
        };
        LoadingDotsLabel.hide = function hide() {
          if (LoadingDotsLabel._inst) LoadingDotsLabel._inst.node.active = false;
        };
        var _proto = LoadingDotsLabel.prototype;
        _proto.onLoad = function onLoad() {
          LoadingDotsLabel._inst = this;
          this._langKey = this.defaultLangKey;
        };
        _proto.onDestroy = function onDestroy() {
          if (LoadingDotsLabel._inst === this) LoadingDotsLabel._inst = null;
        };
        _proto.onEnable = function onEnable() {
          oops.message.on(LanguageEvent.CHANGE, this.refreshText, this);
          this.schedule(this.onDotTick, 1, macro.REPEAT_FOREVER, 0);
          this.refreshText();
        };
        _proto.onDisable = function onDisable() {
          oops.message.off(LanguageEvent.CHANGE, this.refreshText, this);
          this.unschedule(this.onDotTick);
        };
        _proto.setLangKey = function setLangKey(langKey, suffix) {
          if (suffix === void 0) {
            suffix = "";
          }
          this._langKey = langKey || this.defaultLangKey;
          this._suffix = suffix;
          this._dot = 0;
          this.refreshText();
        };
        _proto.onDotTick = function onDotTick() {
          this._dot = (this._dot + 1) % DOTS.length;
          this.refreshText();
        };
        _proto.refreshText = function refreshText() {
          var _this$label;
          if (!((_this$label = this.label) != null && _this$label.isValid) || !oops.language) return;
          var base = oops.language.getLangByID(this._langKey || this.defaultLangKey);
          this.label.string = base + this._suffix + DOTS[this._dot];
        };
        return LoadingDotsLabel;
      }(Component), _class3._inst = null, _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "label", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "defaultLangKey", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "loading_and_waiting";
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Logger.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy, log;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      log = module.log;
    }],
    execute: function () {
      cclegacy._RF.push({}, "ec9f1BWGGFEIYZWeN9w7K1h", "Logger", undefined);

      /** 日志类型 */
      var LogType = exports('LogType', /*#__PURE__*/function (LogType) {
        LogType[LogType["Net"] = 1] = "Net";
        LogType[LogType["Model"] = 2] = "Model";
        LogType[LogType["Business"] = 4] = "Business";
        LogType[LogType["View"] = 8] = "View";
        LogType[LogType["Config"] = 16] = "Config";
        LogType[LogType["Trace"] = 32] = "Trace";
        return LogType;
      }({}));
      var names = {
        "1": "网络日志",
        "2": "数据日志",
        "4": "业务日志",
        "8": "视图日志",
        "16": "配置日志",
        "32": "标准日志"
      };

      /** 
       * 日志管理 
       * @example
      oops.log.trace("默认标准日志");
      oops.log.logConfig("灰色配置日志");
      oops.log.logNet("橙色网络日志");
      oops.log.logModel("紫色数据日志");
      oops.log.logBusiness("蓝色业务日志");
      oops.log.logView("绿色视图日志");
       */
      var Logger = exports('Logger', /*#__PURE__*/function () {
        function Logger() {
          this.tags = 0;
        }
        var _proto = Logger.prototype;
        _proto.init = function init() {
          // this.tags =
          //     LogType.Net |
          //     LogType.Model |
          //     LogType.Business |
          //     LogType.View |
          //     LogType.Config |
          //     LogType.Trace;
        }

        /** 
         * 设置显示的日志类型，默认值为不显示任何类型日志
         * @example
        oops.log.setTags(LogType.View|LogType.Business)
         */;
        _proto.setTags = function setTags(tag) {
          if (tag === void 0) {
            tag = null;
          }
          if (tag) {
            this.tags = tag;
          }
        }

        /**
         * 记录开始计时
         * @param describe  标题描述
         * @example
        oops.log.start();
        ...
        省略N行代码
        ...
        oops.log.end();
         */;
        _proto.start = function start(describe) {
          if (describe === void 0) {
            describe = "Time";
          }
          console.time(describe);
        }

        /**
         * 打印范围内时间消耗
         * @param describe  标题描述
         * @example
        oops.log.start();
        ...
        省略N行代码
        ...
        oops.log.end();
         */;
        _proto.end = function end(describe) {
          if (describe === void 0) {
            describe = "Time";
          }
          console.timeEnd(describe);
        }

        /**
         * 打印表格
         * @param msg       日志消息
         * @param describe  标题描述
         * @example
        var object:any = {uid:1000, name:"oops"};
        oops.log.table(object);
         */;
        _proto.table = function table(msg, describe) {
          if (!this.isOpen(LogType.Trace)) {
            return;
          }
          console.table(msg);
        }

        /**
         * 打印标准日志
         * @param msg       日志消息
         */;
        _proto.trace = function trace(msg, color) {
          if (color === void 0) {
            color = "color:#000000;";
          }
          // 标记没有打开，不打印该日志
          if (!this.isOpen(LogType.Trace)) {
            return;
          }
          var backLog = console.log || log;
          backLog.call(null, "%c%s%s", color, this.getDateString(), msg);
        }

        /**
         * 打印网络层日志
         * @param msg       日志消息
         * @param describe  标题描述
         */;
        _proto.logNet = function logNet(msg, describe) {
          this.orange(LogType.Net, msg, describe);
        }

        /**
         * 打印数据层日志
         * @param msg       日志消息
         * @param describe  标题描述
         */;
        _proto.logModel = function logModel(msg, describe) {
          this.violet(LogType.Model, msg, describe);
        }

        /**
         * 打印业务层日志
         * @param msg       日志消息
         * @param describe  标题描述
         */;
        _proto.logBusiness = function logBusiness(msg, describe) {
          this.blue(LogType.Business, msg, describe);
        }

        /**
         * 打印视图日志
         * @param msg       日志消息
         * @param describe  标题描述
         */;
        _proto.logView = function logView(msg, describe) {
          this.green(LogType.View, msg, describe);
        }

        /** 打印配置日志 */;
        _proto.logConfig = function logConfig(msg, describe) {
          this.gray(LogType.Config, msg, describe);
        }

        // 橙色
        ;

        _proto.orange = function orange(tag, msg, describe) {
          this.print(tag, msg, "color:#ee7700;", describe);
        }

        // 紫色
        ;

        _proto.violet = function violet(tag, msg, describe) {
          this.print(tag, msg, "color:Violet;", describe);
        }

        // 蓝色
        ;

        _proto.blue = function blue(tag, msg, describe) {
          this.print(tag, msg, "color:#3a5fcd;", describe);
        }

        // 绿色
        ;

        _proto.green = function green(tag, msg, describe) {
          this.print(tag, msg, "color:green;", describe);
        }

        // 灰色
        ;

        _proto.gray = function gray(tag, msg, describe) {
          this.print(tag, msg, "color:gray;", describe);
        };
        _proto.isOpen = function isOpen(tag) {
          return (this.tags & tag) != 0;
        }

        /**
         * 输出日志
         * @param tag       日志类型
         * @param msg       日志内容
         * @param color     日志文本颜色
         * @param describe  日志标题描述
         */;
        _proto.print = function print(tag, msg, color, describe) {
          // 标记没有打开，不打印该日志
          if (!this.isOpen(tag)) {
            return;
          }
          var backLog = console.log || log;
          var type = names[tag];
          if (describe) {
            backLog.call(null, "%c%s%s%s:%s%o", color, this.getDateString(), '[' + type + ']', this.stack(5), describe, msg);
          } else {
            backLog.call(null, "%c%s%s%s:%o", color, this.getDateString(), '[' + type + ']', this.stack(5), msg);
          }
          // backLog.call(null, msg);
        };

        _proto.stack = function stack(index) {
          var e = new Error();
          var lines = e.stack.split("\n");
          var result = [];
          lines.forEach(function (line) {
            line = line.substring(7);
            var lineBreak = line.split(" ");
            if (lineBreak.length < 2) {
              result.push(lineBreak[0]);
            } else {
              var _result$push;
              result.push((_result$push = {}, _result$push[lineBreak[0]] = lineBreak[1], _result$push));
            }
          });
          var list = [];
          var splitList = [];
          if (index < result.length - 1) {
            var value;
            for (var a in result[index]) {
              var splitList = a.split(".");
              if (splitList.length == 2) {
                list = splitList.concat();
              } else {
                value = result[index][a];
                var start = value.lastIndexOf("/");
                var end = value.lastIndexOf(".");
                if (start > -1 && end > -1) {
                  var r = value.substring(start + 1, end);
                  list.push(r);
                } else {
                  list.push(value);
                }
              }
            }
          }
          if (list.length == 1) {
            return "[" + list[0] + ".ts]";
          } else if (list.length == 2) {
            return "[" + list[0] + ".ts->" + list[1] + "]";
          }
          return "";
        };
        _proto.getDateString = function getDateString() {
          var d = new Date();
          var str = d.getHours().toString();
          var timeStr = "";
          timeStr += (str.length == 1 ? "0" + str : str) + ":";
          str = d.getMinutes().toString();
          timeStr += (str.length == 1 ? "0" + str : str) + ":";
          str = d.getSeconds().toString();
          timeStr += (str.length == 1 ? "0" + str : str) + ":";
          str = d.getMilliseconds().toString();
          if (str.length == 1) str = "00" + str;
          if (str.length == 2) str = "0" + str;
          timeStr += str;
          timeStr = "[" + timeStr + "]";
          return timeStr;
        };
        _createClass(Logger, null, [{
          key: "instance",
          get: function get() {
            if (this._instance == null) {
              this._instance = new Logger();
              this._instance.init();
            }
            return this._instance;
          }
        }]);
        return Logger;
      }());

      // @ts-ignore
      // oops.log.init();
      Logger._instance = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/LoginModel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './NetMgr.ts', './EventMessage.ts', './Constant.ts', './CommonHelper.ts', './index9.ts', './GameUtil.ts', './ModelClear.ts', './ServerAddressModel.ts', './NativeHelper.ts', './NavigatePage.ts'], function (exports) {
  var _createClass, cclegacy, sys, oops, NetMgr, maxAutoReconnectCount, InterEvt, NetEvt, Constant, CommonHelper, GameUtil, shutdownGameSession, ServerAddressModel, NativeHelper, NativeNavigatePage;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      sys = module.sys;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      NetMgr = module.NetMgr;
      maxAutoReconnectCount = module.maxAutoReconnectCount;
    }, function (module) {
      InterEvt = module.InterEvt;
      NetEvt = module.NetEvt;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, null, function (module) {
      GameUtil = module.GameUtil;
    }, function (module) {
      shutdownGameSession = module.shutdownGameSession;
    }, function (module) {
      ServerAddressModel = module.ServerAddressModel;
    }, function (module) {
      NativeHelper = module.NativeHelper;
    }, function (module) {
      NativeNavigatePage = module.NativeNavigatePage;
    }],
    execute: function () {
      cclegacy._RF.push({}, "f949dPrYgNOdL7n2XvFYPwU", "LoginModel", undefined);

      // ── 协议回调 ──────────────────────────────────────────────

      var c2s = new Map([/** 登录 */
      ["login", function (data) {
        if (!oops.net.checkErrorCodeOK(data.error_code)) {
          LoginModel.inst.onLoginFailed(data);
          return;
        }
        try {
          LoginModel.inst.user_info = JSON.parse(data.user_info);
          LoginModel.inst.applyReconnectToken();
          LoginModel.inst.setServerTime(LoginModel.inst.user_info.server_time);
          LoginModel.inst.initGuideStep();
          LoginModel.inst.clearForegroundReconnectBlock();
          LoginModel.inst.startPingIfAvailable();
          oops.message.dispatchEvent(NetEvt.c2s_login, data);
          oops.message.dispatchEvent(NetEvt.net_connect);
        } catch (err) {
          oops.log.logView("login user_info parse failed: " + String(err));
          LoginModel.inst.onLoginFailed(data);
        }
      }], /** 请求服务器时间 */
      ["req_server_time", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          LoginModel.inst.setServerTime(data.server_time);
        }
      }], /** 设置引导步骤 */
      ["req_set_guide", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          LoginModel.inst.user_info.guide_steps.push(data.id);
          LoginModel.inst.guide_step.set(data.id, 1);
          LoginModel.inst.user_info.gold = data.gold;
          oops.message.dispatchEvent(InterEvt.update_gold, data.gold);
        }
      }]]);
      var s2c = new Map([/** 踢用户下线 */
      ["kick_user", function (data) {
        var kick_reason = data.reason;
        oops.log.logNet("kick_user" + kick_reason);
        if (oops.ping != null) {
          oops.ping.stopPing();
        }
        oops.net.clearSocketCB();
        oops.net.close();

        // 静默踢线：直接重连，不弹窗
        if (kick_reason == Constant.kick_user_reason.kick_silent) {
          LoginModel.inst.connectServer();
          return;
        }
        var reason_str = "";
        switch (kick_reason) {
          case Constant.kick_user_reason.servers_optimize:
          case Constant.kick_user_reason.load_data_failed:
          case Constant.kick_user_reason.login_other_place:
          case Constant.kick_user_reason.inactive:
          case Constant.kick_user_reason.server_being_close:
          case Constant.kick_user_reason.reg_nums_limit:
          case Constant.kick_user_reason.banned_account:
            reason_str = "common_word_tips_" + kick_reason;
            break;
          default:
            reason_str = "common_word_tips_13";
            break;
        }
        CommonHelper.showMessageBoxBtn1(oops.language.getLangByID(reason_str), function () {
          LoginModel.inst.goToHall();
        }, null, false, oops.language.getLangByID("system_pop"));
      }], /** 推送维护公告 */
      ["push_maintenance_notice", function (data) {
        CommonHelper.showMaintenanceNotice(data);
      }], /** 同步广播信息（由农场界面消费） */
      ["sync_broadcast_info", function (data) {
        oops.message.dispatchEvent(NetEvt.sync_broadcast_info, data.info);
      }], /** 玩家支付结果（App 内充值成功后服务端推送） */
      ["pay_order_result", function (data) {
        if (!data.success) {
          CommonHelper.toast("pay_order_status_2", true);
          return;
        }
        if (data.gold != null) {
          LoginModel.inst.setGold(Number(data.gold));
        }
        var addGold = Number(data.add_gold) || 0;
        if (addGold > 0) {
          CommonHelper.showReward(addGold);
        }
      }]]);

      /** 断线后各次重连的等待间隔（毫秒） */
      var tryReconnectSpans = [2000, 5000, 5000, 5000, 5000];
      var LoginModel = exports('LoginModel', /*#__PURE__*/function () {
        function LoginModel() {
          // ── 登录凭证（Root 从平台 URL 注入，或测试/正式登录入口赋值） ──
          /** 外放平台用户 ID（Root.initQueryConfig 注入） */
          this.account_id = void 0;
          /** 登录 token；成功后可能被 reconnect_token 覆盖 */
          this.token = void 0;
          /** WebView 透传的设备标识 */
          this.machine_code = void 0;
          /** 登录渠道：test | gameapi，见 Constant.account_type */
          this.account_type = void 0;
          /** 测试登录 openid；gameapi 登录时与 account_id 一致 */
          this.openid = void 0;
          // ── 用户数据 ──
          /** 登录成功后服务端下发的用户信息 */
          this.user_info = void 0;
          this.client_ip = void 0;
          /** 已完成引导步骤 id → 1 */
          this.guide_step = new Map();
          // ── 服务器时间 ──
          this.server_time = void 0;
          /** 收到 server_time 时的本地时间戳，用于推算当前服务器时间 */
          this.sever_time_recv = void 0;
          // ── 连接状态 ──
          /** 登录连接阶段：尚未连上，可尝试地址池 failover */
          this._loginConnectAttempt = false;
          this._lastConnectIsLogin = true;
          /** 由切后台回前台触发的重连，失败时不弹「网络不稳定」toast */
          this._reconnectFromBackground = false;
          /** login 已失败且弹框未处理：禁止切后台再回前台时自动重连 */
          this._blockForegroundReconnect = false;
          this._backgroundReconnectFallbackFun = null;
        }
        LoginModel.registProto = function registProto(network) {
          network.addProtoFun(c2s, s2c);
        };
        var _proto = LoginModel.prototype;
        // ── 登录入口 ──
        /** 是否为外放平台登录（account_id + token 均由宿主注入） */
        _proto.isThirdLogin = function isThirdLogin() {
          return this.account_id != null && this.account_id != "" && this.token != null && this.token != "";
        }

        /** 测试账号登录（LoginView / URL userid） */;
        _proto.testAccountLogin = function testAccountLogin(openid, token) {
          this.openid = openid;
          this.token = token;
          this.account_type = Constant.account_type.test;
          LoginModel.inst.connectServer();
        }

        /** 游戏 API 登录（AppEntry 自动登录） */;
        _proto.gameApiLogin = function gameApiLogin(uid, token) {
          this.openid = uid;
          this.token = token;
          this.account_type = Constant.account_type.gameapi;
          LoginModel.inst.connectServer();
        }

        /** 组装并发送 login 协议 */;
        _proto.sendLogin = function sendLogin() {
          var channel = oops.config.game.channel;
          var androidid = this.getLoginDeviceId();
          var os_type = 0;
          if (sys.isMobile) {
            if (sys.os === sys.OS.IOS) {
              os_type = 2; // ios
            } else {
              os_type = 1; // android
            }
          } else {
            os_type = 3; // desktop
          }

          var device_info = {
            "os_type": os_type,
            "androidid": androidid,
            "ChannelId": channel
          };
          device_info["deviceModel"] = sys.browserType;
          device_info["os_version"] = sys.platform;
          if (this.openid == null || this.openid == "") {
            this.openid = "test_uid";
          }
          var extra = {};
          if (this.user_info != null && this.user_info.reconnect_token != null && this.user_info.reconnect_token != "") {
            extra["reconnect_token"] = this.user_info.reconnect_token;
          }
          var res_ver_key = "res_ver_key";
          var res_ver = oops.storage.get(res_ver_key, "");
          var appver = oops.config.game.version;
          if (res_ver != null && res_ver != "") {
            appver = res_ver;
          }
          var data = {
            "account_type": this.account_type,
            "openid": String(this.openid),
            // openid 可能为数字，需转字符串
            "token": this.token,
            "device_info": JSON.stringify(device_info),
            "appver": appver,
            "extra": JSON.stringify(extra)
          };
          oops.net.sendData("login", data);
        }

        /** 登录成功后用 reconnect_token 覆盖平台 token，供后续重连使用 */;
        _proto.applyReconnectToken = function applyReconnectToken() {
          var _this$user_info;
          var reconnect_token = (_this$user_info = this.user_info) == null ? void 0 : _this$user_info.reconnect_token;
          if (reconnect_token != null && reconnect_token != "") {
            this.token = reconnect_token;
          }
        }

        /** 登录失败：断线并提示返回大厅 */;
        _proto.onLoginFailed = function onLoginFailed(data) {
          var _this = this;
          this._blockForegroundReconnect = true;
          this.finishBackgroundReconnect();
          if (oops.ping != null) {
            oops.ping.stopPing();
          }
          oops.net.shutdown();
          oops.message.dispatchEvent(InterEvt.login_failed, data);
          CommonHelper.showMessageBoxBtn1(oops.language.getLangByID("unstable_network_login_2"), function () {
            _this.goToHall();
          }, null);
        }

        /** 连接/登录失败后返回大厅或刷新测试登录页 */;
        _proto.goToHall = function goToHall() {
          this.clearForegroundReconnectBlock();
          if (this.isThirdLogin()) {
            if (!NativeHelper.isApk()) {
              oops.log.logView("navigateToPage skipped (not in app webview): " + NativeNavigatePage.jump_to_hall);
              window.location.reload();
              return;
            }
            shutdownGameSession();
            NativeHelper.navigateToPage(NativeNavigatePage.jump_to_hall);
            return;
          }
          shutdownGameSession();
          oops.ui.hideAll();
          window.location.reload();
        }

        // ── WebSocket 连接 / 重连 ──
        ;

        _proto.connectServer = function connectServer(isLogin) {
          if (isLogin === void 0) {
            isLogin = true;
          }
          this._loginConnectAttempt = true;
          this._lastConnectIsLogin = isLogin;
          NetMgr.inst.setCallBacks(this.onNetConnect.bind(this), this.onNetDisconnect.bind(this), this.onNetConectTimeOut.bind(this));
          var wsUrl = oops.config.game.getGameAddress();
          oops.log.logNet("LoginModel connectServer url=" + wsUrl + " isLogin=" + isLogin);
          var ok = NetMgr.inst.connectUrl(wsUrl, maxAutoReconnectCount, isLogin);
          if (!ok) {
            this.onConnectRequestRejected();
          }
        };
        _proto.isForegroundReconnectBlocked = function isForegroundReconnectBlocked() {
          return this._blockForegroundReconnect;
        };
        _proto.clearForegroundReconnectBlock = function clearForegroundReconnectBlock() {
          this._blockForegroundReconnect = false;
        }

        /** 切后台回前台：显示等待圈并静默重试，数据就绪后由 finishBackgroundReconnect 收尾 */;
        _proto.connectServerFromBackground = function connectServerFromBackground() {
          var _this2 = this;
          if (this._blockForegroundReconnect) {
            oops.log.logNet("LoginModel connectServerFromBackground skipped (login failed)");
            return;
          }
          this.clearBackgroundReconnectFallback();
          this._reconnectFromBackground = true;
          CommonHelper.showWaiting();
          this.connectServer();
          this._backgroundReconnectFallbackFun = function () {
            if (_this2._reconnectFromBackground) {
              oops.log.logNet("LoginModel background reconnect fallback timeout");
              _this2.finishBackgroundReconnect();
            }
          };
          oops.timer.scheduleOnce(this._backgroundReconnectFallbackFun, LoginModel.BACKGROUND_RECONNECT_FALLBACK_SEC);
        };
        _proto.isReconnectFromBackground = function isReconnectFromBackground() {
          return this._reconnectFromBackground;
        }

        /** 回前台重连结束（成功拉取数据或放弃重连） */;
        _proto.finishBackgroundReconnect = function finishBackgroundReconnect() {
          this.clearBackgroundReconnectFallback();
          if (!this._reconnectFromBackground) {
            return;
          }
          this._reconnectFromBackground = false;
          CommonHelper.hideWaiting();
        }

        /** 切后台时取消进行中的回前台重连（清标记与 waiting） */;
        _proto.cancelBackgroundReconnectAttempt = function cancelBackgroundReconnectAttempt() {
          this.finishBackgroundReconnect();
        };
        _proto.clearBackgroundReconnectFallback = function clearBackgroundReconnectFallback() {
          if (this._backgroundReconnectFallbackFun != null) {
            oops.timer.unschedule(this._backgroundReconnectFallbackFun);
            this._backgroundReconnectFallbackFun = null;
          }
        };
        _proto.onConnectRequestRejected = function onConnectRequestRejected() {
          oops.log.logNet("LoginModel connectServer rejected");
          if (this._reconnectFromBackground) {
            this.scheduleAutoReconnect();
            return;
          }
          this.handleConnectFailure();
        };
        _proto.startPingIfAvailable = function startPingIfAvailable() {
          if (oops.ping != null) {
            oops.ping.startPing();
          } else {
            console.error("LoginModel 没有 ping 组件");
          }
        };
        _proto.onNetConnect = function onNetConnect(isLogin) {
          this._loginConnectAttempt = false;
          ServerAddressModel.inst.clearAddressPool();
          oops.net.autoReconnect = maxAutoReconnectCount;
          if (isLogin) {
            this.sendLogin();
          } else {
            oops.message.dispatchEvent(NetEvt.net_connect);
            this.startPingIfAvailable();
          }
        };
        _proto.onNetDisconnect = function onNetDisconnect(code) {
          oops.log.logNet("LoginModel onNetDisconnect autoReconnect: " + oops.net.autoReconnect);
          if (oops.ping != null) {
            oops.ping.stopPing();
          }
          if (this._loginConnectAttempt) {
            this.handleConnectFailure();
            return;
          }
          this.scheduleAutoReconnect();
        };
        _proto.onNetConectTimeOut = function onNetConectTimeOut() {
          oops.log.logNet("LoginModel onNetCoonectTimeOut");
          this.handleConnectFailure();
        }

        /**
         * 连接失败处理：
         * 1. 登录阶段且当前地址重试用尽 → 切换地址池下一地址
         * 2. 否则按间隔 schedule 自动重连
         */;
        _proto.handleConnectFailure = function handleConnectFailure() {
          if (this._loginConnectAttempt && oops.net.autoReconnect <= 0) {
            var nextUrl = ServerAddressModel.inst.tryNextAddress();
            if (nextUrl != null) {
              oops.log.logNet("LoginModel current address retries exhausted, switch to next: " + nextUrl);
              oops.net.autoReconnect = maxAutoReconnectCount;
              oops.net.close();
              var ok = NetMgr.inst.connectUrl(nextUrl, maxAutoReconnectCount, this._lastConnectIsLogin);
              if (!ok) {
                this.onConnectRequestRejected();
              }
              return;
            }
            oops.log.logNet("LoginModel all addresses(" + ServerAddressModel.inst.getAddressPoolSize() + ") retries exhausted");
            this._loginConnectAttempt = false;
            if (this._reconnectFromBackground) {
              this.finishBackgroundReconnect();
              return;
            }
            this.showConnectTips(0);
            return;
          }
          this.scheduleAutoReconnect();
        }

        /** 按剩余重连次数决定延迟后再次 connect */;
        _proto.scheduleAutoReconnect = function scheduleAutoReconnect() {
          if (this._reconnectFromBackground) {
            if (oops.net.autoReconnect > 0) {
              var elapse_t = oops.net.getConnectElapseTime();
              var span = 2000;
              if (oops.net.autoReconnect <= tryReconnectSpans.length) {
                span = tryReconnectSpans[oops.net.autoReconnect - 1];
              }
              if (elapse_t < span) {
                oops.net.tryAutoReconnect(span - elapse_t);
              } else {
                oops.net.tryAutoReconnect();
              }
            } else {
              this.finishBackgroundReconnect();
            }
            return;
          }
          this.showConnectTips(oops.net.autoReconnect);
          if (oops.net.autoReconnect > 0) {
            var _elapse_t = oops.net.getConnectElapseTime();
            var _span = 2000;
            if (oops.net.autoReconnect <= tryReconnectSpans.length) {
              _span = tryReconnectSpans[oops.net.autoReconnect - 1];
            }
            if (_elapse_t < _span) {
              oops.net.tryAutoReconnect(_span - _elapse_t);
            } else {
              oops.net.tryAutoReconnect();
            }
          }
        }

        /** 网络不稳定提示：首次重连静默，之后 toast，用尽后弹窗 */;
        _proto.showConnectTips = function showConnectTips(autoReconnect) {
          var _this3 = this;
          oops.log.logNet("剩余重连次数" + autoReconnect);
          if (autoReconnect >= maxAutoReconnectCount) {
            return;
          }
          if (autoReconnect > 0 || autoReconnect === -1) {
            oops.log.logNet("toast 展示");
            CommonHelper.toast(oops.language.getLangByID("unstable_network_login_1"));
          } else {
            oops.log.logNet("showMessageBoxBtn 展示");
            oops.message.dispatchEvent(InterEvt.login_failed);
            CommonHelper.showMessageBoxBtn1(oops.language.getLangByID("unstable_network_login_2"), function () {
              _this3.goToHall();
            }, null, false, oops.language.getLangByID("system_pop"));
          }
        }

        // ── 设备标识 ──

        /** 浏览器端生成随机 UUID（含 client_ip 与时间戳） */;
        _proto.getWebUUID = function getWebUUID() {
          var guid = "";
          for (var i = 1; i <= 12; i++) {
            var n = Math.floor(Math.random() * 16.0).toString(16);
            guid += n;
          }
          var random_str = sys.now() + guid;
          if (this.client_ip != null) {
            random_str = random_str + this.client_ip;
          }
          oops.log.logView("random_str = " + random_str);
          return random_str;
        }

        /** WebView 用 URL 透传的 machine_code；浏览器用本地缓存 UUID */;
        _proto.getLoginDeviceId = function getLoginDeviceId() {
          if (NativeHelper.isApk()) {
            var _this$machine_code;
            return (_this$machine_code = this.machine_code) != null ? _this$machine_code : "";
          }
          var androidid_key = "androidid_key";
          var cache_androidid = oops.storage.get(androidid_key);
          if (cache_androidid == null || cache_androidid == "") {
            cache_androidid = this.getWebUUID();
            oops.storage.set(androidid_key, cache_androidid);
          }
          return cache_androidid;
        }

        // ── 服务器时间 ──
        ;

        _proto.setServerTime = function setServerTime(t) {
          this.server_time = t;
          this.sever_time_recv = sys.now();
          oops.timer.setServerTime(t);
        }

        /** 根据上次同步点推算当前服务器时间（秒） */;
        _proto.getCurTime = function getCurTime() {
          var elapse_t = (sys.now() - this.sever_time_recv) / 1000;
          return this.server_time + elapse_t;
        };
        _proto.reqServerTime = function reqServerTime() {
          oops.net.sendData("req_server_time", null);
        }

        // ── 引导 ──
        ;

        _proto.initGuideStep = function initGuideStep() {
          this.user_info.guide_steps = this.user_info.guide_steps || [];
          this.guide_step.clear();
          var guide_steps = this.user_info.guide_steps;
          for (var i = 0; i < guide_steps.length; i++) {
            this.guide_step.set(guide_steps[i], 1);
          }
        }

        /** 该引导步骤是否尚未完成 */;
        _proto.isGuideStep = function isGuideStep(id) {
          return !this.guide_step.has(id);
        };
        _proto.reqSetGuide = function reqSetGuide(id) {
          oops.net.sendData("req_set_guide", {
            "id": id
          });
        }

        // ── 金币 / 经验（读写 user_info 并派发 UI 事件） ──
        ;

        _proto.decGold = function decGold(num) {
          this.user_info.gold -= num;
          oops.message.dispatchEvent(InterEvt.update_gold, -num);
        };
        _proto.addGold = function addGold(num, is_updata_now) {
          if (is_updata_now === void 0) {
            is_updata_now = true;
          }
          this.user_info.gold += num;
          if (is_updata_now) {
            oops.message.dispatchEvent(InterEvt.update_gold, num);
          }
        };
        _proto.getGold = function getGold() {
          return this.user_info.gold;
        };
        _proto.setGold = function setGold(num) {
          this.user_info.gold = num;
          oops.message.dispatchEvent(InterEvt.update_gold, this.user_info.gold);
        }

        /** 更新农场经验，并按配置表重算 farm_level */;
        _proto.setExp = function setExp(num, is_updata_now) {
          if (is_updata_now === void 0) {
            is_updata_now = true;
          }
          this.user_info.farm_exp = num;
          if (this.user_info.farm_level == null) {
            oops.log.logView("setExp farm_level is null");
            LoginModel.inst.user_info.farm_level = GameUtil.getFarmLevel(LoginModel.inst.user_info.farm_exp);
          }
          var level_cfg = oops.config.getLevelCfg(this.user_info.farm_level);
          if (level_cfg == null) {
            oops.log.logView("setExp level_cfg is nil " + this.user_info.farm_level + ", info " + JSON.stringify(this.user_info));
            return;
          }
          if (this.user_info.farm_exp >= level_cfg.max) {
            for (var i = this.user_info.farm_level + 1; i < oops.config.farm_level_config.config.length; i++) {
              var cfg = oops.config.getLevelCfg(i);
              if (this.user_info.farm_exp < cfg.max) {
                this.user_info.farm_level = cfg.id;
                break;
              }
            }
          } else if (this.user_info.farm_exp < level_cfg.min) {
            for (var _i = this.user_info.farm_level - 1; _i > 0; _i--) {
              var _cfg = oops.config.getLevelCfg(_i);
              if (this.user_info.farm_exp >= _cfg.min) {
                this.user_info.farm_level = _cfg.id;
                break;
              }
            }
          }
          if (is_updata_now) {
            oops.message.dispatchEvent(InterEvt.update_exp);
          }
        };
        _createClass(LoginModel, null, [{
          key: "inst",
          get: function get() {
            if (this._inst == null) {
              this._inst = new LoginModel();
            }
            return this._inst;
          }
        }]);
        return LoginModel;
      }());
      LoginModel._inst = void 0;
      /** 回前台重连等待数据就绪的最长秒数（兜底关 waiting） */
      LoginModel.BACKGROUND_RECONNECT_FALLBACK_SEC = 15;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/MathUtil.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "8c615ZS4PRMPKPA9ZqKjiJC", "MathUtil", undefined);
      /** 数学工具 */
      var MathUtil = exports('MathUtil', /*#__PURE__*/function () {
        function MathUtil() {}
        /**
         * 获得随机方向
         * @param x -1为左，1为右
         * @returns 
         */
        MathUtil.sign = function sign(x) {
          if (x > 0) {
            return 1;
          }
          if (x < 0) {
            return -1;
          }
          return 0;
        }

        /**
         * 随时间变化进度值
         * @param start 初始值
         * @param end   结束值
         * @param t     时间
         */;
        MathUtil.progress = function progress(start, end, t) {
          return start + (end - start) * t;
        }

        /**
         * 插值
         * @param numStart 开始数值
         * @param numEnd   结束数值
         * @param t        时间
         */;
        MathUtil.lerp = function lerp(numStart, numEnd, t) {
          if (t > 1) {
            t = 1;
          } else if (t < 0) {
            t = 0;
          }
          return numStart * (1 - t) + numEnd * t;
        }

        /**
         * 角度插值
         * @param angle1 角度1
         * @param angle2 角度2
         * @param t      时间
         */;
        MathUtil.lerpAngle = function lerpAngle(current, target, t) {
          current %= 360;
          target %= 360;
          var dAngle = target - current;
          if (dAngle > 180) {
            target = current - (360 - dAngle);
          } else if (dAngle < -180) {
            target = current + (360 + dAngle);
          }
          return (MathUtil.lerp(current, target, t) % 360 + 360) % 360;
        }

        /**
         * 按一定的速度从一个角度转向令一个角度
         * @param current 当前角度
         * @param target  目标角度
         * @param speed   速度
         */;
        MathUtil.angleTowards = function angleTowards(current, target, speed) {
          current %= 360;
          target %= 360;
          var dAngle = target - current;
          if (dAngle > 180) {
            target = current - (360 - dAngle);
          } else if (dAngle < -180) {
            target = current + (360 + dAngle);
          }
          var dir = target - current;
          if (speed > Math.abs(dir)) {
            return target;
          }
          return ((current + speed * Math.sign(dir)) % 360 + 360) % 360;
        }

        /**
         * 获取方位内值，超过时获取对应边界值
         * @param value     值
         * @param minLimit  最小值
         * @param maxLimit  最大值
         */;
        MathUtil.clamp = function clamp(value, minLimit, maxLimit) {
          if (value < minLimit) {
            return minLimit;
          }
          if (value > maxLimit) {
            return maxLimit;
          }
          return value;
        }

        /**
         * 获得一个值的概率
         * @param value 值
         */;
        MathUtil.probability = function probability(value) {
          return Math.random() < value;
        };
        return MathUtil;
      }());
      /**
       * 角度转弧度
       */
      MathUtil.deg2Rad = Math.PI / 180;
      /**
       * 弧度转角度
       */
      MathUtil.rad2Deg = 180 / Math.PI;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/MessageManager.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './EventMessage.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, cclegacy, warn, log, EventMessage;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      warn = module.warn;
      log = module.log;
    }, function (module) {
      EventMessage = module.EventMessage;
    }],
    execute: function () {
      exports({
        eventsOnEnable: eventsOnEnable,
        eventsOnLoad: eventsOnLoad,
        preloadEvent: preloadEvent
      });
      cclegacy._RF.push({}, "a401fY+wj9NsqOACoZ7Zy/R", "MessageManager", undefined);

      /**
       * 装饰器预加载数据
       */
      var EventData = function EventData() {
        this.event = void 0;
        this.listener = void 0;
        this.object = void 0;
      }; //#region 装饰器
      /**
       * 重写类方法
       * @param constructor 构造函数
       * @param onKey 在该方法内部调用Events.targetOn
       * @param offKey 在该方法内部调用Events.targetOff
       * @param onSuper 是否注册父类成员方法上绑定的事件，默认true
       */
      function rewrite(constructor, onKey, offKey, onSuper) {
        if (onSuper === void 0) {
          onSuper = true;
        }
        var onFunc = constructor.prototype[onKey];
        var offFunc = constructor.prototype[offKey];
        constructor.prototype[onKey] = function () {
          message.targetOn(this, onSuper);
          onFunc && onFunc.call(this);
        };
        constructor.prototype[offKey] = function () {
          message.targetOff(this);
          offFunc && offFunc.call(this);
        };
      }

      /**
       * 类装饰器。用于覆盖onLoad和onDestroy方法，在onLoad中注册preloadEvent绑定的所有事件，在onDestroy注销绑定的所有事件
       * @param onSuper 是否注册父类成员方法上绑定的事件，默认true
       */
      function eventsOnLoad(onSuper) {
        if (onSuper === void 0) {
          onSuper = true;
        }
        return function (constructor) {
          rewrite(constructor, "onLoad", "onDestroy", onSuper);
        };
      }

      /**
       * 类装饰器。用于覆盖onEnable和onDisable方法，在onEnable中注册preloadEvent绑定的所有事件，在onDisable注销绑定的所有事件
       * @param onSuper 是否注册父类成员方法上绑定的事件，默认true
       */
      function eventsOnEnable(onSuper) {
        if (onSuper === void 0) {
          onSuper = true;
        }
        return function (constructor) {
          rewrite(constructor, "onEnable", "onDisable", onSuper);
        };
      }

      /**
       * 非静态成员方法装饰器。用于预先载入待注册的事件，配合eventsOnLoad、eventsOnEnable、targetOn使用
       * @param event 事件名
       * @param once 事件是否只会触发一次，默认false
       */
      function preloadEvent(event, once) {
        if (once === void 0) {
          once = false;
        }
        return function (target, funcName, desc) {
          var arr = message.classMap.get(target.constructor);
          if (arr === undefined) {
            arr = [];
            message.classMap.set(target.constructor, arr);
          } else {
            var find = arr.find(function (e) {
              return e.event === event && e.funcName === funcName;
            });
            if (find) {
              console.error("event: " + EventMessage[event] + " \u91CD\u590D\u6CE8\u518C");
              return;
            }
          }
          arr.push({
            event: event,
            funcName: funcName,
            once: once
          });
        };
      }

      //#endregion

      /** 批量注册、移除全局事件对象 */
      var MessageEventData = exports('MessageEventData', /*#__PURE__*/function () {
        function MessageEventData() {
          this.events = new Map();
        }
        var _proto = MessageEventData.prototype;
        /**
         * 注册全局事件
         * @param event      事件名
         * @param listener   处理事件的侦听器函数
         * @param object     侦听函数绑定的作用域对象
         */
        _proto.on = function on(event, listener, object) {
          var eds = this.events.get(event);
          if (eds == null) {
            eds = [];
            this.events.set(event, eds);
          }
          var ed = new EventData();
          ed.event = event;
          ed.listener = listener;
          ed.object = object;
          eds.push(ed);
          message.on(event, listener, object);
        }

        /**
         * 移除全局事件
         * @param event     事件名
         */;
        _proto.off = function off(event) {
          var eds = this.events.get(event);
          if (!eds) return;
          for (var _iterator = _createForOfIteratorHelperLoose(eds), _step; !(_step = _iterator()).done;) {
            var eb = _step.value;
            message.off(event, eb.listener, eb.object);
          }
          this.events["delete"](event);
        }

        /**
         * 触发全局事件
         * @param event      事件名
         * @param args       事件参数
         */;
        _proto.dispatchEvent = function dispatchEvent(event) {
          for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
            args[_key - 1] = arguments[_key];
          }
          message.dispatchEvent.apply(message, [event].concat(args));
        }

        /** 清除所有的全局事件监听 */;
        _proto.clear = function clear() {
          var keys = Array.from(this.events.keys());
          for (var _i = 0, _keys = keys; _i < _keys.length; _i++) {
            var event = _keys[_i];
            this.off(event);
          }
        };
        return MessageEventData;
      }());

      /**
       * 全局消息管理
       * @help    https://gitee.com/dgflash/oops-framework/wikis/pages?sort_id=12037894&doc_id=2873565
       * @example
       // 注册持续监听的全局事件
       export class RoleViewComp extends Component{
       onLoad(){
       // 监听全局事件
       oops.message.on(GameEvent.GameServerConnected, this.onHandler, this);
       }
         protected onDestroy() {
       // 对象释放时取消注册的全局事件
       oops.message.off(GameEvent.GameServerConnected, this.onHandler, this);
       }
         private onHandler(event: string, args: any) {
       switch (event) {
       case GameEvent.GameServerConnected:
       console.log("处理游戏服务器连接成功后的逻辑");
       break;
       }
       }
       }
         // 注册只触发一次的全局事件
       export class RoleViewComp extends Component{
       onLoad(){
       // 监听一次事件，事件响应后，该监听自动移除
       oops.message.once(GameEvent.GameServerConnected, this.onHandler, this);
       }
         private onHandler(event: string, args: any) {
       switch (event) {
       case GameEvent.GameServerConnected:
       console.log("处理游戏服务器连接成功后的逻辑");
       break;
       }
       }
       }
       */
      var MessageManager = exports('MessageManager', /*#__PURE__*/function () {
        function MessageManager() {
          /**
           * 预加载数据，存储构造函数、监听事件、监听函数名，用于实例化时注册事件
           */
          this.classMap = new Map();
          this.events = new Map();
        }
        var _proto2 = MessageManager.prototype;
        /**
         * 注册与target构造函数预先绑定的所有事件
         * @param target 注册目标
         * @param onSuper 是否注册父类成员方法上绑定的事件，默认true
         */
        _proto2.targetOn = function targetOn(target, onSuper) {
          var _this = this;
          if (onSuper === void 0) {
            onSuper = true;
          }
          if (onSuper) {
            this.classMap.forEach(function (value, key) {
              if (target instanceof key) {
                for (var i = 0; i < value.length; i++) {
                  var e = value[i];
                  if (e.once) {
                    _this.once(e.event, target[e.funcName], target);
                  } else {
                    _this.on(e.event, target[e.funcName], target);
                  }
                }
              }
            });
          } else {
            var arr = this.classMap.get(target.constructor);
            if (arr) {
              for (var i = 0; i < arr.length; i++) {
                var e = arr[i];
                if (e.once) {
                  this.once(e.event, target[e.funcName], target);
                } else {
                  this.on(e.event, target[e.funcName], target);
                }
              }
            }
          }
        }

        /**
         * 注册全局事件
         * @param event      事件名
         * @param listener   处理事件的侦听器函数
         * @param object     侦听函数绑定的作用域对象
         */;
        _proto2.on = function on(event, listener, object) {
          if (!event || !listener) {
            warn("\u6CE8\u518C\u3010" + event + "\u3011\u4E8B\u4EF6\u7684\u4FA6\u542C\u5668\u51FD\u6570\u4E3A\u7A7A");
            return;
          }
          var eds = this.events.get(event);
          if (eds == null) {
            eds = [];
            this.events.set(event, eds);
          }
          var length = eds.length;
          for (var i = 0; i < length; i++) {
            var bin = eds[i];
            if (bin.listener == listener && bin.object == object) {
              warn("\u540D\u4E3A\u3010" + event + "\u3011\u7684\u4E8B\u4EF6\u91CD\u590D\u6CE8\u518C\u4FA6\u542C\u5668");
            }
          }
          var data = new EventData();
          data.event = event;
          data.listener = listener;
          data.object = object;
          eds.push(data);
        }

        /**
         * 监听一次事件，事件响应后，该监听自动移除
         * @param event     事件名
         * @param listener  事件触发回调方法
         * @param object    侦听函数绑定的作用域对象
         */;
        _proto2.once = function once(event, listener, object) {
          var _this2 = this;
          var _listener2 = function _listener($event) {
            _this2.off(event, _listener2, object);
            _listener2 = null;
            for (var _len2 = arguments.length, $args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
              $args[_key2 - 1] = arguments[_key2];
            }
            listener.call(object, $event, $args);
          };
          this.on(event, _listener2, object);
        }

        /**
         * 移除全局事件
         * @param event     事件名
         * @param listener  处理事件的侦听器函数
         * @param object    侦听函数绑定的作用域对象
         */;
        _proto2.off = function off(event, listener, object) {
          var eds = this.events.get(event);
          if (!eds) {
            log("\u540D\u4E3A\u3010" + event + "\u3011\u7684\u4E8B\u4EF6\u4E0D\u5B58\u5728");
            return;
          }
          var length = eds.length;
          for (var i = 0; i < length; i++) {
            var bin = eds[i];
            if (bin.listener == listener && bin.object == object) {
              eds.splice(i, 1);
              break;
            }
          }
          if (eds.length == 0) {
            this.events["delete"](event);
          }
        }

        /**
         * 移除target上注册的所有事件
         * @param target 注册目标
         */;
        _proto2.targetOff = function targetOff(target) {
          var _this3 = this;
          if (!target) {
            console.error("event: " + target + " target\u4E0D\u80FD\u4E3A\u7A7A");
            return;
          }

          // 删除events中所有符合target的对象，如果item中全部off后要从events中删除
          this.events.forEach(function (value, key) {
            value.forEach(function (data) {
              if (data.object == target) {
                value.splice(value.indexOf(data), 1);
              }
            });
            if (value.length == 0) {
              _this3.events["delete"](key);
            }
          });
        }

        /**
         * 触发全局事件
         * @param event      事件名
         * @param args       事件参数
         */;
        _proto2.dispatchEvent = function dispatchEvent(event) {
          var list = this.events.get(event);
          if (list != null) {
            var eds = list.concat();
            var length = eds.length;
            for (var _len3 = arguments.length, args = new Array(_len3 > 1 ? _len3 - 1 : 0), _key3 = 1; _key3 < _len3; _key3++) {
              args[_key3 - 1] = arguments[_key3];
            }
            for (var i = 0; i < length; i++) {
              var _eventBin$listener;
              var eventBin = eds[i];
              (_eventBin$listener = eventBin.listener).call.apply(_eventBin$listener, [eventBin.object, event].concat(args));
            }
          }
        };
        return MessageManager;
      }());
      var message = exports('message', new MessageManager());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ModelClear.ts", ['cc', './Oops.ts', './FlowModel.ts', './FarmModel.ts', './ShareModel.ts'], function (exports) {
  var cclegacy, oops, FlowModel, FarmModel, ShareModel;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      FlowModel = module.FlowModel;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      ShareModel = module.ShareModel;
    }],
    execute: function () {
      exports({
        clearModels: clearModels,
        shutdownGameSession: shutdownGameSession
      });
      cclegacy._RF.push({}, "64005PXRDBAbIoqp2f+FAg1", "ModelClear", undefined);

      /** 清空各 Model 内存缓存（不处理网络与心跳） */
      function clearModels() {
        FlowModel.inst.onClear();
        FarmModel.inst.onClear();
        ShareModel.inst.onClear();
      }

      /**
       * 登出/返回大厅/页面销毁：停心跳、关 WebSocket（不触发重连）、清空 Model 缓存。
       */
      function shutdownGameSession() {
        if (oops.ping != null) {
          oops.ping.stopPing();
        }
        if (oops.login != null) {
          oops.login.finishBackgroundReconnect();
          oops.login.clearForegroundReconnectBlock();
        }
        if (oops.net != null) {
          oops.net.shutdown();
        }
        clearModels();
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ModelMgr.ts", ['cc', './FlowModel.ts', './LoginModel.ts', './PingModel.ts', './ShareModel.ts', './FarmModel.ts', './BagModel.ts', './ModelClear.ts'], function (exports) {
  var cclegacy, FlowModel, LoginModel, PingModel, ShareModel, FarmModel, BagModel, clearModels, shutdownGameSession;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      FlowModel = module.FlowModel;
    }, function (module) {
      LoginModel = module.LoginModel;
    }, function (module) {
      PingModel = module.PingModel;
    }, function (module) {
      ShareModel = module.ShareModel;
    }, function (module) {
      FarmModel = module.FarmModel;
    }, function (module) {
      BagModel = module.BagModel;
    }, function (module) {
      clearModels = module.clearModels;
      shutdownGameSession = module.shutdownGameSession;
    }],
    execute: function () {
      cclegacy._RF.push({}, "bc724QVP4pCVILL2L6lAuXa", "ModelMgr", undefined);
      var ModelMgr = exports('ModelMgr', /*#__PURE__*/function () {
        function ModelMgr() {}
        ModelMgr.init = function init(network) {
          LoginModel.registProto(network);
          PingModel.registProto(network);
          FlowModel.registProto(network);
          ShareModel.registProto(network);
          FarmModel.registProto(network);
          BagModel.registProto(network);
        }

        /** 仅清空 Model 缓存 */;
        ModelMgr.clear = function clear() {
          clearModels();
        }

        /** 登出/销毁：停心跳 + 关连接 + 清空 Model */;
        ModelMgr.shutdown = function shutdown() {
          shutdownGameSession();
        };
        return ModelMgr;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/MoveTo.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Timer.ts', './Vec3Util.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, Node, Vec3, Component, Timer, Vec3Util;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Node = module.Node;
      Vec3 = module.Vec3;
      Component = module.Component;
    }, function (module) {
      Timer = module.Timer;
    }, function (module) {
      Vec3Util = module.Vec3Util;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "87672voigdOt5lTbCvpJMVc", "MoveTo", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;

      /** 移动到指定目标位置 */
      var MoveTo = exports('MoveTo', (_dec = ccclass('MoveTo'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(MoveTo, _Component);
        function MoveTo() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          /** 目标位置 */
          _this.target = null;
          /** 移动方向 */
          _this.velocity = Vec3Util.zero;
          /** 移动速度（每秒移动的像素距离） */
          _this.speed = 0;
          /** 是否计算将 Y 轴带入计算 */
          _this.hasYAxis = true;
          /** 坐标标（默认本地坐标） */
          _this.ns = Node.NodeSpace.LOCAL;
          /** 偏移距离 */
          _this.offset = 0;
          /** 偏移向量 */
          _this.offsetVector = null;
          /** 移动开始 */
          _this.onStart = null;
          /** 移动完成回调 */
          _this.onComplete = null;
          /** 距离变化时 */
          _this.onChange = null;
          /** 参数 */
          _this.param = null;
          /** 延时触发器 */
          _this.timer = new Timer();
          /** 终点备份 */
          _this.end = null;
          return _this;
        }
        var _proto = MoveTo.prototype;
        _proto.update = function update(dt) {
          var end;
          console.assert(this.speed > 0, "移动速度必须要大于零");
          if (this.target instanceof Node) {
            end = this.ns == Node.NodeSpace.WORLD ? this.target.worldPosition : this.target.position;
          } else {
            end = this.target;
          }

          // 移动目标节点被释放时
          if (end == null) {
            this.exit();
            return;
          }

          // 目标移动后，重计算移动方向与移动到目标点的速度
          if (this.end == null || !this.end.strictEquals(end)) {
            var _this$onChange;
            var target = end.clone();
            if (this.offsetVector) {
              target = target.add(this.offsetVector);
            }
            if (this.hasYAxis == false) target.y = 0;

            // 移动方向与移动数度
            var start = this.ns == Node.NodeSpace.WORLD ? this.node.worldPosition : this.node.position;
            this.velocity = Vec3Util.sub(target, start).normalize();

            // 移动时间与目标偏位置计算
            var distance = Vec3.distance(start, target) - this.offset;

            // 目标位置修改事件
            (_this$onChange = this.onChange) == null || _this$onChange.call(this);
            if (distance <= 0) {
              this.exit();
              return;
            } else {
              var _this$onStart;
              this.timer.step = distance / this.speed;
              this.end = end.clone();
              (_this$onStart = this.onStart) == null || _this$onStart.call(this, this.timer.step, this.param);
            }
          }
          if (this.speed > 0) {
            var trans = Vec3Util.mul(this.velocity, this.speed * dt);
            if (this.ns == Node.NodeSpace.WORLD) this.node.worldPosition = Vec3Util.add(this.node.worldPosition, trans);else this.node.position = Vec3Util.add(this.node.position, trans);
          }

          // 移动完成事件
          if (this.timer.update(dt)) {
            if (this.offset == 0) {
              if (this.ns == Node.NodeSpace.WORLD) this.node.worldPosition = this.end;else this.node.position = this.end;
            }
            this.exit();
          }
        };
        _proto.exit = function exit() {
          var _this$onComplete;
          (_this$onComplete = this.onComplete) == null || _this$onComplete.call(this, this.param);
          this.destroy();
        };
        return MoveTo;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/NativeHelper.ts", ['cc', './call_navive.mjs'], function (exports) {
  var cclegacy, navite_bridge;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      navite_bridge = module.navite_bridge;
    }],
    execute: function () {
      cclegacy._RF.push({}, "516d5+ijEBMIJtz783wFpyC", "NativeHelper", undefined);
      var NativeHelper = exports('NativeHelper', /*#__PURE__*/function () {
        function NativeHelper() {}
        NativeHelper.isApk = function isApk() {
          return navite_bridge.isInApk();
        }
        //data:base64格式图片
        ;

        NativeHelper.saveToAlbum = function saveToAlbum(data, name) {
          navite_bridge.saveToAlbum(data, name);
        };
        NativeHelper.getAndroidId = function getAndroidId() {
          return navite_bridge.getAndroidId();
        };
        NativeHelper.openUrl = function openUrl(url) {
          return navite_bridge.openUrl(url);
        };
        NativeHelper.fbq = function fbq(event_name, params) {
          if (params != null) {
            return navite_bridge.fbq("track", event_name, params);
          } else {
            return navite_bridge.fbq("track", event_name);
          }
        };
        NativeHelper.copyTextToClipboard = function copyTextToClipboard(txt) {
          navite_bridge.copyTextToClipboard(txt);
        };
        NativeHelper.getTextFromClipboard = function getTextFromClipboard() {
          return navite_bridge.getTextFromClipboard();
        }

        /** 跳转 App 原生页面（bind_phone / jump_to_recharge 等） */;
        NativeHelper.navigateToPage = function navigateToPage(eventType) {
          navite_bridge.navigateToPage(eventType);
        };
        return NativeHelper;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/NavigatePage.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "3c410Jll3lJvKjBBzhAJWVa", "NavigatePage", undefined);
      /** G_JavaObject4H5.navigateToPage 支持的页面参数 */
      var NativeNavigatePage = exports('NativeNavigatePage', {
        bind_phone: "bind_phone",
        bind_bank: "bind_bank",
        set_avatar: "set_avatar",
        follow_anchor: "follow_anchor",
        join_club: "join_club",
        jump_to_hall: "jump_to_hall",
        jump_to_recharge: "jump_to_recharge"
      });
      /** 农场任务 event_type -> navigateToPage 参数 */
      var FarmTaskNavigatePage = exports('FarmTaskNavigatePage', {
        bind_phone: NativeNavigatePage.bind_phone,
        bind_bank: NativeNavigatePage.bind_bank,
        set_avatar: NativeNavigatePage.set_avatar,
        follow_anchor: NativeNavigatePage.follow_anchor,
        join_club: NativeNavigatePage.join_club,
        recharge_self_amount: NativeNavigatePage.jump_to_recharge
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/NetInterface.ts", ['cc'], function () {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "3d717WGTpRFIZ+E95rEsAqz", "NetInterface", undefined);
      /*
       */
      /*
       * 网络相关接口定义
       */
      /** Socket接口 */
      /** 网络提示接口 */
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/NetMgr.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './env', './CommonHelper.ts', './Oops.ts', './sproto.mjs', './WebSock.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, _createClass, cclegacy, sys, DEBUG, CommonHelper, oops, sproto, WebSock;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      sys = module.sys;
    }, function (module) {
      DEBUG = module.DEBUG;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      sproto = module.sproto;
    }, function (module) {
      WebSock = module.WebSock;
    }],
    execute: function () {
      cclegacy._RF.push({}, "bb6a3ZSgnJBF4Q4pVJIg2rE", "NetMgr", undefined);
      /** 网络连接状态 */
      var NetNodeState = exports('NetNodeState', /*#__PURE__*/function (NetNodeState) {
        NetNodeState[NetNodeState["Closed"] = 0] = "Closed";
        NetNodeState[NetNodeState["Connecting"] = 1] = "Connecting";
        NetNodeState[NetNodeState["Connected"] = 2] = "Connected";
        return NetNodeState;
      }({})); // 可收发业务数据

      /** 建立连接时的参数 */

      /** 自动重连默认次数（与 LoginModel 配置一致） */
      var maxAutoReconnectCount = exports('maxAutoReconnectCount', 3);

      /** 连接握手超时（毫秒） */
      var CONNECT_TIMEOUT_MS = 5000;

      /**
       * 网络管理器（单例）
       *
       * 职责：
       * - WebSocket 连接 / 断开 / 超时 / 自动重连
       * - sproto 编解码与 C2S 请求、S2C 推送分发
       * - 前后台切换时断开 / 重连
       *
       * 协议回调注册约定：每个 proto 只注册一个处理函数，由业务 Model 集中注册，
       * 不使用 EventTarget 广播，避免同一消息多处处理导致逻辑混乱。
       */
      var NetMgr = exports('NetMgr', /*#__PURE__*/function () {
        function NetMgr() {
          //#endregion
          //#region 对外状态
          /** 最近一次收到服务器数据的时间戳 */
          this.lastRecvTime = void 0;
          /** 是否处于后台（拼写保留，外部已引用） */
          this.isInBackround = false;
          //#endregion
          //#region 连接与 Socket
          /** 因切后台主动断开，回前台需重连 */
          this._disconnectedByBackground = false;
          this._isSocketInit = false;
          this._isSocketOpen = false;
          this._socket = null;
          this._state = NetNodeState.Closed;
          this._connectedCallback = null;
          this._disconnectCallback = null;
          this._connectedTimeOutCallback = null;
          this._connectOptions = null;
          this._autoReconnect = 0;
          this._connectTimer = null;
          this._reconnectTimer = null;
          this._lastConnectTime = 0;
          //#endregion
          //#region sproto 与协议分发
          this.c2s_proto = void 0;
          this.s2c_proto = void 0;
          this.send_request = void 0;
          this.s2c_host = void 0;
          /** C2S 响应：session 对应请求的回调 */
          this.c2s_process_fun = {};
          /** S2C 推送：服务器主动下发 */
          this.s2c_process_fun = {};
          this._session = 0;
          //#endregion
          //#region 日志
          this.is_log_message_log = true;
          this.filter_log_msg_c2s = new Set();
          this.filter_log_msg_s2c = new Set();
          this.heartbeat_proto_names = new Set(["heartbeat", "heartbeat_pause", "heartbeat_resume"]);
          this.is_log_heartbeat = false;
        }
        var _proto = NetMgr.prototype;
        //#endregion
        //#region 初始化
        /** 加载 sproto 二进制并构建编解码器 */
        _proto.init = function init(c2s_bin, s2c_bin) {
          this.is_log_message_log = DEBUG;
          this.c2s_proto = sproto.createNew(c2s_bin);
          this.s2c_proto = sproto.createNew(s2c_bin);
          this.s2c_host = this.s2c_proto.host();
          this.send_request = this.s2c_host.attach(this.c2s_proto);
        }

        /** 注册连接成功 / 断线 / 连接超时回调 */;
        _proto.setCallBacks = function setCallBacks(connectFun, disconnectFun, connectTimeOutFun) {
          this._connectedCallback = connectFun;
          this._disconnectCallback = disconnectFun;
          this._connectedTimeOutCallback = connectTimeOutFun;
        };
        _proto.setLogMessage = function setLogMessage(is_log) {
          this.is_log_message_log = is_log;
        };
        _proto.initSocket = function initSocket() {
          var _this = this;
          this._socket = new WebSock();
          this._session = 0;
          this._socket.onConnected = function (event) {
            _this.onConnected(event);
          };
          this._socket.onMessage = function (msg) {
            _this.onMessage(msg);
          };
          this._socket.onError = function (event) {
            _this.onError(event);
          };
          this._socket.onClosed = function (event) {
            _this.onClosed(event);
          };
          this._isSocketInit = true;
        }

        /** 清空 Socket 事件回调，防止 close 后仍触发 onClosed 引发重连 */;
        _proto.clearSocketCB = function clearSocketCB() {
          var _this$_socket;
          (_this$_socket = this._socket) == null || _this$_socket.clearCB();
        }
        //#endregion

        //#region 连接 / 断开
        ;

        _proto.connectUrl = function connectUrl(url, autoReconnect, isLogin) {
          if (autoReconnect === void 0) {
            autoReconnect = 0;
          }
          if (isLogin === void 0) {
            isLogin = false;
          }
          oops.log.logView("connectUrl " + url);
          return this.connect({
            url: url,
            autoReconnect: autoReconnect,
            isLogin: isLogin
          });
        }

        /**
         * 发起连接。仅 Closed 状态可进入；Connecting / Connected 时返回 false。
         */;
        _proto.connect = function connect(options) {
          if (this._state !== NetNodeState.Closed) {
            return false;
          }
          this.initSocket();
          this._state = NetNodeState.Connecting;
          if (!this._socket.connect(options)) {
            this._state = NetNodeState.Closed;
            this._socket = null;
            return false;
          }
          if (options && typeof options.autoReconnect === "number") {
            this._autoReconnect = options.autoReconnect;
          }
          oops.log.logNet("NetMgr connect autoReconnect: " + this._autoReconnect);
          this._lastConnectTime = sys.now();
          this._connectOptions = options;
          this.clearReconnectTimer();
          this.startConnectTimeout();
          return true;
        }

        /**
         * 客户端主动关闭（登出、切后台重连等）。
         * 与历史实现保持一致：向 WebSocket 始终发送正常关闭码 1000；
         * 入参 code 保留仅为兼容签名，当前业务调用均为 close() 无参。
         */;
        _proto.close = function close(_code, reason) {
          var _this$_socket2;
          this.clearTimer();
          (_this$_socket2 = this._socket) == null || _this$_socket2.close(1000, reason);
          this._isSocketOpen = false;
          this._state = NetNodeState.Closed;
        }

        /**
         * 登出 / 页面销毁时关闭连接。
         * 先清回调再 close，避免触发业务层断线重连。
         */;
        _proto.shutdown = function shutdown(code, reason) {
          if (code === void 0) {
            code = 1000;
          }
          this.clearTimer();
          this.clearSocketCB();
          if (this._socket != null) {
            this._socket.close(code, reason);
            this._socket = null;
          }
          this._state = NetNodeState.Closed;
          this._isSocketOpen = false;
          this.isInBackround = false;
          this._disconnectedByBackground = false;
        };
        _proto.isConnect = function isConnect() {
          return this._state === NetNodeState.Connected;
        };
        _proto.isConnecting = function isConnecting() {
          return this._state === NetNodeState.Connecting;
        };
        /** 距离上次 connect 调用经过的毫秒数 */
        _proto.getConnectElapseTime = function getConnectElapseTime() {
          return sys.now() - this._lastConnectTime;
        }
        //#endregion

        //#region 收发数据
        /** 发送 sproto 业务包（Connected 状态下递增 session） */;
        _proto.sendData = function sendData(proto_name, data) {
          var _this$_socket3;
          if (this._state !== NetNodeState.Connected) {
            console.error("\u8FDE\u63A5\u4E2D\u3002\u3002");
            return -1;
          }
          this._session++;
          var dataArr = this.send_request(proto_name, data, this._session);
          var dataUnit8Arr = new Uint8Array(dataArr);
          (_this$_socket3 = this._socket) == null || _this$_socket3.send(dataUnit8Arr);
          if (this.isHeartbeatProto(proto_name)) {
            this.logHeartbeatSend(proto_name, data, this._session);
          } else if (this.is_log_message_log && !this.filter_log_msg_c2s.has(proto_name)) {
            oops.log.logNet(this.parseJsonStringsDeep(data), "客户端发送: " + proto_name);
          }
          return dataUnit8Arr;
        }

        /** 发送原始二进制（一般用 sendData） */;
        _proto.send = function send(buf) {
          if (this._state !== NetNodeState.Connected) {
            console.error("\u8FDE\u63A5\u4E2D\u3002\u3002");
            return -1;
          }
          return this._socket.send(buf);
        }
        //#endregion

        //#region 协议注册
        ;

        _proto.addC2SFun = function addC2SFun(proto_name, fun) {
          if (this.c2s_process_fun[proto_name] != null) {
            console.error("addC2SFun already exist " + proto_name);
            return;
          }
          if (this.c2s_proto.queryproto(proto_name) == null) {
            console.error("Network addC2SFun proto not exist protoanme = ", proto_name);
            return;
          }
          this.c2s_process_fun[proto_name] = fun;
        };
        _proto.addS2CFun = function addS2CFun(proto_name, fun) {
          if (this.s2c_process_fun[proto_name] != null) {
            console.error("addS2CFun already exist " + proto_name);
            return;
          }
          if (this.s2c_proto.queryproto(proto_name) == null) {
            console.error("Network addS2CFun proto not exist protoanme = ", proto_name);
            return;
          }
          this.s2c_process_fun[proto_name] = fun;
        };
        _proto.removeS2CFun = function removeS2CFun(proto_name) {
          if (this.s2c_process_fun[proto_name] == null) {
            console.warn("removeS2CFun not exist " + proto_name);
            return;
          }
          this.s2c_process_fun[proto_name] = null;
        }

        /** 批量注册 C2S / S2C 处理函数（Map 形式） */;
        _proto.addProtoFun = function addProtoFun(c2s, s2c) {
          for (var _iterator = _createForOfIteratorHelperLoose(c2s), _step; !(_step = _iterator()).done;) {
            var _step$value = _step.value,
              key = _step$value[0],
              value = _step$value[1];
            this.addC2SFun(key, value);
          }
          for (var _iterator2 = _createForOfIteratorHelperLoose(s2c), _step2; !(_step2 = _iterator2()).done;) {
            var _step2$value = _step2.value,
              _key = _step2$value[0],
              _value = _step2$value[1];
            this.addS2CFun(_key, _value);
          }
        }
        //#endregion

        //#region 自动重连
        /** delay > 0 时延迟执行；否则立即消耗一次重连次数并 connect */;
        _proto.tryAutoReconnect = function tryAutoReconnect(delay) {
          var _this2 = this;
          if (delay === void 0) {
            delay = 0;
          }
          if (this._autoReconnect <= 0) {
            console.error("重连次数用完");
            return;
          }
          this.clearReconnectTimer();
          if (delay > 0) {
            this._reconnectTimer = setTimeout(function () {
              _this2._reconnectTimer = null;
              _this2.tryAutoReconnect(0);
            }, delay);
            return;
          }
          this._autoReconnect--;
          if (this._socket != null) {
            this._socket.close();
            this._socket = null;
          }
          this._state = NetNodeState.Closed;
          this._isSocketOpen = false;
          if (this._connectOptions) {
            this._connectOptions.autoReconnect = this._autoReconnect;
          }
          this.connect(this._connectOptions);
        }
        //#endregion

        //#region Socket 事件
        ;

        _proto.onConnected = function onConnected(_event) {
          var _this$_connectedCallb, _this$_connectOptions, _this$_connectOptions2;
          oops.log.logNet("网络已连接");
          this._isSocketOpen = true;
          this._state = NetNodeState.Connected;
          this.lastRecvTime = sys.now();
          this.clearConnectTimer();
          (_this$_connectedCallb = this._connectedCallback) == null || _this$_connectedCallb.call(this, (_this$_connectOptions = (_this$_connectOptions2 = this._connectOptions) == null ? void 0 : _this$_connectOptions2.isLogin) != null ? _this$_connectOptions : false);
        }

        /**
         * 收到完整二进制包：sproto 解包后按 REQUEST(S2C) / RESPONSE(C2S) 分发。
         */;
        _proto.onMessage = function onMessage(msg) {
          if (!msg) {
            return;
          }
          this.lastRecvTime = sys.now();
          var dataArr = Array.prototype.slice.call(new Uint8Array(msg));
          var rets = this.s2c_host.dispatch(dataArr);
          var t = rets.type,
            session = rets.session,
            proto_name = rets.name,
            prototab = rets.result;
          if (t === "REQUEST") {
            this.dispatchS2C(rets.pname, prototab);
          } else if (t === "RESPONSE") {
            this.dispatchC2S(proto_name, prototab);
          } else {
            oops.log.logNet("not process type t = " + t);
          }
        };
        _proto.onError = function onError(event) {
          console.error(event);
          // 统一走断线清理，与 onClosed 一致
          this.onClosed(event);
        }

        /**
         * 非客户端主动断开（网络异常、被踢等）。
         * 主动断开场景：1) 心跳超时后清回调并重连；2) 被踢后按原因决定是否重连。
         */;
        _proto.onClosed = function onClosed(event) {
          var _this$_disconnectCall;
          this.clearTimer();
          console.warn(event);
          oops.log.logNet("网络连接已断开");
          this.resetSocketToClosed();

          // 回调放最后：内部可能触发 tryAutoReconnect
          (_this$_disconnectCall = this._disconnectCallback) == null || _this$_disconnectCall.call(this, this._autoReconnect);
        };
        _proto.onConnectTimeOut = function onConnectTimeOut() {
          var _this$_connectedTimeO;
          this.clearTimer();
          console.warn("connect time out");
          this.resetSocketToClosed();
          (_this$_connectedTimeO = this._connectedTimeOutCallback) == null || _this$_connectedTimeO.call(this);
        }
        //#endregion

        //#region 前后台
        ;

        _proto.onEventShow = function onEventShow() {
          var _oops$login;
          this.isInBackround = false;
          if ((_oops$login = oops.login) != null && _oops$login.isForegroundReconnectBlocked()) {
            this._disconnectedByBackground = false;
            return;
          }
          if (!this._disconnectedByBackground) {
            return;
          }
          this._disconnectedByBackground = false;
          if (this.isConnect()) {
            return;
          }
          oops.log.logNet("NetMgr foreground reconnect");
          oops.login.connectServerFromBackground();
        };
        _proto.onEventHide = function onEventHide() {
          var _oops$login2;
          this.isInBackround = true;
          this.clearReconnectTimer();
          CommonHelper.hideWaiting();
          (_oops$login2 = oops.login) == null || _oops$login2.cancelBackgroundReconnectAttempt();
          if (this._state === NetNodeState.Closed) {
            var _oops$login3;
            // 前台已断线（如网络异常重连定时器被清）：回前台仍需重连
            if (((_oops$login3 = oops.login) == null ? void 0 : _oops$login3.user_info) != null && !oops.login.isForegroundReconnectBlocked()) {
              this._disconnectedByBackground = true;
            }
            return;
          }
          oops.log.logNet("NetMgr background disconnect");
          this._disconnectedByBackground = true;
          if (oops.ping != null) {
            oops.ping.stopPing();
          }
          this.clearSocketCB();
          this.close();
          this._socket = null;
        }
        //#endregion

        //#region 工具
        ;

        _proto.checkErrorCodeOK = function checkErrorCodeOK(code, disable_err_tips) {
          if (disable_err_tips === void 0) {
            disable_err_tips = false;
          }
          if (code === 0) {
            return true;
          }
          if (!disable_err_tips) {
            oops.log.logNet("error_code_" + code);
            if (code !== 100001) {
              CommonHelper.toast("error_code_" + code, true);
            }
          }
          return false;
        }

        /** 深度解析对象中的 JSON 字符串字段，便于日志阅读 */;
        _proto.parseJsonStringsDeep = function parseJsonStringsDeep(obj) {
          var _this3 = this;
          if (obj === null || obj === undefined) {
            return obj;
          }
          if (typeof obj === "string") {
            try {
              var trimmed = obj.trim();
              if (trimmed.startsWith("{") && trimmed.endsWith("}") || trimmed.startsWith("[") && trimmed.endsWith("]")) {
                return JSON.parse(trimmed);
              }
            } catch (_e) {
              // 非 JSON 字符串，保留原值
            }
            return obj;
          }
          if (Array.isArray(obj)) {
            return obj.map(function (item) {
              return _this3.parseJsonStringsDeep(item);
            });
          }
          if (typeof obj === "object") {
            var result = {};
            for (var key in obj) {
              if (obj.hasOwnProperty(key)) {
                result[key] = this.parseJsonStringsDeep(obj[key]);
              }
            }
            return result;
          }
          return obj;
        }
        //#endregion

        //#region 内部辅助
        ;

        _proto.isHeartbeatProto = function isHeartbeatProto(proto_name) {
          return this.heartbeat_proto_names.has(proto_name);
        };
        _proto.logHeartbeatSend = function logHeartbeatSend(proto_name, data, session) {
          if (!this.is_log_heartbeat) {
            return;
          }
          var payload = data != null ? " " + JSON.stringify(data) : "";
          oops.log.logNet("[Heartbeat] Req." + proto_name + " session=" + session + payload);
        };
        _proto.logHeartbeatRecv = function logHeartbeatRecv(direction, proto_name, prototab) {
          if (!this.is_log_heartbeat) {
            return;
          }
          var payload = prototab != null ? " " + JSON.stringify(prototab) : "";
          oops.log.logNet("[Heartbeat] " + direction + "." + proto_name + payload);
        };
        _proto.dispatchS2C = function dispatchS2C(proto_name, prototab) {
          var fun = this.s2c_process_fun[proto_name];
          if (fun == null) {
            oops.log.logView("Network onSocketMessage unhandle proto S2C." + proto_name);
            return;
          }
          if (this.isHeartbeatProto(proto_name)) {
            this.logHeartbeatRecv("S2C", proto_name, prototab);
          } else if (this.is_log_message_log && !this.filter_log_msg_s2c.has(proto_name)) {
            oops.log.logNet(this.parseJsonStringsDeep(prototab), "服务器广播: " + proto_name);
          }
          fun(prototab);
        };
        _proto.dispatchC2S = function dispatchC2S(proto_name, prototab) {
          var fun = this.c2s_process_fun[proto_name];
          if (fun == null) {
            oops.log.logView("Network onSocketMessage unhandle proto = C2S." + proto_name);
            return;
          }
          if (this.isHeartbeatProto(proto_name)) {
            this.logHeartbeatRecv("C2S", proto_name, prototab);
          } else if (this.is_log_message_log && !this.filter_log_msg_c2s.has(proto_name)) {
            oops.log.logNet(this.parseJsonStringsDeep(prototab), "服务器返回 :" + proto_name);
          }
          fun(prototab);
        }

        /** 断线 / 超时后统一重置 Socket 与状态，不触发 disconnect 回调 */;
        _proto.resetSocketToClosed = function resetSocketToClosed() {
          this.clearSocketCB();
          if (this._socket != null) {
            this._socket.close();
            this._socket = null;
          }
          this._state = NetNodeState.Closed;
          this._isSocketOpen = false;
        };
        _proto.startConnectTimeout = function startConnectTimeout() {
          var _this4 = this;
          if (this._connectTimer != null) {
            console.error("connectTimer already exist");
            clearTimeout(this._connectTimer);
          }
          this._connectTimer = setTimeout(function () {
            _this4.onConnectTimeOut();
          }, CONNECT_TIMEOUT_MS);
        };
        _proto.clearConnectTimer = function clearConnectTimer() {
          if (this._connectTimer != null) {
            clearTimeout(this._connectTimer);
            this._connectTimer = null;
          }
        };
        _proto.clearReconnectTimer = function clearReconnectTimer() {
          if (this._reconnectTimer != null) {
            clearTimeout(this._reconnectTimer);
            this._reconnectTimer = null;
          }
        };
        _proto.clearTimer = function clearTimer() {
          this.clearConnectTimer();
          this.clearReconnectTimer();
        }
        //#endregion
        ;

        _createClass(NetMgr, [{
          key: "autoReconnect",
          get: function get() {
            return this._autoReconnect;
          },
          set: function set(value) {
            this._autoReconnect = value;
          }
        }], [{
          key: "inst",
          get: function get() {
            if (this._inst == null) {
              this._inst = new NetMgr();
            }
            return this._inst;
          }
        }]);
        return NetMgr;
      }());
      //#region 单例
      NetMgr._inst = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/netutils.mjs", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "eb281QYABxKYq/ZCm1o5OSC", "netutils", undefined);
      var netutils = exports('netutils', function () {
        var t = {};
        t.array2arraybuffer = function (array) {
          var b = new ArrayBuffer(array.length);
          var v = new DataView(b, 0);
          for (var i = 0; i < array.length; i++) {
            v.setUint8(i, array[i]);
          }
          return b;
        };
        t.arraybuffer2array = function (buffer) {
          var v = new DataView(buffer, 0);
          var a = new Array();
          for (var i = 0; i < v.byteLength; i++) {
            a[i] = v.getUint8(i);
          }
          return a;
        };
        t.string2utf8 = function (str) {
          var back = [];
          for (var i = 0; i < str.length; i++) {
            var code = str.charCodeAt(i);
            if (0x00 <= code && code <= 0x7f) {
              back.push(code);
            } else if (0x80 <= code && code <= 0x7ff) {
              back.push(192 | 31 & code >> 6);
              back.push(128 | 63 & code);
            } else if (0x800 <= code && code <= 0xd7ff || 0xe000 <= code && code <= 0xffff) {
              back.push(224 | 15 & code >> 12);
              back.push(128 | 63 & code >> 6);
              back.push(128 | 63 & code);
            }
          }
          for (i = 0; i < back.length; i++) {
            back[i] &= 0xff;
          }
          return back;
        };
        t.utf82string = function (arr) {
          if (typeof arr === 'string') {
            return null;
          }
          var UTF = '';
          for (var i = 0; i < arr.length; i++) {
            if (arr[i] == null) {
              break;
            }
            var one = arr[i].toString(2);
            var v = one.match(/^1+?(?=0)/);
            if (v && one.length == 8) {
              var bytesLength = v[0].length;
              var store = arr[i].toString(2).slice(7 - bytesLength);
              for (var st = 1; st < bytesLength; st++) {
                store += arr[st + i].toString(2).slice(2);
              }
              UTF += String.fromCharCode(parseInt(store, 2));
              i += bytesLength - 1;
            } else {
              UTF += String.fromCharCode(arr[i]);
            }
          }
          return UTF;
        };
        t.arrayconcat = function (a1, a2) {
          var b = new Array();
          for (var i = 0; i < a1.length; i++) {
            b[i] = a1[i];
          }
          for (var j = a1.length; j < a1.length + a2.length; j++) {
            b[j] = a2[j - a1.length];
          }
          return b;
        };
        return t;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ObjectUtil.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "86827QLFSRM7Zojsx0WqWuQ", "ObjectUtil", undefined);
      /** 对象工具 */
      var ObjectUtil = exports('ObjectUtil', /*#__PURE__*/function () {
        function ObjectUtil() {}
        /**
         * 判断指定的值是否为对象
         * @param value 值
         */
        ObjectUtil.isObject = function isObject(value) {
          return Object.prototype.toString.call(value) === '[object Object]';
        }

        /**
         * 深拷贝
         * @param target 目标
         */;
        ObjectUtil.deepCopy = function deepCopy(target) {
          if (target == null || typeof target !== 'object') {
            return target;
          }
          var result = null;
          if (target instanceof Date) {
            result = new Date();
            result.setTime(target.getTime());
            return result;
          }
          if (target instanceof Array) {
            result = [];
            for (var i = 0, length = target.length; i < length; i++) {
              result[i] = this.deepCopy(target[i]);
            }
            return result;
          }
          if (target instanceof Object) {
            result = {};
            for (var key in target) {
              if (target.hasOwnProperty(key)) {
                result[key] = this.deepCopy(target[key]);
              }
            }
            return result;
          }
          console.warn("\u4E0D\u652F\u6301\u7684\u7C7B\u578B\uFF1A" + result);
        }

        /**
         * 拷贝对象
         * @param target 目标
         */;
        ObjectUtil.copy = function copy(target) {
          return JSON.parse(JSON.stringify(target));
        };
        return ObjectUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Oops.ts", ['cc', './ResolutionAutoFit.ts', './UIDef.ts', './UIInfo.ts'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      exports('ResolutionAutoFit', module.ResolutionAutoFit);
    }, function (module) {
      exports('UIDef', module.UIDef);
    }, function (module) {
      exports('UIInfo', module.UIInfo);
    }],
    execute: function () {
      cclegacy._RF.push({}, "01a9cYg6MJByrIfO0zqit7e", "Oops", undefined);
      /**
       * 框架核心模块访问入口 
       * 所有模块的声明和访问入口
       * 模块初始化在 Root.ts 中进行，这里只定义字段声明
       * 外部通过 oops.xxx 访问，避免直接导入，防止循环引用问题
      */
      /**框架核心模块访问入口 */
      var oops = exports('oops', function oops() {});

      // 引入oops全局变量以方便调试
      // ========== 核心系统模块 ==========
      /** 日志管理（Logger 为静态类，oops.log 指向类本身） */
      oops.log = void 0;
      /** 游戏配置 */
      oops.config = void 0;
      /** 全局消息 */
      oops.message = void 0;
      /** 随机工具 */
      oops.random = void 0;
      /** 本地存储管理器 */
      oops.storage = void 0;
      /** 资源管理 */
      oops.res = void 0;
      /** 游戏音乐管理（在 Root.ts 中创建组件并赋值） */
      oops.audio = void 0;
      /** 游戏时间管理（在 Root.ts 中创建组件并赋值） */
      oops.timer = void 0;
      /** UI管理器 */
      oops.ui = void 0;
      /** 多语言模块（在 Root.ts 中 new 并赋值） */
      oops.language = void 0;
      /** 动画特效对象池管理器 */
      oops.pool = void 0;
      // ========== 网络模块 ==========
      /** 网络管理 */
      oops.net = void 0;
      /** HTTP */
      oops.http = void 0;
      // ========== 业务模型 ==========
      /** 登录模型 */
      oops.login = void 0;
      /** 心跳模型 */
      oops.ping = void 0;
      /** 背包模型 */
      oops.bag = void 0;
      // ========== 工具和状态 ==========
      /** 统一时间对象（避免到处 new Date()） */
      oops.date = void 0;
      {
        //@ts-ignore
        window.oops = oops;
      }
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/OpenImgFile.ts", ['cc'], function (exports) {
  var cclegacy, SpriteFrame;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      SpriteFrame = module.SpriteFrame;
    }],
    execute: function () {
      cclegacy._RF.push({}, "7baf4qxSqVNq4L2h2Opv8wL", "OpenImgFile", undefined);
      var OpenImgFile = exports('default', /*#__PURE__*/function () {
        function OpenImgFile() {}
        OpenImgFile.canRepeatUpload = function canRepeatUpload() {
          var inputImgFile = document.getElementById(OpenImgFile.tagName);
          if (!inputImgFile) {
            console.info('上传失败！！！');
            return;
          }
          if (inputImgFile.outerHTML) {
            inputImgFile.outerHTML = inputImgFile.outerHTML;
          }
          if (inputImgFile.nodeValue) {
            inputImgFile.nodeValue = null;
          }
        };
        OpenImgFile.openFile = function openFile(setSpriteFrame) {
          var inputImgFile = document.getElementById(OpenImgFile.tagName);
          if (inputImgFile) {
            console.info('openFile success！！！！');
            inputImgFile.onchange = function (e) {
              var files = e.target.files;
              var upType = files[0].type;
              if (upType == 'image/gif' || upType.indexOf('image') < 0) {
                console.info('Only Support Image File！！！');
                OpenImgFile.canRepeatUpload();
                return;
              }
              try {
                if (window.FileReader) {
                  var curFile = files[0];
                  var fileReader = new FileReader();
                  fileReader.readAsDataURL(curFile);
                  if (curFile.size > 1024 * 1024 * 5) {
                    console.info('Image is too big！！！');
                    OpenImgFile.canRepeatUpload();
                    return;
                  }
                  fileReader.onload = function (ee) {
                    if (fileReader.readyState == fileReader.DONE) {
                      OpenImgFile.canRepeatUpload();
                      var _strImg = ee.target.result;
                      if (setSpriteFrame) {
                        var img = new Image();
                        img.src = _strImg;
                        img.onload = function () {
                          var spriteFrame = SpriteFrame.createWithImage(img);
                          setSpriteFrame(spriteFrame, _strImg, upType);
                        };
                      }
                    }
                  };
                } else {
                  console.info('not support browser！！！');
                }
              } catch (err) {
                console.info('read file failed try again！');
                OpenImgFile.canRepeatUpload();
                return;
              }
            };
          } else {
            console.info('openFile失败！！！！');
          }
          if (inputImgFile) {
            inputImgFile.click();
          }
        };
        return OpenImgFile;
      }());
      OpenImgFile.tagName = 'OpenImageFile';
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/OpenLandConfig.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "a3a1binmc9NzpabMone9I26", "OpenLandConfig", undefined);
      var OpenLand = function OpenLand() {
        // 地id
        this.id = void 0;
        // 开垦土地所需积分（金币）
        this.reclamation_score = void 0;
      };
      var OpenLandConfig = exports('OpenLandConfig', function OpenLandConfig(config) {
        var _this = this;
        this.config = [];
        config.forEach(function (item) {
          var value = new OpenLand();
          value.id = item.id;
          value.reclamation_score = item.reclamation_score;
          _this.config.push(value);
        });
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PhysicsUtil.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c1584nuvI9HtJ5IHcmFEBzR", "PhysicsUtil", undefined);
      /** 物理分组数据 */
      var GroupItem = exports('GroupItem', /*#__PURE__*/function () {
        /**
         * 构造函数
         * @param value 分组值
         * @param name  分组名
         */
        function GroupItem(value, name) {
          this._value = void 0;
          this._name = void 0;
          this._value = value;
          this._name = name;
        }
        _createClass(GroupItem, [{
          key: "value",
          get: /** 分组值 */
          function get() {
            return this._value;
          }
        }, {
          key: "name",
          get: /** 分组名 */
          function get() {
            return this._name;
          }

          /** 碰撞掩码 */
        }, {
          key: "mask",
          get: function get() {
            return 1 << this._value;
          }
        }]);
        return GroupItem;
      }());

      /***
       * 为了方便使用，将编辑器中的物理分组定义到代码。如果编辑器中有修改，确保同步到这里。
       */
      var PhysicsUtil = exports('PhysicsUtil', /*#__PURE__*/function () {
        function PhysicsUtil() {}
        PhysicsUtil.setNodeLayer = function setNodeLayer(item, node) {
          node.layer = item.mask;
          node.children.forEach(function (n) {
            n.layer = item.mask;
            PhysicsUtil.setNodeLayer(item, n);
          });
        };
        return PhysicsUtil;
      }());
      /** 默认物理分组 */
      PhysicsUtil.DEFAULT = new GroupItem(0, 'DEFAULT');
      /** 能通过屏幕触摸中发出的射线检查到的游戏对象 */
      PhysicsUtil.GAME_OBJECT_SELECT = new GroupItem(1, 'GAME_OBJECT_SELECT');
      /** 玩家自己 */
      PhysicsUtil.GAME_OWNER = new GroupItem(2, 'GAME_OWNER');
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PingModel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './NetMgr.ts', './CommonHelper.ts'], function (exports) {
  var _createClass, cclegacy, sys, macro, oops, NetMgr, maxAutoReconnectCount, CommonHelper;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      sys = module.sys;
      macro = module.macro;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      NetMgr = module.NetMgr;
      maxAutoReconnectCount = module.maxAutoReconnectCount;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }],
    execute: function () {
      cclegacy._RF.push({}, "98ee97uw1NMZ7asMoaB1+xa", "PingModel", undefined);

      /** 无收包超时阈值（毫秒） */
      var k_heartbeat_timeout = 6000;

      /** 心跳调试日志开关：测试时改为 true，或运行时调用 PingModel.setHeartbeatDebugLog(true) */
      var HEARTBEAT_DEBUG_LOG = false;
      function logHeartbeatDebug(msg, data) {
        if (!HEARTBEAT_DEBUG_LOG) {
          return;
        }
        if (data !== undefined) {
          oops.log.logNet(msg + " " + JSON.stringify(data));
        } else {
          oops.log.logNet(msg);
        }
      }

      // ── 协议回调 ──────────────────────────────────────────────

      var c2s = new Map([/** 心跳应答（仅维持连接，无业务字段） */
      ["heartbeat", function (data) {
        logHeartbeatDebug("[Heartbeat] PingModel C2S.heartbeat ack", data);
      }]]);
      var s2c = new Map([/** 服务端主动心跳推送 */
      ["heartbeat", function (data) {
        logHeartbeatDebug("[Heartbeat] PingModel S2C.heartbeat", data);
      }]]);
      var PingModel = exports('PingModel', /*#__PURE__*/function () {
        function PingModel() {
          // ── 定时器 ────────────────────────────────────────────
          this.heartbeatFun = void 0;
          this.checkHeartbeatFun = void 0;
        }
        /** 运行时开关心跳调试日志（与 HEARTBEAT_DEBUG_LOG 等效） */
        PingModel.setHeartbeatDebugLog = function setHeartbeatDebugLog(enabled) {
          HEARTBEAT_DEBUG_LOG = enabled;
        };
        PingModel.registProto = function registProto(network) {
          network.addProtoFun(c2s, s2c);
        };
        var _proto = PingModel.prototype;
        /** 每 3 秒向服务端发送一次 heartbeat */
        _proto.onHeartTimer = function onHeartTimer() {
          logHeartbeatDebug("[Heartbeat] PingModel send heartbeat");
          NetMgr.inst.sendData("heartbeat", null);
        }

        /**
         * 每秒检查距上次收包是否超时。
         * 超时后 toast 提示（非首次重连）、断线并走 login.connectServer 重连。
         */;
        _proto.checkHeartbeat = function checkHeartbeat() {
          var elapse_t = sys.now() - oops.net.lastRecvTime;
          if (elapse_t >= k_heartbeat_timeout) {
            oops.log.logNet("PingModel Heartbeat timeout reconnect." + elapse_t);
            if (oops.net.autoReconnect < maxAutoReconnectCount) {
              CommonHelper.toast(oops.language.getLangByID("unstable_network_login"));
            }
            PingModel.inst.stopPing();
            oops.net.clearSocketCB();
            oops.net.close();
            oops.login.connectServer();
          }
        }

        // ── 生命周期 ──────────────────────────────────────────

        /** 启动心跳发送与超时检测（连接成功后调用） */;
        _proto.startPing = function startPing() {
          logHeartbeatDebug("[Heartbeat] PingModel startPing");
          if (this.heartbeatFun != null) {
            oops.timer.unschedule(this.heartbeatFun);
          }
          this.heartbeatFun = this.onHeartTimer.bind(this);
          oops.timer.schedule(this.heartbeatFun, 3, macro.REPEAT_FOREVER, 0);
          if (this.checkHeartbeatFun != null) {
            oops.timer.unschedule(this.checkHeartbeatFun);
          }
          this.checkHeartbeatFun = this.checkHeartbeat.bind(this);
          oops.timer.schedule(this.checkHeartbeatFun, 1, macro.REPEAT_FOREVER, 0);
        }

        /** 停止心跳定时器（断线、踢线、超时重连前调用） */;
        _proto.stopPing = function stopPing() {
          logHeartbeatDebug("[Heartbeat] PingModel stopPing");
          if (this.heartbeatFun != null) {
            oops.timer.unschedule(this.heartbeatFun);
            this.heartbeatFun = null;
          }
          if (this.checkHeartbeatFun != null) {
            oops.timer.unschedule(this.checkHeartbeatFun);
            this.checkHeartbeatFun = null;
          }
        };
        _createClass(PingModel, null, [{
          key: "inst",
          get: function get() {
            if (this._inst == null) {
              this._inst = new PingModel();
            }
            return this._inst;
          }
        }]);
        return PingModel;
      }());
      PingModel._inst = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Platform.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './env', './FuntionMap.ts', './CryptoWrapper.ts', './Oops.ts'], function (exports) {
  var _createClass, cclegacy, sys, native, game, PREVIEW, CryptoWrapper, oops;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      sys = module.sys;
      native = module.native;
      game = module.game;
    }, function (module) {
      PREVIEW = module.PREVIEW;
    }, null, function (module) {
      CryptoWrapper = module.CryptoWrapper;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      cclegacy._RF.push({}, "8c9f3ugS/5LW5OWKZLBU9eH", "Platform", undefined);
      var RunPlatformType = exports('RunPlatformType', /*#__PURE__*/function (RunPlatformType) {
        RunPlatformType[RunPlatformType["ANDROID"] = 1] = "ANDROID";
        RunPlatformType[RunPlatformType["WEBVIEW_IN_APP"] = 2] = "WEBVIEW_IN_APP";
        RunPlatformType[RunPlatformType["H5_IN_BROWSER"] = 3] = "H5_IN_BROWSER";
        return RunPlatformType;
      }({})); //h5网页
      // let ANDROID_CLASSNAME = globalThis?.__androidClassName ?? FunctionMap.ANDROID_CLASS
      // let ANDROID_FUNTION = globalThis?.__androidFuntionName //?? FunctionMap.ANDROID_FUNTION

      var Platform = exports('Platform', /*#__PURE__*/function () {
        function Platform() {
          var _G_JavaObject4H,
            _this = this;
          this._machineCode = null;
          this._md5MachineCode = null;
          this._packageName = null;
          this._webApiUrl = null;
          this._packageChannl = undefined;
          this._appConfig = undefined;
          this._isRootSystem = null;
          this._isVpnUsed = null;
          this._gaid = null;
          this.onGaidReceived = void 0;
          this._commonInfo = null;
          this.onCommonInfoReceived = void 0;
          this._adid = null;
          this.onAdidReceived = void 0;
          this._gameMode = null;
          this._languageEnv = null;
          this._isLunarSetting = null;
          this._simOperator = null;
          this._networkOperator = null;
          this._commonInfoJson = null;
          this._funChannel = null;
          this._googleGpsKey = null;
          this._nativeCallback = [];
          this._webInAppConfig = null;
          window.G_JavaObject4H5 = (_G_JavaObject4H = window.G_JavaObject4H5) != null ? _G_JavaObject4H : undefined;
          console.log("G_JavaObject4H5=====", G_JavaObject4H5);
          if (G_JavaObject4H5) {
            if (!G_JavaObject4H5.onAdidReceived) {
              G_JavaObject4H5.onAdidReceived = function (adid) {
                _this._onAdidReceived(adid);
              };
            }
            if (!G_JavaObject4H5.onGaidReceived) {
              G_JavaObject4H5.onGaidReceived = function (gaid) {
                _this._onGaidReceived(gaid);
              };
            }
            if (!G_JavaObject4H5.onCommonInfoReceived) {
              G_JavaObject4H5.onCommonInfoReceived = function (commonInfo) {
                _this._onCommonInfoReceived(commonInfo);
              };
            }
          }
        }
        Platform.getInstance = function getInstance() {
          if (!Platform.instance) {
            Platform.instance = new Platform();
          }
          return Platform.instance;
        };
        Platform.destroyInstance = function destroyInstance() {
          if (Platform.instance) {
            // 释放单例实例所占用的资源，执行其他清理操作
            // ...
            Platform.instance = null;
          }
        };
        var _proto = Platform.prototype;
        _proto._onAdidReceived = function _onAdidReceived(adid) {
          this._adid = adid;
          console.log("_onAdidReceived : " + adid);
          this.onAdidReceived && this.onAdidReceived(adid);
          this.onAdidReceived = undefined;
        };
        _proto._onGaidReceived = function _onGaidReceived(gaid) {
          this._gaid = gaid;
          console.log("_onGaidReceived : " + gaid);
          this.onGaidReceived && this.onGaidReceived(gaid);
          this.onGaidReceived = undefined;
        };
        _proto._onCommonInfoReceived = function _onCommonInfoReceived(commonInfo) {
          this._commonInfo = commonInfo;
          console.log("_onCommonInfoReceived : " + commonInfo);
          this.onCommonInfoReceived && this.onCommonInfoReceived(commonInfo);
          this.onCommonInfoReceived = undefined;
        }

        /**
         * @description 获取机器码
         */;
        _proto.openNativeShareText = function openNativeShareText(title, shareUrl, shareText) {
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _G_JavaObject4H2;
            (_G_JavaObject4H2 = G_JavaObject4H5) == null || _G_JavaObject4H2.setShareNative(title, shareText + shareUrl);
          }
        };
        _proto.openNativeURL = function openNativeURL(type, shareUrl, tumpUrl, shareText) {
          if (tumpUrl === void 0) {
            tumpUrl = '';
          }
          if (shareText === void 0) {
            shareText = '';
          }
          var shareLink = '';
          switch (type) {
            case 'TG':
              if (shareText == '') {
                shareLink = shareUrl;
              } else {
                var encodedText = encodeURIComponent(shareText);
                var encodedUrl = encodeURIComponent(shareUrl);
                shareLink = tumpUrl + "?text=" + encodedText + "&url=" + encodedUrl;
                console.log('带文本的tg分享链接', shareLink);
              }
              break;
            case 'WA':
              if (shareText == '') {
                shareLink = shareUrl;
              } else {
                var _encodedText = encodeURIComponent(shareText);
                var _encodedUrl = encodeURIComponent(shareUrl);
                shareLink = tumpUrl + "?text=" + _encodedText + "  " + _encodedUrl;
                console.log('带文本的wa分享链接', shareLink);
              }
              break;
            case 'FB':
              // FB：优先打开“已经可直接唤起”的链接；否则根据 shareUrl + shareText 生成可唤起的分享链接
              // 原生：fb://facewebmodal/f?href={url}&quote={text}
              // 浏览器：https://www.facebook.com/sharer/sharer.php?u={url}&quote={text}
              if (shareUrl) {
                var trimmed = shareUrl.trim();
                var looksLikeDirectFbLink = trimmed.startsWith('fb://') || trimmed.includes('facebook.com/sharer/sharer.php') || trimmed.includes('facebook.com/dialog');
                if (looksLikeDirectFbLink || !shareText) {
                  shareLink = shareUrl;
                } else {
                  var _encodedUrl2 = encodeURIComponent(shareUrl);
                  var _encodedText2 = encodeURIComponent(shareText);
                  if (sys.isBrowser) {
                    shareLink = "https://www.facebook.com/sharer/sharer.php?u=" + _encodedUrl2 + "&quote=" + _encodedText2;
                  } else {
                    shareLink = "fb://facewebmodal/f?href=" + _encodedUrl2 + "&quote=" + _encodedText2;
                  }
                }
              }
              break;
          }
          this.openURL(shareLink);
        }

        /**
         * @description 获取md5后的机器码
         */;
        _proto.openYapsdk = function openYapsdk(orderData) {
          {
            return;
          }
          // if (sys.os == sys.OS.ANDROID && ANDROID_FUNTION?.OPEN_YAP_SDK) {
          //     native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.OPEN_YAP_SDK.name, ANDROID_FUNTION.OPEN_YAP_SDK.sign, orderData)
          // }
        }

        /**
         * @description 跳转web地址
         * @param url 地址
         */;
        _proto.openURL = function openURL(url) {
          //如果是webview内嵌app，优先通过webview提供的接口打开链接
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _G_JavaObject4H3;
            console.log("内嵌打开Url");
            (_G_JavaObject4H3 = G_JavaObject4H5) == null || _G_JavaObject4H3.openUrl(url);
            return;
          }
          if (sys.isBrowser) {
            var u = navigator.userAgent;
            var isAndroid = u.indexOf('Android') > -1 || u.indexOf('Adr') > -1; //android终端
            var isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/); //ios终端

            if (isiOS) {
              //ios终端
              //if(iosUseLocation){
              //window.location.href = url;
              //}else{
              // setTimeout(() => {
              //     window.open(url, "_blank");
              // });
              //}
              window.location.href = url;
              return true;
            } else {
              sys.openURL(url);
            }
          } else {
            sys.openURL(url);
          }
        }

        /**
         * 获取URL参数
         */;
        _proto.getUrlParam = function getUrlParam(SourceParam) {
          var ReturnParam = '';
          var url = window.location.href;
          var query = url.split('?')[1];
          if (query) {
            var pairs = query.split('&');
            for (var i = 0; i < pairs.length; i++) {
              var pair = pairs[i].split('=');
              if (SourceParam == pair[0]) {
                ReturnParam = pair[1];
                break;
              }
            }
          }
          return ReturnParam;
        };
        _proto.getUrlParams = function getUrlParams() {
          var params = {};
          var url = window.location.href;
          var query = url.split('?')[1];
          if (query) {
            var pairs = query.split('&');
            for (var i = 0; i < pairs.length; i++) {
              var pair = pairs[i].split('=');
              params[pair[0]] = decodeURIComponent(pair[1] || '');
            }
          }
          return params;
        }
        /*
         * @description 调用手机震动
         */;
        _proto.phoneVibrate = function phoneVibrate(time) {
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _G_JavaObject4H4;
            (_G_JavaObject4H4 = G_JavaObject4H5) == null || _G_JavaObject4H4.vibrate();
          } else if (sys.isBrowser) ;else ;
        }

        /**
         * @description 读取剪切板
         * @param text
         */;
        _proto.readFromClipboard = function readFromClipboard(pCallBack) {
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            return new Promise(function (resolve, reject) {
              var _G_JavaObject4H5$read, _G_JavaObject4H5;
              var text = (_G_JavaObject4H5$read = (_G_JavaObject4H5 = G_JavaObject4H5) == null ? void 0 : _G_JavaObject4H5.readTextFromClipboard()) != null ? _G_JavaObject4H5$read : "";
              resolve(text);
            });
          } else if (sys.isBrowser) {
            var permission = "clipboard-read";
            return new Promise(function (resolve, reject) {
              if (navigator && navigator.permissions && navigator.permissions.query) {
                navigator.permissions.query({
                  name: permission
                }).then(function (result) {
                  var hasFocus = document.hasFocus(); //这个是重点，可判断是否为当前dom页面
                  if (hasFocus && (result.state === 'granted' || result.state === 'prompt')) {
                    navigator.clipboard.readText().then(function (val) {
                      resolve(val);
                    });
                  } else {
                    reject("no focus or not granted");
                  }
                });
              } else {
                reject("doesn't support navigator.permissions.query");
              }
            });
          } else {
            return new Promise(function (resolve, reject) {
              resolve("");
            });
          }
        }

        /**
         * @description 复制文本到剪切板
         * @param text
         */;
        _proto.copyTextToClipboard = function copyTextToClipboard(text, pCallBack) {
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _G_JavaObject4H6;
            console.log("内嵌复制文本到剪切板");
            (_G_JavaObject4H6 = G_JavaObject4H5) == null || _G_JavaObject4H6.copyText2Clipboard(text);
            pCallBack && pCallBack();
          } else if (sys.isBrowser) {
            // navigator clipboard 需要https等安全上下文
            if (navigator.clipboard && window.isSecureContext) {
              // navigator clipboard 向剪贴板写文本
              navigator.clipboard.writeText(text).then(function () {
                if (pCallBack) {
                  pCallBack();
                }
                //GlobalShowToast.getInstance().setShowToast("copyTextSucc");
              })["catch"](function (reason) {
                //GlobalShowToast.getInstance().setShowToast("Copy text to clipboard is not allowed or unsupported");
              });
            } else {
              // 创建text area
              var textArea = document.createElement('textarea');
              textArea.value = text;
              // 使text area不在viewport，同时设置不可见
              textArea.style.position = 'absolute';
              textArea.style.opacity = '0';
              textArea.style.left = '-999999px';
              textArea.style.top = '-999999px';
              document.body.appendChild(textArea);
              textArea.focus();
              textArea.select();
              new Promise(function (res, rej) {
                // 执行复制命令并移除文本框
                document.execCommand('copy') ? res(null) : rej();
                textArea.remove();
              }).then(function () {
                pCallBack && pCallBack();
                //GlobalShowToast.getInstance().setShowToast("copyTextSucc");
              });
            }
          } else {
            native.copyTextToClipboard(text);
            pCallBack && pCallBack();
            //GlobalShowToast.getInstance().setShowToast("copyTextSucc");
          }
        };

        _proto._onAttributionChanged = function _onAttributionChanged(attribution) {
          console.log("_onAttributionChanged");
          var adjust_network = "-1";
          if (attribution.network == "Organic") {
            adjust_network = "0";
          } else {
            adjust_network = "1";
          }
          console.log("adjust_network", adjust_network);
          console.log("attribution.adid", attribution.adid);
          sys.localStorage.setItem("adjust_network", adjust_network);
          sys.localStorage.setItem("adid", attribution.adid);
          this._onAdidReceived(attribution.adid);
        };
        /**
         * 获取adjust的adid
         * @returns 
         */
        _proto.getAdjustAdId = function getAdjustAdId() {
          var _this2 = this;
          return new Promise(function (resovle, reject) {
            _this2._getAdjustAdId(function (adid) {
              resovle(adid);
            });
          });
        };
        _proto._getAdjustAdId = function _getAdjustAdId(onAdidReceived) {
          this.onAdidReceived = onAdidReceived;
          if (this._adid) {
            this._onAdidReceived(this._adid);
            return;
          }
          var adid = sys.localStorage.getItem("adid");
          if (adid) {
            this._adid = adid;
            this._onAdidReceived(this._adid);
            return;
          }
          if (sys.isBrowser) {
            var _globalThis$__attribu;
            if ((_globalThis$__attribu = globalThis.__attribution) != null && _globalThis$__attribu.adid) {
              this._adid = globalThis.__attribution.adid;
              if (!adid) sys.localStorage.setItem("adid", this._adid);
              sys.localStorage.setItem("adjust_network", globalThis.__attribution.adjust_network);
              this._onAdidReceived(this._adid);
            }
          }
        }

        /**
         * @description 获取谷歌广告id
         * @param onGaidReceived 回调
         * @returns 
         */;
        _proto.getGoogleAdId = function getGoogleAdId() {
          var _this3 = this;
          return new Promise(function (resovle, reject) {
            _this3._getGoogleAdId(function (gaid) {
              resovle(gaid);
            });
          });
        };
        _proto._getGoogleAdId = function _getGoogleAdId(onGaidReceived) {
          this.onGaidReceived = onGaidReceived;
          if (this._gaid) {
            this._onGaidReceived(this._gaid);
            return;
          }
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            if (G_JavaObject4H5 && G_JavaObject4H5.getGoogleAdvertisingId) {
              G_JavaObject4H5.getGoogleAdvertisingId();
            } else {
              this._gaid = "00000000-0000-0000-0000-000000000000";
              this._onGaidReceived(this._gaid);
            }
          } else {
            this._gaid = "00000000-0000-0000-0000-000000000000";
            this._onGaidReceived(this._gaid);
          }
        }

        /**
         * @description 获取sdk参数
         * @param onCommonInfoReceived 回调
         * @returns 
         */;
        _proto.getCommonInfo = function getCommonInfo() {
          var _this4 = this;
          return new Promise(function (resovle, reject) {
            _this4._getCommonInfo(function (commonInfo) {
              resovle(commonInfo);
            });
          });
        };
        _proto._getCommonInfo = function _getCommonInfo(onCommonInfoReceived) {
          this.onCommonInfoReceived = onCommonInfoReceived;
          if (this._commonInfo) {
            this._onCommonInfoReceived(this._commonInfo);
            return;
          }
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _G_JavaObject4H7;
            (_G_JavaObject4H7 = G_JavaObject4H5) == null || _G_JavaObject4H7.getCommonInfo();
          } else {
            this._commonInfo = "";
            this._onCommonInfoReceived(this._commonInfo);
          }
        }

        /**
         * @description 初始化APP相关配置
         */;
        _proto.initAppConfig = function initAppConfig() {
          this._appConfig = globalThis.__appConfig;
        };
        /**
         * @description 获取跟UTC 0时区的小时差
         * @returns 
         */
        _proto.getTimeZoneOffset = function getTimeZoneOffset() {
          var now = new Date();
          var offsetInMinutes = now.getTimezoneOffset();
          var offsetInHours = offsetInMinutes / 60;
          return offsetInHours;
        }

        /**
         * 判断是否为印度时区UTC+5:30 UTC+5:00
         * @returns 
         */;
        _proto.isIndiaTimeZone = function isIndiaTimeZone() {
          var offsetInHours = this.getTimeZoneOffset();
          return offsetInHours == -5.5 || offsetInHours == -5;
        }

        /**
         * 判断是否为Root系统
         * @returns 
         */;
        _proto.isRootSystem = function isRootSystem() {
          var ret = false;
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _G_JavaObject4H5$isRo, _G_JavaObject4H8;
            ret = (_G_JavaObject4H5$isRo = (_G_JavaObject4H8 = G_JavaObject4H5) == null ? void 0 : _G_JavaObject4H8.isRootSystem()) != null ? _G_JavaObject4H5$isRo : false;
          }
          return ret;
        }

        /**
         * 判断是否使用了VPN
         * @returns 
         */;
        _proto.isVpnUsed = function isVpnUsed() {
          var ret = false;
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _G_JavaObject4H5$isVp, _G_JavaObject4H9;
            ret = (_G_JavaObject4H5$isVp = (_G_JavaObject4H9 = G_JavaObject4H5) == null ? void 0 : _G_JavaObject4H9.isVpnUsed()) != null ? _G_JavaObject4H5$isVp : false;
          }
          return ret;
        }

        /**
         * 退出APP
         * @returns 
         */;
        _proto.exitApp = function exitApp() {
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _G_JavaObject4H10;
            (_G_JavaObject4H10 = G_JavaObject4H5) == null || _G_JavaObject4H10.exitApp();
          } else {
            game.end();
          }
        }

        /**
         * 获得真金
         * @returns 
         */;
        /**
         * 设置sdk user id
         * @returns 
         */
        _proto.setUserId = function setUserId(userId) {
          // if (NATIVE && ANDROID_FUNTION?.SET_USER_ID)
          //     native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.SET_USER_ID.name, ANDROID_FUNTION.SET_USER_ID.sign, userId)
        }

        /**
         * 打开sdk分享
         * @returns 
         */;
        _proto.openShare = function openShare(userId) {
          // if (NATIVE && ANDROID_FUNTION?.OPEN_SHARE)
          //     native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.OPEN_SHARE.name, ANDROID_FUNTION.OPEN_SHARE.sign, userId)
        }

        /**
         * 打开sdk客服
         * @returns 
         */;
        _proto.openService = function openService(userId) {
          // if (NATIVE && ANDROID_FUNTION?.OPEN_SERVICE)
          //     native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.OPEN_SERVICE.name, ANDROID_FUNTION.OPEN_SERVICE.sign, userId)
        }

        /**
         * 获得设备语言
         * @returns 
         */;
        /**
         * 打开原生相册得到图片base64数据及原始尺寸
         * @param onImageSelected 
         */
        _proto.openNativeGallery = function openNativeGallery(onImageSelected) {}

        //根据经纬度获取位置
        ;

        _proto.getAddressToLocation = function getAddressToLocation(latitude, longitude) {
          var retLocation = "";
          return retLocation;
        }

        //============================截图保存到相册==========================
        ;

        _proto.setSaveScreenshot = function setSaveScreenshot(h5InApp, h5Fun, nativeFun) {
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _G_JavaObject4H11;
            console.log("内嵌截图保存到相册");
            (_G_JavaObject4H11 = G_JavaObject4H5) == null || _G_JavaObject4H11.setSaveScreenshot(h5InApp.pictureName, h5InApp.base64Str);
          } else if (sys.isBrowser) {
            h5Fun && h5Fun();
          } else ;
        };
        _proto.saveImageToPhoto = function saveImageToPhoto(filePath) {}
        //============================截图保存到相册end==========================

        //============================webview in app============================
        ;

        _proto.getwebInAppConfig = function getwebInAppConfig() {
          if (this.getRunDeviceType() == RunPlatformType.WEBVIEW_IN_APP) {
            var _queryParams$get, _queryParams$get2;
            if (this._webInAppConfig) {
              return this._webInAppConfig;
            }
            var queryParams = new URLSearchParams(window.location.search);
            // 获取特定查询参数的值
            this._webInAppConfig = {
              user_id: Number((_queryParams$get = queryParams.get('user_id')) == null ? void 0 : _queryParams$get.trim()) || 0,
              token: queryParams.get('token') || "",
              client_type: Number((_queryParams$get2 = queryParams.get('client_type')) == null ? void 0 : _queryParams$get2.trim()) || 0,
              machinecode: queryParams.get('machinecode') || ""
            };
            return this._webInAppConfig;
          }
          return null;
        }

        //获取运行环境
        ;

        _proto.getRunDeviceType = function getRunDeviceType() {
          var runDeviceType = 0;
          if (sys.isBrowser) {
            {
              if (oops.config.game.isWebViewInApp == true) {
                runDeviceType = RunPlatformType.WEBVIEW_IN_APP; //webview内嵌app,直播用
              } else {
                runDeviceType = RunPlatformType.H5_IN_BROWSER; //浏览器
              }
            }
          }

          return runDeviceType;
        };
        _createClass(Platform, [{
          key: "machineCode",
          get: function get() {
            var _this$_machineCode;
            if (this._machineCode) {
              return this._machineCode;
            }
            if (sys.isBrowser || PREVIEW) {
              if (oops.config.game.isWebViewInApp == true) {
                var _this$getwebInAppConf;
                // 获取特定查询参数的值
                var pMachineCode = (_this$getwebInAppConf = this.getwebInAppConfig()) == null ? void 0 : _this$getwebInAppConf.machinecode;
                {
                  this._machineCode = globalThis.__visitorId;
                }
              } else {
                // 获取浏览器的查询参数
                var queryParams = new URLSearchParams(window.location.search);
                // 获取特定查询参数的值
                var openId = queryParams.get('openId');
                {
                  this._machineCode = globalThis.__visitorId;
                }
              }
            }
            console.log("md5MachineCode2==:", this._machineCode);
            return (_this$_machineCode = this._machineCode) != null ? _this$_machineCode : "aaaaxxxxxxaaaaaxxxxx";
          }

          /**
           * @description 获取包名
           */
        }, {
          key: "packageName",
          get: function get() {
            var _this$_packageName;
            if (this._packageName) {
              return this._packageName;
            }
            return (_this$_packageName = this._packageName) != null ? _this$_packageName : "";
          }

          /**
           * @description 获取渠道
           */
        }, {
          key: "packageChannl",
          get: function get() {
            if (this._packageChannl) {
              return this._packageChannl;
            }
            if (sys.isBrowser) {
              var _this$appConfig;
              this._packageChannl = (_this$appConfig = this.appConfig) == null ? void 0 : _this$appConfig.channel;
            }
            return this._packageChannl;
          }

          /**
           * @description 获取web接口域名
           */
        }, {
          key: "webApiUrl",
          get: function get() {
            if (this._webApiUrl) {
              return this._webApiUrl;
            }
            if (sys.isBrowser) {
              var _this$appConfig2;
              this._webApiUrl = (_this$appConfig2 = this.appConfig) == null ? void 0 : _this$appConfig2.httpUrl;
            }
            return this._webApiUrl;
          }

          /**
           * @description 获取googleGpsKey (只有外部浏览器下有效)
           */
        }, {
          key: "googleGpsKey",
          get: function get() {
            if (this._googleGpsKey) {
              return this._googleGpsKey;
            }
            if (sys.isBrowser && oops.config.game.isWebViewInApp == false) {
              var _this$appConfig3;
              this._googleGpsKey = (_this$appConfig3 = this.appConfig) == null ? void 0 : _this$appConfig3.GoogleGpsKey;
            }
            return this._googleGpsKey;
          }
        }, {
          key: "md5MachineCode",
          get: function get() {
            if (this._md5MachineCode) return this._md5MachineCode;
            if (sys.isBrowser) {
              // 获取浏览器的查询参数
              var queryParams = new URLSearchParams(window.location.search);
              // 获取特定查询参数的值
              var openId = queryParams.get('openId');
            }
            this._md5MachineCode = CryptoWrapper.md5(this.machineCode);
            return this._md5MachineCode;
          }
        }, {
          key: "appConfig",
          get: function get() {
            return this._appConfig;
          }
        }, {
          key: "gameMode",
          get: function get() {
            var _this$_gameMode;
            if (this._gameMode) {
              return this._gameMode;
            }
            // if (NATIVE && ANDROID_FUNTION?.GET_GAME_MODE) {
            //     this._gameMode = native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.GET_GAME_MODE.name, ANDROID_FUNTION.GET_GAME_MODE.sign) ?? 1
            // }
            return (_this$_gameMode = this._gameMode) != null ? _this$_gameMode : 1;
          }
        }, {
          key: "languageEnv",
          get: function get() {
            var _this$_languageEnv;
            if (this._languageEnv) {
              return this._languageEnv;
            }
            // if (NATIVE && ANDROID_FUNTION?.GET_LANGUAGE_OPERATOR) {
            //     this._languageEnv = native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.GET_LANGUAGE_OPERATOR.name, ANDROID_FUNTION.GET_LANGUAGE_OPERATOR.sign) ?? ""
            // }
            return (_this$_languageEnv = this._languageEnv) != null ? _this$_languageEnv : "";
          }

          /**
           * 获得设备语言
           * @returns 
           */
        }, {
          key: "isLunarSetting",
          get: function get() {
            var _this$_isLunarSetting;
            if (this._isLunarSetting) {
              return this._isLunarSetting;
            }
            // if (NATIVE && ANDROID_FUNTION?.IS_LUNAR_SETTING) {
            //     this._isLunarSetting = native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.IS_LUNAR_SETTING.name, ANDROID_FUNTION.IS_LUNAR_SETTING.sign) ?? false
            // }
            return (_this$_isLunarSetting = this._isLunarSetting) != null ? _this$_isLunarSetting : false;
          }

          /**
           * 获得sim
           * @returns 
           */
        }, {
          key: "simOperator",
          get: function get() {
            var _this$_simOperator;
            if (this._simOperator) {
              return this._simOperator;
            }
            // if (NATIVE && ANDROID_FUNTION?.GET_SIM_OPERATOR) {
            //     this._simOperator = native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.GET_SIM_OPERATOR.name, ANDROID_FUNTION.GET_SIM_OPERATOR.sign) ?? ""
            // }
            return (_this$_simOperator = this._simOperator) != null ? _this$_simOperator : "";
          }

          /**
           * 获得设备语言
           * @returns 
           */
        }, {
          key: "networkOperator",
          get: function get() {
            var _this$_networkOperato;
            if (this._networkOperator) {
              return this._networkOperator;
            }
            // if (NATIVE && ANDROID_FUNTION?.GET_NETWORK_OPERATOR) {
            //     this._networkOperator = native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.GET_NETWORK_OPERATOR.name, ANDROID_FUNTION.GET_NETWORK_OPERATOR.sign) ?? ""
            // }
            return (_this$_networkOperato = this._networkOperator) != null ? _this$_networkOperato : "";
          }

          /**
           * 获得commonInfoJson
           * @returns 
           */
        }, {
          key: "commonInfoJson",
          get: function get() {
            var _this$_commonInfoJson;
            if (this._commonInfoJson) {
              return this._commonInfoJson;
            }
            // if (NATIVE && ANDROID_FUNTION?.GET_COMMONINFO_JSON) {
            //     this._commonInfoJson = native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.GET_COMMONINFO_JSON.name, ANDROID_FUNTION.GET_COMMONINFO_JSON.sign) ?? ""
            // } else if (sys.localStorage.getItem("adid")) {
            //     let adid = sys.localStorage.getItem("adid");
            //     this._commonInfoJson = `{"gaid" : "${adid}"}`;
            //     console.log(this._commonInfoJson);
            // }
            return (_this$_commonInfoJson = this._commonInfoJson) != null ? _this$_commonInfoJson : "";
          }

          /**
           * 获得fun渠道
           * @returns 
           */
        }, {
          key: "funChannel",
          get: function get() {
            var _this$_funChannel;
            if (this._funChannel) {
              return this._funChannel;
            }
            // if (NATIVE && ANDROID_FUNTION?.GET_FUN_CHANNEL) {
            //     this._funChannel = native.reflection.callStaticMethod(ANDROID_CLASSNAME, ANDROID_FUNTION.GET_FUN_CHANNEL.name, ANDROID_FUNTION.GET_FUN_CHANNEL.sign) ?? ""
            // }
            return (_this$_funChannel = this._funChannel) != null ? _this$_funChannel : "";
          }
        }]);
        return Platform;
      }());
      Platform.instance = null;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PlatformUtil.ts", ['cc'], function (exports) {
  var cclegacy, native, sys;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      native = module.native;
      sys = module.sys;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c08229jnmdPP5vR721N6GG9", "PlatformUtil", undefined);

      /** 平台数据 */
      var PlatformUtil = exports('PlatformUtil', /*#__PURE__*/function () {
        function PlatformUtil() {}
        /** 是否为安卓系统 */
        PlatformUtil.isNativeAndroid = function isNativeAndroid() {
          if (typeof native == "undefined") return false;
          if (sys.isNative && sys.platform === sys.Platform.ANDROID) return true;
          return false;
        }

        /** 是否为苹果系统 */;
        PlatformUtil.isNativeIOS = function isNativeIOS() {
          if (typeof native == "undefined") return false;
          if (sys.isNative && sys.os === sys.OS.IOS) return true;
          return false;
        }

        /** 获取平台名 */;
        PlatformUtil.getPlateForm = function getPlateForm() {
          if (this.isNativeAndroid()) return 'android';else if (this.isNativeIOS()) return 'ios';else return 'h5';
        }

        // static isIOSWebview() {
        //     //@ts-ignore
        //     if (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.sdkLoginOut)
        //         return true
        //     else
        //         return false
        // }
        ;

        return PlatformUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/PropConfig.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "5f7eeHzg5hP/qZxw6fbjdI5", "PropConfig", undefined);
      var Prop = function Prop() {
        // 道具id
        this.id = void 0;
        // 类型 1:货币 2:乌龟蛋 3:乌龟仔 4：种子
        this.type = void 0;
      };
      var PropConfig = exports('PropConfig', function PropConfig(config) {
        var _this = this;
        this.config = [];
        config.forEach(function (item) {
          var value = new Prop();
          value.id = item.id;
          value.type = item.type;
          _this.config.push(value);
        });
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/RandomManager.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "07b5aP4koVOdqhnoHgVfQ7X", "RandomManager", undefined);
      /** 引擎 utils.ts 中有一些基础数学方法 */
      /** 随机管理 */
      var RandomManager = exports('RandomManager', /*#__PURE__*/function () {
        function RandomManager() {
          /** 是否运行在客户端环境 */
          this.isClient = true;
          /** 是否为全局伪随机 */
          this.isGlobal = false;
          this.random = null;
        }
        var _proto = RandomManager.prototype;
        _proto.getRandom = function getRandom() {
          return this.isGlobal ? Math.random() : this.random();
        }

        /** 设置随机种子 */;
        _proto.setSeed = function setSeed(seed) {
          if (this.isClient) {
            //注：seedrandom.min.js文件在Cocos Creator中导入为插件生效
            //@ts-ignore
            if (Math.seedrandom) {
              if (this.isGlobal)
                //@ts-ignore
                new Math.seedrandom(seed, {
                  global: true
                });else
                //@ts-ignore
                this.random = new Math.seedrandom(seed);
            }
          } else {
            var seedrandom = require('seedrandom');
            if (this.isGlobal) new seedrandom(seed, {
              global: true
            });else this.random = new seedrandom(seed);
          }
        }

        /**
         * 生成指定范围的随机浮点数
         * @param min   最小值
         * @param max   最大值
         * @param type  类型
         */;
        _proto.getRandomFloat = function getRandomFloat(min, max) {
          if (min === void 0) {
            min = 0;
          }
          if (max === void 0) {
            max = 1;
          }
          return this.getRandom() * (max - min) + min;
        }

        /**
         * 生成指定范围的随机整数
         * @param min   最小值
         * @param max   最大值
         * @param type  类型
         * @example
        var min = 1;
        var max = 10;
        // [min,max) 得到一个两数之间的随机整数,这个值不小于min（如果min不是整数的话，得到一个向上取整的 min），并且小于（但不等于）max  
        RandomManager.instance.getRandomInt(min, max, 1);
          // [min,max] 得到一个两数之间的随机整数，包括两个数在内,这个值比min大（如果min不是整数，那就不小于比min大的整数），但小于（但不等于）max
        RandomManager.instance.getRandomInt(min, max, 2);
          // (min,max) 得到一个两数之间的随机整数
        RandomManager.instance.getRandomInt(min, max, 3);
         */;
        _proto.getRandomInt = function getRandomInt(min, max, type) {
          if (type === void 0) {
            type = 2;
          }
          min = Math.ceil(min);
          max = Math.floor(max);
          switch (type) {
            case 1:
              // [min,max) 得到一个两数之间的随机整数,这个值不小于min（如果min不是整数的话，得到一个向上取整的 min），并且小于（但不等于）max  
              return Math.floor(this.getRandom() * (max - min)) + min;
            case 2:
              // [min,max] 得到一个两数之间的随机整数，包括两个数在内,这个值比min大（如果min不是整数，那就不小于比min大的整数），但小于（但不等于）max
              return Math.floor(this.getRandom() * (max - min + 1)) + min;
            case 3:
              // (min,max) 得到一个两数之间的随机整数
              return Math.floor(this.getRandom() * (max - min - 1)) + min + 1;
          }
          return 0;
        }

        /**
         * 根据最大值，最小值范围生成随机数数组
         * @param min   最小值
         * @param max   最大值
         * @param n     随机个数
         * @param type  类型
         * @example
        var a = RandomManager.instance.getRandomByMinMaxList(50, 100, 5)
        console.log("随机的数字", a);
         */;
        _proto.getRandomByMinMaxList = function getRandomByMinMaxList(min, max, n) {
          var result = [];
          for (var i = 0; i < n; i++) {
            result.push(this.getRandomInt(min, max));
          }
          return result;
        }

        /**
         * 获取数组中随机对象
         * @param objects 对象数组
         * @param n 随机个数
         * @example
        var b = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
        var r = RandomManager.instance.getRandomByObjectList(b, 5);
        console.log("原始的对象", b);
        console.log("随机的对象", r);
         */;
        _proto.getRandomByObjectList = function getRandomByObjectList(objects, n) {
          var temp = objects.slice();
          var result = [];
          for (var i = 0; i < n; i++) {
            var index = this.getRandomInt(0, objects.length, n);
            result.push(temp.splice(index, 1)[0]);
          }
          return result;
        }

        /**
         * 定和随机分配
         * @param n     随机数量
         * @param sum   随机元素合
         * @example
        var c = RandomManager.instance.getRandomBySumList(5, -100);
        console.log("定和随机分配", c);
         */;
        _proto.getRandomBySumList = function getRandomBySumList(n, sum) {
          var residue = sum;
          var value = 0;
          var result = [];
          for (var i = 0; i < n; i++) {
            value = this.getRandomInt(0, residue, 3);
            if (i == n - 1) {
              value = residue;
            } else {
              residue -= value;
            }
            result.push(value);
          }
          return result;
        };
        _createClass(RandomManager, null, [{
          key: "instance",
          get: /** 随机数管理单例对象 */
          function get() {
            if (this._instance == null) {
              this._instance = new RandomManager();
              this._instance.random = Math.random;
            }
            return this._instance;
          }
        }]);
        return RandomManager;
      }());
      RandomManager._instance = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/RegexUtil.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "dec9bVPigFCmKy5NVk+0y7h", "RegexUtil", undefined);
      /** 正则工具 */
      var RegexUtil = exports('RegexUtil', /*#__PURE__*/function () {
        function RegexUtil() {}
        /**
         * 判断字符是否为双字节字符（如中文字符）
         * @param string 原字符串
         */
        RegexUtil.isDoubleWord = function isDoubleWord(string) {
          return /[^\x00-\xff]/.test(string);
        };
        return RegexUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ResLoader.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Constant.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, _asyncToGenerator, _regeneratorRuntime, cclegacy, assetManager, error, warn, Asset, js, SpriteAtlas, isValid, SpriteFrame, resources, Constant;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      assetManager = module.assetManager;
      error = module.error;
      warn = module.warn;
      Asset = module.Asset;
      js = module.js;
      SpriteAtlas = module.SpriteAtlas;
      isValid = module.isValid;
      SpriteFrame = module.SpriteFrame;
      resources = module.resources;
    }, function (module) {
      Constant = module.Constant;
    }],
    execute: function () {
      cclegacy._RF.push({}, "cd0a8OuvWZL75syL8qIrOOL", "ResLoader", undefined);
      /** 
       * 游戏资管理 
       * 1、加载默认resources文件夹中资源
       * 2、加载默认bundle远程资源
       * 3、主动传递bundle名时，优先加载传递bundle名资源包中的资源
       */
      var ResLoader = exports('ResLoader', /*#__PURE__*/function () {
        function ResLoader() {
          /** 全局默认加载的资源包名 */
          this.defaultBundleName = "GameFrame";
          /** bundleName -> (path/name -> SpriteFrame)，加速重复设置图标 */
          this._spriteFrameCache = new Map();
          /** 同一 SpriteFrame 并发加载时合并回调，避免重复 IO */
          this._spriteFrameLoading = new Map();
        }
        var _proto = ResLoader.prototype;
        _proto.loadRemote = function loadRemote(url) {
          var options = null;
          var onComplete = null;
          if ((arguments.length <= 1 ? 0 : arguments.length - 1) == 2) {
            options = arguments.length <= 1 ? undefined : arguments[1];
            onComplete = arguments.length <= 2 ? undefined : arguments[2];
          } else {
            onComplete = arguments.length <= 1 ? undefined : arguments[1];
          }
          assetManager.loadRemote(url, options, onComplete);
        }
        //#endregion

        //#region 资源包管理

        /**
         * 获取资源包
         * @param bundleName 资源包名
         */;
        _proto.getBundle = function getBundle(bundleName) {
          return assetManager.getBundle(bundleName);
        }
        /**
         * 加载资源包
         * @param url       资源地址
         * @param complete  完成事件
         * @param v         资源MD5版本号
         * @example
        var serverUrl = "http://192.168.1.8:8080/";         // 服务器地址
        var md5 = "8e5c0";                                  // Cocos Creator 构建后的MD5字符
        await oops.res.loadBundle(serverUrl,md5);
         */;
        _proto.loadBundle = function loadBundle(url, v) {
          return new Promise(function (resolve, reject) {
            assetManager.loadBundle(url, {
              version: v
            }, function (err, bundle) {
              if (err) {
                error(err);
                reject(err);
                return;
              }
              resolve(bundle);
            });
          });
        }

        /**
         * 释放资源包与包中所有资源
         * @param bundleName 资源地址
         */;
        _proto.removeBundle = function removeBundle(bundleName) {
          this.releaseSpriteFrameCache(bundleName);
          var bundle = assetManager.bundles.get(bundleName);
          if (bundle) {
            bundle.releaseAll();
            assetManager.removeBundle(bundle);
          }
        }
        //#endregion

        //#region 预加载资源
        /**
         * 加载一个资源
         * @param bundleName    远程包名
         * @param paths         资源路径
         * @param type          资源类型
         * @param onProgress    加载进度回调
         * @param onComplete    加载完成回调
         */;
        _proto.preload = function preload(bundleName, paths, type, onProgress, onComplete) {
          var args = null;
          if (typeof paths === "string" || paths instanceof Array) {
            args = this.parseLoadResArgs(paths, type, onProgress, onComplete);
            args.bundle = bundleName;
          } else {
            args = this.parseLoadResArgs(bundleName, paths, type, onProgress);
            args.bundle = this.defaultBundleName;
          }
          args.preload = true;
          this.loadByArgs(args);
        }

        /**
         * 异步加载一个资源
         * @param bundleName    远程包名
         * @param paths         资源路径
         * @param type          资源类型
         */;
        _proto.preloadAsync = function preloadAsync(bundleName, paths, type) {
          var _this = this;
          return new Promise(function (resolve, reject) {
            _this.preload(bundleName, paths, type, function (err, data) {
              if (err) {
                warn(err.message);
              }
              resolve(data);
            });
          });
        }

        /**
         * 预加载文件夹中的资源
         * @param bundleName    远程包名
         * @param dir           文件夹名
         * @param type          资源类型
         * @param onProgress    加载进度回调
         * @param onComplete    加载完成回调
         */;
        _proto.preloadDir = function preloadDir(bundleName, dir, type, onProgress, onComplete) {
          var args = null;
          if (typeof dir === "string") {
            args = this.parseLoadResArgs(dir, type, onProgress, onComplete);
            args.bundle = bundleName;
          } else {
            args = this.parseLoadResArgs(bundleName, dir, type, onProgress);
            args.bundle = this.defaultBundleName;
          }
          args.dir = args.paths;
          args.preload = true;
          this.loadByArgs(args);
        }

        /**
         * 异步预加载文件夹中的资源
         * @param bundleName    远程包名
         * @param dir           文件夹名
         * @param type          资源类型
         */;
        _proto.preloadDirAsync = function preloadDirAsync(bundleName, dir, type) {
          var _this2 = this;
          return new Promise(function (resolve, reject) {
            _this2.preloadDir(bundleName, dir, type, function (err, data) {
              if (err) {
                warn(err.message);
              }
              resolve(data);
            });
          });
        }
        //#endregion

        //#region 资源加载、获取、释放
        /**
         * 加载一个资源
         * @param bundleName    远程包名
         * @param paths         资源路径
         * @param type          资源类型
         * @param onProgress    加载进度回调
         * @param onComplete    加载完成回调
         * @example
        oops.res.load("spine_path", sp.SkeletonData, (err: Error | null, sd: sp.SkeletonData) => {
        });
         */;
        _proto.load = function load(bundleName, paths, type, onProgress, onComplete) {
          var args = null;
          if (typeof paths === "string" || paths instanceof Array) {
            args = this.parseLoadResArgs(paths, type, onProgress, onComplete);
            args.bundle = bundleName;
          } else {
            args = this.parseLoadResArgs(bundleName, paths, type, onProgress);
            args.bundle = this.defaultBundleName;
          }
          this.loadByArgs(args);
        }

        /**
         * 异步加载一个资源
         * @param bundleName    远程包名
         * @param paths         资源路径
         * @param type          资源类型
         */;
        _proto.loadAsync = function loadAsync(bundleName, paths, type) {
          var _this3 = this;
          return new Promise(function (resolve, reject) {
            _this3.load(bundleName, paths, type, function (err, asset) {
              if (err) {
                warn(err.message);
              }
              resolve(asset);
            });
          });
        }

        /**
         * 加载文件夹中的资源
         * @param bundleName    远程包名
         * @param dir           文件夹名
         * @param type          资源类型
         * @param onProgress    加载进度回调
         * @param onComplete    加载完成回调
         * @example
        // 加载进度事件
        var onProgressCallback = (finished: number, total: number, item: any) => {
        console.log("资源加载进度", finished, total);
        }
        // 加载完成事件
        var onCompleteCallback = () => {
        console.log("资源加载完成");
        }
        oops.res.loadDir("game", onProgressCallback, onCompleteCallback);
         */;
        _proto.loadDir = function loadDir(bundleName, dir, type, onProgress, onComplete) {
          var args = null;
          if (typeof dir === "string") {
            args = this.parseLoadResArgs(dir, type, onProgress, onComplete);
            args.bundle = bundleName;
          } else {
            args = this.parseLoadResArgs(bundleName, dir, type, onProgress);
            args.bundle = this.defaultBundleName;
          }
          args.dir = args.paths;
          this.loadByArgs(args);
        }

        /**
         * 通过资源相对路径释放资源
         * @param path          资源路径
         * @param bundleName    远程资源包名
         */;
        _proto.release = function release(path, bundleName) {
          if (bundleName == undefined) bundleName = this.defaultBundleName;
          var bundle = assetManager.getBundle(bundleName);
          if (bundle) {
            var asset = bundle.get(path);
            if (asset) {
              this.releasePrefabDepsRecursively(bundleName, asset);
            }
          }
        }

        /**
         * 通过相对文件夹路径删除所有文件夹中资源
         * @param path          资源文件夹路径
         * @param bundleName    远程资源包名
         */;
        _proto.releaseDir = function releaseDir(path, bundleName) {
          var _this4 = this;
          if (bundleName === void 0) {
            bundleName = this.defaultBundleName;
          }
          var bundle = assetManager.getBundle(bundleName);
          if (bundle) {
            var infos = bundle.getDirWithPath(path);
            if (infos) {
              infos.map(function (info) {
                _this4.releasePrefabDepsRecursively(bundleName, info.uuid);
              });
            }
            if (path == "" && bundleName != "resources") {
              assetManager.removeBundle(bundle);
            }
          }
        }

        /**
         * 获取资源路径
         * @param bundleName    资源包名
         * @param uuid          资源唯一编号
         */;
        _proto.getAssetPath = function getAssetPath(bundleName, uuid) {
          var b = this.getBundle(bundleName);
          var info = b.getAssetInfo(uuid);
          //@ts-ignore
          return info.path;
        }

        /** 释放预制依赖资源 */;
        _proto.releasePrefabDepsRecursively = function releasePrefabDepsRecursively(bundleName, uuid) {
          if (uuid instanceof Asset) {
            uuid.decRef();
            // assetManager.releaseAsset(uuid);
          } else {
            var asset = assetManager.assets.get(uuid);
            if (asset) {
              asset.decRef();
              // assetManager.releaseAsset(asset);
            }
          }
        }

        /**
         * 获取资源
         * @param path          资源路径
         * @param type          资源类型
         * @param bundleName    远程资源包名
         */;
        _proto.get = function get(path, type, bundleName) {
          if (bundleName === void 0) {
            bundleName = this.defaultBundleName;
          }
          var bundle = assetManager.getBundle(bundleName);
          if (!bundle) {
            console.error("res get bundleName " + bundleName + " not found, path: " + path + ", type: " + type);
            return null;
          }
          return bundle.get(path, type);
        }
        //#endregion

        /** 释放 loadSpriteFrame 应用层缓存（切换场景/卸载 bundle 时调用） */;
        _proto.releaseSpriteFrameCache = function releaseSpriteFrameCache(bundleName) {
          var releaseMap = function releaseMap(map) {
            map.forEach(function (sf) {
              if (sf && isValid(sf)) sf.decRef();
            });
            map.clear();
          };
          if (bundleName) {
            var map = this._spriteFrameCache.get(bundleName);
            if (map) releaseMap(map);
            this._spriteFrameCache["delete"](bundleName);
            this._clearSpriteFrameLoadingByBundle(bundleName);
            return;
          }
          this._spriteFrameCache.forEach(function (map) {
            return releaseMap(map);
          });
          this._spriteFrameCache.clear();
          this._spriteFrameLoading.clear();
        };
        _proto.parseLoadResArgs = function parseLoadResArgs(paths, type, onProgress, onComplete) {
          var pathsOut = paths;
          var typeOut = type;
          var onProgressOut = onProgress;
          var onCompleteOut = onComplete;
          if (onComplete === undefined) {
            var isValidType = js.isChildClassOf(type, Asset);
            if (onProgress) {
              onCompleteOut = onProgress;
              if (isValidType) {
                onProgressOut = null;
              }
            } else if (onProgress === undefined && !isValidType) {
              onCompleteOut = type;
              onProgressOut = null;
              typeOut = null;
            }
            if (onProgress !== undefined && !isValidType) {
              onProgressOut = type;
              typeOut = null;
            }
          }
          return {
            paths: pathsOut,
            type: typeOut,
            onProgress: onProgressOut,
            onComplete: onCompleteOut
          };
        };
        _proto.loadByBundleAndArgs = function loadByBundleAndArgs(bundle, args) {
          if (args.dir) {
            if (args.preload) {
              bundle.preloadDir(args.paths, args.type, args.onProgress, args.onComplete);
            } else {
              bundle.loadDir(args.paths, args.type, args.onProgress, args.onComplete);
            }
          } else {
            if (args.preload) {
              bundle.preload(args.paths, args.type, args.onProgress, args.onComplete);
            } else {
              bundle.load(args.paths, args.type, args.onProgress, args.onComplete);
            }
          }
        };
        _proto.loadByArgs = /*#__PURE__*/function () {
          var _loadByArgs = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(args) {
            var bundle;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  if (!args.bundle) {
                    _context.next = 12;
                    break;
                  }
                  bundle = assetManager.bundles.get(args.bundle); // 获取缓存中的资源包
                  if (!bundle) {
                    _context.next = 6;
                    break;
                  }
                  this.loadByBundleAndArgs(bundle, args);
                  _context.next = 10;
                  break;
                case 6:
                  _context.next = 8;
                  return this.loadBundle(args.bundle);
                case 8:
                  bundle = _context.sent;
                  if (bundle) this.loadByBundleAndArgs(bundle, args);
                case 10:
                  _context.next = 13;
                  break;
                case 12:
                  this.loadByBundleAndArgs(resources, args);
                case 13:
                case "end":
                  return _context.stop();
              }
            }, _callee, this);
          }));
          function loadByArgs(_x) {
            return _loadByArgs.apply(this, arguments);
          }
          return loadByArgs;
        }()
        /**
         * @deprecated 没有管理好资源的释放，暂时不可用
         */;

        _proto.loadSpriteAtlas = function loadSpriteAtlas(sprite, path, name, bundleName) {
          if (bundleName === void 0) {
            bundleName = Constant.bundle_type.Farm;
          }
          var atlas = this.get(path, SpriteAtlas, bundleName);
          if (atlas != null) {
            sprite.spriteFrame = atlas.getSpriteFrame(name);
            // console.log("load sprite atlas success");
            return;
          }
          this.load(bundleName, path, SpriteAtlas, function (err, atlas) {
            if (err) {
              error(err.message);
              return;
            }
            if (sprite != null && sprite.node !== null) {
              sprite.spriteFrame = atlas.getSpriteFrame(name);
            }
          });
        }

        /**
         * @deprecated
         */;
        _proto.loadSpriteFromBundle = function loadSpriteFromBundle(sprite, path, name, bundleName) {
          if (bundleName === void 0) {
            bundleName = Constant.bundle_type.Farm;
          }
          assetManager.loadBundle(bundleName, null, function (err, bundle) {
            if (err != null) {
              console.error("load bundle " + bundleName + " error: " + err.message);
              return;
            }
            bundle.load(path + "/" + name + "/spriteFrame", function (err2, data) {
              if (err2 != null) {
                console.error("load " + bundleName + "." + path + "/" + name + " sprite frame error: " + err2.message);
                return;
              }
              if (sprite != null && sprite.node !== null) {
                var old = sprite.spriteFrame;
                sprite.spriteFrame = data;
                data == null || data.addRef();
                if (old != null) {
                  old.decRef();
                }
              }
            });
          });
        };
        _proto._spriteFrameInnerKey = function _spriteFrameInnerKey(path, name) {
          return path + "/" + name;
        };
        _proto._spriteFrameLoadingKey = function _spriteFrameLoadingKey(bundleName, path, name) {
          return bundleName + "|" + path + "|" + name;
        }

        /** 释放指定 bundle 进行中的 loadSpriteFrame 请求（避免回调写回已释放的缓存） */;
        _proto._clearSpriteFrameLoadingByBundle = function _clearSpriteFrameLoadingByBundle(bundleName) {
          var prefix = bundleName + "|";
          for (var _iterator = _createForOfIteratorHelperLoose(this._spriteFrameLoading.keys()), _step; !(_step = _iterator()).done;) {
            var key = _step.value;
            if (key.startsWith(prefix)) {
              this._spriteFrameLoading["delete"](key);
            }
          }
        };
        _proto._getCachedSpriteFrame = function _getCachedSpriteFrame(bundleName, path, name) {
          var _this$_spriteFrameCac;
          var sf = (_this$_spriteFrameCac = this._spriteFrameCache.get(bundleName)) == null ? void 0 : _this$_spriteFrameCac.get(this._spriteFrameInnerKey(path, name));
          return sf && isValid(sf) ? sf : null;
        };
        _proto._cacheSpriteFrame = function _cacheSpriteFrame(bundleName, path, name, spriteFrame) {
          if (!spriteFrame || !isValid(spriteFrame)) return;
          var map = this._spriteFrameCache.get(bundleName);
          if (!map) {
            map = new Map();
            this._spriteFrameCache.set(bundleName, map);
          }
          var key = this._spriteFrameInnerKey(path, name);
          if (!map.has(key)) {
            spriteFrame.addRef();
            map.set(key, spriteFrame);
          }
        };
        _proto._applySpriteFrame = function _applySpriteFrame(sprite, spriteFrame, canApply) {
          if (canApply && !canApply()) return;
          if (!sprite || !isValid(sprite, true) || !spriteFrame || !isValid(spriteFrame)) return;
          sprite.spriteFrame = spriteFrame;
        }

        /**
         * 设置 Sprite 单图（参考 slot setIconType）：
         * 1. 应用缓存命中 -> 同步赋值
         * 2. bundle 已加载资源 -> 同步赋值并写入缓存
         * 3. 异步加载，同 key 合并请求
         */;
        _proto.loadSpriteFrame = function loadSpriteFrame(sprite, path, name, bundleName, canApply) {
          var _this5 = this;
          if (bundleName === void 0) {
            bundleName = Constant.bundle_type.Farm;
          }
          if (!sprite || !isValid(sprite, true)) return;
          var cached = this._getCachedSpriteFrame(bundleName, path, name);
          if (cached) {
            this._applySpriteFrame(sprite, cached, canApply);
            return;
          }
          var resPath = path + "/" + name + "/spriteFrame";
          var fromBundle = this.get(resPath, SpriteFrame, bundleName);
          if (fromBundle) {
            this._cacheSpriteFrame(bundleName, path, name, fromBundle);
            this._applySpriteFrame(sprite, fromBundle, canApply);
            return;
          }
          var loadingKey = this._spriteFrameLoadingKey(bundleName, path, name);
          var pending = this._spriteFrameLoading.get(loadingKey);
          if (pending) {
            pending.push({
              sprite: sprite,
              canApply: canApply
            });
            return;
          }
          this._spriteFrameLoading.set(loadingKey, [{
            sprite: sprite,
            canApply: canApply
          }]);
          this.load(bundleName, resPath, SpriteFrame, function (err, spriteFrame) {
            var waiters = _this5._spriteFrameLoading.get(loadingKey);
            if (!waiters) {
              // 加载期间已 releaseSpriteFrameCache，丢弃结果
              return;
            }
            _this5._spriteFrameLoading["delete"](loadingKey);
            if (err) {
              error(err.message);
              return;
            }
            if (!spriteFrame) return;
            _this5._cacheSpriteFrame(bundleName, path, name, spriteFrame);
            for (var i = 0; i < waiters.length; i++) {
              var waiter = waiters[i];
              _this5._applySpriteFrame(waiter.sprite, spriteFrame, waiter.canApply);
            }
          });
        }

        /** 打印缓存中所有资源信息 */;
        _proto.dump = function dump() {
          assetManager.assets.forEach(function (value, key) {
            console.log(assetManager.assets.get(key));
          });
          console.log("\u5F53\u524D\u8D44\u6E90\u603B\u6570:" + assetManager.assets.count);
        };
        return ResLoader;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ResolutionAutoFit.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, screen, sys, view, macro, ResolutionPolicy, size, Component;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      screen = module.screen;
      sys = module.sys;
      view = module.view;
      macro = module.macro;
      ResolutionPolicy = module.ResolutionPolicy;
      size = module.size;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "e6acf8EIXdB74a82AdGTljO", "ResolutionAutoFit", undefined);
      var ccclass = _decorator.ccclass;

      /** 竖屏专用：固定 FIXED_WIDTH（与设计分辨率 1080×1920 一致），不在 FIXED_HEIGHT/FIXED_WIDTH 间切换，避免全屏/resize 时画面跳变 */
      var ResolutionAutoFit = exports('ResolutionAutoFit', (_dec = ccclass('ResolutionAutoFit'), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(ResolutionAutoFit, _Component);
        function ResolutionAutoFit() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _this._oldSize = size();
          return _this;
        }
        var _proto = ResolutionAutoFit.prototype;
        _proto.onLoad = function onLoad() {
          var _this2 = this;
          this.adjustResolutionPolicy(true);
          screen.on('window-resize', function () {
            _this2.adjustResolutionPolicy(false);
          });
        }

        /**
         * 竖屏适配策略：
         * - 手机：强制竖屏 + FIXED_WIDTH（避免弹窗被裁切/跳变）
         * - 平板：不在这里强制策略（由 IpadFitBlackBar 等组件接管）
         */;
        _proto.adjustResolutionPolicy = function adjustResolutionPolicy(force) {
          var winSize = screen.windowSize;
          if (!force && this._oldSize.equals(winSize)) return;
          this._oldSize.set(winSize);

          // 简易平板判断：更“横向”的大屏（与 IpadFitBlackBar 判断保持一致）
          var isTablet = winSize.height / winSize.width < 16 / 9;
          if (isTablet) return;
          if (sys.isMobile || sys.isBrowser) {
            view.setOrientation(macro.ORIENTATION_PORTRAIT);
          }
          view.setResolutionPolicy(ResolutionPolicy.FIXED_WIDTH);
          view.resizeWithBrowserSize(true);
        };
        return ResolutionAutoFit;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Root.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './NetMgr.ts', './UIMgr.ts', './BuildTimeConstants.ts', './Config.ts', './GameConfig.ts', './Language.ts', './AudioManager.ts', './TimerManager.ts', './EventMessage.ts', './Logger.ts', './RandomManager.ts', './ResLoader.ts', './MessageManager.ts', './GameQueryConfig.ts', './StorageManager.ts', './EffectSingleCase.ts', './HttpRequest.ts', './LoginModel.ts', './PingModel.ts', './BagModel.ts', './Platform.ts'], function (exports) {
  var _inheritsLoose, cclegacy, _decorator, JsonAsset, Node, director, game, Game, Component, oops, NetMgr, UIMgr, BuildTimeConstants, Config, GameConfig, LanguageManager, AudioManager, TimerManager, EventMessage, Logger, LogType, RandomManager, ResLoader, message, GameQueryConfig, StorageManager, EffectSingleCase, HttpRequest, LoginModel, PingModel, BagModel, Platform;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      JsonAsset = module.JsonAsset;
      Node = module.Node;
      director = module.director;
      game = module.game;
      Game = module.Game;
      Component = module.Component;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      NetMgr = module.NetMgr;
    }, function (module) {
      UIMgr = module.UIMgr;
    }, function (module) {
      BuildTimeConstants = module.BuildTimeConstants;
    }, function (module) {
      Config = module.Config;
    }, function (module) {
      GameConfig = module.GameConfig;
    }, function (module) {
      LanguageManager = module.LanguageManager;
    }, function (module) {
      AudioManager = module.AudioManager;
    }, function (module) {
      TimerManager = module.TimerManager;
    }, function (module) {
      EventMessage = module.EventMessage;
    }, function (module) {
      Logger = module.Logger;
      LogType = module.LogType;
    }, function (module) {
      RandomManager = module.RandomManager;
    }, function (module) {
      ResLoader = module.ResLoader;
    }, function (module) {
      message = module.message;
    }, function (module) {
      GameQueryConfig = module.GameQueryConfig;
    }, function (module) {
      StorageManager = module.StorageManager;
    }, function (module) {
      EffectSingleCase = module.EffectSingleCase;
    }, function (module) {
      HttpRequest = module.HttpRequest;
    }, function (module) {
      LoginModel = module.LoginModel;
    }, function (module) {
      PingModel = module.PingModel;
    }, function (module) {
      BagModel = module.BagModel;
    }, function (module) {
      Platform = module.Platform;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "a7176VQG4FITJKVm/J84spx", "Root", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var isInited = false;
      var Root = exports('Root', (_dec = ccclass("Root"), _dec(_class = /*#__PURE__*/function (_Component) {
        _inheritsLoose(Root, _Component);
        function Root() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          /** 持久根节点 */
          _this.persistRootNode = null;
          return _this;
        }
        var _proto = Root.prototype;
        _proto.onLoad = function onLoad() {
          if (!isInited) {
            isInited = true;
            // 禁止 Root 组件自动激活，避免在非 AppEntry 场景被误用
            this.enabled = false;
            // 先初始化基础模块，再加载配置
            this.initBasicModules();
            this.loadGameConfig();
          } else {
            this.onInit();
          }
        }

        /**
         * 初始化基础模块（在加载配置之前需要的基础模块）
         */;
        _proto.initBasicModules = function initBasicModules() {
          // 初始化资源管理器（需要最先初始化）
          oops.res = new ResLoader();

          // 初始化配置对象
          oops.config = new Config();

          // 初始化日志系统
          oops.log = Logger.instance;

          // 初始化消息系统
          oops.message = message;

          // 初始化随机工具
          oops.random = RandomManager.instance;

          // 初始化日期工具
          oops.date = new Date();
        }

        /** 加载游戏配置 */;
        _proto.loadGameConfig = function loadGameConfig() {
          var _this2 = this;
          var config_name = "config";
          oops.res.load(config_name, JsonAsset, function () {
            // 初始化环境常量配置
            oops.config.btc = new BuildTimeConstants();
            // 初始化游戏配置数据
            oops.config.game = new GameConfig(oops.res.get(config_name));
            // 初始化三方参数配置
            oops.config.query = new GameQueryConfig();

            // 设置日志标签
            {
              oops.log.setTags(LogType.Net | LogType.Model | LogType.Business | LogType.View | LogType.Config | LogType.Trace);
            }

            // 在配置准备好后再继续初始化其他模块
            _this2.initAfterConfigLoaded();

            // 在所有初始化完成后再启用，确保派生类逻辑在框架就绪后运行
            _this2.enabled = true;

            // 释放 config.json 资源
            oops.res.release(config_name);

            // 首次启动时需要显式触发一次派生类初始化钩子
            //（否则只会在 isInited=true 的后续 Root 实例上触发）
            _this2.onInit();
          });
        }

        /** config.json 加载完成后，初始化 oops 框架模块 */;
        _proto.initAfterConfigLoaded = function initAfterConfigLoaded() {
          this.initOtherModules();
          this.initQueryConfig();
          this.initLifecycle();
        }

        /**
         * 初始化其他 oops 模块
         */;
        _proto.initOtherModules = function initOtherModules() {
          this.initConfig();
          this.initCoreSystems();
          this.initBusinessModules();
          this.initBusinessModels();
          this.initUI();
        }

        /**
         * 初始化配置模块
         */;
        _proto.initConfig = function initConfig() {
          // 这里可以设置一些配置相关的默认值，但需要确保 oops.config.game 已初始化
          // 注意：当远程 bundle 未启用时，不能把默认 bundle 切到一个不存在的包名（会导致预览端 404 /assets/<bundle>/index.js 等）
          if (oops.config.game) {
            var enableRemoteBundle = !!oops.config.game.bundleEnable;
            oops.res.defaultBundleName = enableRemoteBundle ? oops.config.game.bundleName : "GameFrame";
          }
        }

        /**
         * 初始化核心系统模块
         */;
        _proto.initCoreSystems = function initCoreSystems() {
          // 创建持久根节点
          this.persistRootNode = new Node("PersistRootNode");
          director.addPersistRootNode(this.persistRootNode);

          // 初始化核心系统模块
          oops.storage = new StorageManager();
          oops.storage.init(oops.config.game.localDataKey, oops.config.game.localDataIv);

          // 初始化特效对象池管理器
          oops.pool = EffectSingleCase.instance;

          // 加载音频资源
          oops.audio = this.persistRootNode.addComponent(AudioManager);
          oops.audio.load();

          // 创建时间模块
          oops.timer = this.persistRootNode.addComponent(TimerManager);

          // 加载语言资源
          oops.language = new LanguageManager();
        }

        /**
         * 初始化业务模块
         */;
        _proto.initBusinessModules = function initBusinessModules() {
          // 网络模块
          oops.net = NetMgr.inst;

          // HTTP 模块
          oops.http = new HttpRequest();
          oops.http.server = oops.config.game.httpServer; // Http 服务器地址
          oops.http.timeout = oops.config.game.httpTimeout;
        }

        /**
         * 初始化业务模型
         */;
        _proto.initBusinessModels = function initBusinessModels() {
          // 设置业务模型引用
          oops.login = LoginModel.inst;
          oops.ping = PingModel.inst;
          oops.bag = BagModel.inst;
        }

        /**
         * 初始化 UI 模块
         */;
        _proto.initUI = function initUI() {
          // 游戏界面管理
          oops.ui = UIMgr.inst;
        }

        /**
         * 初始化查询配置
         */;
        _proto.initQueryConfig = function initQueryConfig() {
          var _Platform$getInstance, _Platform$getInstance2, _Platform$getInstance3, _Platform$getInstance4;
          // 从网页里面透传过来的account_id
          oops.login.account_id = (_Platform$getInstance = Platform.getInstance().getwebInAppConfig()) == null ? void 0 : _Platform$getInstance.user_id;
          oops.log.logBusiness("account_id", String(oops.login.account_id));

          //从网页里面透传过来的token
          oops.login.token = (_Platform$getInstance2 = Platform.getInstance().getwebInAppConfig()) == null ? void 0 : _Platform$getInstance2.token;
          oops.log.logBusiness("token", oops.login.token);

          //从网页里面透传过来的机器码
          oops.login.machine_code = (_Platform$getInstance3 = Platform.getInstance().getwebInAppConfig()) == null ? void 0 : _Platform$getInstance3.machinecode;
          oops.log.logBusiness("machine_code", oops.login.machine_code);

          //从网页里面透传过来的客户端类型
          var clientType = (_Platform$getInstance4 = Platform.getInstance().getwebInAppConfig()) == null ? void 0 : _Platform$getInstance4.client_type;
          oops.log.logBusiness("client_type", String(clientType));
          if (clientType != null && clientType > 0) {
            oops.config.game.channel = Number(clientType);
          }
        }

        /**
         * 初始化游戏生命周期管理
         */;
        _proto.initLifecycle = function initLifecycle() {
          game.frameRate = oops.config.game.frameRate;
          game.on(Game.EVENT_SHOW, function () {
            oops.log.logView("【系统】游戏前台显示");
            NetMgr.inst.onEventShow();
            oops.timer.load();
            oops.audio.resumeAll();
            //director.resume();
            // game.resume();
            oops.message.dispatchEvent(EventMessage.GAME_ENTER);
          });
          game.on(Game.EVENT_HIDE, function () {
            oops.log.logView("【系统】游戏后台显示");
            NetMgr.inst.onEventHide();
            oops.timer.save();
            oops.audio.pauseAll();
            //director.pause();
            // game.pause();
            oops.message.dispatchEvent(EventMessage.GAME_EXIT);
          });
        }

        /**
         * 派生类可以重写此方法，在 config.json 加载完成后执行初始化逻辑
         */;
        _proto.onInit = function onInit() {
          // 默认实现：空方法，派生类可以重写此方法，在 config.json 加载完成后执行初始化
        };
        return Root;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/RotateUtil.ts", ['cc', './Vec3Util.ts'], function (exports) {
  var cclegacy, Quat, Vec3, toRadian, Vec3Util;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      Quat = module.Quat;
      Vec3 = module.Vec3;
      toRadian = module.toRadian;
    }, function (module) {
      Vec3Util = module.Vec3Util;
    }],
    execute: function () {
      cclegacy._RF.push({}, "103324kr75Hi5d7RZCcRt3P", "RotateUtil", undefined);

      /** 旋转工具 */
      var RotateUtil = exports('RotateUtil', /*#__PURE__*/function () {
        function RotateUtil() {}
        /**
         * 自由旋转
         * @param target     旋转目标
         * @param axis       围绕旋转的轴
         * @param rad        旋转弧度
         */
        RotateUtil.rotateAround = function rotateAround(target, axis, rad) {
          var quat = new Quat();
          Quat.rotateAround(quat, target.getRotation(), axis.normalize(), rad);
          target.setRotation(quat);
        }

        /**
         * 参考瞄准目标,使当前物体围绕瞄准目标旋转
         * 1、先通过弧度计算旋转四元数
         * 2、通过旋转中心点或当前目标点向量相减计算出移动方向
         * 3、计算起始向量旋转后的向量
         * 4、计算旋转后的坐标点
         * @param lookAt  瞄准目标
         * @param target        旋转目标
         * @param axis          围绕旋转的轴(例：Vec3.UP为Y轴)
         * @param rad           旋转弧度(例：delta.x * 1e-2)
         */;
        RotateUtil.rotateAroundTarget = function rotateAroundTarget(lookAt, target, axis, rad) {
          // 计算坐标
          var point_lookAt = lookAt.worldPosition; // 锚点坐标
          var point_target = target.worldPosition; // 目标坐标
          var quat = new Quat();
          var vec3 = new Vec3();

          // 算出坐标点的旋转四元数
          Quat.fromAxisAngle(quat, axis, rad);
          // 计算旋转点和现有点的向量
          Vec3.subtract(vec3, point_target, point_lookAt);
          // 计算将向量做旋转操作后的向量
          Vec3.transformQuat(vec3, vec3, quat);
          // 计算目标旋转后的点
          Vec3.add(vec3, point_lookAt, vec3);
          target.setWorldPosition(vec3);

          // 计算目标朝向瞄准点
          Quat.rotateAround(quat, target.worldRotation, axis, rad);
          Quat.normalize(quat, quat);
          target.setWorldRotation(quat);
        }

        /**
         * 获取心半径边上的位置
         * @param center    圆心
         * @param radius    半径
         * @param angle     角度
         */;
        RotateUtil.circularEdgePosition = function circularEdgePosition(center, radius, angle) {
          var edge = Vec3Util.z.multiplyScalar(radius); // 距离圆心Z抽的距离
          var dir = Vec3Util.sub(edge, center); // 初始圆心与目标位置的方向
          var vec3 = new Vec3();
          var quat = new Quat();

          // 算出坐标点的旋转四元数
          Quat.fromAxisAngle(quat, Vec3.UP, toRadian(angle));
          // 计算将向量做旋转操作后的向量
          Vec3.transformQuat(vec3, dir, quat);
          // 计算目标旋转后的点
          Vec3.add(vec3, center, vec3);
          return vec3;
        };
        return RotateUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ScreenshotManager.ts", ['cc', './Platform.ts', './CommonHelper.ts'], function (exports) {
  var cclegacy, _decorator, Vec2, Vec3, RenderTexture, view, director, Camera, instantiate, v3, Director, UITransform, native, sys, ImageAsset, Texture2D, SpriteFrame, Sprite, tween, Platform, CommonHelper;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Vec2 = module.Vec2;
      Vec3 = module.Vec3;
      RenderTexture = module.RenderTexture;
      view = module.view;
      director = module.director;
      Camera = module.Camera;
      instantiate = module.instantiate;
      v3 = module.v3;
      Director = module.Director;
      UITransform = module.UITransform;
      native = module.native;
      sys = module.sys;
      ImageAsset = module.ImageAsset;
      Texture2D = module.Texture2D;
      SpriteFrame = module.SpriteFrame;
      Sprite = module.Sprite;
      tween = module.tween;
    }, function (module) {
      Platform = module.Platform;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }],
    execute: function () {
      var _dec, _class, _class2;
      cclegacy._RF.push({}, "b5fa31sBRpCObJDVgYUCb8J", "ScreenshotManager", undefined);
      var ccclass = _decorator.ccclass;

      /**
       * 截图工具类（单例模式）- 用于捕获指定节点/全屏并保存到相册
       */
      var ScreenshotManager = exports('ScreenshotManager', (_dec = ccclass('ScreenshotManager'), _dec(_class = (_class2 = /*#__PURE__*/function () {
        /**
         * 获取单例实例
         */
        ScreenshotManager.getInstance = function getInstance() {
          if (!this._instance) {
            this._instance = new ScreenshotManager();
          }
          return this._instance;
        }

        // 私有构造函数
        ;

        function ScreenshotManager() {
          // 防止重复截图的锁
          this.isCapturing = false;
          // 保存按钮节点
          this.saveBtnNode = null;
          this.bIsReduce = false;
          this.shotFinishCallback = null;
          this.scaleStep = v3(1, 1, 1);
          //偏移量
          this.offsetX = null;
          this.offsetY = null;
        }

        /**
         * 捕获指定节点并保存到相册
         * @param targetPageNode 要截图的目标页面节点
         * @param successSpriteNode 截图成功的展示节点
         * @param saveBtnNode 保存按钮节点（动画目标）
         */
        var _proto = ScreenshotManager.prototype;
        _proto.captureCurrentPageToAlbum = function captureCurrentPageToAlbum(targetPageNode, successSpriteNode, saveBtnNode, offsetPos, bIsReduce,
        //是否压缩图片质量
        scaleStep, shotFinishCallback) {
          var _this = this;
          if (offsetPos === void 0) {
            offsetPos = Vec2.ZERO;
          }
          if (bIsReduce === void 0) {
            bIsReduce = false;
          }
          if (scaleStep === void 0) {
            scaleStep = new Vec3(1, 1, 1);
          }
          CommonHelper.hideToast();
          if (this.isCapturing) {
            CommonHelper.toast("You are saving images!");
            return;
          }
          this.isCapturing = true;
          this.saveBtnNode = saveBtnNode;
          this.offsetX = offsetPos.x;
          this.offsetY = offsetPos.y;
          this.bIsReduce = bIsReduce;
          this.shotFinishCallback = shotFinishCallback;
          this.scaleStep = scaleStep;
          // 1. 创建渲染纹理
          var rt = new RenderTexture();
          rt.reset({
            width: view.getVisibleSize().width,
            height: view.getVisibleSize().height
          });

          // 2. 获取场景相机并创建临时相机
          var sceneCamera = director.getScene().getComponentInChildren(Camera);
          if (!sceneCamera) {
            this.isCapturing = false;
            console.error('ScreenshotManager: 场景中未找到相机组件');
            return;
          }
          var camNode = instantiate(sceneCamera.node);
          var cam = camNode.getComponent(Camera);
          camNode.setParent(sceneCamera.node.parent);
          camNode.scale = v3(1, -1, 1); // 垂直翻转纠正
          cam.targetTexture = rt;
          director.once(Director.EVENT_AFTER_DRAW, function () {
            if (camNode.isValid && rt.isValid) {
              _this.capturePageContent(rt, targetPageNode, successSpriteNode);
            }
            if (camNode.isValid) {
              camNode.destroy();
            }
          });
        }

        /**
         * 捕获页面节点内容并处理保存逻辑
         */;
        _proto.capturePageContent = function capturePageContent(rt, targetPageNode, successSpriteNode) {
          var _this2 = this;
          if (!targetPageNode.isValid) {
            this.isCapturing = false;
            return;
          }

          // 获取目标节点的尺寸

          var uiTransform = targetPageNode.getComponent(UITransform);

          //原生webview截图的时候,宽高必须是整数，否则会有问题
          var width = Math.round(uiTransform.width * this.scaleStep.x);
          var height = Math.round(uiTransform.height * this.scaleStep.y);
          console.log("截图的尺寸", width, height);

          // 计算截图区域
          var x = view.getVisibleSize().width / 2 - width / 2 - this.offsetX;
          var y = view.getVisibleSize().height / 2 - height / 2 - this.offsetY;

          // 读取像素数据
          var buffer = rt.readPixels(x, y, width, height);
          if (!buffer || buffer.length === 0) {
            console.error('ScreenshotManager: 像素缓冲区为空，截图失败');
            CommonHelper.toast("Screenshot failed!");
            this.isCapturing = false;
            return;
          }

          // 水平翻转纠正
          this.flipBufferHorizontally(buffer, width, height);
          var base64Str = this.bufferToBase64(buffer, width, height);

          // 平台保存图片到文件 + 相册
          Platform.getInstance().setSaveScreenshot({
            pictureName: "screenShot.png",
            base64Str: base64Str
          }, function () {
            _this2.saveImageBufferToH5Album(buffer, width, height);
          }, function () {
            var savePath = native.fileUtils.getWritablePath() + "screenShot.png";
            _this2.saveImageBufferToFile(buffer, width, height, savePath);
          });

          // 显示截图成功动画
          this.showCaptureSuccessAnim(buffer, width, height, successSpriteNode);
        }

        /**
         * 水平翻转像素缓冲区（纠正截图左右颠倒问题）
         * 完全复用原 ShareView 的翻转逻辑
         */;
        _proto.flipBufferHorizontally = function flipBufferHorizontally(buffer, width, height) {
          var pixelBytes = 4; // RGBA 每个像素4字节
          var rowBytes = width * pixelBytes;
          for (var row = 0; row < height; row++) {
            var rowStart = row * rowBytes;
            for (var col = 0; col < width / 2; col++) {
              var left = rowStart + col * pixelBytes;
              var right = rowStart + (width - 1 - col) * pixelBytes;

              // 交换RGBA四个通道
              for (var i = 0; i < pixelBytes; i++) {
                var temp = buffer[left + i];
                buffer[left + i] = buffer[right + i];
                buffer[right + i] = temp;
              }
            }
          }
        }

        /**
         * 将像素缓冲区保存为图片文件
         */;
        _proto.saveImageBufferToFile = function saveImageBufferToFile(buffer, width, height, savePath) {
          var _this3 = this;
          if (sys.isNative && native.saveImageData) {
            // @ts-ignore 兼容原生平台API
            native.saveImageData(buffer, width, height, savePath).then(function () {
              // 保存到系统相册
              Platform.getInstance().saveImageToPhoto(savePath);
            })["catch"](function (err) {
              console.error('ScreenshotManager: 保存图片失败', err);
              CommonHelper.toast("Save image failed!");
              _this3.isCapturing = false;
            });
          }
        }

        /**
         * 显示截图成功的动画效果
         */;
        _proto.showCaptureSuccessAnim = function showCaptureSuccessAnim(buffer, width, height, successSpriteNode) {
          var _this4 = this;
          if (!successSpriteNode.isValid) {
            this.isCapturing = false;
            return;
          }

          // 创建图片资源
          var imgAsset = new ImageAsset();
          imgAsset.reset({
            _data: buffer,
            width: width,
            height: height,
            format: Texture2D.PixelFormat.RGBA8888,
            _compressed: false
          });
          var texture = new Texture2D();
          texture.image = imgAsset;
          var spriteFrame = new SpriteFrame();
          spriteFrame.texture = texture;
          spriteFrame.packable = false;

          // 设置成功节点显示
          var successSprite = successSpriteNode.getComponent(Sprite);
          successSprite.spriteFrame = spriteFrame;
          successSpriteNode.active = true;
          successSpriteNode.scale = v3(1, 1, 1);
          successSpriteNode.position = v3(0, 0, 0);

          // 计算动画目标位置
          var targetPos = this.saveBtnNode.getComponent(UITransform).convertToWorldSpaceAR(v3(0, 0, 0));
          var targetPosInLocal = successSpriteNode.getComponent(UITransform).convertToNodeSpaceAR(targetPos);
          this.shotFinishCallback && this.shotFinishCallback();
          // 执行动画
          tween(successSpriteNode).stop().to(0.3, {
            scale: v3(0.8, 0.8, 0.8)
          }).delay(0.5).to(0.5, {
            scale: v3(0, 0, 0),
            position: targetPosInLocal
          }).call(function () {
            // 重置节点状态
            if (successSpriteNode.isValid) {
              successSpriteNode.active = false;
              successSpriteNode.position = v3(0, 0, 0);
              successSpriteNode.scale = v3(1, 1, 1);
            }
            _this4.isCapturing = false;
            CommonHelper.toast("Save image successfully!");
          }).start();
        }

        /**
         * @param {Uint8Array} buffer 截图像素数据
         * @param {number} width 宽
         * @param {number} height 高
         * @returns {string} base64图片
        */;
        _proto.bufferToBase64 = function bufferToBase64(buffer, width, height) {
          try {
            var canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            var ctx = canvas.getContext('2d');
            if (!ctx) return '';
            var imageData = ctx.createImageData(width, height);
            imageData.data.set(buffer);
            ctx.putImageData(imageData, 0, 0);
            if (this.bIsReduce) return canvas.toDataURL('image/jpeg', 0.8);else return canvas.toDataURL('image/png');
          } catch (e) {
            console.error('转换失败', e);
            return '';
          }
        }
        /**
         * 手动重置截图状态
         */;
        _proto.resetCaptureState = function resetCaptureState() {
          this.isCapturing = false;
          this.saveBtnNode = null;
        }

        /**
         * H5平台 - 将像素缓冲区保存到相册（通过下载方式）
         */;
        _proto.saveImageBufferToH5Album = function saveImageBufferToH5Album(buffer, width, height) {
          try {
            // 1. 创建canvas并写入像素数据
            var canvas = document.createElement('canvas');
            var ctx = canvas.getContext('2d');
            if (!ctx) {
              throw new Error('获取Canvas 2D上下文失败');
            }
            canvas.width = width;
            canvas.height = height;

            // 创建ImageData并填充像素
            var imageData = ctx.createImageData(width, height);
            imageData.data.set(buffer);
            ctx.putImageData(imageData, 0, 0);

            // 2. 创建下载链接
            var link = document.createElement('a');
            // 将canvas转为base64格式（PNG）
            link.href = canvas.toDataURL('image/png');
            // 设置下载文件名
            link.download = "screenshot_" + Date.now() + ".png";
            // 隐藏链接元素
            link.style.display = 'none';

            // 先添加到DOM，再触发点击
            document.body.appendChild(link);

            // 3. 触发下载（移动端会弹出保存/分享选项）
            // 兼容异步触发（部分浏览器要求用户交互上下文）
            setTimeout(function () {
              link.click();
              if (link.parentNode === document.body) {
                document.body.removeChild(link);
              }
              // 释放URL资源
              URL.revokeObjectURL(link.href);
            }, 0);

            // 4. 提示用户（移动端需手动选择保存到相册）
            if (/(iPhone|iPad|iPod|Android)/i.test(navigator.userAgent)) {
              CommonHelper.toast("Please save to album manually!");
            } else {
              CommonHelper.toast("Save image successfully!");
            }
          } catch (err) {
            console.error('ScreenshotManager: H5保存图片失败', err);
            CommonHelper.toast("Save image failed!");
          } finally {}
        };
        return ScreenshotManager;
      }(), _class2._instance = null, _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ScrollViewItem.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _inheritsLoose, cclegacy, Node, _decorator, Component;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Node = module.Node;
      _decorator = module._decorator;
      Component = module.Component;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "c317fZ++HNJw7u8W4SI9Mi8", "ScrollViewItem", undefined);
      var _cc$_decorator = _decorator,
        ccclass = _cc$_decorator.ccclass,
        property = _cc$_decorator.property;
      var ScrollViewItem = exports('ScrollViewItem', (_dec = ccclass('ScrollViewItem'), _dec(_class = /*#__PURE__*/function (_cc$Component) {
        _inheritsLoose(ScrollViewItem, _cc$Component);
        function ScrollViewItem() {
          return _cc$Component.apply(this, arguments) || this;
        }
        var _proto = ScrollViewItem.prototype;
        /**索引 */
        //private index: number = 0;
        /**自己的索引 */
        //private selfIndex: number = 0;
        /**点击回调 */
        //private clickCallback: VirtualScrollViewClickCallback = null;
        /**
         * @description: 当附加到一个激活的节点上或者其节点第一次激活时候调用
         * @return {*}
         */
        _proto.onLoad = function onLoad() {
          this.node.on(Node.EventType.TOUCH_END, this.onHander, this);
        }

        /**
         * @description: 点击事件
         * @param {cc} event
         * @return {*}
         */;
        _proto.onHander = function onHander(event) {
          //const name: string = event.target.name;
        }

        // /**
        //  * @description: 生命周期方法
        //  * @param {number} index
        //  * @param {*} data
        //  * @param {VirtualScrollViewClickCallback} clickCallback
        //  * @return {*}
        //  */
        // public virtualScrollViewData(index: number, data: {}, clickCallback: VirtualScrollViewClickCallback) {
        //     this.index = index;
        //     this.clickCallback = clickCallback;
        //     this.node.getChildByName('itemLabel').getComponent(cc.Label).string = String(this.index);
        // }
        ;

        _proto.onUpdateData = function onUpdateData(index, data) {
          //this.index = index;
          //this.data = data;
        };
        return ScrollViewItem;
      }(Component)) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SeedConfig.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "08dea1eC2pI+pLbcFkxN89y", "SeedConfig", undefined);
      var Seed = function Seed() {
        // 道具id
        this.id = void 0;
        // 道具类型 1:普通种子 2:膨胀种子
        this.prop_type = void 0;
        // 需要的地等级
        this.need_land = void 0;
        // 价格
        this.price = void 0;
        // 产出果实数量
        this.fruit_count = void 0;
        // 果实价值
        this.fruit_value = void 0;
        // 最大被偷偷次数
        this.max_loss_count = void 0;
        // 单次损失果实数量
        this.single_loss_fruit = void 0;
        // 逮捕百分比
        this.arrested = void 0;
        // 罚款
        this.fine = void 0;
        // 小偷携带分数
        this.thief_score = void 0;
        // 成熟周期（秒）
        this.maturation_cycle = void 0;
        // 所需等级
        this.need_level = void 0;
        // 经验值
        this.exp = void 0;
        // 是否可购买
        this.can_buy = void 0;
        // 是否启用
        this.enabled = void 0;
      };
      var SeedConfig = exports('SeedConfig', function SeedConfig(config) {
        var _this = this;
        this.config = [];
        config.forEach(function (item) {
          var value = new Seed();
          value.id = item.seed_id;
          value.prop_type = item.prop_type;
          value.need_land = item.need_land;
          value.price = item.price;
          value.fruit_count = item.fruit_count;
          value.fruit_value = item.fruit_value;
          value.max_loss_count = item.max_steal_count;
          value.single_loss_fruit = item.single_loss_fruit;
          value.arrested = item.arrested;
          value.fine = item.fine;
          value.thief_score = item.steal_value;
          value.maturation_cycle = item.mature_cycle;
          value.need_level = item.need_level;
          value.exp = item.exp;
          value.can_buy = item.can_buy;
          value.enabled = item.enabled;
          _this.config.push(value);
        });
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ServerAddressModel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './CommonHelper.ts', './Oops.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, _createClass, cclegacy, sys, CommonHelper, oops;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      sys = module.sys;
    }, function (module) {
      CommonHelper = module.CommonHelper;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      cclegacy._RF.push({}, "e278aaevlBC26pPcV0DOG1V", "ServerAddressModel", undefined);

      // ── 类型定义 ──────────────────────────────────────────────

      /** HTTP 接口返回的地址配置 */
      /** 重试间隔（毫秒）：共 MAX_ATTEMPTS 次（1 次初始 + 3 次重试） */
      var RETRY_DELAYS_MS = [2000, 3000, 5000];
      var MAX_ATTEMPTS = RETRY_DELAYS_MS.length + 1;
      var ServerAddressModel = exports('ServerAddressModel', /*#__PURE__*/function () {
        function ServerAddressModel() {
          // ── 地址池状态 ────────────────────────────────────────
          /** 打乱后的 WS 地址池（已 normalize） */
          this._addressPool = [];
          /** 当前正在使用的地址在池中的下标 */
          this._poolIndex = 0;
        }
        var _proto = ServerAddressModel.prototype;
        /** 地址池大小（连接成功后 LoginModel 会 clearAddressPool） */
        _proto.getAddressPoolSize = function getAddressPoolSize() {
          return this._addressPool.length;
        };
        _proto.clearAddressPool = function clearAddressPool() {
          this._addressPool = [];
          this._poolIndex = 0;
        }

        /**
         * 当前地址连接失败时，切换到池中下一个；无更多则返回 null。
         * 由 LoginModel.handleConnectFailure 在登录阶段地址重试用尽后调用。
         */;
        _proto.tryNextAddress = function tryNextAddress() {
          if (this._poolIndex + 1 >= this._addressPool.length) {
            return null;
          }
          this._poolIndex++;
          var wsUrl = this._addressPool[this._poolIndex];
          oops.config.game.setGameAddress(wsUrl);
          oops.log.logNet("ServerAddressModel failover " + (this._poolIndex + 1) + "/" + this._addressPool.length + " url=" + wsUrl);
          return wsUrl;
        }

        // ── 拉取并应用地址 ─────────────────────────────────────

        /**
         * 请求服务器地址配置并写入 GameConfig。
         * @param showWaiting 是否显示等待遮罩
         * @param onComplete  完成回调，参数为是否成功应用远程地址（失败时已降级为 config 默认）
         */;
        _proto.fetchAndApply = function fetchAndApply(showWaiting, onComplete) {
          if (showWaiting === void 0) {
            showWaiting = true;
          }
          this.logPageOrigin("ServerAddressModel fetchAndApply");
          if (showWaiting) {
            CommonHelper.showWaiting();
          }
          var channelId = this.getChannelIdParam();
          this.doAttempt(channelId, 0, showWaiting, onComplete);
        }

        /** 带退避重试的拉取流程 */;
        _proto.doAttempt = function doAttempt(channelId, attempt, showWaiting, onComplete) {
          var _this = this;
          if (attempt > 0) {
            oops.log.logNet("ServerAddressModel retry " + attempt + "/" + (MAX_ATTEMPTS - 1));
          }
          this.requestOnce(channelId, function (result) {
            if ("error" in result) {
              var nextAttempt = attempt + 1;
              if (nextAttempt >= MAX_ATTEMPTS) {
                oops.log.logNet("ServerAddressModel failed after retries: " + result.error);
                _this.applyConfigFallback();
                _this.finish(showWaiting, false, onComplete);
                return;
              }
              setTimeout(function () {
                _this.doAttempt(channelId, nextAttempt, showWaiting, onComplete);
              }, RETRY_DELAYS_MS[attempt]);
              return;
            }
            oops.log.logNet("ServerAddressModel applied address: " + oops.config.game.getGameAddress());
            _this.finish(showWaiting, true, onComplete);
          });
        };
        _proto.finish = function finish(showWaiting, success, onComplete) {
          if (showWaiting) {
            CommonHelper.hideWaiting();
          }
          onComplete == null || onComplete(success);
        }

        // ── HTTP 请求 ─────────────────────────────────────────
        ;

        _proto.getChannelIdParam = function getChannelIdParam() {
          var channel = oops.config.game.channel;
          if (!channel) {
            return null;
          }
          return channel;
        }

        /**
         * HTTP 拉取 WS 地址列表的接口 URL。
         * 优先级：构建包 window.__appConfig.httpUrl（build-templates/web-mobile/appConfig.js）
         * > config.json 的 httpServer / httpServerTest（由 serverTest 决定，编辑器预览走此路径）。
         */;
        _proto.getHttpServerUrl = function getHttpServerUrl() {
          var appConfig = globalThis.__appConfig;
          oops.log.logNet("globalThis.__appConfig1=", appConfig == null ? void 0 : appConfig.httpUrl);
          if (appConfig != null && appConfig.httpUrl) {
            return appConfig.httpUrl;
          }
          return oops.config.game.isTestServer ? oops.config.game.httpServerTest : oops.config.game.httpServer;
        }

        /**
         * HTTP 拉取失败时的 WS 兜底地址。
         * 优先级同 getHttpServerUrl：__appConfig.websocketServer > config.json 内置地址。
         */;
        _proto.getWebsocketFallbackUrl = function getWebsocketFallbackUrl() {
          var appConfig = globalThis.__appConfig;
          oops.log.logNet("globalThis.__appConfig2=", appConfig == null ? void 0 : appConfig.websocketServer);
          if (appConfig != null && appConfig.websocketServer) {
            return appConfig.websocketServer;
          }
          return oops.config.game.isTestServer ? oops.config.game.websocketServerTest : oops.config.game.websocketServer;
        }

        /** 单次 HTTP 拉取地址配置 */;
        _proto.requestOnce = function requestOnce(channelId, onResult) {
          var _this2 = this;
          var url = this.getHttpServerUrl();
          var params = channelId != null ? {
            channelId: channelId
          } : null;
          var requestUrl = this.buildRequestUrl(url, params);
          oops.log.logNet("ServerAddressModel httpGet url=" + requestUrl);
          oops.http.get(url, function (ret) {
            if (!ret.isSucc) {
              var _ret$err;
              if (sys.isBrowser && typeof window !== "undefined" && window.location) {
                oops.log.logNet("ServerAddressModel httpGet failed err=" + ret.err + " origin=" + window.location.origin + " url=" + requestUrl);
              } else {
                oops.log.logNet("ServerAddressModel httpGet failed err=" + ret.err + " url=" + requestUrl);
              }
              onResult({
                error: String((_ret$err = ret.err) != null ? _ret$err : "http_error")
              });
              return;
            }
            var body = ret.res;
            if (body == null || body.code !== 0) {
              var _body$msg;
              onResult({
                error: (_body$msg = body == null ? void 0 : body.msg) != null ? _body$msg : "api_code_error"
              });
              return;
            }
            if (!_this2.applyAddressPool(body.data)) {
              onResult({
                error: "no_address"
              });
              return;
            }
            onResult({
              host: oops.config.game.getGameAddress()
            });
          }, params);
        }

        // ── 地址池构建 ─────────────────────────────────────────

        /** 构建打乱后的地址池，并将第一个写入 GameConfig 作为当前连接地址 */;
        _proto.applyAddressPool = function applyAddressPool(data) {
          var pool = this.buildAddressPool(data);
          if (pool.length === 0) {
            return false;
          }
          this._addressPool = pool;
          this._poolIndex = 0;
          oops.config.game.setGameAddress(pool[0]);
          if (pool.length > 1) {
            oops.log.logNet("ServerAddressModel address pool(" + pool.length + "): " + pool.join(" | "));
          } else {
            oops.log.logNet("ServerAddressModel address pool(1): " + pool[0]);
          }
          return true;
        }

        /**
         * 从接口 data 生成地址池：status 非 1 或 addresses 为空则返回 []；
         * 多条地址时 Fisher-Yates 打乱顺序。
         */;
        _proto.buildAddressPool = function buildAddressPool(data) {
          var list = data == null ? void 0 : data.addresses;
          if (list == null || list.length === 0) {
            return [];
          }
          if ((data == null ? void 0 : data.status) != null && data.status !== 1) {
            return [];
          }
          var raw = list.length > 1 ? this.shuffleArray([].concat(list)) : [].concat(list);
          var pool = [];
          for (var _iterator = _createForOfIteratorHelperLoose(raw), _step; !(_step = _iterator()).done;) {
            var addr = _step.value;
            if (addr != null && addr !== "") {
              pool.push(this.normalizeWsUrl(addr.trim()));
            }
          }
          return pool;
        }

        /** 拉取失败时清空地址池，回退到 config 内置默认 WS 地址 */;
        _proto.applyConfigFallback = function applyConfigFallback() {
          this.clearAddressPool();
          oops.config.game.setGameAddress(this.getWebsocketFallbackUrl());
          oops.log.logNet("ServerAddressModel fallback address: " + oops.config.game.getGameAddress());
        }

        // ── 工具方法 ───────────────────────────────────────────

        /** Fisher-Yates 打乱（作用于传入数组副本，不修改接口原始列表） */;
        _proto.shuffleArray = function shuffleArray(arr) {
          for (var i = arr.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
          }
          return arr;
        }

        /** 接口可能返回主机名或完整 ws 地址，统一为可连接的 URL */;
        _proto.normalizeWsUrl = function normalizeWsUrl(address) {
          var s = address.trim();
          if (s.startsWith("ws://") || s.startsWith("wss://")) {
            return s;
          }
          return "wss://" + s + "/ws";
        };
        _proto.buildRequestUrl = function buildRequestUrl(baseUrl, params) {
          if (params == null) {
            return baseUrl;
          }
          var query = Object.keys(params).map(function (key) {
            return encodeURIComponent(key) + "=" + encodeURIComponent(String(params[key]));
          }).join("&");
          var sep = baseUrl.indexOf("?") > -1 ? "&" : "?";
          return "" + baseUrl + sep + query;
        }

        /** 浏览器环境打印页面 origin，便于排查跨域/混合内容等问题 */;
        _proto.logPageOrigin = function logPageOrigin(tag) {
          if (!sys.isBrowser || typeof window === "undefined" || window.location == null) {
            return;
          }
          oops.log.logNet(tag + " page origin=" + window.location.origin + " href=" + window.location.href);
        };
        _createClass(ServerAddressModel, null, [{
          key: "inst",
          get: function get() {
            if (!this._inst) {
              this._inst = new ServerAddressModel();
            }
            return this._inst;
          }
        }]);
        return ServerAddressModel;
      }());
      ServerAddressModel._inst = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ShareModel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './EventMessage.ts'], function (exports) {
  var _createClass, _createForOfIteratorHelperLoose, cclegacy, oops, NetEvt;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      NetEvt = module.NetEvt;
    }],
    execute: function () {
      cclegacy._RF.push({}, "9facblCC69HMoRuv6c9dvLv", "ShareModel", undefined);

      // ── 任务列表合并 ──────────────────────────────────────────

      /** 任务 status 排序权重：1 可领取 > 0 进行中 > 2 已领取 */
      function taskStatusRank(status) {
        if (status === 1) return 0;
        if (status === 0) return 1;
        if (status === 2) return 2;
        return 3;
      }

      /** 按 status 与 sort_order 对农场一次性任务列表原地排序 */
      function sortFarmTaskOnceList(list) {
        list.sort(function (a, b) {
          var ra = taskStatusRank(a.status);
          var rb = taskStatusRank(b.status);
          if (ra !== rb) return ra - rb;
          return (a.sort_order || 0) - (b.sort_order || 0);
        });
      }

      /**
       * 合并配置表、服务端 task_data / task_info，生成农场任务面板用的 farmTaskOnceList。
       *
       * 流程：
       * 1. enabled=1 且在 task_data 中的任务进入列表
       * 2. task_data 提供 status、count、sort_order
       * 3. task_info 提供 total_value；reward 解析自 prop["[prop_id:qty]"] 格式
       * 4. reward_prop_kind 来自 farm_prop_config
       * 5. 按 status 与 sort_order 排序后写入 ShareModel.inst.farmTaskOnceList
       */
      function updateFarmTaskOnceList(data) {
        var taskDataMap = new Map();
        if (data != null && data.task_data) {
          for (var _iterator = _createForOfIteratorHelperLoose(data.task_data), _step; !(_step = _iterator()).done;) {
            var td = _step.value;
            if ((td == null ? void 0 : td.id) != null) {
              taskDataMap.set(td.id, td);
            }
          }
        }
        var taskInfoMap = new Map();
        if (data != null && data.task_info) {
          for (var _iterator2 = _createForOfIteratorHelperLoose(data.task_info), _step2; !(_step2 = _iterator2()).done;) {
            var ti = _step2.value;
            if ((ti == null ? void 0 : ti.id) != null) {
              taskInfoMap.set(ti.id, ti);
            }
          }
        }
        var propConfigMap = new Map();
        for (var _iterator3 = _createForOfIteratorHelperLoose(oops.config.getFarmPropConfig()), _step3; !(_step3 = _iterator3()).done;) {
          var item = _step3.value;
          propConfigMap.set(item.prop_id, item);
        }
        var enabledTaskList = [];
        for (var _iterator4 = _createForOfIteratorHelperLoose(oops.config.getFarmTaskOnceConfig()), _step4; !(_step4 = _iterator4()).done;) {
          var _item = _step4.value;
          if (_item.enabled == 1 && taskDataMap.has(_item.task_id)) {
            enabledTaskList.push(_item);
          }
        }
        var mergedList = enabledTaskList.map(function (cfg) {
          var td = taskDataMap.get(cfg.task_id);
          var ti = taskInfoMap.get(cfg.task_id);
          var status = (td == null ? void 0 : td.status) != null ? td.status : 0;
          var count = (td == null ? void 0 : td.count) != null ? td.count : "0";
          var sort_order = (td == null ? void 0 : td.sort_order) != null ? td.sort_order : 0;
          var total_value = (ti == null ? void 0 : ti.total_value) != null ? ti.total_value : "0";
          var rewardStr = (ti == null ? void 0 : ti.reward) != null ? String(ti.reward) : "";
          var bracket = rewardStr.match(/\[(\d+):(\d+)\]/);
          var reward_prop_id = cfg.reward_prop_id != null ? cfg.reward_prop_id : 0;
          var reward_prop_qty = cfg.reward_prop_qty != null ? Number(cfg.reward_prop_qty) : 0;
          if (bracket) {
            reward_prop_id = Number(bracket[1]) || 0;
            reward_prop_qty = Number(bracket[2]) || 0;
          }
          var propConfig = propConfigMap.get(reward_prop_id);
          var reward_prop_kind = (propConfig == null ? void 0 : propConfig.prop_kind) != null ? propConfig.prop_kind : 0;
          var configTargetValue = Number(cfg.target_value);
          return Object.assign({}, cfg, {
            status: status,
            count: count,
            sort_order: sort_order,
            config_target_value: configTargetValue,
            target_value: Number(total_value) || configTargetValue,
            reward_prop_id: reward_prop_id,
            reward_prop_qty: reward_prop_qty,
            reward_prop_kind: reward_prop_kind
          });
        });
        sortFarmTaskOnceList(mergedList);
        ShareModel.inst.farmTaskOnceList = mergedList;
        return mergedList;
      }

      // ── 协议回调 ──────────────────────────────────────────────

      var c2s = new Map([/** 领取推广任务奖励 */
      ["req_get_promotion_task_reward", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          for (var _iterator5 = _createForOfIteratorHelperLoose(ShareModel.inst.farmTaskOnceList || []), _step5; !(_step5 = _iterator5()).done;) {
            var task = _step5.value;
            if (task.task_id == data.task_id) {
              task.status = 2;
              break;
            }
          }
          if (ShareModel.inst.farmTaskOnceList) {
            sortFarmTaskOnceList(ShareModel.inst.farmTaskOnceList);
          }
          oops.message.dispatchEvent(NetEvt.req_get_promotion_task_reward, data);
        }
        // 领取失败：由 UI 根据 error_code 处理，此处无额外逻辑
      }], /** 请求推广任务记录（含 task_data / task_info） */
      ["req_promotion_task_reward_log", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          updateFarmTaskOnceList(data);
          oops.message.dispatchEvent(NetEvt.push_task_promotion, data);
        }
      }], /** 请求客服配置 */
      ["req_customer_service_config", function (data) {
        if (oops.net.checkErrorCodeOK(data.error_code)) {
          ShareModel.inst.customerServiceConfig = JSON.stringify(data);
        }
        oops.message.dispatchEvent(NetEvt.req_customer_service_config, data);
      }]]);
      var s2c = new Map([/** 推送推广任务进度更新 */
      ["push_task_promotion", function (data) {
        updateFarmTaskOnceList(data);
        oops.message.dispatchEvent(NetEvt.push_task_promotion, data);
      }]]);
      var ShareModel = exports('ShareModel', /*#__PURE__*/function () {
        function ShareModel() {
          // ── 缓存数据 ──────────────────────────────────────────
          /** 农场一次性推广任务（配置 + 进度合并、已排序），供 FarmTaskPanel 使用 */
          this.farmTaskOnceList = void 0;
          /** 客服配置 JSON 字符串（getCustomerServiceConfig 解析用） */
          this.customerServiceConfig = null;
        }
        ShareModel.registProto = function registProto(network) {
          network.addProtoFun(c2s, s2c);
        };
        var _proto = ShareModel.prototype;
        /** 登出/切场景时清空缓存 */
        _proto.onClear = function onClear() {
          this.farmTaskOnceList = null;
          this.customerServiceConfig = null;
        }

        // ── 配置读取 ──────────────────────────────────────────
        ;

        _proto.getCustomerServiceConfig = function getCustomerServiceConfig() {
          if (this.customerServiceConfig) {
            return JSON.parse(this.customerServiceConfig);
          }
          return {};
        }

        /** 解析客服配置中的渠道分享参数（FarmShareView 等使用） */;
        _proto.getChannelConfig = function getChannelConfig() {
          var customerServiceConfig = this.getCustomerServiceConfig();
          if (customerServiceConfig != null && customerServiceConfig.channel_config_json) {
            return JSON.parse(customerServiceConfig.channel_config_json);
          }
          return {};
        }

        // ── 网络请求 ──────────────────────────────────────────
        ;

        _proto.reqGetCustomerServiceConfig = function reqGetCustomerServiceConfig() {
          oops.net.sendData("req_customer_service_config", null);
        };
        _proto.reqGetPromotionTaskReward = function reqGetPromotionTaskReward(task_id) {
          oops.net.sendData("req_get_promotion_task_reward", {
            task_id: task_id
          });
        }

        /** 拉取推广任务列表（响应走 req_promotion_task_reward_log 回调） */;
        _proto.reqGetTaskRecord = function reqGetTaskRecord() {
          oops.net.sendData("req_promotion_task_reward_log", null);
        };
        _createClass(ShareModel, null, [{
          key: "inst",
          get: function get() {
            if (this._inst == null) {
              this._inst = new ShareModel();
            }
            return this._inst;
          }
        }]);
        return ShareModel;
      }());
      ShareModel._inst = void 0;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SimpleListView.ts", ['cc', './Variable.ts'], function (exports) {
  var cclegacy, _decorator, ScrollView, UITransform, macro, instantiate, Variable;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      ScrollView = module.ScrollView;
      UITransform = module.UITransform;
      macro = module.macro;
      instantiate = module.instantiate;
    }, function (module) {
      Variable = module.Variable;
    }],
    execute: function () {
      var _dec, _class;
      cclegacy._RF.push({}, "1906093JYFMJpp3sJJh33CH", "SimpleListView", undefined);
      //import {DoublyLinkedList} from "./virtualList/DoublyLinkedList"
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        requireComponent = _decorator.requireComponent;
      //非重用的scrollview 依赖scrollview
      var SimpleListView = exports('SimpleListView', (_dec = requireComponent(ScrollView), _dec(_class = /*#__PURE__*/function () {
        function SimpleListView() {
          //@property(ScrollView)
          //private scrollView: ScrollView = null;
          //
          // private cacheNodeList: DoublyLinkedList<Node> = new DoublyLinkedList()
          // private useNodeList : DoublyLinkedList<Node> = new DoublyLinkedList()
          // private clearNodes() {
          //     while(this.useNodeList.size() > 0) {
          //         var item = this.useNodeList.popLast()
          //         item.active = false
          //         this.cacheNodeList.tailAppend(item)
          //     }
          // }
          this.content = void 0;
          this.tempNode = void 0;
          this.edibox_string = void 0;
          this.onUpdateItemFunc = void 0;
          this.is_refresy_delay = false;
          this.is_schedule = false;
          this.datas = void 0;
          this.refresh_idx = 0;
          this.data_len = void 0;
          this.childCount = void 0;
        }
        var _proto = SimpleListView.prototype;
        _proto.init = function init(content, tempNode, onUpdateItem) {
          this.content = content;
          this.tempNode = tempNode;
          this.onUpdateItemFunc = onUpdateItem;
        };
        _proto.setRefreshDelay = function setRefreshDelay(b) {
          this.is_refresy_delay = b;
          if (this.is_refresy_delay && !this.is_schedule) {
            this.is_schedule = true;
            this.content.getComponent(UITransform).schedule(this.update.bind(this), 0, macro.REPEAT_FOREVER);
          }
        };
        _proto.updateListData = function updateListData(datas) {
          this.datas = datas;
          var childCount = this.content.children.length;
          this.childCount = childCount;
          var data_len = datas.length;
          this.data_len = data_len;
          if (this.is_refresy_delay) {
            this.refresh_idx = 0;
            //隐藏多余的组件
            if (data_len < childCount) {
              for (var i = data_len; i < childCount; i++) {
                this.content.children[i].active = false;
              }
            }
            return;
          }
          for (var _i = 0; _i < data_len; _i++) {
            var itemGo = void 0;
            if (_i < childCount) {
              itemGo = this.content.children[_i];
            } else {
              itemGo = instantiate(this.tempNode);
              var variable = itemGo.getComponent(Variable);
              if (variable != null) {
                variable.updateLanguage();
              }
            }
            itemGo.setParent(this.content);
            itemGo.active = true;
            if (this.onUpdateItemFunc != null) {
              this.onUpdateItemFunc(_i, datas[_i], itemGo);
            }
          }
          //隐藏多余的组件
          if (data_len < childCount) {
            for (var _i2 = data_len; _i2 < childCount; _i2++) {
              this.content.children[_i2].active = false;
            }
          }
        };
        _proto.update = function update() {
          if (this.is_refresy_delay && this.refresh_idx < this.data_len) {
            var itemGo;
            var i = this.refresh_idx;
            if (i < this.childCount) {
              itemGo = this.content.children[i];
            } else {
              itemGo = instantiate(this.tempNode);
              var variable = itemGo.getComponent(Variable);
              if (variable != null) {
                variable.updateLanguage();
              }
            }
            itemGo.setParent(this.content);
            itemGo.active = true;
            if (this.onUpdateItemFunc != null) {
              this.onUpdateItemFunc(i, this.datas[i], itemGo);
            }
            this.refresh_idx = this.refresh_idx + 1;
          }
        };
        _proto.updateData = function updateData(data_idx) {
          var itemGo = this.content.children[data_idx];
          if (this.onUpdateItemFunc != null) {
            this.onUpdateItemFunc(data_idx, this.datas[data_idx], itemGo);
          }
        };
        _proto.getListData = function getListData() {
          return this.datas;
        }

        //隐藏idx以后的item
        ;

        _proto.hideNode = function hideNode(idx) {
          var childCount = this.content.children.length;
          if (idx < childCount) {
            for (var i = idx; i < childCount; i++) {
              this.content.children[i].active = false;
            }
          }
        };
        _proto.reloadDatas = function reloadDatas() {
          this.updateListData(this.datas);
        };
        return SimpleListView;
      }()) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/SoundNamePref.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "640d7rAvHBIK7jyPxuAPyLh", "SoundNamePref", undefined);
      var SoundNamePref = exports('SoundNamePref', {
        "btn_click": "audios/btn_click",
        "btn_cancel": "audios/btn_cancel",
        "tab_switch": "audios/tab_switch",
        "tab_switch2": "audios/tab_switch_2",
        "level_up": "audios/level_up",
        "farm_seedlv": "audios/farm_seedlv",
        "farm_liaodao": "audios/farm_liaodao",
        "farm_seedzhong": "audios/farm_seedzhong"
      });
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/sproto.mjs", ['cc', './netutils.mjs'], function (exports) {
  var cclegacy, netutils;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      netutils = module.netutils;
    }],
    execute: function () {
      cclegacy._RF.push({}, "73639A/itFN758jn9VLu5vw", "sproto", undefined);
      var sproto = exports('sproto', function () {
        var t = {};
        var host = {};
        var header_tmp = {};

        // 常量定义
        var SPROTO_REQUEST = 0;
        var SPROTO_RESPONSE = 1;

        // type (sproto_arg.type)
        var SPROTO_TINTEGER = 0;
        var SPROTO_TBOOLEAN = 1;
        var SPROTO_TSTRING = 2;
        var SPROTO_TDOUBLE = 3;
        var SPROTO_TSTRUCT = 4;
        var SPROTO_CB_ERROR = -1;
        var SPROTO_CB_NIL = -2;
        var SPROTO_CB_NOARRAY = -3;
        var SPROTO_TARRAY = 0x80;
        var SIZEOF_LENGTH = 4;
        var SIZEOF_HEADER = 2;
        var SIZEOF_FIELD = 2;
        var ENCODE_DEEPLEVEL = 64;

        // js中只long只能表示到2^52-1, 0xFFFFFFFFFFFFF表示
        function expand64(v) {
          var value = v;
          if ((value & 0x80000000) != 0) {
            value = 0x0000000000000 + (value & 0xFFFFFFFF);
          }
          return value;
        }
        function hi_low_uint64(low, hi) {
          var value = (hi & 0xFFFFFFFF) * 0x100000000 + low;
          return value;
        }
        function uint64_rshift(num, offset) {
          return Math.floor(num / Math.pow(2, offset));
        }
        function toword(stream) {
          return stream[0] & 0xff | (stream[1] & 0xff) << 8;
        }
        function todword(stream) {
          return (stream[0] & 0xff | (stream[1] & 0xff) << 8 | (stream[2] & 0xff) << 16 | (stream[3] & 0xff) << 24) >>> 0;
        }
        function count_array(stream) {
          var length = todword(stream);
          var n = 0;
          stream = stream.slice(SIZEOF_LENGTH);
          while (length > 0) {
            var nsz;
            if (length < SIZEOF_LENGTH) {
              return -1;
            }
            nsz = todword(stream);
            nsz += SIZEOF_LENGTH;
            if (nsz > length) {
              return -1;
            }
            ++n;
            stream = stream.slice(nsz);
            length -= nsz;
          }
          return n;
        }
        function struct_field(stream, sz) {
          var field, fn, header, i;
          if (sz < SIZEOF_LENGTH) {
            return -1;
          }
          fn = toword(stream);
          header = SIZEOF_HEADER + SIZEOF_FIELD * fn;
          if (sz < header) {
            return -1;
          }
          field = stream.slice(SIZEOF_HEADER);
          sz -= header;
          stream = stream.slice(header);
          for (i = 0; i < fn; i++) {
            var value = toword(field.slice(i * SIZEOF_FIELD + SIZEOF_HEADER));
            var dsz;
            if (value != 0) {
              continue;
            }
            if (sz < SIZEOF_LENGTH) {
              return -1;
            }
            dsz = todword(stream);
            if (sz < SIZEOF_LENGTH + dsz) {
              return -1;
            }
            stream = stream.slice(SIZEOF_LENGTH + dsz);
            sz -= SIZEOF_LENGTH + dsz;
          }
          return fn;
        }

        // stream 是arraybuffer
        function import_string(s, stream) {
          var sz = todword(stream);
          var buffer = "";
          var arr = stream.slice(SIZEOF_LENGTH, SIZEOF_LENGTH + sz);
          for (var i = 0; i < arr.length; i++) {
            buffer += String.fromCharCode(arr[i]);
          }
          return buffer;
        }
        function calc_pow(base, n) {
          if (n == 0) return 1;
          var r = calc_pow(base * base, Math.floor(n / 2));
          if ((n & 1) != 0) {
            r *= base;
          }
          return r;
        }
        function import_field(s, f, stream) {
          var sz, result, fn;
          var array = 0;
          var tag = -1;
          f.tag = -1;
          f.type = -1;
          f.name = null;
          f.st = null;
          f.key = -1;
          f.extra = 0;
          sz = todword(stream);
          stream = stream.slice(SIZEOF_LENGTH);
          result = stream.slice(sz);
          fn = struct_field(stream, sz);
          if (fn < 0) return null;
          stream = stream.slice(SIZEOF_HEADER);
          for (var i = 0; i < fn; i++) {
            var value;
            ++tag;
            value = toword(stream.slice(SIZEOF_FIELD * i));
            if (value & 1 != 0) {
              tag += Math.floor(value / 2);
              continue;
            }
            if (tag == 0) {
              if (value != 0) return null;
              f.name = import_string(s, stream.slice(fn * SIZEOF_FIELD));
              continue;
            }
            if (value == 0) return null;
            value = Math.floor(value / 2) - 1;
            switch (tag) {
              case 1:
                if (value >= SPROTO_TSTRUCT) {
                  return null;
                }
                f.type = value;
                break;
              case 2:
                if (f.type == SPROTO_TINTEGER) {
                  f.extra = calc_pow(10, value);
                } else if (f.type == SPROTO_TSTRING) {
                  f.extra = value;
                } else {
                  if (value >= s.type_n) {
                    return null;
                  }
                  if (f.type >= 0) {
                    return null;
                  }
                  f.type = SPROTO_TSTRUCT;
                  f.st = value;
                }
                break;
              case 3:
                f.tag = value;
                break;
              case 4:
                if (value != 0) {
                  array = SPROTO_TARRAY;
                }
                break;
              case 5:
                f.key = value;
                break;
              default:
                return null;
            }
          }
          if (f.tag < 0 || f.type < 0 || f.name == null) {
            return null;
          }
          f.type |= array;
          return result;
        }
        function import_type(s, t, stream) {
          var result, fn, n, maxn, last;
          var sz = todword(stream);
          stream = stream.slice(SIZEOF_LENGTH);
          result = stream.slice(sz);
          fn = struct_field(stream, sz);
          if (fn <= 0 || fn > 2) {
            return null;
          }
          for (var i = 0; i < fn * SIZEOF_FIELD; i += SIZEOF_FIELD) {
            var v = toword(stream.slice(SIZEOF_HEADER + i));
            if (v != 0) return null;
          }
          t.name = null;
          t.n = 0;
          t.base = 0;
          t.maxn = 0;
          t.f = null;
          stream = stream.slice(SIZEOF_HEADER + fn * SIZEOF_FIELD);
          t.name = import_string(s, stream);
          if (fn == 1) {
            return result;
          }
          stream = stream.slice(todword(stream) + SIZEOF_LENGTH);
          n = count_array(stream);
          if (n < 0) {
            return null;
          }
          stream = stream.slice(SIZEOF_LENGTH);
          maxn = n;
          last = -1;
          t.n = n;
          t.f = new Array();
          for (var i = 0; i < n; i++) {
            var tag;
            t.f[i] = new Object();
            var f = t.f[i];
            stream = import_field(s, f, stream);
            if (stream == null) {
              return null;
            }
            tag = f.tag;
            if (tag <= last) {
              return null;
            }
            if (tag > last + 1) {
              ++maxn;
            }
            last = tag;
          }
          t.maxn = maxn;
          t.base = t.f[0].tag;
          n = t.f[n - 1].tag - t.base + 1;
          if (n != t.n) {
            t.base = -1;
          }
          return result;
        }

        /*
        .protocol {
            name 0 : string
            tag 1 : integer
            request 2 : integer
            response 3 : integer
        }
        */
        function import_protocol(s, p, stream) {
          var result, sz, fn, tag;
          sz = todword(stream);
          stream = stream.slice(SIZEOF_LENGTH);
          result = stream.slice(sz);
          fn = struct_field(stream, sz);
          stream = stream.slice(SIZEOF_HEADER);
          p.name = null;
          p.tag = -1;
          p.p = new Array();
          p.p[SPROTO_REQUEST] = null;
          p.p[SPROTO_RESPONSE] = null;
          p.confirm = 0;
          tag = 0;
          for (var i = 0; i < fn; i++, tag++) {
            var value = toword(stream.slice(SIZEOF_FIELD * i));
            if (value & 1 != 0) {
              tag += Math.floor(value - 1) / 2;
              continue;
            }
            value = Math.floor(value / 2) - 1;
            switch (i) {
              case 0:
                if (value != -1) {
                  return null;
                }
                p.name = import_string(s, stream.slice(SIZEOF_FIELD * fn));
                break;
              case 1:
                if (value < 0) {
                  return null;
                }
                p.tag = value;
                break;
              case 2:
                if (value < 0 || value >= s.type_n) return null;
                p.p[SPROTO_REQUEST] = s.type[value];
                break;
              case 3:
                if (value < 0 || value > s.type_n) return null;
                p.p[SPROTO_RESPONSE] = s.type[value];
                break;
              case 4:
                p.confirm = value;
                break;
              default:
                return null;
            }
          }
          if (p.name == null || p.tag < 0) {
            return null;
          }
          return result;
        }
        function create_from_bundle(s, stream, sz) {
          var content, typedata, protocoldata;
          var fn = struct_field(stream, sz);
          if (fn < 0 || fn > 2) return null;
          stream = stream.slice(SIZEOF_HEADER);
          content = stream.slice(fn * SIZEOF_FIELD);
          for (var i = 0; i < fn; i++) {
            var value = toword(stream.slice(i * SIZEOF_FIELD));
            if (value != 0) {
              return null;
            }
            var n = count_array(content);
            if (n < 0) {
              return null;
            }
            if (i == 0) {
              typedata = content.slice(SIZEOF_LENGTH);
              s.type_n = n;
              s.type = new Array();
            } else {
              protocoldata = content.slice(SIZEOF_LENGTH);
              s.protocol_n = n;
              s.proto = new Array();
            }
            content = content.slice(todword(content) + SIZEOF_LENGTH);
          }
          for (var i = 0; i < s.type_n; i++) {
            s.type[i] = new Object();
            typedata = import_type(s, s.type[i], typedata);
            if (typedata == null) {
              return null;
            }
          }
          for (var i = 0; i < s.protocol_n; i++) {
            s.proto[i] = new Object();
            protocoldata = import_protocol(s, s.proto[i], protocoldata);
            if (protocoldata == null) {
              return null;
            }
          }
          return s;
        }
        function sproto_dump(s) {
          console.log(s);
        }

        // query
        function sproto_prototag(sp, name) {
          for (var i = 0; i < sp.protocol_n; i++) {
            if (name == sp.proto[i].name) {
              return sp.proto[i].tag;
            }
          }
          return -1;
        }

        // 二分查找
        function query_proto(sp, tag) {
          var begin = 0;
          var end = sp.protocol_n;
          while (begin < end) {
            var mid = Math.floor((begin + end) / 2);
            var t = sp.proto[mid].tag;
            if (t == tag) {
              return sp.proto[mid];
            }
            if (tag > t) {
              begin = mid + 1;
            } else {
              end = mid;
            }
          }
          return null;
        }
        function sproto_protoquery(sp, proto, what) {
          var p = null;
          if (what < 0 || what > 1) {
            return null;
          }
          p = query_proto(sp, proto);
          if (p) {
            return p.p[what];
          }
          return null;
        }
        function sproto_protoname(sp, proto) {
          var p = query_proto(sp, proto);
          if (p) {
            return p.name;
          }
          return null;
        }
        function sproto_type(sp, type_name) {
          for (var i = 0; i < sp.type_n; i++) {
            if (type_name == sp.type[i].name) {
              return sp.type[i];
            }
          }
          return null;
        }
        function findtag(st, tag) {
          var begin, end;
          if (st.base >= 0) {
            tag -= st.base;
            if (tag < 0 || tag > st.n) {
              return null;
            }
            return st.f[tag];
          }
          begin = 0;
          end = st.n;
          while (begin < end) {
            var mid = Math.floor((begin + end) / 2);
            var f = st.f[mid];
            var t = f.tag;
            if (t == tag) {
              return f;
            }
            if (tag > t) {
              begin = mid + 1;
            } else {
              end = mid;
            }
          }
          return null;
        }
        function fill_size(data, data_idx, sz) {
          data[data_idx] = sz & 0xff;
          data[data_idx + 1] = sz >> 8 & 0xff;
          data[data_idx + 2] = sz >> 16 & 0xff;
          data[data_idx + 3] = sz >> 24 & 0xff;
          return sz + SIZEOF_LENGTH;
        }
        function encode_integer(v, data, data_idx, size) {
          data[data_idx + 4] = v & 0xff;
          data[data_idx + 5] = v >> 8 & 0xff;
          data[data_idx + 6] = v >> 16 & 0xff;
          data[data_idx + 7] = v >> 24 & 0xff;
          return fill_size(data, data_idx, 4);
        }
        function encode_uint64(v, data, data_idx, size) {
          data[data_idx + 4] = v & 0xff;
          data[data_idx + 5] = uint64_rshift(v, 8) & 0xff;
          data[data_idx + 6] = uint64_rshift(v, 16) & 0xff;
          data[data_idx + 7] = uint64_rshift(v, 24) & 0xff;
          data[data_idx + 8] = uint64_rshift(v, 32) & 0xff;
          data[data_idx + 9] = uint64_rshift(v, 40) & 0xff;
          data[data_idx + 10] = uint64_rshift(v, 48) & 0xff;
          data[data_idx + 11] = uint64_rshift(v, 56) & 0xff;
          return fill_size(data, data_idx, 8);
        }
        function dec_to_bin_tail(dec, pad) {
          var bin = "";
          var i;
          for (i = 0; i < pad; i++) {
            dec *= 2;
            if (dec >= 1) {
              dec -= 1;
              bin += "1";
            } else {
              bin += "0";
            }
          }
          return bin;
        }
        function dec_to_bin_head(data, len) {
          var result = "";
          for (var i = len - 1; i >= 0; i--) {
            var mask = 1 << i;
            if ((mask & data) == 0) {
              result += "0";
            } else {
              result += "1";
            }
          }
          return result;
        }
        function get_double_hex(decString) {
          var signString;
          var exponent;
          var decValue = parseFloat(Math.abs(decString));
          if (decString.toString().charAt(0) == '-') {
            signString = "1";
          } else {
            signString = "0";
          }
          if (decValue == 0) {
            exponent = 0;
          } else {
            exponent = 1023;
            if (decValue >= 2) {
              while (decValue >= 2) {
                exponent++;
                decValue /= 2;
              }
            } else if (decValue < 1) {
              while (decValue < 1) {
                exponent--;
                decValue *= 2;
                if (exponent == 0) {
                  break;
                }
              }
            }
            if (exponent != 0) decValue -= 1;else decValue /= 2;
            var fractionString = dec_to_bin_tail(decValue, 52);
            var exponentString = dec_to_bin_head(exponent, 11);
            var doubleBinStr = signString + exponentString + fractionString;
            var doubleHexStr = "";
            for (var i = 0, j = 0; i < 8; i++, j += 8) {
              var m = 3 - j % 4;
              var hexUnit = doubleBinStr[j] * Math.pow(2, m) + doubleBinStr[j + 1] * Math.pow(2, m - 1) + doubleBinStr[j + 2] * Math.pow(2, m - 2) + doubleBinStr[j + 3] * Math.pow(2, m - 3);
              var hexDecade = doubleBinStr[j + 4] * Math.pow(2, m) + doubleBinStr[j + 5] * Math.pow(2, m - 1) + doubleBinStr[j + 6] * Math.pow(2, m - 2) + doubleBinStr[j + 7] * Math.pow(2, m - 3);
              doubleHexStr = doubleHexStr + hexUnit.toString(16) + hexDecade.toString(16);
            }
            return doubleHexStr;
          }
        }
        function double_to_binary(v, data, data_idx) {
          var str = Number(v).toString();
          var hexStr = get_double_hex(str);
          var arr = [];
          for (var i = 0, j = 0; i < 8; i++, j += 2) {
            var dec = parseInt(hexStr[j], 16) * 16 + parseInt(hexStr[j + 1], 16);
            arr.push(dec);
          }
          arr.reverse();
          for (var _i = 0; _i < 8; _i++) {
            var _dec = arr[_i];
            data[data_idx + _i + 4] = _dec;
          }
          return fill_size(data, data_idx, 8);
        }
        function binary_to_double(data) {
          var buf = new Uint8Array(data);
          // buf.reverse();
          var buf64 = new Float64Array(buf.buffer);
          return buf64[0];
        }
        function encode_object(cb, args, data, data_idx) {
          var sz;
          args.buffer = data;
          args.buffer_idx = data_idx + SIZEOF_LENGTH;
          sz = cb(args);
          if (sz < 0) {
            if (sz == SPROTO_CB_NIL) {
              return 0;
            }
            return -1;
          }
          return fill_size(data, data_idx, sz);
        }
        function uint32_to_uint64(negative, buffer, buffer_idx) {
          if (negative) {
            buffer[buffer_idx + 4] = 0xff;
            buffer[buffer_idx + 5] = 0xff;
            buffer[buffer_idx + 6] = 0xff;
            buffer[buffer_idx + 7] = 0xff;
          } else {
            buffer[buffer_idx + 4] = 0;
            buffer[buffer_idx + 5] = 0;
            buffer[buffer_idx + 6] = 0;
            buffer[buffer_idx + 7] = 0;
          }
        }
        function encode_integer_array(cb, args, buffer, buffer_idx, noarray) {
          var intlen, index;
          var header_idx = buffer_idx;
          buffer_idx++;
          intlen = 4;
          index = 1;
          noarray.value = 0;
          for (;;) {
            var sz;
            args.value = null;
            args.length = 8;
            args.index = index;
            sz = cb(args);
            if (sz <= 0) {
              if (sz == SPROTO_CB_NIL) {
                break;
              }
              if (sz == SPROTO_CB_NOARRAY) {
                noarray.value = 1;
                break;
              }
              return null;
            }
            if (sz == 4) {
              var v = args.value;
              buffer[buffer_idx] = v & 0xff;
              buffer[buffer_idx + 1] = v >> 8 & 0xff;
              buffer[buffer_idx + 2] = v >> 16 & 0xff;
              buffer[buffer_idx + 3] = v >> 24 & 0xff;
              if (intlen == 8) {
                uint32_to_uint64(v & 0x80000000, buffer, buffer_idx);
              }
            } else {
              var v;
              if (sz != 8) {
                return null;
              }
              if (intlen == 4) {
                buffer_idx += (index - 1) * 4;
                for (var i = index - 2; i >= 0; i--) {
                  var negative;
                  for (var j = 1 + i * 8; j < 1 + i * 8 + 4; j++) {
                    buffer[header_idx + j] = buffer[header_idx + j - i * 4];
                  }
                  negative = buffer[header_idx + 1 + i * 8 + 3] & 0x80;
                  uint32_to_uint64(negative, buffer, buffer_idx + 1 + i * 8);
                }
                intlen = 8;
              }
              v = args.value;
              buffer[buffer_idx] = v & 0xff;
              buffer[buffer_idx + 1] = uint64_rshift(v, 8) & 0xff;
              buffer[buffer_idx + 2] = uint64_rshift(v, 16) & 0xff;
              buffer[buffer_idx + 3] = uint64_rshift(v, 24) & 0xff;
              buffer[buffer_idx + 4] = uint64_rshift(v, 32) & 0xff;
              buffer[buffer_idx + 5] = uint64_rshift(v, 40) & 0xff;
              buffer[buffer_idx + 6] = uint64_rshift(v, 48) & 0xff;
              buffer[buffer_idx + 7] = uint64_rshift(v, 56) & 0xff;
            }
            buffer_idx += intlen;
            index++;
          }
          if (buffer_idx == header_idx + 1) {
            return header_idx;
          }
          buffer[header_idx] = intlen & 0xff;
          return buffer_idx;
        }
        function encode_array(cb, args, data, data_idx) {
          var sz;
          var buffer = data;
          var buffer_idx = data_idx + SIZEOF_LENGTH;
          switch (args.type) {
            case SPROTO_TINTEGER:
              var noarray = {};
              noarray.value = 0;
              buffer_idx = encode_integer_array(cb, args, buffer, buffer_idx, noarray);
              if (buffer_idx == null) {
                return -1;
              }
              if (noarray.value != 0) {
                return 0;
              }
              break;
            case SPROTO_TBOOLEAN:
              args.index = 1;
              for (;;) {
                var v = 0;
                args.value = v;
                args.length = 4;
                sz = cb(args);
                if (sz < 0) {
                  if (sz == SPROTO_CB_NIL) break;
                  if (sz == SPROTO_CB_NOARRAY) return 0;
                  return -1;
                }
                if (sz < 1) {
                  return -1;
                }
                buffer[buffer_idx] = args.value == 1 ? 1 : 0;
                buffer_idx++;
                ++args.index;
              }
              break;
            default:
              args.index = 1;
              for (;;) {
                args.buffer = buffer;
                args.buffer_idx = buffer_idx + SIZEOF_LENGTH;
                sz = cb(args);
                if (sz < 0) {
                  if (sz == SPROTO_CB_NIL) {
                    break;
                  }
                  if (sz == SPROTO_CB_NOARRAY) {
                    return 0;
                  }
                  return -1;
                }
                fill_size(buffer, buffer_idx, sz);
                buffer_idx += SIZEOF_LENGTH + sz;
                ++args.index;
              }
              break;
          }
          sz = buffer_idx - (data_idx + SIZEOF_LENGTH);
          // if (sz == 0) {
          //     return 0;
          // }

          return fill_size(buffer, data_idx, sz);
        }
        function decode_array_object(cb, args, stream, sz) {
          var hsz;
          var index = 1;
          while (sz > 0) {
            if (sz < SIZEOF_LENGTH) {
              return -1;
            }
            hsz = todword(stream);
            stream = stream.slice(SIZEOF_LENGTH);
            sz -= SIZEOF_LENGTH;
            if (hsz > sz) {
              return -1;
            }
            args.index = index;
            args.value = stream;
            args.length = hsz;
            if (cb(args) != 0) {
              return -1;
            }
            sz -= hsz;
            stream = stream.slice(hsz);
            ++index;
          }
          return 0;
        }
        function decode_array(cb, args, stream) {
          var sz = todword(stream);
          var type = args.type;
          if (sz == 0) {
            args.index = -1;
            args.value = null;
            args.length = 0;
            cb(args);
            return 0;
          }
          stream = stream.slice(SIZEOF_LENGTH);
          switch (type) {
            case SPROTO_TINTEGER:
              var len = stream[0];
              stream = stream.slice(1);
              --sz;
              if (len == 4) {
                if (sz % 4 != 0) {
                  return -1;
                }
                for (var i = 0; i < Math.floor(sz / 4); i++) {
                  var value = expand64(todword(stream.slice(i * 4)));
                  args.index = i + 1;
                  args.value = value;
                  args.length = 8;
                  cb(args);
                }
              } else if (len == 8) {
                if (sz % 8 != 0) {
                  return -1;
                }
                for (var i = 0; i < Math.floor(sz / 8); i++) {
                  var low = todword(stream.slice(i * 8));
                  var hi = todword(stream.slice(i * 8 + 4));
                  var value = hi_low_uint64(low, hi);
                  args.index = i + 1;
                  args.value = value;
                  args.length = 8;
                  cb(args);
                }
              } else {
                return -1;
              }
              break;
            case SPROTO_TBOOLEAN:
              for (var i = 0; i < sz; i++) {
                var value = stream[i];
                args.index = i + 1;
                args.value = value;
                args.length = 8;
                cb(args);
              }
              break;
            case SPROTO_TSTRING:
            case SPROTO_TSTRUCT:
              return decode_array_object(cb, args, stream, sz);
            default:
              return -1;
          }
          return 0;
        }
        function pack_seg(src, src_idx, buffer, buffer_idx, sz, n) {
          var header = 0;
          var notzero = 0;
          var obuffer_idx = buffer_idx;
          buffer_idx++;
          sz--;
          if (sz < 0) {
            obuffer_idx = null;
          }
          for (var i = 0; i < 8; i++) {
            if (src[src_idx + i] != 0) {
              notzero++;
              header |= 1 << i;
              if (sz > 0) {
                buffer[buffer_idx] = src[src_idx + i];
                ++buffer_idx;
                --sz;
              }
            }
          }
          if ((notzero == 7 || notzero == 6) && n > 0) {
            notzero = 8;
          }
          if (notzero == 8) {
            if (n > 0) {
              return 8;
            } else {
              return 10;
            }
          }
          if (obuffer_idx != null) {
            buffer[obuffer_idx] = header;
          }
          return notzero + 1;
        }
        function write_ff(src, src_idx, des, dest_idx, n) {
          var align8_n = n + 7 & ~7;
          des[dest_idx] = 0xff;
          des[dest_idx + 1] = Math.floor(align8_n / 8) - 1;
          for (var i = 0; i < n; i++) {
            des[dest_idx + i + 2] = src[src_idx + i];
          }
          for (var i = 0; i < align8_n - n; i++) {
            des[dest_idx + n + 2 + i] = 0;
          }
        }
        function sproto_pack(srcv, src_idx, bufferv, buffer_idx) {
          var tmp = new Array(8);
          var ff_srcstart, ff_desstart;
          var ff_srcstart_idx = 0;
          var ff_desstart_idx = 0;
          var ff_n = 0;
          var size = 0;
          var src = srcv;
          var buffer = bufferv;
          var srcsz = srcv.length;
          var bufsz = 1 << 30;
          for (var i = 0; i < srcsz; i += 8) {
            var n;
            var padding = i + 8 - srcsz;
            if (padding > 0) {
              for (var j = 0; j < 8 - padding; j++) {
                tmp[j] = src[src_idx + j];
              }
              for (var j = 0; j < padding; j++) {
                tmp[7 - j] = 0;
              }
              src = tmp;
              src_idx = 0;
            }
            n = pack_seg(src, src_idx, buffer, buffer_idx, bufsz, ff_n);
            bufsz -= n;
            if (n == 10) {
              ff_srcstart = src;
              ff_srcstart_idx = src_idx;
              ff_desstart = buffer;
              ff_desstart_idx = buffer_idx;
              ff_n = 1;
            } else if (n == 8 && ff_n > 0) {
              ++ff_n;
              if (ff_n == 256) {
                if (bufsz >= 0) {
                  write_ff(ff_srcstart, ff_srcstart_idx, ff_desstart, ff_desstart_idx, 256 * 8);
                }
                ff_n = 0;
              }
            } else {
              if (ff_n > 0) {
                if (bufsz >= 0) {
                  write_ff(ff_srcstart, ff_srcstart_idx, ff_desstart, ff_desstart_idx, ff_n * 8);
                }
                ff_n = 0;
              }
            }
            src_idx += 8;
            buffer_idx += n;
            size += n;
          }
          if (bufsz >= 0) {
            if (ff_n == 1) {
              write_ff(ff_srcstart, ff_srcstart_idx, ff_desstart, ff_desstart_idx, 8);
            } else if (ff_n > 1) {
              write_ff(ff_srcstart, ff_srcstart_idx, ff_desstart, ff_desstart_idx, srcsz - ff_srcstart_idx);
            }
            if (buffer.length > size) {
              for (var i = size; i < buffer.length; i++) {
                buffer[i] = 0;
              }
            }
          }
          return size;
        }
        function sproto_unpack(srcv, src_idx, bufferv, buffer_idx) {
          var src = srcv;
          var buffer = bufferv;
          var size = 0;
          var srcsz = srcv.length;
          var bufsz = 1 << 30;
          while (srcsz > 0) {
            var header = src[src_idx];
            --srcsz;
            ++src_idx;
            if (header == 0xff) {
              var n;
              if (srcsz < 0) {
                return -1;
              }
              n = (src[src_idx] + 1) * 8;
              if (srcsz < n + 1) return -1;
              srcsz -= n + 1;
              ++src_idx;
              if (bufsz >= n) {
                for (var i = 0; i < n; i++) {
                  buffer[buffer_idx + i] = src[src_idx + i];
                }
              }
              bufsz -= n;
              buffer_idx += n;
              src_idx += n;
              size += n;
            } else {
              for (var i = 0; i < 8; i++) {
                var nz = header >>> i & 1;
                if (nz != 0) {
                  if (srcsz < 0) return -1;
                  if (bufsz > 0) {
                    buffer[buffer_idx] = src[src_idx];
                    --bufsz;
                    ++buffer_idx;
                  }
                  ++src_idx;
                  --srcsz;
                } else {
                  if (bufsz > 0) {
                    buffer[buffer_idx] = 0;
                    --bufsz;
                    ++buffer_idx;
                  }
                }
                ++size;
              }
            }
          }
          return size;
        }

        ///////////////////////导出方法///////////////////////////////

        t.pack = function (inbuf) {
          var src_idx = 0;
          var buffer = new Array();
          var buffer_idx = 0;
          var size = sproto_pack(inbuf, src_idx, buffer, buffer_idx);
          return buffer;
        }, t.unpack = function (inbuf) {
          var src_idx = 0;
          var buffer = new Array();
          var buffer_idx = 0;
          var size = sproto_unpack(inbuf, src_idx, buffer, buffer_idx);
          return buffer;
        }, t.createNew = function (binsch) {
          var s = {};
          var __session = new Array();
          s.type_n = 0;
          s.protocol_n = 0;
          s.type = null;
          s.proto = null;
          s.tcache = new Map();
          s.pcache = new Map();
          var sp = create_from_bundle(s, binsch, binsch.length);
          if (sp == null) return null;
          function sproto_encode(st, buffer, buffer_idx, cb, ud) {
            var args = new Object();
            var header_idx = buffer_idx;
            var data_idx = buffer_idx;
            var header_sz = SIZEOF_HEADER + st.maxn * SIZEOF_FIELD;
            var index, lasttag, datasz;
            args.ud = ud;
            data_idx = header_idx + header_sz;
            index = 0;
            lasttag = -1;
            for (var i = 0; i < st.n; i++) {
              var f = st.f[i];
              var type = f.type;
              var value = 0;
              var sz = -1;
              args.tagname = f.name;
              args.tagid = f.tag;
              if (f.st != null) {
                args.subtype = sp.type[f.st];
              } else {
                args.subtype = null;
              }
              args.mainindex = f.key;
              args.extra = f.extra;
              if ((type & SPROTO_TARRAY) != 0) {
                args.type = type & ~SPROTO_TARRAY;
                sz = encode_array(cb, args, buffer, data_idx);
              } else {
                args.type = type;
                args.index = 0;
                switch (type) {
                  case SPROTO_TDOUBLE:
                  case SPROTO_TINTEGER:
                  case SPROTO_TBOOLEAN:
                    args.value = 0;
                    args.length = 8;
                    args.buffer = buffer;
                    args.buffer_idx = buffer_idx;
                    sz = cb(args);
                    if (sz < 0) {
                      if (sz == SPROTO_CB_NIL) continue;
                      if (sz == SPROTO_CB_NOARRAY) return 0; // no array, don't encode it
                      return -1; // sz == SPROTO_CB_ERROR
                    }

                    if (sz == 4) {
                      if (args.value < 0x7fff) {
                        value = (args.value + 1) * 2;
                        sz = 2;
                      } else {
                        sz = encode_integer(args.value, buffer, data_idx);
                      }
                    } else if (sz == 8) {
                      if (type == SPROTO_TDOUBLE) {
                        sz = double_to_binary(args.value, buffer, data_idx);
                      } else {
                        sz = encode_uint64(args.value, buffer, data_idx);
                      }
                    } else {
                      return -1;
                    }
                    break;
                  case SPROTO_TSTRUCT:
                  case SPROTO_TSTRING:
                    sz = encode_object(cb, args, buffer, data_idx);
                    break;
                }
              }
              if (sz < 0) return -1;
              if (sz > 0) {
                var record_idx, tag;
                if (value == 0) {
                  data_idx += sz;
                }
                record_idx = header_idx + SIZEOF_HEADER + SIZEOF_FIELD * index;
                tag = f.tag - lasttag - 1;
                if (tag > 0) {
                  tag = (tag - 1) * 2 + 1;
                  if (tag > 0xffff) return -1;
                  buffer[record_idx] = tag & 0xff;
                  buffer[record_idx + 1] = tag >> 8 & 0xff;
                  ++index;
                  record_idx += SIZEOF_FIELD;
                }
                ++index;
                buffer[record_idx] = value & 0xff;
                buffer[record_idx + 1] = value >> 8 & 0xff;
                lasttag = f.tag;
              }
            }
            buffer[header_idx] = index & 0xff;
            buffer[header_idx + 1] = index >> 8 & 0xff;
            datasz = data_idx - (header_idx + header_sz);
            data_idx = header_idx + header_sz;
            if (index != st.maxn) {
              var v = buffer.slice(data_idx, data_idx + datasz);
              for (var s = 0; s < v.length; s++) {
                buffer[header_idx + SIZEOF_HEADER + index * SIZEOF_FIELD + s] = v[s];
              }
              var remove_size = buffer.length - (header_idx + SIZEOF_HEADER + index * SIZEOF_FIELD + v.length);
              buffer.splice(header_idx + SIZEOF_HEADER + index * SIZEOF_FIELD + v.length, buffer.length);
            }
            return SIZEOF_HEADER + index * SIZEOF_FIELD + datasz;
          }
          function encode(args) {
            var self = args.ud;
            if (self.deep >= ENCODE_DEEPLEVEL) {
              alert("table is too deep");
              return -1;
            }
            if (self.indata[args.tagname] == null) {
              return SPROTO_CB_NIL;
            }
            var target = null;
            if (args.index > 0) {
              if (args.tagname != self.array_tag) {
                self.array_tag = args.tagname;
                var tagType = typeof self.indata[args.tagname];
                if (typeof self.indata[args.tagname] != "object") {
                  self.array_index = 0;
                  return SPROTO_CB_NIL;
                }
                if (self.indata[args.tagname] == null || self.indata[args.tagname] == undefined) {
                  self.array_index = 0;
                  return SPROTO_CB_NOARRAY;
                }
              }
              target = self.indata[args.tagname][args.index - 1];
              if (target == null) {
                return SPROTO_CB_NIL;
              }
            } else {
              target = self.indata[args.tagname];
            }
            switch (args.type) {
              case SPROTO_TINTEGER:
                {
                  var v, vh;
                  if (args.extra > 0) {
                    var vn = target;
                    v = Math.floor(vn * args.extra + 0.5);
                  } else {
                    v = target;
                  }
                  vh = uint64_rshift(v, 31);
                  if (vh == 0 || vh == -1) {
                    args.value = v >>> 0;
                    return 4;
                  } else {
                    args.value = v;
                    return 8;
                  }
                }
              case SPROTO_TDOUBLE:
                {
                  args.value = target;
                  return 8;
                }
              case SPROTO_TBOOLEAN:
                {
                  if (target == true) {
                    args.value = 1;
                  } else if (target == false) {
                    args.value = 0;
                  }
                  return 4;
                }
              case SPROTO_TSTRING:
                {
                  var arr;
                  if (args.extra) {
                    //传数组进来
                    arr = target;
                  } else {
                    var str = target;
                    arr = netutils.string2utf8(str);
                  }
                  var sz = arr.length;
                  if (sz > args.length) {
                    args.length = sz;
                  }
                  for (var i = 0; i < arr.length; i++) {
                    args.buffer[args.buffer_idx + i] = arr[i];
                  }
                  return sz;
                }
              case SPROTO_TSTRUCT:
                {
                  var sub = new Object();
                  sub.st = args.subtype;
                  sub.deep = self.deep + 1;
                  sub.indata = target;
                  var r = sproto_encode(args.subtype, args.buffer, args.buffer_idx, encode, sub);
                  if (r < 0) {
                    return SPROTO_CB_ERROR;
                  }
                  return r;
                }
              default:
                alert("Invalid filed type " + args.type);
                return SPROTO_CB_ERROR;
            }
          }
          function sproto_decode(st, data, size, cb, ud) {
            var args = new Object();
            var total = size;
            var stream, datastream, fn, tag;
            if (size < SIZEOF_HEADER) return -1;
            stream = data.slice(0);
            fn = toword(stream);
            stream = stream.slice(SIZEOF_HEADER);
            size -= SIZEOF_HEADER;
            if (size < fn * SIZEOF_FIELD) return -1;
            datastream = stream.slice(fn * SIZEOF_FIELD);
            size -= fn * SIZEOF_FIELD;
            args.ud = ud;
            tag = -1;
            for (var i = 0; i < fn; i++) {
              var currentdata = null;
              var f = null;
              var value = toword(stream.slice(i * SIZEOF_FIELD));
              ++tag;
              if (value & 1 != 0) {
                tag += Math.floor(value / 2);
                continue;
              }
              value = Math.floor(value / 2) - 1;
              currentdata = datastream.slice(0);
              if (value < 0) {
                var sz;
                if (size < SIZEOF_LENGTH) {
                  return -1;
                }
                sz = todword(datastream);
                if (size < sz + SIZEOF_LENGTH) {
                  return -1;
                }
                datastream = datastream.slice(sz + SIZEOF_LENGTH);
                size -= sz + SIZEOF_LENGTH;
              }
              f = findtag(st, tag);
              if (f == null) {
                continue;
              }
              args.tagname = f.name;
              args.tagid = f.tag;
              args.type = f.type & ~SPROTO_TARRAY;
              if (f.st != null) {
                args.subtype = sp.type[f.st];
              } else {
                args.subtype = null;
              }
              args.index = 0;
              args.mainindex = f.key;
              args.extra = f.extra;
              if (value < 0) {
                if ((f.type & SPROTO_TARRAY) != 0) {
                  if (decode_array(cb, args, currentdata)) {
                    return -1;
                  }
                } else {
                  switch (f.type) {
                    case SPROTO_TDOUBLE:
                      {
                        var sz = todword(currentdata);
                        if (sz == 8) {
                          var doubleBin = currentdata.slice(SIZEOF_LENGTH, SIZEOF_LENGTH + 8);
                          args.value = binary_to_double(doubleBin);
                          args.length = 8;
                          cb(args);
                        } else {
                          return -1;
                        }
                        break;
                      }
                    case SPROTO_TINTEGER:
                      {
                        var sz = todword(currentdata);
                        if (sz == 4) {
                          var v = expand64(todword(currentdata.slice(SIZEOF_LENGTH)));
                          args.value = v;
                          args.length = 8;
                          cb(args);
                        } else if (sz == 8) {
                          var low = todword(currentdata.slice(SIZEOF_LENGTH));
                          var hi = todword(currentdata.slice(SIZEOF_LENGTH + 4));
                          var v = hi_low_uint64(low, hi);
                          args.value = v;
                          args.length = 8;
                          cb(args);
                        } else {
                          return -1;
                        }
                        break;
                      }
                    case SPROTO_TSTRING:
                    case SPROTO_TSTRUCT:
                      {
                        var sz = todword(currentdata);
                        args.value = currentdata.slice(SIZEOF_LENGTH);
                        args.length = sz;
                        if (cb(args) != 0) {
                          return -1;
                        }
                        break;
                      }
                    default:
                      return -1;
                  }
                }
              } else if (f.type != SPROTO_TINTEGER && f.type != SPROTO_TBOOLEAN) {
                return -1;
              } else {
                args.value = value;
                args.length = 8;
                cb(args);
              }
            }
            return total - size;
          }
          function decode(args) {
            var self = args.ud;
            var value;
            if (self.deep >= ENCODE_DEEPLEVEL) {
              alert("the table is too deep");
            }
            if (args.index != 0) {
              if (args.tagname != self.array_tag) {
                self.array_tag = args.tagname;
                self.result[args.tagname] = new Array();
                if (args.index < 0) {
                  return 0;
                }
              }
            }
            switch (args.type) {
              case SPROTO_TINTEGER:
                {
                  if (args.extra) {
                    var v = args.value;
                    var vn = v;
                    value = vn / args.extra;
                  } else {
                    value = args.value;
                  }
                  break;
                }
              case SPROTO_TDOUBLE:
                {
                  value = args.value;
                  break;
                }
              case SPROTO_TBOOLEAN:
                {
                  if (args.value == 1) {
                    value = true;
                  } else if (args.value == 0) {
                    value = false;
                  } else {
                    value = null;
                  }
                  break;
                }
              case SPROTO_TSTRING:
                {
                  var arr = new Array();
                  for (var i = 0; i < args.length; i++) {
                    arr.push(args.value[i]);
                  }
                  if (args.extra) {
                    value = arr;
                  } else {
                    value = netutils.utf82string(arr);
                  }
                  break;
                }
              case SPROTO_TSTRUCT:
                {
                  var sub = new Object();
                  var r;
                  sub.deep = self.deep + 1;
                  sub.array_index = 0;
                  sub.array_tag = null;
                  sub.result = new Object();
                  if (args.mainindex >= 0) {
                    sub.mainindex_tag = args.mainindex;
                    r = sproto_decode(args.subtype, args.value, args.length, decode, sub);
                    if (r < 0 || r != args.length) {
                      return r;
                    }
                    value = sub.result;
                    break;
                  } else {
                    sub.mainindex_tag = -1;
                    sub.key_index = 0;
                    r = sproto_decode(args.subtype, args.value, args.length, decode, sub);
                    if (r < 0) {
                      return SPROTO_CB_ERROR;
                    }
                    if (r != args.length) return r;
                    value = sub.result;
                    break;
                  }
                }
              default:
                alert("Invalid type");
            }
            if (args.index > 0) {
              self.result[args.tagname][args.index - 1] = value;
            } else {
              self.result[args.tagname] = value;
            }
            return 0;
          }
          function querytype(sp, typename) {
            if (sp.tcache.has(typename)) {
              return sp.tcache.get(typename);
            }
            var typeinfo = sproto_type(sp, typename);
            if (typeinfo) {
              sp.tcache.set(typename, typeinfo);
              return typeinfo;
            }
            return null;
          }
          function protocol(sp, pname) {
            var tag = null;
            var name = null;
            if (typeof pname == "number") {
              tag = pname;
              name = sproto_protoname(sp, pname);
              if (!name) return null;
            } else {
              tag = sproto_prototag(sp, pname);
              name = pname;
              if (tag === -1) return null;
            }
            var request = sproto_protoquery(sp, tag, SPROTO_REQUEST);
            var response = sproto_protoquery(sp, tag, SPROTO_RESPONSE);
            return {
              tag: tag,
              name: name,
              request: request,
              response: response
            };
          }
          function queryproto(sp, pname) {
            if (sp.pcache.has(pname)) {
              return sp.pcache.get(pname);
            }
            var protoinfo = protocol(sp, pname);
            if (protoinfo) {
              sp.pcache.set(protoinfo.name, protoinfo);
              sp.pcache.set(protoinfo.tag, protoinfo);
              return protoinfo;
            }
            return null;
          }
          sp.queryproto = function (protocolName) {
            return queryproto(sp, protocolName);
          };
          sp.dump = function () {
            sproto_dump(this);
          };
          sp.objlen = function (type, inbuf) {
            var st = null;
            if (typeof type === "string" || typeof type === "number") {
              st = querytype(sp, type);
              if (st == null) {
                return null;
              }
            } else {
              st = type;
            }
            var ud = new Object();
            ud.array_tag = null;
            ud.deep = 0;
            ud.result = new Object();
            return sproto_decode(st, inbuf, inbuf.length, decode, ud);
          };
          sp.encode = function (type, indata) {
            var self = new Object();
            var st = null;
            if (typeof type === "string" || typeof type === "number") {
              st = querytype(sp, type);
              if (st == null) return null;
            } else {
              st = type;
            }
            var tbl_index = 2;
            var enbuffer = new Array();
            var buffer_idx = 0;
            self.st = st;
            self.tbl_index = tbl_index;
            self.indata = indata;
            for (;;) {
              self.array_tag = null;
              self.array_index = 0;
              self.deep = 0;
              self.iter_index = tbl_index + 1;
              var r = sproto_encode(st, enbuffer, buffer_idx, encode, self);
              if (r < 0) {
                return null;
              } else {
                return enbuffer;
              }
            }
          };
          sp.decode = function (type, inbuf) {
            var st = null;
            if (typeof type === "string" || typeof type === "number") {
              st = querytype(sp, type);
              if (st == null) {
                return null;
              }
            } else {
              st = type;
            }
            var buffer = inbuf;
            var sz = inbuf.length;
            var ud = new Object();
            ud.array_tag = null;
            ud.deep = 0;
            ud.result = new Object();
            var r = sproto_decode(st, buffer, sz, decode, ud);
            if (r < 0) {
              return null;
            }
            return ud.result;
          };
          sp.pack = function (inbuf) {
            return t.pack(inbuf);
          };
          sp.unpack = function (inbuf) {
            return t.unpack(inbuf);
          };
          sp.pencode = function (type, inbuf) {
            var obuf = sp.encode(type, inbuf);
            if (obuf == null) {
              return null;
            }
            return sp.pack(obuf);
          };
          sp.pdecode = function (type, inbuf) {
            var obuf = sp.unpack(inbuf);
            if (obuf == null) {
              return null;
            }
            return sp.decode(type, obuf);
          };
          sp.host = function (packagename) {
            function cla(packagename) {
              packagename = packagename ? packagename : "package";
              this.proto = sp;
              this["package"] = querytype(sp, packagename);
              this["package"] = this["package"] ? this["package"] : "package";
              this.session = {};
            }
            cla.prototype = host;
            return new cla(packagename);
          };
          host.attach = function (sp) {
            this.attachsp = sp;
            var self = this;
            return function (name, args, session) {
              var proto = queryproto(sp, name);
              header_tmp.type = proto.tag;
              header_tmp.session = session;
              var headerbuffer = sp.encode(self["package"], header_tmp);
              if (session) {
                self.session[session] = proto.response ? {
                  response: proto.response,
                  name: name
                } : true;
              }
              if (args) {
                var databuffer = sp.encode(proto.request, args);
                return sp.pack(netutils.arrayconcat(headerbuffer, databuffer));
              } else {
                return sp.pack(headerbuffer);
              }
            };
          };
          function gen_response(self, response, session) {
            return function (args) {
              header_tmp.type = null;
              header_tmp.session = session;
              var headerbuffer = self.proto.encode(self["package"], header_tmp);
              if (response) {
                var databuffer = self.proto.encode(response, args);
                return self.proto.pack(netutils.arrayconcat(headerbuffer, databuffer));
              } else {
                return self.proto.pack(headerbuffer);
              }
            };
          }
          host.dispatch = function (buffer) {
            var sp = this.proto;
            var bin = sp.unpack(buffer);
            header_tmp.type = null;
            header_tmp.session = null;
            header_tmp = sp.decode(this["package"], bin);
            var used_sz = sp.objlen(this["package"], bin);
            var leftbuffer = bin.slice(used_sz, bin.length);
            if (header_tmp.type) {
              var proto = queryproto(sp, header_tmp.type);
              var result;
              if (proto.request) {
                result = sp.decode(proto.request, leftbuffer);
              }
              if (header_tmp.session) {
                return {
                  type: "REQUEST",
                  pname: proto.name,
                  result: result,
                  responseFunc: gen_response(this, proto.response, header_tmp.session),
                  session: header_tmp.session
                };
              } else {
                return {
                  type: "REQUEST",
                  pname: proto.name,
                  result: result
                };
              }
            } else {
              sp = this.attachsp;
              var session = header_tmp.session;
              var response = this.session[session];
              delete this.session[session];
              if (response === true) {
                return {
                  type: "RESPONSE",
                  session: session
                };
              } else {
                var result = sp.decode(response.response, leftbuffer);
                return {
                  type: "RESPONSE",
                  session: session,
                  result: result,
                  name: response.name
                };
              }
            }
          };
          return sp;
        };
        return t;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/StorageManager.ts", ['cc', './env', './EncryptUtil.ts'], function (exports) {
  var cclegacy, sys, PREVIEW, EncryptUtil;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
      sys = module.sys;
    }, function (module) {
      PREVIEW = module.PREVIEW;
    }, function (module) {
      EncryptUtil = module.EncryptUtil;
    }],
    execute: function () {
      cclegacy._RF.push({}, "21180By0NJA/LIiJF8TfT+y", "StorageManager", undefined);

      /** 本地存储 */
      var StorageManager = exports('StorageManager', /*#__PURE__*/function () {
        function StorageManager() {
          this._key = null;
          this._iv = null;
          this._id = "";
        }
        var _proto = StorageManager.prototype;
        /**
         * 初始化密钥
         * @param key aes加密的key
         * @param iv  aes加密的iv
         */
        _proto.init = function init(key, iv) {
          EncryptUtil.initCrypto(key, iv);
          this._key = EncryptUtil.md5(key);
          this._iv = EncryptUtil.md5(iv);
        }

        /**
         * 设置用户唯一标识
         * @param id
         */;
        _proto.setUser = function setUser(id) {
          this._id = id;
        }

        /**
         * 存储本地数据
         * @param key 存储key
         * @param value 存储值
         * @returns
         */;
        _proto.set = function set(key, value) {
          var keywords = key + "_" + this._id;
          if (null == key) {
            console.error("存储的key不能为空");
            return;
          }
          {
            keywords = EncryptUtil.md5(keywords);
          }
          if (null == value) {
            console.warn("存储的值为空，则直接移除该存储");
            this.remove(key);
            return;
          }
          if (typeof value === 'function') {
            console.error("储存的值不能为方法");
            return;
          }
          if (typeof value === 'object') {
            try {
              value = JSON.stringify(value);
            } catch (e) {
              console.error("\u89E3\u6790\u5931\u8D25\uFF0Cstr = " + value);
              return;
            }
          } else if (typeof value === 'number') {
            value = value + "";
          }
          if (null != this._key && null != this._iv) {
            value = EncryptUtil.aesEncrypt("" + value, this._key, this._iv);
          }
          sys.localStorage.setItem(keywords, value);
        }

        /**
         * 获取指定关键字的数据
         * @param key          获取的关键字
         * @param defaultValue 获取的默认值
         * @returns
         */;
        _proto.get = function get(key, defaultValue) {
          if (defaultValue === void 0) {
            defaultValue = "";
          }
          if (null == key) {
            console.error("存储的key不能为空");
            return null;
          }
          var rawKey = key + "_" + this._id;
          var storageKey = rawKey;
          {
            storageKey = EncryptUtil.md5(rawKey);
          }
          var str = sys.localStorage.getItem(storageKey);
          if (null != str && '' !== str && !PREVIEW && null != this._key && null != this._iv) {
            str = EncryptUtil.aesDecrypt(str, this._key, this._iv);
            if (str == null || str === '') {
              sys.localStorage.removeItem(storageKey);
              return defaultValue;
            }
          }
          if (null === str) {
            return defaultValue;
          }
          return str;
        }

        /** 获取指定关键字的数值 */;
        _proto.getNumber = function getNumber(key, defaultValue) {
          if (defaultValue === void 0) {
            defaultValue = 0;
          }
          var r = this.get(key);
          if (r == "0") {
            return Number(r);
          }
          return Number(r) || defaultValue;
        }

        /** 获取指定关键字的布尔值 */;
        _proto.getBoolean = function getBoolean(key) {
          var r = this.get(key);
          return Boolean(r) || false;
        }

        /** 获取指定关键字的JSON对象 */;
        _proto.getJson = function getJson(key, defaultValue) {
          var r = this.get(key);
          return r && JSON.parse(r) || defaultValue;
        }

        /**
         * 删除指定关键字的数据
         * @param key 需要移除的关键字
         * @returns
         */;
        _proto.remove = function remove(key) {
          if (null == key) {
            console.error("存储的key不能为空");
            return;
          }
          var keywords = key + "_" + this._id;
          {
            keywords = EncryptUtil.md5(keywords);
          }
          sys.localStorage.removeItem(keywords);
        }

        /** 清空整个本地存储 */;
        _proto.clear = function clear() {
          sys.localStorage.clear();
        };
        return StorageManager;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/StringUtil.ts", ['cc', './Oops.ts'], function (exports) {
  var cclegacy, oops;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      cclegacy._RF.push({}, "aa8435LSBtAR5HPsje6IJ2w", "StringUtil", undefined);

      /** 字符串工具 */
      var StringUtil = exports('StringUtil', /*#__PURE__*/function () {
        function StringUtil() {}
        /** 获取一个唯一标识的字符串 */
        StringUtil.guid = function guid() {
          var guid = "";
          for (var i = 1; i <= 32; i++) {
            var n = Math.floor(Math.random() * 16.0).toString(16);
            guid += n;
            if (i == 8 || i == 12 || i == 16 || i == 20) guid += "-";
          }
          return guid;
        }

        /**
         * 转美式计数字符串
         * @param value 数字
         * @example
         * 123456789 = 123,456,789
         */;
        StringUtil.numberTotPermil = function numberTotPermil(value) {
          return value.toLocaleString();
        }

        /** 
         * 转英文单位计数
         * @param value 数字
         * @param fixed 保留小数位数
         * @example
         * 12345 = 12.35K
         */;
        StringUtil.numberToThousand = function numberToThousand(value, fixed) {
          if (fixed === void 0) {
            fixed = 2;
          }
          var k = 1000;
          var isNegative = false;
          if (value < 0) {
            value = -value;
            isNegative = true;
          }
          var sizes = ['', 'K', 'M', 'B'];
          if (value < k) {
            // return value.toString();
            if (isNegative) {
              if (Number.isInteger(value)) {
                return "-" + value.toString();
              } else {
                return "-" + value.toFixed(fixed);
              }
            } else {
              if (Number.isInteger(value)) {
                return value.toString();
              } else {
                return value.toFixed(fixed);
              }
            }
          } else {
            var i = Math.floor(Math.log(value) / Math.log(k));
            if (i > sizes.length - 1) i = sizes.length - 1;
            var r = value / Math.pow(k, i);
            if (isNegative) {
              if (Number.isInteger(r)) return "-" + r.toString() + sizes[i];else return "-" + r.toFixed(fixed) + sizes[i];
            } else {
              if (Number.isInteger(r)) return r.toString() + sizes[i];else return r.toFixed(fixed) + sizes[i];
            }
          }
        }

        /** 
         * 转中文单位计数
         * @param value 数字
         * @param fixed 保留小数位数
         * @example
         * 12345 = 1.23万
         */;
        StringUtil.numberToTenThousand = function numberToTenThousand(value, fixed) {
          if (fixed === void 0) {
            fixed = 2;
          }
          var k = 10000;
          var isNegative = false;
          if (value < 0) {
            value = -value;
            isNegative = true;
          }
          var sizes = ['', '万', '亿', '万亿'];
          if (value < k) {
            // const result = value.toFixed(fixed);
            // if (result.match(/\.0+$/)) {
            //     return Math.floor(num / 1_000_000).toString();
            // }
            if (isNegative) {
              if (Number.isInteger(value)) {
                return "-" + value.toString();
              } else {
                return "-" + value.toFixed(fixed);
              }
            } else {
              if (Number.isInteger(value)) {
                return value.toString();
              } else {
                return value.toFixed(fixed);
              }
            }
          } else {
            var i = Math.floor(Math.log(value) / Math.log(k));
            if (i > sizes.length - 1) i = sizes.length - 1;
            if (isNegative) return "-" + (value / Math.pow(k, i)).toFixed(fixed) + sizes[i];
            return (value / Math.pow(k, i)).toFixed(fixed) + sizes[i];
          }
        };
        StringUtil.numberToUnit = function numberToUnit(value, fixed) {
          if (fixed === void 0) {
            fixed = 2;
          }
          if (oops.language.current == "zh") return this.numberToTenThousand(value, fixed);else return this.numberToThousand(value, fixed);
        }

        /**
         * 时间格式化
         * @param date  时间对象
         * @param fmt   格式化字符(yyyy-MM-dd hh:mm:ss S)
         */;
        StringUtil.format = function format(date, fmt) {
          var o = {
            "M+": date.getMonth() + 1,
            // 月份 
            "d+": date.getDate(),
            // 日 
            "h+": date.getHours(),
            // 小时 
            "m+": date.getMinutes(),
            // 分 
            "s+": date.getSeconds(),
            // 秒 
            "q+": Math.floor((date.getMonth() + 3) / 3),
            // 季度 
            "S": date.getMilliseconds() // 毫秒 
          };

          if (/(y+)/.test(fmt)) {
            fmt = fmt.replace(RegExp.$1, (date.getFullYear() + "").substr(4 - RegExp.$1.length));
          }
          for (var k in o) {
            if (new RegExp("(" + k + ")").test(fmt)) {
              fmt = fmt.replace(RegExp.$1, RegExp.$1.length == 1 ? o[k] : ("00" + o[k]).substr(("" + o[k]).length));
            }
          }
          return fmt;
        }

        /**
         * "," 分割字符串成数组
         * @param str 字符串
         */;
        StringUtil.stringToArray1 = function stringToArray1(str) {
          if (str == "") {
            return [];
          }
          return str.split(",");
        }

        /** 
         * "|" 分割字符串成数组 
         * @param str 字符串
         */;
        StringUtil.stringToArray2 = function stringToArray2(str) {
          if (str == "") {
            return [];
          }
          return str.split("|");
        }

        /** 
         * ":" 分割字符串成数组
         * @param str 字符串
         */;
        StringUtil.stringToArray3 = function stringToArray3(str) {
          if (str == "") {
            return [];
          }
          return str.split(":");
        }

        /** 
         * ";" 分割字符串成数组 
         * @param str 字符串
         */;
        StringUtil.stringToArray4 = function stringToArray4(str) {
          if (str == "") {
            return [];
          }
          return str.split(";");
        }

        /**
         * 字符串截取
         * @param str     字符串
         * @param n       截取长度
         * @param showdot 是否把截取的部分用省略号代替
         */;
        StringUtil.sub = function sub(str, n, showdot) {
          if (showdot === void 0) {
            showdot = false;
          }
          var r = /[^\x00-\xff]/g;
          if (str.replace(r, "mm").length <= n) {
            return str;
          }
          var m = Math.floor(n / 2);
          for (var i = m; i < str.length; i++) {
            if (str.substr(0, i).replace(r, "mm").length >= n) {
              if (showdot) {
                return str.substr(0, i) + "...";
              } else {
                return str.substr(0, i);
              }
            }
          }
          return str;
        }

        /**
         * 计算字符串长度，中文算两个字节
         * @param str 字符串
         */;
        StringUtil.stringLen = function stringLen(str) {
          var realLength = 0,
            len = str.length,
            charCode = -1;
          for (var i = 0; i < len; i++) {
            charCode = str.charCodeAt(i);
            if (charCode >= 0 && charCode <= 128) realLength += 1;else realLength += 2;
          }
          return realLength;
        }

        /*
        *let str:string = StringUtil.stringFormat("我是{0},{1},{2}","1","2","3");
        */;
        StringUtil.stringFormat = function stringFormat(str) {
          for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
            args[_key - 1] = arguments[_key];
          }
          return str.replace(/{(\d+)}/gm, function (ms, p1) {
            return typeof args[p1] == 'undefined' ? ms : args[p1];
          });
        }

        /**
        * 字符串截取
        * @param str     字符串
        * @param start   截取开始
        * @param end     截取结束
        * @param omit    代替截取的部分
        */;
        StringUtil.subOmitShow = function subOmitShow(str, start, end, omit) {
          var r = /[^\x00-\xff]/g;
          if (str.replace(r, "mm").length <= start) {
            return str;
          }
          if (str.replace(r, "mm").length <= end) {
            return str;
          }
          if (end - start < 1) {
            return str;
          }
          for (var i = start; i < str.length; i++) {
            if (str.substr(0, i).replace(r, "mm").length >= start) {
              if (str.substr(0, i).replace(r, "mm").length <= end) {
                var endstr = str.substr(0, i) + omit + str.charAt(str.length - 1);
                return endstr;
              } else {
                var endstr = str.substr(0, i) + omit;
                return endstr;
              }
            }
          }
          return str;
        };
        StringUtil.encodeNickName = function encodeNickName(nickname) {
          var str_len = StringUtil.stringLen(nickname);
          if (str_len <= 1) {
            return nickname + "*";
          }
          var start = 1;
          var end = str_len - 1;
          var omit = "*";
          return StringUtil.subOmitShow(nickname, start, end, omit);
        }

        //str 需要截断的字符串
        //maxChars 保留的汉字长度
        //suffix 添加的后缀 （注意，如果后缀不为null或者'' ，则要占用一个汉字的位置,具体看下方的示例代码)
        ;

        StringUtil.strClamp = function strClamp(str, maxChars, suffix) {
          var toCodePoint = function toCodePoint(unicodeSurrogates) {
            var r = [],
              c = 0,
              p = 0,
              i = 0;
            while (i < unicodeSurrogates.length) {
              var pos = i;
              c = unicodeSurrogates.charCodeAt(i++); //返回位置的字符的 Unicode 编码 
              if (c == 0xfe0f) {
                continue;
              }
              if (p) {
                var value = 0x10000 + (p - 0xD800 << 10) + (c - 0xDC00);
                r.push({
                  v: value,
                  pos: pos
                }); //计算4字节的unicode
                p = 0;
              } else if (0xD800 <= c && c <= 0xDBFF) {
                p = c; //如果unicode编码在oxD800-0xDBff之间，则需要与后一个字符放在一起
              } else {
                r.push({
                  v: c,
                  pos: pos
                }); //如果是2字节，直接将码点转为对应的十六进制形式
              }
            }

            return r;
          };
          suffix = suffix == null ? '...' : suffix;
          maxChars *= 2;
          var codeArr = toCodePoint(str);
          var numChar = 0;
          var index = 0;
          for (var i = 0; i < codeArr.length; ++i) {
            var code = codeArr[i].v;
            var add = 1;
            if (code >= 128) {
              add = 2;
            }
            //如果超过了限制，则按上一个为准
            if (numChar + add > maxChars) {
              break;
            }
            index = i;
            //累加
            numChar += add;
          }
          if (codeArr.length - 1 == index) {
            return str;
          }
          var more = suffix ? 1 : 0;
          return str.substring(0, codeArr[index - more].pos + 1) + suffix;
        };
        StringUtil.parseUrl = function parseUrl(url) {
          var u = url.split("?");
          if (typeof u[1] == "string") {
            u = u[1].split("&");
            var get = {};
            for (var i = 0, l = u.length; i < l; ++i) {
              var j = u[i];
              var x = j.indexOf("=");
              if (x < 0) {
                continue;
              }
              var key = j.substring(0, x);
              var value = j.substring(x + 1);
              get[decodeURIComponent(key)] = value && decodeURIComponent(value);
            }
            return get;
          } else {
            return {};
          }
        };
        StringUtil.startsWith = function startsWith(text, prefix) {
          return text.slice(0, prefix.length) == prefix;
        };
        StringUtil.endsWith = function endsWith(text, suffix) {
          return text.slice(-suffix.length) == text;
        };
        return StringUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Timer.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _createClass, cclegacy;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "4222240kmpBIYv5W3cAlEVr", "Timer", undefined);
      /**
       * 定时跳动组件 
       * @example
          export class Test extends Component {
              // 创建一个定时跳动组件
              private timer: Timer = new Timer(1);
                update(dt: number) {
                  if (this.timer.update(this.dt)) {
                      oops.log.logView("每一秒触发一次");
                  }
              }
          }
       */
      var Timer = exports('Timer', /*#__PURE__*/function () {
        function Timer(step) {
          if (step === void 0) {
            step = 0;
          }
          this.callback = null;
          this._elapsedTime = 0;
          this._step = -1;
          this.step = step;
        }
        var _proto = Timer.prototype;
        _proto.update = function update(dt) {
          if (this.step <= 0) return false;
          this._elapsedTime += dt;
          if (this._elapsedTime >= this._step) {
            var _this$callback;
            this._elapsedTime -= this._step;
            (_this$callback = this.callback) == null || _this$callback.call(this);
            return true;
          }
          return false;
        };
        _proto.reset = function reset() {
          this._elapsedTime = 0;
        };
        _proto.stop = function stop() {
          this._elapsedTime = 0;
          this.step = -1;
        };
        _createClass(Timer, [{
          key: "elapsedTime",
          get: function get() {
            return this._elapsedTime;
          }
        }, {
          key: "step",
          get: /** 触发间隔时间（秒） */
          function get() {
            return this._step;
          },
          set: function set(step) {
            this._step = step; // 每次修改时间
            this._elapsedTime = 0; // 逝去时间
          }
        }, {
          key: "progress",
          get: function get() {
            return this._elapsedTime / this._step;
          }
        }]);
        return Timer;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/TimerManager.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './StringUtil.ts', './Timer.ts'], function (exports) {
  var _inheritsLoose, cclegacy, Component, StringUtil, Timer;
  return {
    setters: [function (module) {
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      Component = module.Component;
    }, function (module) {
      StringUtil = module.StringUtil;
    }, function (module) {
      Timer = module.Timer;
    }],
    execute: function () {
      cclegacy._RF.push({}, "0f34blvE7VPX6Tiw+Btlfk1", "TimerManager", undefined);

      /** 时间管理 */
      var TimerManager = exports('TimerManager', /*#__PURE__*/function (_Component) {
        _inheritsLoose(TimerManager, _Component);
        function TimerManager() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          /** 倒计时数据 */
          _this.times = {};
          /** 当前游戏进入的时间毫秒值 */
          _this.initTime = new Date().getTime();
          /** 服务器时间与本地时间同步 */
          _this.serverTime = 0;
          return _this;
        }
        var _proto = TimerManager.prototype;
        _proto.update = function update(dt) {
          // 后台管理倒计时完成事件
          for (var key in this.times) {
            var data = this.times[key];
            var timer = data.timer;
            if (timer.update(dt)) {
              if (data.object[data.field] > 0) {
                data.object[data.field]--;

                // 倒计时结束触发
                if (data.object[data.field] == 0) {
                  this.onTimerComplete(data);
                }
                // 触发每秒回调事件  
                else if (data.onSecond) {
                  data.onSecond.call(data.object);
                }
              }
            }
          }
        }

        /** 触发倒计时完成事件 */;
        _proto.onTimerComplete = function onTimerComplete(data) {
          if (data.onComplete) data.onComplete.call(data.object);
          if (data.event) this.node.dispatchEvent(data.event);
          delete this.times[data.id];
        }

        /**
         * 在指定对象上注册一个倒计时的回调管理器
         * @param object        注册定时器的对象
         * @param field         时间字段
         * @param onSecond      每秒事件
         * @param onComplete    倒计时完成事件
         * @returns 
         * @example
        export class Test extends Component {
            private timeId!: string;
            
            start() {
                // 在指定对象上注册一个倒计时的回调管理器
                this.timeId = oops.timer.register(this, "countDown", this.onSecond, this.onComplete);
            }
            
            private onSecond() {
                console.log("每秒触发一次");
            }
              private onComplete() {
                console.log("倒计时完成触发");
            }
        }
         */;
        _proto.register = function register(object, field, onSecond, onComplete) {
          var timer = new Timer();
          timer.step = 1;
          var data = {};
          data.id = StringUtil.guid();
          data.timer = timer;
          data.object = object; // 管理对象
          data.field = field; // 时间字段
          data.onSecond = onSecond; // 每秒事件
          data.onComplete = onComplete; // 倒计时完成事件
          this.times[data.id] = data;
          return data.id;
        }

        /** 
         * 在指定对象上注销一个倒计时的回调管理器 
         * @param id         时间对象唯一表示
         * @example
        export class Test extends Component {
            private timeId!: string;
              start() {
                this.timeId = oops.timer.register(this, "countDown", this.onSecond, this.onComplete);
            }
              onDestroy() {
                // 在指定对象上注销一个倒计时的回调管理器
                oops.timer.unRegister(this.timeId);
            }
        }
         */;
        _proto.unRegister = function unRegister(id) {
          if (this.times[id]) delete this.times[id];
        }

        /**
         * 服务器时间与本地时间同步
         * @param val   服务器时间刻度
         * 
         */;
        _proto.setServerTime = function setServerTime(val) {
          if (val) {
            this.initTime = this.getLocalTime();
            this.serverTime = val;
          }
          return this.serverTime;
        };
        _proto.setServerInit = function setServerInit() {
          this.initTime = this.getLocalTime();
        };
        _proto.getServerTime = function getServerTime() {
          return this.serverTime + this.getTime() / 1000;
        }

        /**
         * 格式化日期显示
         * @param format 格式化字符串（例：yyyy-MM-dd hh:mm:ss）
         * @param date   时间对象
         */;
        _proto.format = function format(_format, date) {
          var o = {
            "M+": date.getMonth() + 1,
            // month 
            "d+": date.getDate(),
            // day 
            "h+": date.getHours(),
            // hour 
            "m+": date.getMinutes(),
            // minute 
            "s+": date.getSeconds(),
            // second 
            "q+": Math.floor((date.getMonth() + 3) / 3),
            // quarter 
            "S": date.getMilliseconds() // millisecond 
          };

          if (/(y+)/.test(_format)) {
            _format = _format.replace(RegExp.$1, (date.getFullYear() + "").substr(4 - RegExp.$1.length));
          }
          for (var k in o) {
            if (new RegExp("(" + k + ")").test(_format)) {
              _format = _format.replace(RegExp.$1, RegExp.$1.length == 1 ? o[k] : ("00" + o[k]).substr(("" + o[k]).length));
            }
          }
          return _format;
        }

        /** 获取游戏开始到现在逝去的时间 */;
        _proto.getTime = function getTime() {
          return this.getLocalTime() - this.initTime;
        }

        /** 获取本地时间刻度 */;
        _proto.getLocalTime = function getLocalTime() {
          return Date.now();
        }

        /** 游戏最小化时记录时间数据 */;
        _proto.save = function save() {
          for (var key in this.times) {
            this.times[key].startTime = this.getTime();
          }
        }

        /** 游戏最大化时回复时间数据 */;
        _proto.load = function load() {
          for (var key in this.times) {
            var interval = Math.floor((this.getTime() - (this.times[key].startTime || this.getTime())) / 1000);
            var data = this.times[key];
            data.object[data.field] = data.object[data.field] - interval;
            if (data.object[data.field] < 0) {
              data.object[data.field] = 0;
              this.onTimerComplete(data);
            }
            this.times[key].startTime = null;
          }
        };
        return TimerManager;
      }(Component));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/TimeUtil.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _asyncToGenerator, _regeneratorRuntime, cclegacy;
  return {
    setters: [function (module) {
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "3cb23VA/DhFk6CI2R5uu1au", "TimeUtil", undefined);
      /** 时间工具 */
      var TimeUtil = exports('TimeUtil', /*#__PURE__*/function () {
        function TimeUtil() {}
        /**
         * 间隔天数
         * @param time1 开始时间
         * @param time2 结束时间
         * @returns
         */
        TimeUtil.daysBetween = function daysBetween(time1, time2) {
          if (time2 == undefined) {
            time2 = +new Date();
          }
          var startDate = new Date(time1).toLocaleDateString();
          var endDate = new Date(time2).toLocaleDateString();
          var startTime = new Date(startDate).getTime();
          var endTime = new Date(endDate).getTime();
          return Math.abs(startTime - endTime) / (1000 * 60 * 60 * 24);
        }

        /** 间隔秒数，时间顺序无要求，最后会获取绝对值 */;
        TimeUtil.secsBetween = function secsBetween(time1, time2) {
          var dates = Math.abs(time2 - time1) / 1000;
          dates = Math.floor(dates) + 1;
          return dates;
        }

        /**
         * 代码休眠时间
         * @param ms 毫秒
         */;
        TimeUtil.sleep = /*#__PURE__*/
        function () {
          var _sleep = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(ms) {
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  return _context.abrupt("return", new Promise(function (resolve) {
                    setTimeout(function () {
                      resolve();
                    }, ms);
                  }));
                case 1:
                case "end":
                  return _context.stop();
              }
            }, _callee);
          }));
          function sleep(_x) {
            return _sleep.apply(this, arguments);
          }
          return sleep;
        }();
        return TimeUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ToggleGroup.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createForOfIteratorHelperLoose, _createClass, cclegacy, _decorator, Label, ToggleContainer;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Label = module.Label;
      ToggleContainer = module.ToggleContainer;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _class, _class2, _descriptor, _descriptor2;
      cclegacy._RF.push({}, "8e8898ZPohFRJtgYKmflHdH", "ToggleGroup", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;
      var ToggleGroup = exports('ToggleGroup', (_dec = ccclass('ToggleGroup'), _dec2 = menu("ui/ToggleGroup"), _dec3 = property(Label), _dec4 = property(Label), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_ToggleContainer) {
        _inheritsLoose(ToggleGroup, _ToggleContainer);
        function ToggleGroup() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _ToggleContainer.call.apply(_ToggleContainer, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "commonLabel", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "toggleLabel", _descriptor2, _assertThisInitialized(_this));
          _this._selectedIndex = 0;
          // 选中的索引
          _this.onClickToggleCb = void 0;
          return _this;
        }
        var _proto = ToggleGroup.prototype;
        _proto.onLoad = function onLoad() {
          for (var _iterator = _createForOfIteratorHelperLoose(this.toggleItems), _step; !(_step = _iterator()).done;) {
            var toggleItem = _step.value;
            if (toggleItem.isChecked) {
              this._selectedIndex = this.toggleItems.indexOf(toggleItem);
              break;
            }
          }
        };
        _proto.onClickToggle = function onClickToggle(toggle, customData) {
          var index = this.toggleItems.indexOf(toggle);
          if (index > -1 && this._selectedIndex !== index) {
            if (toggle.isChecked) {
              this._selectedIndex = index;
            } else {
              this._selectedIndex = -1;
            }
          }
          if (this.onClickToggleCb != null) {
            this.onClickToggleCb();
          }
        };
        _proto.updateToggleLabel = function updateToggleLabel(index, label) {
          if (this.toggleLabel[index] != null) {
            this.toggleLabel[index].string = label;
          }
          if (this.commonLabel[index] != null) {
            this.commonLabel[index].string = label;
          }
        };
        _createClass(ToggleGroup, [{
          key: "selectedIndex",
          get: function get() {
            return this._selectedIndex;
          },
          set: function set(value) {
            if (this._selectedIndex == value) {
              return;
            }
            this._selectedIndex = value;
            this.toggleItems[value].isChecked = true;
          }
        }]);
        return ToggleGroup;
      }(ToggleContainer), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "commonLabel", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "toggleLabel", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/UIDef.ts", ['cc', './UIInfo.ts', './UILayer.ts', './Constant.ts'], function (exports) {
  var cclegacy, UIInfo, GameUILayers, Constant;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      UIInfo = module.UIInfo;
    }, function (module) {
      GameUILayers = module.GameUILayers;
    }, function (module) {
      Constant = module.Constant;
    }],
    execute: function () {
      cclegacy._RF.push({}, "79313i79kVMyoYzC7FsGzpG", "UIDef", undefined);

      //UI的定义
      var UIDef = exports('UIDef', function UIDef() {});
      //Loading bundle
      UIDef.Prompt = new UIInfo("ui/PromptPanel", GameUILayers.OVERLAY, Constant.bundle_type.loading);
      //提示弹框界面
      UIDef.Toast = new UIInfo("ui/ToastPanel", GameUILayers.OVERLAY, Constant.bundle_type.loading, false);
      //提示横条界面（须在 LOADING 之上，否则 Loading 页看不见）
      UIDef.Waiting = new UIInfo("ui/WaitingPanel", GameUILayers.LOADING, Constant.bundle_type.loading);
      //等待界面
      UIDef.UILoading = new UIInfo("ui/LoadingPanel", GameUILayers.LOADING, Constant.bundle_type.loading);
      //加载界面
      UIDef.Notice = new UIInfo("ui/NoticePanel", GameUILayers.POPUP1, Constant.bundle_type.loading);
      //公告界面
      UIDef.UILogin = new UIInfo("ui/LoginPanel", GameUILayers.GAME, Constant.bundle_type.loading);
      //登录界面
      UIDef.NetDisconnect = new UIInfo("ui/NetDisconnectPanel", GameUILayers.OVERLAY, Constant.bundle_type.loading);
      //断线重连
      //Farm bundle
      UIDef.RechargePanel = new UIInfo("ui/RechargePanel", GameUILayers.NOTICE, Constant.bundle_type.Farm);
      //充值界面
      UIDef.Reward = new UIInfo("ui/RewardPanel", GameUILayers.POPUP2, Constant.bundle_type.Farm);
      //奖励界面
      UIDef.Guide = new UIInfo("ui/GuidePanel", GameUILayers.ALERT, Constant.bundle_type.Farm);
      //引导界面
      UIDef.Farm = new UIInfo("ui/FarmPanel", GameUILayers.GAME, Constant.bundle_type.Farm);
      //农场界面
      UIDef.FarmSellAllLand = new UIInfo("ui/FarmSellAllLandPanel", GameUILayers.POPUP1, Constant.bundle_type.Farm);
      //出售所有土地界面（本金保护）
      UIDef.FarmRank = new UIInfo("ui/FarmRankPanel", GameUILayers.HUD, Constant.bundle_type.Farm, false);
      //农场排行榜界面
      UIDef.FarmInvite = new UIInfo("ui/InvitePanel", GameUILayers.GAME, Constant.bundle_type.Farm, false);
      //农场邀请面板
      UIDef.UpgradeLand = new UIInfo("ui/UpgradeLandPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);
      //升级土地界面
      UIDef.FarmSeedShop = new UIInfo("ui/FarmSeedShopPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);
      //種子商店界面(種子簡介)
      UIDef.BuySeed = new UIInfo("ui/BuySeedPanel", GameUILayers.POPUP1, Constant.bundle_type.Farm);
      //購買種子界面(種子簡介)
      UIDef.FarmStrategy = new UIInfo("ui/FarmStrategyPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);
      //农场游戏攻略
      UIDef.BroadCast = new UIInfo("ui/BroadCastPanel", GameUILayers.NOTICE, Constant.bundle_type.Farm, false);
      //农场广播
      UIDef.FarmGuide = new UIInfo("ui/FarmGuidePanel", GameUILayers.GAME, Constant.bundle_type.Farm);
      //农场引导
      UIDef.GameHistory = new UIInfo("ui/GameHistoryPanel", GameUILayers.POPUP1, Constant.bundle_type.Farm);
      //游戏历史记录
      UIDef.FarmCommission = new UIInfo("ui/FarmCommissionPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);
      //农场佣金
      UIDef.FarmCommissionDetail = new UIInfo("ui/FarmCommissionDetailPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);
      //农场佣金详情
      UIDef.FarmShare = new UIInfo("ui/FarmSharePanel", GameUILayers.POPUP, Constant.bundle_type.Farm);
      //农场分享
      UIDef.FarmTask = new UIInfo("ui/FarmTaskPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);
      //农场任务
      UIDef.FarmRulePanel = new UIInfo("ui/FarmRulePanel", GameUILayers.POPUP2, Constant.bundle_type.Farm);
      //农场规则
      UIDef.FarmLevelUp = new UIInfo("ui/FarmLevelUpPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);
      //农场等级提升
      UIDef.FarmRewardPanel = new UIInfo("ui/FarmRewardPanel", GameUILayers.POPUP, Constant.bundle_type.Farm);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/UIInfo.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "863a217s8NE2ZgRjGSiXbYV", "UIInfo", undefined);
      var UIInfo = exports('UIInfo',
      //是否阻止点击事件

      function UIInfo(prefab, layer, bundleName, isBlock) {
        if (isBlock === void 0) {
          isBlock = true;
        }
        this.prefab = void 0;
        //UI的预制路径
        this.layer = void 0;
        //UI层级
        this.bundleName = void 0;
        //所属的bundle
        this.id = void 0;
        this.isBlock = void 0;
        this.prefab = prefab;
        this.layer = layer;
        this.bundleName = bundleName;
        this.id = UIInfo._idBase++;
        this.isBlock = isBlock;
      });
      UIInfo._idBase = 1;
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/UILayer.ts", ['cc'], function (exports) {
  var cclegacy;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }],
    execute: function () {
      cclegacy._RF.push({}, "e7fd8NpYutHi4+s1xK8LLr0", "UILayer", undefined);
      var GameUILayers = exports('GameUILayers', /*#__PURE__*/function (GameUILayers) {
        GameUILayers[GameUILayers["GAME"] = 0] = "GAME";
        GameUILayers[GameUILayers["JOY_STICK"] = 1] = "JOY_STICK";
        GameUILayers[GameUILayers["HUD"] = 2] = "HUD";
        GameUILayers[GameUILayers["POPUP"] = 3] = "POPUP";
        GameUILayers[GameUILayers["POPUP1"] = 4] = "POPUP1";
        GameUILayers[GameUILayers["POPUP2"] = 5] = "POPUP2";
        GameUILayers[GameUILayers["ALERT"] = 6] = "ALERT";
        GameUILayers[GameUILayers["NOTICE"] = 7] = "NOTICE";
        GameUILayers[GameUILayers["LOADING"] = 8] = "LOADING";
        GameUILayers[GameUILayers["OVERLAY"] = 9] = "OVERLAY";
        GameUILayers[GameUILayers["NUM"] = 10] = "NUM";
        return GameUILayers;
      }(GameUILayers || {}));
      var GameUILayerNames = exports('GameUILayerNames', ['game', 'joy_stick', 'hud', 'popup', 'popup1', 'popup2', 'alert', 'notice', 'loading', 'overlay']);
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/UIMgr.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Constant.ts', './GameComponent.ts', './Language.ts', './Oops.ts', './Variable.ts', './ResolutionAutoFit.ts'], function (exports) {
  var _createForOfIteratorHelperLoose, _createClass, _inheritsLoose, cclegacy, _decorator, error, Node, instantiate, director, UITransform, Canvas, screen, sys, view, macro, NodeEventType, Widget, assetManager, Prefab, BlockInputEvents, Animation, WebView, Constant, GameComponent, LanguageEvent, oops, Variable, ResolutionAutoFit;
  return {
    setters: [function (module) {
      _createForOfIteratorHelperLoose = module.createForOfIteratorHelperLoose;
      _createClass = module.createClass;
      _inheritsLoose = module.inheritsLoose;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      error = module.error;
      Node = module.Node;
      instantiate = module.instantiate;
      director = module.director;
      UITransform = module.UITransform;
      Canvas = module.Canvas;
      screen = module.screen;
      sys = module.sys;
      view = module.view;
      macro = module.macro;
      NodeEventType = module.NodeEventType;
      Widget = module.Widget;
      assetManager = module.assetManager;
      Prefab = module.Prefab;
      BlockInputEvents = module.BlockInputEvents;
      Animation = module.Animation;
      WebView = module.WebView;
    }, function (module) {
      Constant = module.Constant;
    }, function (module) {
      GameComponent = module.GameComponent;
    }, function (module) {
      LanguageEvent = module.LanguageEvent;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      Variable = module.Variable;
    }, function (module) {
      ResolutionAutoFit = module.ResolutionAutoFit;
    }],
    execute: function () {
      var _dec, _class2;
      cclegacy._RF.push({}, "2574fRJmA5ByqoDhY3AiRpc", "UIMgr", undefined);
      var ccclass = _decorator.ccclass;

      /** showUI 进行中的面板上下文（def.id -> ShowInfo） */

      /**
       * UI 管理器（单例）
       *
       * 职责：
       * - 初始化 UICanvas、ui_root、分层节点与安全区适配
       * - 按 UIInfo 加载 bundle / prefab，实例化 BasePanel 并挂载到指定 layer
       * - 面板显示、置顶、隐藏、hideAll，以及 prefab 引用计数（常驻面板除外）
       * - 可选 WebView 容器、PC 宽屏留白、全屏/竖屏策略
       */
      var UIMgr = exports('UIMgr', /*#__PURE__*/function () {
        function UIMgr() {
          //#endregion
          //#region 节点与层级
          this._uiCanvas = void 0;
          this._uiRoot = void 0;
          this._uiCamera = void 0;
          /** 已实例化面板实例（def.id -> BasePanel），hide 时移除 */
          this._panels = new Map();
          /** 显示流程中的面板上下文 */
          this._showUIDefs = new Map();
          /** 已完成 loadPrefabFinishDeal 的 def.id 标记 */
          this._showPanels = {};
          /**
           * @deprecated 历史遗留字段，当前未被读写，保留仅为与旧构建产物字段对齐。
           */
          this.layerBlocks = [];
          /** 关闭面板时不 decRef 的 prefab 名（全局提示类） */
          this._persistPrefab = ['PromptPanel', 'ToastPanel', 'WaitingPanel', 'LoadingPanel'];
          this.webviewRoot = void 0;
          this.webview = void 0;
        }
        var _proto = UIMgr.prototype;
        //#endregion
        //#region 初始化 setup
        /**
         * 初始化 UI 根节点与分层，仅可调用一次。
         * @param uiCanvas 场景中的 Canvas 节点或 UICanvas 预制
         * @param maxLayers  ui_layer 数量，与 GameUILayers 对应
         * @param layerNames 可选层级名（仅用于节点命名）
         */
        _proto.setup = function setup(uiCanvas, maxLayers, layerNames) {
          var _this = this;
          if (this._uiCanvas) {
            return;
          }
          if (!uiCanvas) {
            throw error('uiCanvas must be a Node or Prefab');
          }
          if (uiCanvas instanceof Node) {
            this._uiCanvas = uiCanvas;
          } else {
            this._uiCanvas = instantiate(uiCanvas);
            director.getScene().addChild(this._uiCanvas);
          }
          this._uiCanvas.name = 'UICanvas';
          director.addPersistRootNode(this._uiCanvas);
          var canvas = this._uiCanvas.getComponent(UITransform);
          this._uiCanvas.addComponent(ResolutionAutoFit);
          var canvasComp = this._uiCanvas.getComponent(Canvas);
          this._uiCamera = canvasComp.cameraComponent;
          layerNames || (layerNames = []);
          this._uiRoot = this.createFullScreenNode();
          this._uiRoot.name = 'ui_root';
          canvas.node.addChild(this._uiRoot);

          // 安全区统一在 ui_root 做 inset，避免每个弹窗单独适配
          this.applySafeAreaToRoot();
          screen.on('window-resize', function () {
            _this.applySafeAreaToRoot();
          });
          this.updatePCWidget(true);
          for (var i = 0; i < maxLayers; ++i) {
            var layerNode = this.createFullScreenNode();
            layerNode.name = 'ui_layer_' + (layerNames[i] ? layerNames[i] : i);
            this._uiRoot.addChild(layerNode);
          }
          this.requestFullScreen();
        }

        /** H5 仅竖屏；移动端尝试全屏 + 竖屏 */;
        _proto.requestFullScreen = function requestFullScreen() {
          if (sys.isBrowser) {
            view.setOrientation(macro.ORIENTATION_PORTRAIT);
            return;
          }
          if (sys.isMobile) {
            oops.log.logView("supportsFullScreen: " + screen.supportsFullScreen + ", ");
            view.setOrientation(macro.ORIENTATION_PORTRAIT);
            screen.requestFullScreen();
          }
        }

        /**
         * PC 宽屏（FIXED_HEIGHT）时在 ui_root 左右留白，避免 UI 贴边。
         * @param isAdjust true 时按 canvas 与 design 宽度差计算 offset
         */;
        _proto.updatePCWidget = function updatePCWidget(isAdjust) {
          var _this2 = this;
          if (!sys.isMobile) {
            var canvas = this._uiCanvas.getComponent(UITransform);
            var winSize = screen.windowSize;
            var drs = view.getDesignResolutionSize();
            var ratio = winSize.width / winSize.height;
            var drsRatio = drs.width / drs.height;
            if (ratio > drsRatio) {
              oops.log.logView('FIXED_HEIGHT');
              canvas.node.on(NodeEventType.SIZE_CHANGED, function () {
                oops.log.logView('canvas SIZE_CHANGED');
                var widget = _this2._uiRoot.getComponent(Widget);
                oops.log.logView("SIZE_CHANGED trans widht:" + canvas.width + ", height:" + canvas.height);
                oops.log.logView("scaleY:" + view.getScaleY() + ", scaleX:" + view.getScaleX() + ", canvas height:" + canvas.height + ",width:" + canvas.width);
                oops.log.logView("drs :" + drs.width + "," + drs.height);
                oops.log.logView("winSize heigh:" + winSize.height + ", width:" + winSize.width);
                var offset = Math.floor((canvas.width - drs.width) / 2);
                oops.log.logView("offset:" + offset);
                if (isAdjust) {
                  widget.left = offset;
                  widget.right = offset;
                } else {
                  widget.left = 0;
                  widget.right = 0;
                }
                widget.updateAlignment();
              });
            } else {
              oops.log.logView('FIXED_WIDTH');
            }
          }
        }
        //#endregion

        //#region 安全区与尺寸查询
        /**
         * 计算安全区 Insets（刘海/圆角/底部手势条等）。
         * 引擎不支持 getSafeAreaRect 时回退为 0 inset。
         */;
        _proto.getSafeAreaInsets = function getSafeAreaInsets() {
          var visible = view.getVisibleSize();
          var getSafeAreaRect = view.getSafeAreaRect;
          if (!getSafeAreaRect) {
            return {
              left: 0,
              right: 0,
              top: 0,
              bottom: 0,
              width: visible.width,
              height: visible.height
            };
          }
          var r = getSafeAreaRect();
          var left = Math.max(0, r.x);
          var bottom = Math.max(0, r.y);
          var right = Math.max(0, visible.width - (r.x + r.width));
          var top = Math.max(0, visible.height - (r.y + r.height));
          return {
            left: left,
            right: right,
            top: top,
            bottom: bottom,
            width: Math.max(0, visible.width - left - right),
            height: Math.max(0, visible.height - top - bottom)
          };
        }

        /** 将安全区 inset 应用到 ui_root 的 Widget */;
        _proto.applySafeAreaToRoot = function applySafeAreaToRoot() {
          if (!this._uiRoot) {
            return;
          }
          var widget = this._uiRoot.getComponent(Widget);
          if (!widget) {
            return;
          }
          var inset = this.getSafeAreaInsets();
          widget.left = inset.left;
          widget.right = inset.right;
          widget.top = inset.top;
          widget.bottom = inset.bottom;
          widget.updateAlignment();
        }

        /** 创建铺满 UICanvas 的全屏节点（带 Widget 四边对齐） */;
        _proto.createFullScreenNode = function createFullScreenNode() {
          var canvas = this._uiCanvas.getComponent(UITransform);
          var node = new Node();
          node.layer = this._uiCanvas.layer;
          var uiTransform = node.addComponent(UITransform);
          uiTransform.width = canvas.width;
          uiTransform.height = canvas.height;
          var widget = node.addComponent(Widget);
          widget.isAlignBottom = true;
          widget.isAlignTop = true;
          widget.isAlignLeft = true;
          widget.isAlignRight = true;
          widget.left = 0;
          widget.right = 0;
          widget.top = 0;
          widget.bottom = 0;
          return node;
        };
        _proto.getOrthoHeight = function getOrthoHeight() {
          return this._uiCamera.orthoHeight;
        };
        _proto.getCanvasHeight = function getCanvasHeight() {
          return this._uiCanvas.getComponent(UITransform).contentSize.height;
        }

        /** 遮罩等需要对齐整屏 Canvas 的节点可设为 Widget.target */;
        _proto.getCanvasNode = function getCanvasNode() {
          return this._uiCanvas;
        }

        /** 安全区内可用宽高，供 BasePanel.fitToSafeArea 使用 */;
        _proto.getSafeAreaSize = function getSafeAreaSize() {
          var inset = this.getSafeAreaInsets();
          return {
            width: inset.width,
            height: inset.height
          };
        };
        _proto.getLayerNode = function getLayerNode(layerIndex) {
          return this._uiRoot.children[layerIndex] || this._uiRoot;
        }
        //#endregion

        //#region 显示 / 隐藏
        ;

        _proto.isShowing = function isShowing(def) {
          return this._showUIDefs.has(def.id);
        };
        _proto.getUI = function getUI(def) {
          var info = this._showUIDefs.get(def.id);
          if (info != null && info.panel != null) {
            return info.panel;
          }
          return null;
        }

        /**
         * 显示 UI：按需 loadBundle → load prefab → 实例化 BasePanel。
         * 已显示时仅置顶 siblingIndex 并回调 cb。
         */;
        _proto.showUI = function showUI(def, args, cb, errCb) {
          var _this3 = this;
          var bundleName = def.bundleName;
          if (bundleName) {
            var _bundle = assetManager.getBundle(bundleName);
            if (!_bundle) {
              assetManager.loadBundle(bundleName, null, function (err, loadedBundle) {
                if (err) {
                  console.error(err);
                  errCb == null || errCb();
                  return;
                }
                _this3.showUI(def, args, cb, errCb);
              });
              return;
            }
          }
          var showInfo = this._showUIDefs.get(def.id);
          if (showInfo != null) {
            if (showInfo.panel != null) {
              var uiNode = showInfo.panel.node;
              if (uiNode == null || uiNode.parent == null) {
                return;
              }
              uiNode.setSiblingIndex(uiNode.parent.children.length);
              if (cb) {
                cb.apply(args, [showInfo.panel]);
              }
            }
            return;
          }
          showInfo = {
            def: def
          };
          this._showUIDefs.set(def.id, showInfo);
          var bundle = assetManager.getBundle(bundleName);
          showInfo.bundle = bundle;
          var cachedPrefab = bundle.get(def.prefab);
          if (cachedPrefab != null) {
            this.loadPrefabFinishDeal(def, cachedPrefab, args, cb);
            return;
          }
          bundle.load(def.prefab, Prefab, function (err, prefab) {
            if (err) {
              oops.log.logView(err);
              _this3._showUIDefs["delete"](def.id);
              errCb == null || errCb();
              return;
            }
            _this3.loadPrefabFinishDeal(def, prefab, args, cb);
          });
        }

        /** prefab 就绪后：实例化、挂层、init；非常驻 prefab addRef */;
        _proto.loadPrefabFinishDeal = function loadPrefabFinishDeal(def, prefab, args, cb) {
          var showInfo = this._showUIDefs.get(def.id);
          if (showInfo == null || showInfo.is_hide || this._showPanels[def.id] != null) {
            return;
          }
          this._showPanels[def.id] = def;
          var node = instantiate(prefab);
          var parent = this.getLayerNode(def.layer);
          var basePanel = node.getComponent(BasePanel);
          // prefab 上可能已有 BlockInputEvents，避免重复 add 报错
          if (def.isBlock && !basePanel.getComponent(BlockInputEvents)) {
            basePanel.addComponent(BlockInputEvents);
          }
          parent.addChild(node);
          this._panels.set(def.id, basePanel);
          basePanel.setInfo(showInfo);
          basePanel.init(args);
          showInfo.panel = basePanel;
          if (this._persistPrefab.indexOf(prefab.name) < 0) {
            prefab.addRef();
          }
          showInfo.prefab = prefab;
          if (cb) {
            cb.apply(args, [basePanel]);
          }
          var animation = basePanel.getComponent(Animation);
          if (animation != null && animation.defaultClip != null && animation.playOnLoad) {
            for (var _iterator = _createForOfIteratorHelperLoose(node.children), _step; !(_step = _iterator()).done;) {
              var _child$getComponent;
              var child = _step.value;
              (_child$getComponent = child.getComponent(Widget)) == null || _child$getComponent.updateAlignment();
            }
          }
        }

        /**
         * 隐藏 UI：销毁节点；非常驻 prefab decRef。
         * @param playAnimation 有 clips[1] 时先播关闭动画再 destroy
         */;
        _proto.hideUI = function hideUI(def, playAnimation) {
          var _this4 = this;
          if (playAnimation === void 0) {
            playAnimation = true;
          }
          var showInfo = this._showUIDefs.get(def.id);
          this._showUIDefs["delete"](def.id);
          this._showPanels[def.id] = null;
          if (showInfo == null) {
            return;
          }
          showInfo.is_hide = true;
          var panel = showInfo.panel;
          if (panel == null) {
            this.releaseUIPrefabNonPersist(showInfo);
            return;
          }
          this._panels["delete"](def.id);
          var animation = panel.getComponent(Animation);
          if (playAnimation && animation != null && animation.clips[1] != null) {
            try {
              animation.play(animation.clips[1].name);
              panel.showEmptyTips(false);
              setTimeout(function () {
                _this4.safeHidePanel(panel, showInfo, 'animation callback');
              }, 1000 * animation.clips[1].duration);
              return;
            } catch (e) {
              console.error('hideUI animation play error', e);
            }
          }
          this.safeHidePanel(panel, showInfo, 'sync hide');
        }

        /** 关闭所有已 show 的面板（不播动画） */;
        _proto.hideAll = function hideAll() {
          var defsToHide = Array.from(this._showUIDefs.keys());
          for (var _i = 0, _defsToHide = defsToHide; _i < _defsToHide.length; _i++) {
            var id = _defsToHide[_i];
            var showInfo = this._showUIDefs.get(id);
            if (showInfo) {
              try {
                this.hideUI(showInfo.def, false);
              } catch (e) {
                console.error("hideAll hideUI error " + showInfo.def.prefab + ":", e);
              }
            }
          }
        };
        _proto.safeHidePanel = function safeHidePanel(panel, showInfo, context) {
          try {
            panel.hide();
          } catch (e) {
            console.error("safeHidePanel error in " + context, e);
          }
          this.releaseUIPrefabNonPersist(showInfo);
        };
        UIMgr.releaseUIPrefab = function releaseUIPrefab(prefab) {
          prefab == null || prefab.decRef(true);
        };
        _proto.releaseUIPrefabNonPersist = function releaseUIPrefabNonPersist(showInfo) {
          if (showInfo.prefab && this._persistPrefab.indexOf(showInfo.prefab.name) < 0) {
            UIMgr.releaseUIPrefab(showInfo.prefab);
            showInfo.prefab = null;
          }
        }
        //#endregion

        //#region WebView / 根节点显隐
        /** 懒加载 WebViewCanvas，打开 H5 等场景使用 */;
        _proto.getWebviewRoot = function getWebviewRoot(callback) {
          var _this5 = this;
          if (this.webviewRoot == null) {
            oops.res.load('Game', 'ui/WebViewCanvas', function (err, prefab) {
              if (err) {
                oops.log.logView(err);
                return;
              }
              _this5.webviewRoot = instantiate(prefab);
              director.getScene().addChild(_this5.webviewRoot);
              _this5.webview = _this5.webviewRoot.getComponentInChildren(WebView);
              callback(_this5.webview);
            });
          } else {
            callback(this.webview);
          }
        }

        /** 打开 WebView 时可暂时隐藏 ui_root 减轻同屏渲染 */;
        _proto.showRoot = function showRoot(isShow) {
          if (this._uiRoot != null) {
            this._uiRoot.active = isShow;
          }
        }
        //#endregion
        ;

        _proto.update = function update(_deltaTime) {
          // 预留帧更新入口
        };
        _createClass(UIMgr, null, [{
          key: "inst",
          get: function get() {
            if (this._inst == null) {
              this._inst = new UIMgr();
            }
            return this._inst;
          }
        }]);
        return UIMgr;
      }());

      /**
       * UI 面板基类
       *
       * 生命周期（UIMgr 驱动）：
       * init(args) → start/onShow → hide/close → onDispose
       *
       * 子类 UI 刷新应放在 onShow（start 时控件已就绪），onCreated 时部分节点可能未 layout。
       */
      //#region 单例
      UIMgr._inst = void 0;
      var BasePanel = exports('BasePanel', (_dec = ccclass('BasePanel'), _dec(_class2 = /*#__PURE__*/function (_GameComponent) {
        _inheritsLoose(BasePanel, _GameComponent);
        function BasePanel() {
          var _this6;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this6 = _GameComponent.call.apply(_GameComponent, [this].concat(args)) || this;
          //#region 面板信息与多语言
          _this6._info = void 0;
          _this6.uiElementBinder = void 0;
          _this6.args = void 0;
          //#endregion
          //#region 空状态与动画
          _this6.__emptyTips = void 0;
          _this6.__isShowEmptyTips = false;
          return _this6;
        }
        var _proto2 = BasePanel.prototype;
        _proto2.setInfo = function setInfo(info) {
          this._info = info;
        };
        _proto2.init = function init(args) {
          this.args = args;
          var variable = this.getComponent(Variable);
          if (variable != null) {
            this.uiElementBinder = variable;
          }
          this.onCreated(args);
          this.onInitEvent();
          this.onUpdateLanguage();
        };
        _proto2.onInitEvent = function onInitEvent() {
          this.on(LanguageEvent.CHANGE, this.onHandler, this);
        };
        _proto2.onCreated = function onCreated(_args) {};
        _proto2.onShow = function onShow(_args) {};
        _proto2.onUpdateLanguage = function onUpdateLanguage() {
          var _this$uiElementBinder;
          (_this$uiElementBinder = this.uiElementBinder) == null || _this$uiElementBinder.updateLanguage();
        };
        _proto2.onHandler = function onHandler(_event, _args) {
          this.onUpdateLanguage();
        }
        //#endregion

        //#region 生命周期
        ;

        _proto2.start = function start() {
          var _this7 = this;
          this.onShow(this.args);
          // 下一帧测量并 fitToSafeArea，避免 layout 未完成时尺寸不准
          this.scheduleOnce(function () {
            try {
              _this7.fitToSafeArea();
            } catch (e) {
              console.error('fitToSafeArea error', e);
            }
          }, 0);
        };
        _proto2.update = function update(_deltaTime) {};
        _proto2.onDispose = function onDispose() {};
        _proto2.dispose = function dispose() {}

        /** UIMgr.hideUI 最终调用：移出场景树并 destroy */;
        _proto2.hide = function hide() {
          this.node.removeFromParent();
          this.dispose();
          this.onDispose();
          this.node.destroyAllChildren();
          this.node.destroy();
        };
        _proto2.close = function close() {
          if (this._info == null) {
            console.error('BasePanel close info is null.');
            return;
          }
          UIMgr.inst.hideUI(this._info.def);
        };
        _proto2.onClickClose = function onClickClose(_event, _customEventData) {
          this.close();
        };
        _proto2.showEmptyTips = function showEmptyTips(is_show) {
          this.__isShowEmptyTips = is_show;
          var view = this;
          var parent = view.node.getChildByPath('main');
          if (parent == null) {
            parent = this.node;
          }
          if (this.__emptyTips != null) {
            this.__emptyTips.active = is_show;
          } else if (is_show) {
            oops.res.load(Constant.bundle_type.Farm, 'ui/EmptyTipsPanel', function (err, prefab) {
              if (view != null && view.node.active && view.__isShowEmptyTips) {
                var _node$getComponent;
                var node = instantiate(prefab);
                node.setParent(parent);
                (_node$getComponent = node.getComponent(Variable)) == null || _node$getComponent.updateLanguage();
                view.__emptyTips = node;
              }
            });
          }
        };
        _proto2.updateWidgetOnAnimEnd = function updateWidgetOnAnimEnd() {
          var _this8 = this;
          var animation = this.getComponent(Animation);
          if ((animation == null ? void 0 : animation.defaultClip) != null && animation.playOnLoad) {
            animation.once(Animation.EventType.FINISHED, function () {
              var widgets = _this8.getComponentsInChildren(Widget);
              for (var i = 0; i < widgets.length; i++) {
                widgets[i].updateAlignment();
              }
            }, this);
          }
        }
        //#endregion

        //#region 安全区适配
        /**
         * 弹窗兜底适配：
         * 1. mask 对齐整屏 Canvas，避免 ui_root inset 后遮罩铺不满
         * 2. main（或根节点）超出安全区时等比缩小
         */;
        _proto2.fitToSafeArea = function fitToSafeArea() {
          var mask = this.node.getChildByPath('mask');
          if (mask) {
            var w = mask.getComponent(Widget);
            if (w) {
              w.target = UIMgr.inst.getCanvasNode();
              w.left = 0;
              w.right = 0;
              w.top = 0;
              w.bottom = 0;
              w.isAlignLeft = true;
              w.isAlignRight = true;
              w.isAlignTop = true;
              w.isAlignBottom = true;
              w.updateAlignment();
            }
          }
          var target = this.node.getChildByPath('main') || this.node;
          var trans = target.getComponent(UITransform);
          if (!trans) {
            return;
          }
          var safe = UIMgr.inst.getSafeAreaSize();
          if (!safe || safe.width <= 0 || safe.height <= 0) {
            return;
          }
          var maxW = safe.width * 0.98;
          var maxH = safe.height * 0.98;
          var sx = trans.width > 0 ? maxW / trans.width : 1;
          var sy = trans.height > 0 ? maxH / trans.height : 1;
          var s = Math.min(1, sx, sy);
          if (s < 1) {
            var cur = target.scale;
            target.setScale(cur.x * s, cur.y * s, cur.z);
          }
        }
        //#endregion
        ;

        return BasePanel;
      }(GameComponent)) || _class2));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/UIQRCode.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, _createClass, cclegacy, _decorator, UITransform, Graphics, Component, Color;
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
      UITransform = module.UITransform;
      Graphics = module.Graphics;
      Component = module.Component;
      Color = module.Color;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "82ba6WOfqtLub3xfivjUS9w", "UIQRCode", undefined);
      //---------------------------------------------------------------------
      // QRCode for JavaScript
      //
      // Copyright (c) 2009 Kazuhiko Arase
      //
      // URL: http://www.d-project.com/
      //
      // Licensed under the MIT license:
      //   http://www.opensource.org/licenses/mit-license.php
      //
      // The word "QR Code" is registered trademark of 
      // DENSO WAVE INCORPORATED
      //   http://www.denso-wave.com/qrcode/faqpatent-e.html
      //
      //---------------------------------------------------------------------

      //---------------------------------------------------------------------
      // QRMode
      //---------------------------------------------------------------------

      var QRMode = {
        MODE_NUMBER: 1 << 0,
        MODE_ALPHA_NUM: 1 << 1,
        MODE_8BIT_BYTE: 1 << 2,
        MODE_KANJI: 1 << 3
      };

      //---------------------------------------------------------------------
      // QRBitBuffer
      //---------------------------------------------------------------------
      var QRBitBuffer = /*#__PURE__*/function () {
        function QRBitBuffer() {
          this.buffer = [];
          this.length = 0;
        }
        var _proto = QRBitBuffer.prototype;
        _proto.get = function get(index) {
          var bufIndex = Math.floor(index / 8);
          return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) == 1;
        };
        _proto.put = function put(num, length) {
          for (var i = 0; i < length; i++) {
            this.putBit((num >>> length - i - 1 & 1) == 1);
          }
        };
        _proto.getLengthInBits = function getLengthInBits() {
          return this.length;
        };
        _proto.putBit = function putBit(bit) {
          var bufIndex = Math.floor(this.length / 8);
          if (this.buffer.length <= bufIndex) {
            this.buffer.push(0);
          }
          if (bit) {
            this.buffer[bufIndex] |= 0x80 >>> this.length % 8;
          }
          this.length++;
        };
        return QRBitBuffer;
      }(); //---------------------------------------------------------------------
      // QR8bitByte
      //---------------------------------------------------------------------
      var QR8bitByte = /*#__PURE__*/function () {
        function QR8bitByte(data) {
          this.mode = QRMode.MODE_8BIT_BYTE;
          this.bytes = [];
          this.bytes = QRCode.toUTF8Array(data);
        }
        var _proto2 = QR8bitByte.prototype;
        _proto2.getLength = function getLength() {
          return this.bytes.length;
        };
        _proto2.write = function write(buffer) {
          for (var i = 0; i < this.bytes.length; i++) {
            // not JIS ...
            buffer.put(this.bytes[i], 8);
          }
        };
        return QR8bitByte;
      }(); //---------------------------------------------------------------------
      // QRCode
      //---------------------------------------------------------------------
      var QRCode = /*#__PURE__*/function () {
        function QRCode(typeNumber, errorCorrectLevel) {
          this.typeNumber = 0;
          this.errorCorrectLevel = 0;
          this.modules = null;
          this.moduleCount = 0;
          this.dataCache = null;
          this.dataList = [];
          this.typeNumber = typeNumber;
          this.errorCorrectLevel = errorCorrectLevel;
        }
        var _proto3 = QRCode.prototype;
        _proto3.addData = function addData(data) {
          var newData = new QR8bitByte(data);
          this.dataList.push(newData);
          this.dataCache = null;
        };
        _proto3.isDark = function isDark(row, col) {
          if (row < 0 || this.moduleCount <= row || col < 0 || this.moduleCount <= col) {
            throw new Error(row + "," + col);
          }
          return this.modules[row][col];
        };
        _proto3.getModuleCount = function getModuleCount() {
          return this.moduleCount;
        };
        _proto3.make = function make() {
          // Calculate automatically typeNumber if provided is < 1
          if (this.typeNumber < 1) {
            var typeNumber = 1;
            for (typeNumber = 1; typeNumber < 40; typeNumber++) {
              var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, this.errorCorrectLevel);
              var buffer = new QRBitBuffer();
              var totalDataCount = 0;
              for (var i = 0; i < rsBlocks.length; i++) {
                totalDataCount += rsBlocks[i].dataCount;
              }
              for (var _i = 0; _i < this.dataList.length; _i++) {
                var data = this.dataList[_i];
                buffer.put(data.mode, 4);
                buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber));
                data.write(buffer);
              }
              if (buffer.getLengthInBits() <= totalDataCount * 8) break;
            }
            this.typeNumber = typeNumber;
          }
          this.makeImpl(false, this.getBestMaskPattern());
        };
        _proto3.makeImpl = function makeImpl(test, maskPattern) {
          this.moduleCount = this.typeNumber * 4 + 17;
          this.modules = new Array(this.moduleCount);
          for (var row = 0; row < this.moduleCount; row++) {
            this.modules[row] = new Array(this.moduleCount);
            for (var col = 0; col < this.moduleCount; col++) {
              this.modules[row][col] = null; //(col + row) % 3;
            }
          }

          this.setupPositionProbePattern(0, 0);
          this.setupPositionProbePattern(this.moduleCount - 7, 0);
          this.setupPositionProbePattern(0, this.moduleCount - 7);
          this.setupPositionAdjustPattern();
          this.setupTimingPattern();
          this.setupTypeInfo(test, maskPattern);
          if (this.typeNumber >= 7) {
            this.setupTypeNumber(test);
          }
          if (this.dataCache == null) {
            this.dataCache = QRCode.createData(this.typeNumber, this.errorCorrectLevel, this.dataList);
          }
          this.mapData(this.dataCache, maskPattern);
        };
        _proto3.setupPositionProbePattern = function setupPositionProbePattern(row, col) {
          for (var r = -1; r <= 7; r++) {
            if (row + r <= -1 || this.moduleCount <= row + r) continue;
            for (var c = -1; c <= 7; c++) {
              if (col + c <= -1 || this.moduleCount <= col + c) continue;
              if (0 <= r && r <= 6 && (c == 0 || c == 6) || 0 <= c && c <= 6 && (r == 0 || r == 6) || 2 <= r && r <= 4 && 2 <= c && c <= 4) {
                this.modules[row + r][col + c] = true;
              } else {
                this.modules[row + r][col + c] = false;
              }
            }
          }
        };
        _proto3.getBestMaskPattern = function getBestMaskPattern() {
          var minLostPoint = 0;
          var pattern = 0;
          for (var i = 0; i < 8; i++) {
            this.makeImpl(true, i);
            var lostPoint = QRUtil.getLostPoint(this);
            if (i == 0 || minLostPoint > lostPoint) {
              minLostPoint = lostPoint;
              pattern = i;
            }
          }
          return pattern;
        };
        _proto3.setupTimingPattern = function setupTimingPattern() {
          for (var r = 8; r < this.moduleCount - 8; r++) {
            if (this.modules[r][6] != null) {
              continue;
            }
            this.modules[r][6] = r % 2 == 0;
          }
          for (var c = 8; c < this.moduleCount - 8; c++) {
            if (this.modules[6][c] != null) {
              continue;
            }
            this.modules[6][c] = c % 2 == 0;
          }
        };
        _proto3.setupPositionAdjustPattern = function setupPositionAdjustPattern() {
          var pos = QRUtil.getPatternPosition(this.typeNumber);
          for (var i = 0; i < pos.length; i++) {
            for (var j = 0; j < pos.length; j++) {
              var row = pos[i];
              var col = pos[j];
              if (this.modules[row][col] != null) {
                continue;
              }
              for (var r = -2; r <= 2; r++) {
                for (var c = -2; c <= 2; c++) {
                  if (r == -2 || r == 2 || c == -2 || c == 2 || r == 0 && c == 0) {
                    this.modules[row + r][col + c] = true;
                  } else {
                    this.modules[row + r][col + c] = false;
                  }
                }
              }
            }
          }
        };
        _proto3.setupTypeNumber = function setupTypeNumber(test) {
          var bits = QRUtil.getBCHTypeNumber(this.typeNumber);
          for (var i = 0; i < 18; i++) {
            var mod = !test && (bits >> i & 1) == 1;
            this.modules[Math.floor(i / 3)][i % 3 + this.moduleCount - 8 - 3] = mod;
          }
          for (var _i2 = 0; _i2 < 18; _i2++) {
            var _mod = !test && (bits >> _i2 & 1) == 1;
            this.modules[_i2 % 3 + this.moduleCount - 8 - 3][Math.floor(_i2 / 3)] = _mod;
          }
        };
        _proto3.setupTypeInfo = function setupTypeInfo(test, maskPattern) {
          var data = this.errorCorrectLevel << 3 | maskPattern;
          var bits = QRUtil.getBCHTypeInfo(data);

          // vertical		
          for (var i = 0; i < 15; i++) {
            var mod = !test && (bits >> i & 1) == 1;
            if (i < 6) {
              this.modules[i][8] = mod;
            } else if (i < 8) {
              this.modules[i + 1][8] = mod;
            } else {
              this.modules[this.moduleCount - 15 + i][8] = mod;
            }
          }

          // horizontal
          for (var _i3 = 0; _i3 < 15; _i3++) {
            var _mod2 = !test && (bits >> _i3 & 1) == 1;
            if (_i3 < 8) {
              this.modules[8][this.moduleCount - _i3 - 1] = _mod2;
            } else if (_i3 < 9) {
              this.modules[8][15 - _i3 - 1 + 1] = _mod2;
            } else {
              this.modules[8][15 - _i3 - 1] = _mod2;
            }
          }

          // fixed module
          this.modules[this.moduleCount - 8][8] = !test;
        };
        _proto3.mapData = function mapData(data, maskPattern) {
          var inc = -1;
          var row = this.moduleCount - 1;
          var bitIndex = 7;
          var byteIndex = 0;
          for (var col = this.moduleCount - 1; col > 0; col -= 2) {
            if (col == 6) col--;
            while (true) {
              for (var c = 0; c < 2; c++) {
                if (this.modules[row][col - c] == null) {
                  var dark = false;
                  if (byteIndex < data.length) {
                    dark = (data[byteIndex] >>> bitIndex & 1) == 1;
                  }
                  var mask = QRUtil.getMask(maskPattern, row, col - c);
                  if (mask) {
                    dark = !dark;
                  }
                  this.modules[row][col - c] = dark;
                  bitIndex--;
                  if (bitIndex == -1) {
                    byteIndex++;
                    bitIndex = 7;
                  }
                }
              }
              row += inc;
              if (row < 0 || this.moduleCount <= row) {
                row -= inc;
                inc = -inc;
                break;
              }
            }
          }
        };
        QRCode.createData = function createData(typeNumber, errorCorrectLevel, dataList) {
          var rsBlocks = QRRSBlock.getRSBlocks(typeNumber, errorCorrectLevel);
          var buffer = new QRBitBuffer();
          for (var i = 0; i < dataList.length; i++) {
            var data = dataList[i];
            buffer.put(data.mode, 4);
            buffer.put(data.getLength(), QRUtil.getLengthInBits(data.mode, typeNumber));
            data.write(buffer);
          }

          // calc num max data.
          var totalDataCount = 0;
          for (var _i4 = 0; _i4 < rsBlocks.length; _i4++) {
            totalDataCount += rsBlocks[_i4].dataCount;
          }
          if (buffer.getLengthInBits() > totalDataCount * 8) {
            throw new Error("code length overflow. (" + buffer.getLengthInBits() + ">" + totalDataCount * 8 + ")");
          }

          // end code
          if (buffer.getLengthInBits() + 4 <= totalDataCount * 8) {
            buffer.put(0, 4);
          }

          // padding
          while (buffer.getLengthInBits() % 8 != 0) {
            buffer.putBit(false);
          }

          // padding
          while (true) {
            if (buffer.getLengthInBits() >= totalDataCount * 8) {
              break;
            }
            buffer.put(QRCode.PAD0, 8);
            if (buffer.getLengthInBits() >= totalDataCount * 8) {
              break;
            }
            buffer.put(QRCode.PAD1, 8);
          }
          return QRCode.createBytes(buffer, rsBlocks);
        };
        QRCode.createBytes = function createBytes(buffer, rsBlocks) {
          var offset = 0;
          var maxDcCount = 0;
          var maxEcCount = 0;
          var dcdata = new Array(rsBlocks.length);
          var ecdata = new Array(rsBlocks.length);
          for (var r = 0; r < rsBlocks.length; r++) {
            var dcCount = rsBlocks[r].dataCount;
            var ecCount = rsBlocks[r].totalCount - dcCount;
            maxDcCount = Math.max(maxDcCount, dcCount);
            maxEcCount = Math.max(maxEcCount, ecCount);
            dcdata[r] = new Array(dcCount);
            for (var i = 0; i < dcdata[r].length; i++) {
              dcdata[r][i] = 0xff & buffer.buffer[i + offset];
            }
            offset += dcCount;
            var rsPoly = QRUtil.getErrorCorrectPolynomial(ecCount);
            var rawPoly = new QRPolynomial(dcdata[r], rsPoly.getLength() - 1);
            var modPoly = rawPoly.mod(rsPoly);
            ecdata[r] = new Array(rsPoly.getLength() - 1);
            for (var _i5 = 0; _i5 < ecdata[r].length; _i5++) {
              var modIndex = _i5 + modPoly.getLength() - ecdata[r].length;
              ecdata[r][_i5] = modIndex >= 0 ? modPoly.get(modIndex) : 0;
            }
          }
          var totalCodeCount = 0;
          for (var _i6 = 0; _i6 < rsBlocks.length; _i6++) {
            totalCodeCount += rsBlocks[_i6].totalCount;
          }
          var data = new Array(totalCodeCount);
          var index = 0;
          for (var _i7 = 0; _i7 < maxDcCount; _i7++) {
            for (var _r = 0; _r < rsBlocks.length; _r++) {
              if (_i7 < dcdata[_r].length) {
                data[index++] = dcdata[_r][_i7];
              }
            }
          }
          for (var _i8 = 0; _i8 < maxEcCount; _i8++) {
            for (var _r2 = 0; _r2 < rsBlocks.length; _r2++) {
              if (_i8 < ecdata[_r2].length) {
                data[index++] = ecdata[_r2][_i8];
              }
            }
          }
          return data;
        };
        QRCode.toUTF8Array = function toUTF8Array(str) {
          var utf8 = [];
          for (var i = 0; i < str.length; i++) {
            var charcode = str.charCodeAt(i);
            if (charcode < 0x80) utf8.push(charcode);else if (charcode < 0x800) {
              utf8.push(0xc0 | charcode >> 6, 0x80 | charcode & 0x3f);
            } else if (charcode < 0xd800 || charcode >= 0xe000) {
              utf8.push(0xe0 | charcode >> 12, 0x80 | charcode >> 6 & 0x3f, 0x80 | charcode & 0x3f);
            }
            // surrogate pair
            else {
              i++;
              // UTF-16 encodes 0x10000-0x10FFFF by
              // subtracting 0x10000 and splitting the
              // 20 bits of 0x0-0xFFFFF into two halves
              charcode = 0x10000 + ((charcode & 0x3ff) << 10 | str.charCodeAt(i) & 0x3ff);
              utf8.push(0xf0 | charcode >> 18, 0x80 | charcode >> 12 & 0x3f, 0x80 | charcode >> 6 & 0x3f, 0x80 | charcode & 0x3f);
            }
          }
          return utf8;
        };
        return QRCode;
      }(); //---------------------------------------------------------------------
      // QRErrorCorrectLevel
      //---------------------------------------------------------------------
      QRCode.PAD0 = 0xEC;
      QRCode.PAD1 = 0x11;
      var QRErrorCorrectLevel = {
        L: 1,
        M: 0,
        Q: 3,
        H: 2
      };

      //---------------------------------------------------------------------
      // QRMaskPattern
      //---------------------------------------------------------------------

      var QRMaskPattern = {
        PATTERN000: 0,
        PATTERN001: 1,
        PATTERN010: 2,
        PATTERN011: 3,
        PATTERN100: 4,
        PATTERN101: 5,
        PATTERN110: 6,
        PATTERN111: 7
      };

      //---------------------------------------------------------------------
      // QRUtil
      //---------------------------------------------------------------------
      var QRUtil = /*#__PURE__*/function () {
        function QRUtil() {}
        QRUtil.getBCHTypeInfo = function getBCHTypeInfo(data) {
          var d = data << 10;
          while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15) >= 0) {
            d ^= QRUtil.G15 << QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G15);
          }
          return (data << 10 | d) ^ QRUtil.G15_MASK;
        };
        QRUtil.getBCHTypeNumber = function getBCHTypeNumber(data) {
          var d = data << 12;
          while (QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18) >= 0) {
            d ^= QRUtil.G18 << QRUtil.getBCHDigit(d) - QRUtil.getBCHDigit(QRUtil.G18);
          }
          return data << 12 | d;
        };
        QRUtil.getBCHDigit = function getBCHDigit(data) {
          var digit = 0;
          while (data != 0) {
            digit++;
            data >>>= 1;
          }
          return digit;
        };
        QRUtil.getPatternPosition = function getPatternPosition(typeNumber) {
          return QRUtil.PATTERN_POSITION_TABLE[typeNumber - 1];
        };
        QRUtil.getMask = function getMask(maskPattern, i, j) {
          switch (maskPattern) {
            case QRMaskPattern.PATTERN000:
              return (i + j) % 2 == 0;
            case QRMaskPattern.PATTERN001:
              return i % 2 == 0;
            case QRMaskPattern.PATTERN010:
              return j % 3 == 0;
            case QRMaskPattern.PATTERN011:
              return (i + j) % 3 == 0;
            case QRMaskPattern.PATTERN100:
              return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 == 0;
            case QRMaskPattern.PATTERN101:
              return i * j % 2 + i * j % 3 == 0;
            case QRMaskPattern.PATTERN110:
              return (i * j % 2 + i * j % 3) % 2 == 0;
            case QRMaskPattern.PATTERN111:
              return (i * j % 3 + (i + j) % 2) % 2 == 0;
            default:
              throw new Error("bad maskPattern:" + maskPattern);
          }
        };
        QRUtil.getErrorCorrectPolynomial = function getErrorCorrectPolynomial(errorCorrectLength) {
          var a = new QRPolynomial([1], 0);
          for (var i = 0; i < errorCorrectLength; i++) {
            a = a.multiply(new QRPolynomial([1, QRMath.gexp(i)], 0));
          }
          return a;
        };
        QRUtil.getLengthInBits = function getLengthInBits(mode, type) {
          if (1 <= type && type < 10) {
            // 1 - 9

            switch (mode) {
              case QRMode.MODE_NUMBER:
                return 10;
              case QRMode.MODE_ALPHA_NUM:
                return 9;
              case QRMode.MODE_8BIT_BYTE:
                return 8;
              case QRMode.MODE_KANJI:
                return 8;
              default:
                throw new Error("mode:" + mode);
            }
          } else if (type < 27) {
            // 10 - 26

            switch (mode) {
              case QRMode.MODE_NUMBER:
                return 12;
              case QRMode.MODE_ALPHA_NUM:
                return 11;
              case QRMode.MODE_8BIT_BYTE:
                return 16;
              case QRMode.MODE_KANJI:
                return 10;
              default:
                throw new Error("mode:" + mode);
            }
          } else if (type < 41) {
            // 27 - 40

            switch (mode) {
              case QRMode.MODE_NUMBER:
                return 14;
              case QRMode.MODE_ALPHA_NUM:
                return 13;
              case QRMode.MODE_8BIT_BYTE:
                return 16;
              case QRMode.MODE_KANJI:
                return 12;
              default:
                throw new Error("mode:" + mode);
            }
          } else {
            throw new Error("type:" + type);
          }
        };
        QRUtil.getLostPoint = function getLostPoint(qrCode) {
          var moduleCount = qrCode.getModuleCount();
          var lostPoint = 0;

          // LEVEL1

          for (var row = 0; row < moduleCount; row++) {
            for (var col = 0; col < moduleCount; col++) {
              var sameCount = 0;
              var dark = qrCode.isDark(row, col);
              for (var r = -1; r <= 1; r++) {
                if (row + r < 0 || moduleCount <= row + r) {
                  continue;
                }
                for (var c = -1; c <= 1; c++) {
                  if (col + c < 0 || moduleCount <= col + c) {
                    continue;
                  }
                  if (r == 0 && c == 0) {
                    continue;
                  }
                  if (dark == qrCode.isDark(row + r, col + c)) {
                    sameCount++;
                  }
                }
              }
              if (sameCount > 5) {
                lostPoint += 3 + sameCount - 5;
              }
            }
          }

          // LEVEL2

          for (var _row = 0; _row < moduleCount - 1; _row++) {
            for (var _col = 0; _col < moduleCount - 1; _col++) {
              var count = 0;
              if (qrCode.isDark(_row, _col)) count++;
              if (qrCode.isDark(_row + 1, _col)) count++;
              if (qrCode.isDark(_row, _col + 1)) count++;
              if (qrCode.isDark(_row + 1, _col + 1)) count++;
              if (count == 0 || count == 4) {
                lostPoint += 3;
              }
            }
          }

          // LEVEL3

          for (var _row2 = 0; _row2 < moduleCount; _row2++) {
            for (var _col2 = 0; _col2 < moduleCount - 6; _col2++) {
              if (qrCode.isDark(_row2, _col2) && !qrCode.isDark(_row2, _col2 + 1) && qrCode.isDark(_row2, _col2 + 2) && qrCode.isDark(_row2, _col2 + 3) && qrCode.isDark(_row2, _col2 + 4) && !qrCode.isDark(_row2, _col2 + 5) && qrCode.isDark(_row2, _col2 + 6)) {
                lostPoint += 40;
              }
            }
          }
          for (var _col3 = 0; _col3 < moduleCount; _col3++) {
            for (var _row3 = 0; _row3 < moduleCount - 6; _row3++) {
              if (qrCode.isDark(_row3, _col3) && !qrCode.isDark(_row3 + 1, _col3) && qrCode.isDark(_row3 + 2, _col3) && qrCode.isDark(_row3 + 3, _col3) && qrCode.isDark(_row3 + 4, _col3) && !qrCode.isDark(_row3 + 5, _col3) && qrCode.isDark(_row3 + 6, _col3)) {
                lostPoint += 40;
              }
            }
          }

          // LEVEL4

          var darkCount = 0;
          for (var _col4 = 0; _col4 < moduleCount; _col4++) {
            for (var _row4 = 0; _row4 < moduleCount; _row4++) {
              if (qrCode.isDark(_row4, _col4)) {
                darkCount++;
              }
            }
          }
          var ratio = Math.abs(100 * darkCount / moduleCount / moduleCount - 50) / 5;
          lostPoint += ratio * 10;
          return lostPoint;
        };
        return QRUtil;
      }();
      QRUtil.PATTERN_POSITION_TABLE = [[], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50], [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74], [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90], [6, 28, 50, 72, 94], [6, 26, 50, 74, 98], [6, 30, 54, 78, 102], [6, 28, 54, 80, 106], [6, 32, 58, 84, 110], [6, 30, 58, 86, 114], [6, 34, 62, 90, 118], [6, 26, 50, 74, 98, 122], [6, 30, 54, 78, 102, 126], [6, 26, 52, 78, 104, 130], [6, 30, 56, 82, 108, 134], [6, 34, 60, 86, 112, 138], [6, 30, 58, 86, 114, 142], [6, 34, 62, 90, 118, 146], [6, 30, 54, 78, 102, 126, 150], [6, 24, 50, 76, 102, 128, 154], [6, 28, 54, 80, 106, 132, 158], [6, 32, 58, 84, 110, 136, 162], [6, 26, 54, 82, 110, 138, 166], [6, 30, 58, 86, 114, 142, 170]];
      QRUtil.G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
      QRUtil.G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
      QRUtil.G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;

      //---------------------------------------------------------------------
      // QRMath
      //---------------------------------------------------------------------
      var QRMath = /*#__PURE__*/function () {
        function QRMath() {}
        QRMath.glog = function glog(n) {
          if (n < 1) {
            throw new Error("glog(" + n + ")");
          }
          return QRMath.LOG_TABLE[n];
        };
        QRMath.gexp = function gexp(n) {
          while (n < 0) {
            n += 255;
          }
          while (n >= 256) {
            n -= 255;
          }
          return QRMath.EXP_TABLE[n];
        };
        return QRMath;
      }();
      QRMath.EXP_TABLE = new Array(256);
      QRMath.LOG_TABLE = new Array(256);
      for (var i = 0; i < 8; i++) {
        QRMath.EXP_TABLE[i] = 1 << i;
      }
      for (var _i9 = 8; _i9 < 256; _i9++) {
        QRMath.EXP_TABLE[_i9] = QRMath.EXP_TABLE[_i9 - 4] ^ QRMath.EXP_TABLE[_i9 - 5] ^ QRMath.EXP_TABLE[_i9 - 6] ^ QRMath.EXP_TABLE[_i9 - 8];
      }
      for (var _i10 = 0; _i10 < 255; _i10++) {
        QRMath.LOG_TABLE[QRMath.EXP_TABLE[_i10]] = _i10;
      }

      //---------------------------------------------------------------------
      // QRPolynomial
      //---------------------------------------------------------------------
      var QRPolynomial = /*#__PURE__*/function () {
        function QRPolynomial(num, shift) {
          this.num = [];
          if (num.length == undefined) {
            throw new Error(num.length + "/" + shift);
          }
          var offset = 0;
          while (offset < num.length && num[offset] == 0) {
            offset++;
          }
          this.num = new Array(num.length - offset + shift);
          for (var _i11 = 0; _i11 < num.length - offset; _i11++) {
            this.num[_i11] = num[_i11 + offset];
          }
        }
        var _proto4 = QRPolynomial.prototype;
        _proto4.get = function get(index) {
          return this.num[index];
        };
        _proto4.getLength = function getLength() {
          return this.num.length;
        };
        _proto4.multiply = function multiply(e) {
          var num = new Array(this.getLength() + e.getLength() - 1);
          for (var _i12 = 0; _i12 < this.getLength(); _i12++) {
            for (var j = 0; j < e.getLength(); j++) {
              num[_i12 + j] ^= QRMath.gexp(QRMath.glog(this.get(_i12)) + QRMath.glog(e.get(j)));
            }
          }
          return new QRPolynomial(num, 0);
        };
        _proto4.mod = function mod(e) {
          if (this.getLength() - e.getLength() < 0) {
            return this;
          }
          var ratio = QRMath.glog(this.get(0)) - QRMath.glog(e.get(0));
          var num = new Array(this.getLength());
          for (var _i13 = 0; _i13 < this.getLength(); _i13++) {
            num[_i13] = this.get(_i13);
          }
          for (var _i14 = 0; _i14 < e.getLength(); _i14++) {
            num[_i14] ^= QRMath.gexp(QRMath.glog(e.get(_i14)) + ratio);
          }

          // recursive call
          return new QRPolynomial(num, 0).mod(e);
        };
        return QRPolynomial;
      }(); //---------------------------------------------------------------------
      // QRRSBlock
      //---------------------------------------------------------------------
      var QRRSBlock = /*#__PURE__*/function () {
        function QRRSBlock(totalCount, dataCount) {
          this.totalCount = 0;
          this.dataCount = 0;
          this.totalCount = totalCount;
          this.dataCount = dataCount;
        }
        QRRSBlock.getRSBlocks = function getRSBlocks(typeNumber, errorCorrectLevel) {
          var rsBlock = QRRSBlock.getRsBlockTable(typeNumber, errorCorrectLevel);
          if (rsBlock == undefined) {
            throw new Error("bad rs block @ typeNumber:" + typeNumber + "/errorCorrectLevel:" + errorCorrectLevel);
          }
          var length = rsBlock.length / 3;
          var list = new Array();
          for (var _i15 = 0; _i15 < length; _i15++) {
            var count = rsBlock[_i15 * 3 + 0];
            var totalCount = rsBlock[_i15 * 3 + 1];
            var dataCount = rsBlock[_i15 * 3 + 2];
            for (var j = 0; j < count; j++) {
              list.push(new QRRSBlock(totalCount, dataCount));
            }
          }
          return list;
        };
        QRRSBlock.getRsBlockTable = function getRsBlockTable(typeNumber, errorCorrectLevel) {
          switch (errorCorrectLevel) {
            case QRErrorCorrectLevel.L:
              return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 0];
            case QRErrorCorrectLevel.M:
              return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 1];
            case QRErrorCorrectLevel.Q:
              return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 2];
            case QRErrorCorrectLevel.H:
              return QRRSBlock.RS_BLOCK_TABLE[(typeNumber - 1) * 4 + 3];
            default:
              return undefined;
          }
        };
        return QRRSBlock;
      }();
      QRRSBlock.RS_BLOCK_TABLE = [
      // L
      // M
      // Q
      // H

      // 1
      [1, 26, 19], [1, 26, 16], [1, 26, 13], [1, 26, 9],
      // 2
      [1, 44, 34], [1, 44, 28], [1, 44, 22], [1, 44, 16],
      // 3
      [1, 70, 55], [1, 70, 44], [2, 35, 17], [2, 35, 13],
      // 4		
      [1, 100, 80], [2, 50, 32], [2, 50, 24], [4, 25, 9],
      // 5
      [1, 134, 108], [2, 67, 43], [2, 33, 15, 2, 34, 16], [2, 33, 11, 2, 34, 12],
      // 6
      [2, 86, 68], [4, 43, 27], [4, 43, 19], [4, 43, 15],
      // 7		
      [2, 98, 78], [4, 49, 31], [2, 32, 14, 4, 33, 15], [4, 39, 13, 1, 40, 14],
      // 8
      [2, 121, 97], [2, 60, 38, 2, 61, 39], [4, 40, 18, 2, 41, 19], [4, 40, 14, 2, 41, 15],
      // 9
      [2, 146, 116], [3, 58, 36, 2, 59, 37], [4, 36, 16, 4, 37, 17], [4, 36, 12, 4, 37, 13],
      // 10		
      [2, 86, 68, 2, 87, 69], [4, 69, 43, 1, 70, 44], [6, 43, 19, 2, 44, 20], [6, 43, 15, 2, 44, 16],
      // 11
      [4, 101, 81], [1, 80, 50, 4, 81, 51], [4, 50, 22, 4, 51, 23], [3, 36, 12, 8, 37, 13],
      // 12
      [2, 116, 92, 2, 117, 93], [6, 58, 36, 2, 59, 37], [4, 46, 20, 6, 47, 21], [7, 42, 14, 4, 43, 15],
      // 13
      [4, 133, 107], [8, 59, 37, 1, 60, 38], [8, 44, 20, 4, 45, 21], [12, 33, 11, 4, 34, 12],
      // 14
      [3, 145, 115, 1, 146, 116], [4, 64, 40, 5, 65, 41], [11, 36, 16, 5, 37, 17], [11, 36, 12, 5, 37, 13],
      // 15
      [5, 109, 87, 1, 110, 88], [5, 65, 41, 5, 66, 42], [5, 54, 24, 7, 55, 25], [11, 36, 12],
      // 16
      [5, 122, 98, 1, 123, 99], [7, 73, 45, 3, 74, 46], [15, 43, 19, 2, 44, 20], [3, 45, 15, 13, 46, 16],
      // 17
      [1, 135, 107, 5, 136, 108], [10, 74, 46, 1, 75, 47], [1, 50, 22, 15, 51, 23], [2, 42, 14, 17, 43, 15],
      // 18
      [5, 150, 120, 1, 151, 121], [9, 69, 43, 4, 70, 44], [17, 50, 22, 1, 51, 23], [2, 42, 14, 19, 43, 15],
      // 19
      [3, 141, 113, 4, 142, 114], [3, 70, 44, 11, 71, 45], [17, 47, 21, 4, 48, 22], [9, 39, 13, 16, 40, 14],
      // 20
      [3, 135, 107, 5, 136, 108], [3, 67, 41, 13, 68, 42], [15, 54, 24, 5, 55, 25], [15, 43, 15, 10, 44, 16],
      // 21
      [4, 144, 116, 4, 145, 117], [17, 68, 42], [17, 50, 22, 6, 51, 23], [19, 46, 16, 6, 47, 17],
      // 22
      [2, 139, 111, 7, 140, 112], [17, 74, 46], [7, 54, 24, 16, 55, 25], [34, 37, 13],
      // 23
      [4, 151, 121, 5, 152, 122], [4, 75, 47, 14, 76, 48], [11, 54, 24, 14, 55, 25], [16, 45, 15, 14, 46, 16],
      // 24
      [6, 147, 117, 4, 148, 118], [6, 73, 45, 14, 74, 46], [11, 54, 24, 16, 55, 25], [30, 46, 16, 2, 47, 17],
      // 25
      [8, 132, 106, 4, 133, 107], [8, 75, 47, 13, 76, 48], [7, 54, 24, 22, 55, 25], [22, 45, 15, 13, 46, 16],
      // 26
      [10, 142, 114, 2, 143, 115], [19, 74, 46, 4, 75, 47], [28, 50, 22, 6, 51, 23], [33, 46, 16, 4, 47, 17],
      // 27
      [8, 152, 122, 4, 153, 123], [22, 73, 45, 3, 74, 46], [8, 53, 23, 26, 54, 24], [12, 45, 15, 28, 46, 16],
      // 28
      [3, 147, 117, 10, 148, 118], [3, 73, 45, 23, 74, 46], [4, 54, 24, 31, 55, 25], [11, 45, 15, 31, 46, 16],
      // 29
      [7, 146, 116, 7, 147, 117], [21, 73, 45, 7, 74, 46], [1, 53, 23, 37, 54, 24], [19, 45, 15, 26, 46, 16],
      // 30
      [5, 145, 115, 10, 146, 116], [19, 75, 47, 10, 76, 48], [15, 54, 24, 25, 55, 25], [23, 45, 15, 25, 46, 16],
      // 31
      [13, 145, 115, 3, 146, 116], [2, 74, 46, 29, 75, 47], [42, 54, 24, 1, 55, 25], [23, 45, 15, 28, 46, 16],
      // 32
      [17, 145, 115], [10, 74, 46, 23, 75, 47], [10, 54, 24, 35, 55, 25], [19, 45, 15, 35, 46, 16],
      // 33
      [17, 145, 115, 1, 146, 116], [14, 74, 46, 21, 75, 47], [29, 54, 24, 19, 55, 25], [11, 45, 15, 46, 46, 16],
      // 34
      [13, 145, 115, 6, 146, 116], [14, 74, 46, 23, 75, 47], [44, 54, 24, 7, 55, 25], [59, 46, 16, 1, 47, 17],
      // 35
      [12, 151, 121, 7, 152, 122], [12, 75, 47, 26, 76, 48], [39, 54, 24, 14, 55, 25], [22, 45, 15, 41, 46, 16],
      // 36
      [6, 151, 121, 14, 152, 122], [6, 75, 47, 34, 76, 48], [46, 54, 24, 10, 55, 25], [2, 45, 15, 64, 46, 16],
      // 37
      [17, 152, 122, 4, 153, 123], [29, 74, 46, 14, 75, 47], [49, 54, 24, 10, 55, 25], [24, 45, 15, 46, 46, 16],
      // 38
      [4, 152, 122, 18, 153, 123], [13, 74, 46, 32, 75, 47], [48, 54, 24, 14, 55, 25], [42, 45, 15, 32, 46, 16],
      // 39
      [20, 147, 117, 4, 148, 118], [40, 75, 47, 7, 76, 48], [43, 54, 24, 22, 55, 25], [10, 45, 15, 67, 46, 16],
      // 40
      [19, 148, 118, 6, 149, 119], [18, 75, 47, 31, 76, 48], [34, 54, 24, 34, 55, 25], [20, 45, 15, 61, 46, 16]];
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;
      /**
       * 二维码组件
       */
      var UIQRCode = exports('default', (_dec = ccclass("UIQRCode"), _dec2 = menu("Quick渲染组件/UIQRCode"), _dec3 = property({
        displayName: "内容",
        tooltip: "内容"
      }), _dec4 = property({
        displayName: "背景颜色",
        tooltip: "设置背景颜色"
      }), _dec5 = property({
        displayName: "前景颜色",
        tooltip: "设置前景颜色"
      }), _dec6 = property({
        displayName: '边距',
        tooltip: "边距"
      }), _dec7 = property({
        displayName: "大小",
        tooltip: "大小"
      }), _dec(_class = _dec2(_class = (_class2 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(UIQRCode, _Component);
        function UIQRCode() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "_str", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "_backColor", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "_foreColor", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "_margin", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "_size", _descriptor5, _assertThisInitialized(_this));
          return _this;
        }
        var _proto5 = UIQRCode.prototype;
        /** 避免属性 setter / onLoad 激活阶段 addComponent(Graphics) 触发 component already added */
        _proto5.scheduleContentUpdate = function scheduleContentUpdate() {
          if (!this.node || !this.node.isValid) {
            return;
          }
          this.unschedule(this.setContent);
          this.scheduleOnce(this.setContent, 0);
        };
        _proto5.onLoad = function onLoad() {
          var _this$node$getCompone;
          (_this$node$getCompone = this.node.getComponent(UITransform)) == null || _this$node$getCompone.setContentSize(this._size, this._size);
          this.scheduleContentUpdate();
        };
        _proto5.resetInEditor = function resetInEditor() {
          var _this$node$getCompone2;
          (_this$node$getCompone2 = this.node.getComponent(UITransform)) == null || _this$node$getCompone2.setContentSize(this._size, this._size);
          this.setContent();
        };
        _proto5.setContent = function setContent() {
          var graphics = this.graphics;
          graphics.clear();
          var tran = this.node.getComponent(UITransform);
          //背景色
          graphics.fillColor = this.backColor;
          var width = tran.width;
          var offsetX = -width * tran.anchorX;
          var offsetY = -width * tran.anchorY;
          graphics.rect(offsetX, offsetY, width, width);
          graphics.fill();
          graphics.close();
          //生成二维码数据
          var qrcode = new QRCode(-1, 2);
          qrcode.addData(this.string);
          qrcode.make();
          graphics.fillColor = this.foreColor;
          var size = width - this.margin * 2;
          var num = qrcode.getModuleCount();
          var tileW = size / num;
          var tileH = size / num;
          var w = Math.ceil(tileW);
          var h = Math.ceil(tileH);
          for (var row = 0; row < num; row++) {
            for (var col = 0; col < num; col++) {
              if (qrcode.isDark(row, col)) {
                graphics.rect(offsetX + this.margin + col * tileW, offsetX + size - tileH - Math.round(row * tileH) + this.margin, w, h);
                graphics.fill();
              }
            }
          }
        };
        _createClass(UIQRCode, [{
          key: "graphics",
          get: function get() {
            var comp = this.getComponent(Graphics);
            if (comp) {
              return comp;
            }
            return this.addComponent(Graphics);
          }
        }, {
          key: "string",
          get: function get() {
            return this._str;
          },
          set: function set(v) {
            if (this._str == v) {
              return;
            }
            this._str = v;
            this.scheduleContentUpdate();
          }
        }, {
          key: "backColor",
          get: function get() {
            return this._backColor;
          },
          set: function set(v) {
            if (this._backColor.equals(v)) {
              return;
            }
            this._backColor = v;
            this.scheduleContentUpdate();
          }
        }, {
          key: "foreColor",
          get: function get() {
            return this._foreColor;
          },
          set: function set(v) {
            if (this._foreColor.equals(v)) {
              return;
            }
            this._foreColor = v;
            this.scheduleContentUpdate();
          }
        }, {
          key: "margin",
          get: function get() {
            return this._margin;
          },
          set: function set(v) {
            if (this._margin == v) {
              return;
            }
            this._margin = v;
            this.scheduleContentUpdate();
          }
        }, {
          key: "size",
          get: function get() {
            return this._size;
          },
          set: function set(v) {
            var _this$node$getCompone3;
            if (this._size == v) {
              return;
            }
            this._size = v;
            (_this$node$getCompone3 = this.node.getComponent(UITransform)) == null || _this$node$getCompone3.setContentSize(v, v);
            this.scheduleContentUpdate();
          }
        }]);
        return UIQRCode;
      }(Component), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "_str", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "Hello World!";
        }
      }), _applyDecoratedDescriptor(_class2.prototype, "string", [_dec3], Object.getOwnPropertyDescriptor(_class2.prototype, "string"), _class2.prototype), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "_backColor", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(Color.WHITE);
        }
      }), _applyDecoratedDescriptor(_class2.prototype, "backColor", [_dec4], Object.getOwnPropertyDescriptor(_class2.prototype, "backColor"), _class2.prototype), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "_foreColor", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color(Color.BLACK);
        }
      }), _applyDecoratedDescriptor(_class2.prototype, "foreColor", [_dec5], Object.getOwnPropertyDescriptor(_class2.prototype, "foreColor"), _class2.prototype), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "_margin", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 10;
        }
      }), _applyDecoratedDescriptor(_class2.prototype, "margin", [_dec6], Object.getOwnPropertyDescriptor(_class2.prototype, "margin"), _class2.prototype), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "_size", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 200;
        }
      }), _applyDecoratedDescriptor(_class2.prototype, "size", [_dec7], Object.getOwnPropertyDescriptor(_class2.prototype, "size"), _class2.prototype)), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Variable.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts', './LanguageData.ts', './GameComponent.ts', './Language.ts'], function (exports) {
  var _applyDecoratedDescriptor, _initializerDefineProperty, _inheritsLoose, _assertThisInitialized, _createClass, cclegacy, _decorator, Component, Enum, warn, EditBox, Label, RichText, Sprite, SpriteFrame, error, UITransform, oops, LanguageData, GameComponent, LanguageEvent;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _initializerDefineProperty = module.initializerDefineProperty;
      _inheritsLoose = module.inheritsLoose;
      _assertThisInitialized = module.assertThisInitialized;
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      Component = module.Component;
      Enum = module.Enum;
      warn = module.warn;
      EditBox = module.EditBox;
      Label = module.Label;
      RichText = module.RichText;
      Sprite = module.Sprite;
      SpriteFrame = module.SpriteFrame;
      error = module.error;
      UITransform = module.UITransform;
    }, function (module) {
      oops = module.oops;
    }, function (module) {
      LanguageData = module.LanguageData;
    }, function (module) {
      GameComponent = module.GameComponent;
    }, function (module) {
      LanguageEvent = module.LanguageEvent;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _dec7, _dec8, _dec9, _dec10, _class4, _class5, _descriptor6;
      cclegacy._RF.push({}, "6c088+koyFOcLZku3wZpdaE", "Variable", undefined);
      // import {} from 'cc.decorator';
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        executeInEditMode = _decorator.executeInEditMode;
      var VariableType = /*#__PURE__*/function (VariableType) {
        VariableType[VariableType["NONE"] = 1] = "NONE";
        VariableType[VariableType["Label"] = 2] = "Label";
        VariableType[VariableType["Sprite"] = 3] = "Sprite";
        VariableType[VariableType["RichText"] = 4] = "RichText";
        VariableType[VariableType["Variable"] = 5] = "Variable";
        VariableType[VariableType["EditBox"] = 6] = "EditBox";
        return VariableType;
      }(VariableType || {}); // Component = 5,
      // Node = 6,
      // List = 7,
      // ProgressBar = 8,
      var VariableComponentItem = exports('VariableComponentItem', (_dec = ccclass("VariableComponentItem"), _dec2 = property({
        visible: function visible() {
          return this.type == VariableType.Label || this.type == VariableType.RichText || this.type == VariableType.Sprite || this.type == VariableType.EditBox;
        }
      }), _dec3 = property({
        type: Component
        // visible: function () {
        //     return this.type != VariableType.Node && this.type != VariableType.List;}
      }), _dec4 = property({
        type: Enum(VariableType),
        displayName: "Type",
        tooltip: "变量类型"
      }), _dec5 = property({
        visible: function visible() {
          return this.type == VariableType.Sprite;
        }
      }), _dec6 = property({
        visible: function visible() {
          return this.type == VariableType.Sprite;
        },
        tooltip: "是否设置为图片原始资源大小"
      }), _dec(_class = (_class2 = function VariableComponentItem() {
        // @property
        // name: string = "";
        _initializerDefineProperty(this, "value", _descriptor, this);
        _initializerDefineProperty(this, "component", _descriptor2, this);
        _initializerDefineProperty(this, "type", _descriptor3, this);
        _initializerDefineProperty(this, "bundleName", _descriptor4, this);
        _initializerDefineProperty(this, "isRawSize", _descriptor5, this);
      }, (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "value", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "";
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "component", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "type", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return VariableType.NONE;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "bundleName", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "";
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "isRawSize", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      })), _class2)) || _class));
      var Variable = exports('Variable', (_dec7 = ccclass('Variable'), _dec8 = executeInEditMode(true), _dec9 = property({
        type: VariableComponentItem,
        displayName: "Component"
      }), _dec10 = property({
        type: VariableComponentItem,
        displayName: "Component"
      }), _dec7(_class4 = _dec8(_class4 = (_class5 = /*#__PURE__*/function (_GameComponent) {
        _inheritsLoose(Variable, _GameComponent);
        function Variable() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _GameComponent.call.apply(_GameComponent, [this].concat(args)) || this;
          _this.comMap = new Map();
          //Component
          _initializerDefineProperty(_this, "_components", _descriptor6, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = Variable.prototype;
        // @property({
        //     type: Node,
        // })
        // private _list: Array<Node> = [];
        //
        // @property({
        //     type: Node,
        //     displayName: "List"
        // })
        // set list(value: Array<Node>) {
        //     this._list = value;
        // }
        // get list(): Array<Node> {
        //     return this._list || [];
        // }
        _proto.onLoad = function onLoad() {
          // this.initComponents();
          // this.updateLanguage();
        };
        _proto.start = function start() {
          this.enter();
        };
        _proto.enter = function enter() {
          // this.addEvent();
        };
        _proto.addEvent = function addEvent() {
          this.on(LanguageEvent.CHANGE, this.onHandler, this);
        };
        _proto.onHandler = function onHandler(event, args) {
          switch (event) {
            case LanguageEvent.CHANGE:
              this.updateLanguage();
              break;
          }
        };
        _proto.getComponentByName = function getComponentByName(name) {
          return this.comMap.get(name);
        };
        _proto.initComponents = function initComponents() {
          // for (let i = 0; i < this.components.length; i++) {
          // const item = this.components[i];
          // switch (item.type) {
          //     case VariableType.Label:
          //         if(item.name != null && item.name != "") {
          //             this.comMap.set(item.name, item.component.getComponent(Label))
          //         }
          //         break;
          //     case VariableType.Sprite:
          //         if(item.name != null && item.name != "") {
          //             this.comMap.set(item.name, item.component.getComponent(Sprite))
          //         }
          //         break;
          //     case VariableType.RichText:
          //         if(item.name != null && item.name != "") {
          //             this.comMap.set(item.name, item.component.getComponent(RichText))
          //         }
          //         break;
          //     case VariableType.Variable:
          //
          //         break
          // case VariableType.Component:
          //     this.comMap.set(item.name, item.component);
          //     break;
          // case VariableType.List:
          //     this.comMap.set(item.name, this._list);
          //     break;
          // case VariableType.ProgressBar:
          //     this.comMap.set(item.name, item.component.getComponent(ProgressBar));
          //     break;
          // }
          // }
        };
        _proto.warnMissingComponent = function warnMissingComponent(item, context) {
          warn("[Variable] " + context + "\uFF1Acomponent \u5F15\u7528\u4E3A\u7A7A\uFF0C\u8BF7\u68C0\u67E5\u9884\u5236\u4F53 Variable \u914D\u7F6E (type=" + item.type + ", value=" + item.value + ")");
        };
        _proto.updateLanguage = function updateLanguage() {
          var _this2 = this;
          this.components.forEach(function (item) {
            if (item.value != "" || item.type == VariableType.Variable) {
              if (item.type == VariableType.Label || item.type == VariableType.RichText) {
                _this2.updateLabels(item);
              } else if (item.type == VariableType.Sprite) {
                _this2.updateSprites(item);
              } else if (item.type == VariableType.Variable) {
                //嵌套的只用处理多语言
                _this2.updateVariable(item);
              } else if (item.type == VariableType.EditBox) {
                if (item.component == null) {
                  _this2.warnMissingComponent(item, "EditBox");
                  return;
                }
                var _string = LanguageData.getLangByID(item.value);
                if (!_string) {
                  warn("[LanguageLabel] 未找到语言标识，使用value替换");
                  _string = item.value;
                }
                var editBox = item.component.getComponent(EditBox);
                if (editBox == null) {
                  warn("[LanguageLabel] 未找到 EditBox 组件，请检查节点是否正确");
                  return;
                }
                editBox.placeholder = _string;
              }
            }
          });
        };
        _proto.updateVariable = function updateVariable(item) {
          if (item.component == null) {
            this.warnMissingComponent(item, "嵌套 Variable");
            return;
          }
          var varComp = item.component.getComponent(Variable);
          if (varComp == null) {
            warn("[Variable] 嵌套节点未找到 Variable 组件");
            return;
          }
          varComp.updateLanguage();
        };
        _proto.updateLabels = function updateLabels(item) {
          if (item.component == null) {
            this.warnMissingComponent(item, "Label/RichText");
            return;
          }
          //let label = item.component//this.comMap.get(item.name)
          //label = item.type == VariableType.Label ? label as Label : label as RichText;
          var _string = LanguageData.getLangByID(item.value);
          if (!_string) {
            warn("[LanguageLabel] 未找到语言标识，使用value替换");
            _string = item.value;
          }
          if (item.type == VariableType.Label) {
            var label = item.component.getComponent(Label);
            if (label == null) {
              warn("[LanguageLabel] 未找到Label组件，请检查节点是否正确" + item.component.node.name);
              return;
            }
            label.string = _string;
          } else if (item.type == VariableType.RichText) {
            var richText = item.component.getComponent(RichText);
            if (richText == null) {
              warn("[LanguageLabel] 未找到 RichText 组件，请检查节点是否正确");
              return;
            }
            richText.string = _string;
          }
        };
        _proto.updateSprites = function updateSprites(item) {
          if (item.component == null) {
            this.warnMissingComponent(item, "Sprite");
            return;
          }
          //let sprite = this.comMap.get(item.name) as Sprite;
          var sprite = item.component.getComponent(Sprite);
          if (item.value != "" && item.bundleName != "") {
            var path = LanguageData.current + "/" + item.value + "/spriteFrame";
            // oops.log.logView(path);
            oops.res.load(item.bundleName, path, SpriteFrame, function (err, data) {
              if (err) {
                error(err);
                return;
              }
              if (!data) {
                warn("[Variable] SpriteFrame is null: bundle=" + item.bundleName + ", path=" + path);
                return;
              }
              if (sprite == null || sprite.node == null) {
                return;
              }
              sprite.spriteFrame = data;

              /** 修改节点为原始图片资源大小 */
              if (item.isRawSize) {
                //@ts-ignore
                var rawSize = data == null ? void 0 : data._originalSize;
                if (rawSize) {
                  var _sprite$getComponent;
                  sprite == null || (_sprite$getComponent = sprite.getComponent(UITransform)) == null || _sprite$getComponent.setContentSize(rawSize);
                }
              }
            });
          }
        };
        _createClass(Variable, [{
          key: "components",
          get: function get() {
            return this._components || [];
          },
          set: function set(value) {
            this._components = value;
          }
        }]);
        return Variable;
      }(GameComponent), (_descriptor6 = _applyDecoratedDescriptor(_class5.prototype, "_components", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return [];
        }
      }), _applyDecoratedDescriptor(_class5.prototype, "components", [_dec10], Object.getOwnPropertyDescriptor(_class5.prototype, "components"), _class5.prototype)), _class5)) || _class4) || _class4));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/Vec3Util.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './MathUtil.ts'], function (exports) {
  var _createClass, cclegacy, Vec3, Mat4, MathUtil;
  return {
    setters: [function (module) {
      _createClass = module.createClass;
    }, function (module) {
      cclegacy = module.cclegacy;
      Vec3 = module.Vec3;
      Mat4 = module.Mat4;
    }, function (module) {
      MathUtil = module.MathUtil;
    }],
    execute: function () {
      cclegacy._RF.push({}, "38947ih8d5EQ7HG4buug+SR", "Vec3Util", undefined);

      /** 向量工具 */
      var Vec3Util = exports('Vec3Util', /*#__PURE__*/function () {
        function Vec3Util() {}
        /**
         * 随时间变化进度值
         * @param start  起始位置
         * @param end    结束位置
         * @param t      进度[0，1]
         */
        Vec3Util.progress = function progress(start, end, t) {
          var current = new Vec3();
          current.x = MathUtil.progress(start.x, end.x, t);
          current.y = MathUtil.progress(start.y, end.y, t);
          current.z = MathUtil.progress(start.z, end.z, t);
          return current;
        }

        /**
         * 求两个三维向量的和
         * @param pos1  向量1
         * @param pos2  向量2
         */;
        Vec3Util.add = function add(pos1, pos2) {
          var outPos = new Vec3();
          Vec3.add(outPos, pos1, pos2);
          return outPos;
        }

        /**
         * 求两个三维向量的差
         * @param pos1  向量1
         * @param pos2  向量2
         */;
        Vec3Util.sub = function sub(pos1, pos2) {
          var outPos = new Vec3();
          Vec3.subtract(outPos, pos1, pos2);
          return outPos;
        }

        /**
         * 三维向量乘以常量
         * @param pos     向量
         * @param scalar  常量
         */;
        Vec3Util.mul = function mul(pos, scalar) {
          var outPos = new Vec3();
          Vec3.multiplyScalar(outPos, pos, scalar);
          return outPos;
        }

        /**
         * 三维向量除常量
         * @param pos     向量
         * @param scalar  常量
         */;
        Vec3Util.div = function div(pos, scalar) {
          var outPos = new Vec3();
          outPos.x = pos.x / scalar;
          outPos.y = pos.y / scalar;
          outPos.z = pos.z / scalar;
          return outPos;
        }

        /**
         * 判断两个三维向量的值是否相等
         * @param pos1  向量1
         * @param pos2  向量2
         */;
        Vec3Util.equals = function equals(pos1, pos2) {
          if (pos1.x == pos2.x && pos1.y == pos2.y && pos1.z == pos2.z) {
            return true;
          }
          return false;
        }

        /**
         * 三维向量的模
         * @param pos  向量
         */;
        Vec3Util.magnitude = function magnitude(pos) {
          return pos.length();
        }

        /**
         * 三维向量归一化
         * @param pos  向量
         */;
        Vec3Util.normalize = function normalize(pos) {
          var outPos = new Vec3(pos.x, pos.y, pos.z);
          return outPos.normalize();
        }

        /**
         * 获得位置1，到位置2的方向
         * @param pos1  向量1
         * @param pos2  向量2
         */;
        Vec3Util.direction = function direction(pos1, pos2) {
          var outPos = new Vec3();
          Vec3.subtract(outPos, pos2, pos1);
          return outPos.normalize();
        }

        /**
         * 获得两点间的距离
         * @param pos1  向量1
         * @param pos2  向量2
         */;
        Vec3Util.distance = function distance(pos1, pos2) {
          return Vec3.distance(pos1, pos2);
        }

        /**
         * 插值运算
         * @param posStart  开始俏步
         * @param posEnd    结束位置
         * @param t         时间
         */;
        Vec3Util.lerp = function lerp(posStart, posEnd, t) {
          return this.bezierOne(t, posStart, posEnd);
        }

        /**
         * 球面插值
         * @param from  起点
         * @param to    终点
         * @param t     时间
         */;
        Vec3Util.slerp = function slerp(from, to, t) {
          if (t <= 0) {
            return from;
          } else if (t >= 1) {
            return to;
          }
          var dir = this.rotateTo(from, to, Vec3.angle(from, to) / Math.PI * 180 * t);
          var lenght = to.length() * t + from.length() * (1 - t);
          return dir.normalize().multiplyScalar(lenght);
        }

        /**
         * 向量旋转一个角度
         * @param from  起点
         * @param to    终点
         * @param angle 角并
         */;
        Vec3Util.rotateTo = function rotateTo(from, to, angle) {
          //如果两个方向角度为0，则返回目标
          if (Vec3.angle(from, to) == 0) {
            return to;
          }
          var axis = new Vec3(); // 获得旋转轴
          Vec3.cross(axis, from, to);
          axis.normalize();
          var radian = angle * Math.PI / 180; // 获得弧度
          var rotateMatrix = new Mat4();
          rotateMatrix.rotate(radian, axis);
          return new Vec3(from.x * rotateMatrix.m00 + from.y * rotateMatrix.m04 + from.z * rotateMatrix.m08, from.x * rotateMatrix.m01 + from.y * rotateMatrix.m05 + from.z * rotateMatrix.m09, from.x * rotateMatrix.m02 + from.y * rotateMatrix.m06 + from.z * rotateMatrix.m10);
        }

        /**
         * 一次贝塞尔即为线性插值函数
         * @param t 
         * @param posStart 
         * @param posEnd 
         * @returns 
         */;
        Vec3Util.bezierOne = function bezierOne(t, posStart, posEnd) {
          if (t > 1) {
            t = 1;
          } else if (t < 0) {
            t = 0;
          }
          var pStart = posStart.clone();
          var pEnd = posEnd.clone();
          return pStart.multiplyScalar(1 - t).add(pEnd.multiplyScalar(t));
        }

        /**
         * 二次贝塞尔曲线
         * @param t 
         * @param posStart 
         * @param posCon 
         * @param posEnd 
         * @returns 
         */;
        Vec3Util.bezierTwo = function bezierTwo(t, posStart, posCon, posEnd) {
          if (t > 1) {
            t = 1;
          } else if (t < 0) {
            t = 0;
          }
          var n = 1 - t;
          var tt = t * t;
          var pStart = posStart.clone();
          var pos = new Vec3();
          var pCon = posCon.clone();
          var pEnd = posEnd.clone();
          pos.add(pStart.multiplyScalar(n * n));
          pos.add(pCon.multiplyScalar(2 * n * t));
          pos.add(pEnd.multiplyScalar(tt));
          return pos;
        }

        /**
         * 三次贝塞尔
         * @param t 
         * @param posStart 
         * @param posCon1 
         * @param posCon2 
         * @param posEnd 
         * @returns 
         */;
        Vec3Util.bezierThree = function bezierThree(t, posStart, posCon1, posCon2, posEnd) {
          if (t > 1) {
            t = 1;
          } else if (t < 0) {
            t = 0;
          }
          var n = 1 - t;
          var nn = n * n;
          var nnn = nn * n;
          var tt = t * t;
          var ttt = tt * t;
          var pStart = posStart.clone();
          var pos = posStart.clone();
          var pCon1 = posCon1.clone();
          var pCon2 = posCon2.clone();
          var pEnd = posEnd.clone();
          pos.add(pStart.multiplyScalar(nnn));
          pos.add(pCon1.multiplyScalar(3 * nn * t));
          pos.add(pCon2.multiplyScalar(3 * n * tt));
          pos.add(pEnd.multiplyScalar(ttt));
          return pos;
        }

        /**
         * 点乘
         * @param dir1 方向量1
         * @param dir2 方向量2
         */;
        Vec3Util.dot = function dot(dir1, dir2) {
          var tempDir1 = dir1;
          var tempDir2 = dir2;
          return tempDir1.x * tempDir2.x + tempDir1.y * tempDir2.y + tempDir1.z * tempDir2.z;
        }

        /**
         * 叉乘
         * @param dir1 方向量1
         * @param dir2 方向量2
         */;
        Vec3Util.cross = function cross(dir1, dir2) {
          var i = new Vec3(1, 0, 0);
          var j = new Vec3(0, 1, 0);
          var k = new Vec3(0, 0, 1);
          var tempDir1 = new Vec3(dir1.x, dir1.y, dir1.z);
          var tempDir2 = new Vec3(dir2.x, dir2.y, dir2.z);
          var iv = i.multiplyScalar(tempDir1.y * tempDir2.z - tempDir2.y * tempDir1.z);
          var jv = j.multiplyScalar(tempDir2.x * tempDir1.z - tempDir1.x * tempDir2.z);
          var kv = k.multiplyScalar(tempDir1.x * tempDir2.y - tempDir2.x * tempDir1.y);
          return iv.add(jv).add(kv);
        }

        /**
         * 获得两个方向向量的角度
         * @param dir1 方向量1
         * @param dir2 方向量2
         */;
        Vec3Util.angle = function angle(dir1, dir2) {
          var dotValue = this.dot(dir1.clone().normalize(), dir2.clone().normalize());
          return Math.acos(dotValue) / Math.PI * 180 * Math.sign(dotValue);
        }

        /**
         * 获得方向a到方向b的角度（带有方向的角度）
         * @param a 角度a
         * @param b 角度b
         */;
        Vec3Util.dirAngle = function dirAngle(a, b) {
          var c = Vec3Util.cross(a, b);
          var angle = Vec3Util.angle(a, b);
          // a 到 b 的夹角
          var sign = Math.sign(Vec3Util.dot(c.normalize(), Vec3Util.cross(b.normalize(), a.normalize())));
          return angle * sign;
        };
        _createClass(Vec3Util, null, [{
          key: "x",
          get:
          /**
           * X轴
           */
          function get() {
            return new Vec3(1, 0, 0);
          }

          /**
           * Y轴
           */
        }, {
          key: "y",
          get: function get() {
            return new Vec3(0, 1, 0);
          }

          /**
           * Z轴
           */
        }, {
          key: "z",
          get: function get() {
            return new Vec3(0, 0, 1);
          }

          /**
           * 左向量
           */
        }, {
          key: "left",
          get: function get() {
            return new Vec3(-1, 0, 0);
          }

          /**
           * 右向量
           */
        }, {
          key: "right",
          get: function get() {
            return new Vec3(1, 0, 0);
          }

          /**
           * 上向量
           */
        }, {
          key: "up",
          get: function get() {
            return new Vec3(0, 1, 0);
          }

          /**
           * 下向量
           */
        }, {
          key: "down",
          get: function get() {
            return new Vec3(0, -1, 0);
          }

          /**
           * 前向量
           */
        }, {
          key: "forward",
          get: function get() {
            return new Vec3(0, 0, 1);
          }

          /**
           * 后向量
           */
        }, {
          key: "back",
          get: function get() {
            return new Vec3(0, 0, -1);
          }

          /**
           * 1向量
           */
        }, {
          key: "one",
          get: function get() {
            return new Vec3(1, 1, 1);
          }

          /**
           * 0向量
           */
        }, {
          key: "zero",
          get: function get() {
            return new Vec3(0, 0, 0);
          }
        }]);
        return Vec3Util;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/VersionLabel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './env', './UILayer.ts', './Oops.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, Label, UITransform, Widget, Node, Color, Component, DEBUG, GameUILayers, oops;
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
      UITransform = module.UITransform;
      Widget = module.Widget;
      Node = module.Node;
      Color = module.Color;
      Component = module.Component;
    }, function (module) {
      DEBUG = module.DEBUG;
    }, function (module) {
      GameUILayers = module.GameUILayers;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _class, _class2, _descriptor, _descriptor2, _descriptor3, _class3;
      cclegacy._RF.push({}, "cf559t7/0FJyY/U1E18Wojt", "VersionLabel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property,
        menu = _decorator.menu;

      /** 居底左偏 50px 客户端版本号（读取 config.json → config.version） */
      var VersionLabel = exports('VersionLabel', (_dec = ccclass("VersionLabel"), _dec2 = menu("ui/label/VersionLabel"), _dec3 = property(Label), _dec(_class = _dec2(_class = (_class2 = (_class3 = /*#__PURE__*/function (_Component) {
        _inheritsLoose(VersionLabel, _Component);
        function VersionLabel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Component.call.apply(_Component, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "label", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "prefix", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "showDebugSuffix", _descriptor3, _assertThisInitialized(_this));
          return _this;
        }
        var _proto = VersionLabel.prototype;
        _proto.start = function start() {
          this.refresh();
        };
        _proto.refresh = function refresh() {
          var _this$label, _oops$config;
          var lbl = (_this$label = this.label) != null ? _this$label : this.getComponent(Label);
          if (!lbl) return;
          var ver = (_oops$config = oops.config) == null || (_oops$config = _oops$config.game) == null ? void 0 : _oops$config.version;
          if (!ver) return;
          var text = "" + this.prefix + ver;
          if (this.showDebugSuffix && DEBUG) {
            text += " (debug)";
          }
          lbl.string = text;
        };
        VersionLabel.applyBottomLeftLayout = function applyBottomLeftLayout(node) {
          var _node$getComponent, _node$getComponent2;
          var ui = (_node$getComponent = node.getComponent(UITransform)) != null ? _node$getComponent : node.addComponent(UITransform);
          ui.setAnchorPoint(0, 0);
          ui.setContentSize(220, 30);
          var widget = (_node$getComponent2 = node.getComponent(Widget)) != null ? _node$getComponent2 : node.addComponent(Widget);
          widget.isAlignLeft = true;
          widget.isAlignBottom = true;
          widget.isAlignRight = false;
          widget.isAlignTop = false;
          widget.isAlignHorizontalCenter = false;
          widget.left = VersionLabel.LEFT_OFFSET;
          widget.bottom = 0;
          widget.right = 0;
          widget.top = 0;
          widget.horizontalCenter = 0;
          widget.alignMode = Widget.AlignMode.ALWAYS;
          widget.updateAlignment();
          var label = node.getComponent(Label);
          if (label) {
            label.horizontalAlign = Label.HorizontalAlign.LEFT;
            label.verticalAlign = Label.VerticalAlign.CENTER;
          }
        }

        /** config 与 UIMgr.setup 完成后，挂到 overlay 层居底、距左 50px */;
        VersionLabel.ensureOnCanvas = function ensureOnCanvas(canvas) {
          var _oops$ui, _node$getComponent3;
          // 清理旧版挂在 UICanvas 根上的节点（会被 ui_root 挡住）
          var stale = canvas.getChildByName("VersionLabel");
          if (stale) {
            stale.destroy();
          }
          var parent = (_oops$ui = oops.ui) == null ? void 0 : _oops$ui.getLayerNode(GameUILayers.OVERLAY);
          if (!parent) return;
          var node = parent.getChildByName("VersionLabel");
          if (!node) {
            var _canvas$getChildByPat;
            node = new Node("VersionLabel");
            node.layer = parent.layer;
            parent.addChild(node);
            var label = node.addComponent(Label);
            label.fontSize = 24;
            label.lineHeight = 26;
            label.color = new Color(255, 255, 255, 60);
            label.enableOutline = true;
            label.outlineColor = new Color(0, 0, 0, 200);
            label.outlineWidth = 1;
            var refLabel = (_canvas$getChildByPat = canvas.getChildByPath("bg/Label")) == null ? void 0 : _canvas$getChildByPat.getComponent(Label);
            if (refLabel != null && refLabel.font) {
              label.font = refLabel.font;
            }
            var comp = node.addComponent(VersionLabel);
            comp.label = label;
          }
          VersionLabel.applyBottomLeftLayout(node);
          node.setSiblingIndex(parent.children.length - 1);
          var lbl = node.getComponent(Label);
          if (lbl) {
            lbl.fontSize = 24;
            lbl.lineHeight = 26;
            lbl.outlineWidth = 1;
          }
          (_node$getComponent3 = node.getComponent(VersionLabel)) == null || _node$getComponent3.refresh();
        };
        return VersionLabel;
      }(Component), _class3.LEFT_OFFSET = 50, _class3), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "label", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "prefix", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return "v";
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "showDebugSuffix", [property], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return true;
        }
      })), _class2)) || _class) || _class));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ViewUtil.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './Oops.ts'], function (exports) {
  var _asyncToGenerator, _regeneratorRuntime, cclegacy, UITransform, v3, Size, Prefab, instantiate, Animation, AnimationClip, oops;
  return {
    setters: [function (module) {
      _asyncToGenerator = module.asyncToGenerator;
      _regeneratorRuntime = module.regeneratorRuntime;
    }, function (module) {
      cclegacy = module.cclegacy;
      UITransform = module.UITransform;
      v3 = module.v3;
      Size = module.Size;
      Prefab = module.Prefab;
      instantiate = module.instantiate;
      Animation = module.Animation;
      AnimationClip = module.AnimationClip;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      cclegacy._RF.push({}, "f607cCjAEZHVKVZ/FyRs5bA", "ViewUtil", undefined);

      /** 显示对象工具 */
      var ViewUtil = exports('ViewUtil', /*#__PURE__*/function () {
        function ViewUtil() {}
        /**
         * 把Node当前的节点树结构根据Node命名转成一个js对象,重名的组件会覆盖，
         * Node的name不应该包含空格键，否则将跳过
         * @param parent 被遍历的Node组件
         * @param obj    绑定的js对象 (可选)
         */
        ViewUtil.nodeTreeInfoLite = function nodeTreeInfoLite(parent, obj) {
          var map = obj || new Map();
          var items = parent.children;
          for (var i = 0; i < items.length; i++) {
            var _node = items[i];
            if (_node.name.indexOf(" ") < 0) {
              map.set(_node.name, _node);
            }
            ViewUtil.nodeTreeInfoLite(_node, map);
          }
          return map;
        }

        /**
         * 正则搜索节点名字,符合条件的节点将会返回
         * @param reg     正则表达式
         * @param parent  要搜索的父节点
         * @param nodes   返回的数组（可选）
         */;
        ViewUtil.findNodes = function findNodes(reg, parent, nodes) {
          var ns = nodes || [];
          var items = parent.children;
          for (var i = 0; i < items.length; i++) {
            var _name = items[i].name;
            if (reg.test(_name)) {
              ns.push(items[i]);
            }
            ViewUtil.findNodes(reg, items[i], ns);
          }
          return ns;
        };
        ViewUtil.findNodeByName = function findNodeByName(name, parent) {
          var items = parent.children;
          for (var i = 0; i < items.length; i++) {
            var _name = items[i].name;
            if (_name === name) {
              return items[i];
            }
            var foundNode = ViewUtil.findNodeByName(name, items[i]);
            if (foundNode) {
              return foundNode;
            }
          }
          // return null;
        }

        /**
         * 节点之间坐标互转
         * @param a         A节点
         * @param b         B节点
         * @param aPos      A节点空间中的相对位置
         */;
        ViewUtil.calculateASpaceToBSpacePos = function calculateASpaceToBSpacePos(a, b, aPos) {
          var world = a.getComponent(UITransform).convertToWorldSpaceAR(aPos);
          var space = b.getComponent(UITransform).convertToNodeSpaceAR(world);
          return space;
        }

        /**
         * 屏幕转空间坐标
         * @param event 触摸事件
         * @param space 转到此节点的坐标空间
         */;
        ViewUtil.calculateScreenPosToSpacePos = function calculateScreenPosToSpacePos(event, space) {
          var uil = event.getUILocation();
          var worldPos = v3(uil.x, uil.y);
          var mapPos = space.getComponent(UITransform).convertToNodeSpaceAR(worldPos);
          return mapPos;
        }

        /**
         * 显示对象等比缩放
         * @param targetWidth       目标宽
         * @param targetHeight      目标高
         * @param defaultWidth      默认宽
         * @param defaultHeight     默认高
         */;
        ViewUtil.uniformScale = function uniformScale(targetWidth, targetHeight, defaultWidth, defaultHeight) {
          var widthRatio = defaultWidth / targetWidth;
          var heightRatio = defaultHeight / targetHeight;
          var ratio;
          widthRatio < heightRatio ? ratio = widthRatio : ratio = heightRatio;
          var size = new Size(Math.floor(targetWidth * ratio), Math.floor(targetHeight * ratio));
          return size;
        }

        /**
         * 从资源缓存中找到预制资源名并创建一个显示对象
         * @param path 资源路径
         */;
        ViewUtil.createPrefabNode = function createPrefabNode(path, bundleName) {
          var p = oops.res.get(path, Prefab, bundleName);
          var n = instantiate(p);
          return n;
        }

        /**
         * 加载预制并创建预制节点
         * @param path 资源路径
         */;
        ViewUtil.createPrefabNodeAsync = function createPrefabNodeAsync(path) {
          var _this = this;
          return new Promise( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(resolve, reject) {
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  oops.res.load(path, Prefab, function (err, content) {
                    if (err) {
                      console.error("\u540D\u4E3A\u3010" + path + "\u3011\u7684\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25");
                      return;
                    }
                    var node = _this.createPrefabNode(path);
                    resolve(node);
                  });
                case 1:
                case "end":
                  return _context.stop();
              }
            }, _callee);
          })));
        }

        /**
         * 加载预制节点
         * @param path          资源路径
         * @param callback      资源加载完成回调
         */;
        ViewUtil.loadPrefabNode = function loadPrefabNode(path, callback) {
          var _this2 = this;
          oops.res.load(path, Prefab, function (err, content) {
            if (err) {
              console.error("\u540D\u4E3A\u3010" + path + "\u3011\u7684\u8D44\u6E90\u52A0\u8F7D\u5931\u8D25");
              return;
            }
            var node = _this2.createPrefabNode(path);
            callback(node);
          });
        }

        /**
         * 添加节点动画
         * @param path              资源路径
         * @param node              目标节点
         * @param onlyOne           是否唯一
         * @param isDefaultClip     是否播放默认动画剪辑
         */;
        ViewUtil.addNodeAnimation = function addNodeAnimation(path, node, onlyOne, isDefaultClip) {
          if (onlyOne === void 0) {
            onlyOne = true;
          }
          if (isDefaultClip === void 0) {
            isDefaultClip = false;
          }
          if (!node || !node.isValid) {
            return;
          }
          var anim = node.getComponent(Animation);
          if (anim == null) {
            anim = node.addComponent(Animation);
          }
          var clip = oops.res.get(path, AnimationClip);
          if (!clip) {
            return;
          }
          if (onlyOne && anim.getState(clip.name) && anim.getState(clip.name).isPlaying) {
            return;
          }
          if (isDefaultClip) {
            anim.defaultClip = clip;
            anim.play();
            return;
          }

          // 播放完成后恢复播放默认动画
          anim.once(Animation.EventType.FINISHED, function () {
            if (anim.defaultClip) {
              anim.play();
            }
          }, this);
          if (anim.getState(clip.name)) {
            anim.play(clip.name);
            return;
          }
          anim.createState(clip, clip.name);
          anim.play(clip.name);
        };
        return ViewUtil;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/VirtualList.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc', './DoublyLinkedList.ts', './ScrollViewItem.ts'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, CCFloat, Prefab, _decorator, ScrollView, instantiate, UITransform, v3, Widget, UIOpacity, v2, DoublyLinkedList, ScrollViewItem;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      CCFloat = module.CCFloat;
      Prefab = module.Prefab;
      _decorator = module._decorator;
      ScrollView = module.ScrollView;
      instantiate = module.instantiate;
      UITransform = module.UITransform;
      v3 = module.v3;
      Widget = module.Widget;
      UIOpacity = module.UIOpacity;
      v2 = module.v2;
    }, function (module) {
      DoublyLinkedList = module.DoublyLinkedList;
    }, function (module) {
      ScrollViewItem = module.ScrollViewItem;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _dec7, _dec8, _dec9, _dec10, _dec11, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5, _descriptor6, _descriptor7, _descriptor8, _descriptor9, _descriptor10;
      cclegacy._RF.push({}, "8f7f6dy4aJIsK7xxn4MOK//", "VirtualList", undefined);
      var trace = function trace() {
        // console.log("VirtualList", ...args);
      };
      var traceError = function traceError() {
        var _console;
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        (_console = console).error.apply(_console, ["VirtualList"].concat(args));
      };
      var _cc$_decorator = _decorator,
        ccclass = _cc$_decorator.ccclass,
        property = _cc$_decorator.property;

      //export type VirtualScrollViewClickCallback = (index: number) => void;

      var VirtualList = exports('VirtualList', (_dec = ccclass('VirtualList'), _dec2 = property({
        type: CCFloat,
        visible: function visible() {
          return this.vertical === true;
        },
        tooltip: '子节点高度'
      }), _dec3 = property({
        type: CCFloat,
        tooltip: '上边界间距',
        visible: function visible() {
          return this.vertical === true;
        },
        range: [0, 500]
      }), _dec4 = property({
        type: CCFloat,
        tooltip: '下边界间距',
        visible: function visible() {
          return this.vertical === true;
        },
        range: [0, 500]
      }), _dec5 = property({
        type: CCFloat,
        visible: function visible() {
          return this.vertical === true;
        },
        tooltip: '垂直方向间距'
      }), _dec6 = property({
        type: CCFloat,
        visible: function visible() {
          return this.horizontal === true;
        },
        tooltip: '子节点宽度'
      }), _dec7 = property({
        type: CCFloat,
        tooltip: '左边界间距',
        visible: function visible() {
          return this.horizontal === true;
        },
        range: [0, 500]
      }), _dec8 = property({
        type: CCFloat,
        tooltip: '右边界间距',
        visible: function visible() {
          return this.horizontal === true;
        },
        range: [0, 500]
      }), _dec9 = property({
        type: CCFloat,
        visible: function visible() {
          return this.horizontal === true;
        },
        tooltip: '水平方向间距'
      }), _dec10 = property({
        type: Prefab,
        tooltip: '子节点模板'
      }), _dec11 = property(ScrollViewItem), _dec(_class = (_class2 = /*#__PURE__*/function (_cc$ScrollView) {
        _inheritsLoose(VirtualList, _cc$ScrollView);
        function VirtualList() {
          var _this;
          for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
            args[_key2] = arguments[_key2];
          }
          _this = _cc$ScrollView.call.apply(_cc$ScrollView, [this].concat(args)) || this;
          //======================================= 垂直滚动 =======================================
          //#region 
          _initializerDefineProperty(_this, "itemHeight", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "paddingTop", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "paddingBottom", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "paddingY", _descriptor4, _assertThisInitialized(_this));
          //#region 
          //======================================= 垂直滚动-end =======================================
          /**********************************************水平滚动***********************************************/
          //#region 
          _initializerDefineProperty(_this, "itemWidth", _descriptor5, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "paddingLeft", _descriptor6, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "paddingRight", _descriptor7, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "paddingX", _descriptor8, _assertThisInitialized(_this));
          /**content锚点位置(中间: 0, 左边: -1  ) */
          _this.contentPonit = null;
          /**计算偏移量，使布局容器可视区域居中 */
          _this.offsetX = 0;
          //#endregion
          _initializerDefineProperty(_this, "itemPre", _descriptor9, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "itemNode", _descriptor10, _assertThisInitialized(_this));
          //======================================= 数据记录，不要修改 =======================================
          /** 超出屏幕后还显示的个数 */
          _this.overViewCount = 2;
          /**item 数据 */
          _this.data = [];
          /** 实际节点链表双向链表 */
          _this.itemNodeList = new DoublyLinkedList();
          /**最顶部/左边的位置，超过回收 */
          _this.tLPos = 0;
          /**最底部/右边的位置，超过回收 */
          _this.bRPos = 0;
          /**最顶部/左边的下标 */
          _this.tLIndex = 0;
          /**最底部/右边的下标 */
          _this.bRIndex = 0;
          /** 最近一次更新content的位置 */
          _this.lastContentPos = 0;
          /**父节点宽度/高度 */
          _this.contentParentWH = 0;
          /**根据父节点计算需要创建的item个数 */
          _this.itemCount = null;
          /**开始下标 */
          _this.startIndex = 0;
          /**item 展示下标 */
          //private itemIndex: number = 0;
          // 动画相关
          /**item 动画位置 */
          _this.aniPos = 0;
          return _this;
        }
        var _proto = VirtualList.prototype;
        /**点击回调 */
        //private clickCallback: VirtualScrollViewClickCallback | null = null;
        //======================================= 数据记录，不要修改-end =======================================
        /**
         * @description: 当该组件被销毁时调用 该方法为生命周期方法，父类未必会有实现
         * @return {*}
         */
        _proto.onDestroy = function onDestroy() {
          this.node.off(ScrollView.EventType.SCROLLING, this.onScrolling, this);
          this.data = null;
        }

        /**
         * @description: 该方法为生命周期方法
         * @return {*}
         */;
        _proto.start = function start() {
          this.node.on(ScrollView.EventType.SCROLLING, this.onScrolling, this);
        };
        _proto.instantiateItem = function instantiateItem() {
          var itemNode;
          if (this.itemPre != null) {
            itemNode = instantiate(this.itemPre);
          } else {
            itemNode = instantiate(this.itemNode.node);
          }
          return itemNode;
        }

        /**
         * @description: 初始化数据
         * @param {object} data item 数据, clickCallback 点击回调
         * @return {*}
         */;
        _proto.initData = function initData(data) {
          if (!this.itemPre && !this.itemNode) {
            traceError('子节点模版为空');
            return;
          }
          //this.itemIndex = itemIndex;
          //this.clickCallback = data.clickCallback;

          // 垂直和水平同时开启
          if (this.vertical && this.horizontal) {
            return;
          }
          this.data = data;

          // item 内容
          var contentTra = this.content.getComponent(UITransform);
          // item 预制
          var itemNode = this.instantiateItem();

          // 水平滚动
          if (this.horizontal) {
            // 修改 content 锚点
            var contentPos = this.content.getPosition().clone();
            var size = this.node.getComponent(UITransform);
            // 内容宽度
            var contenwidth = (this.itemWidth + this.paddingX) * (this.data.length - 1) + this.itemWidth + this.paddingLeft + this.paddingRight;
            if (contenwidth <= size.width) {
              // 设置锚点为中间
              contentTra.setAnchorPoint(0.5, 0.5);
              this.contentPonit = 0;
            } else {
              // 设置锚点为左边
              contentTra.setAnchorPoint(0, 0.5);
              this.content.setPosition(v3(-(size.width / 2), contentPos.y, contentPos.z));
              this.contentPonit = -1;
            }
            // 设置滑动区域宽度
            if (this.itemWidth <= 0) {
              this.itemWidth = itemNode.getComponent(UITransform).width;
            }
            contentTra.width = contenwidth;
            this.content.parent.getComponent(Widget).updateAlignment();
            this.horizontalScrolling();
          }
          // 垂直滚动
          if (this.vertical) {
            // 修改 content 锚点为顶部
            contentTra.setAnchorPoint(0.5, 1);
            // 设置滑动区域高度
            if (this.itemHeight <= 0) {
              this.itemHeight = itemNode.getComponent(UITransform).height;
            }
            contentTra.height = (this.itemHeight + this.paddingY) * (this.data.length - 1) + this.itemHeight + this.paddingTop + this.paddingBottom;
            this.content.parent.getComponent(Widget).updateAlignment();
            this.verticalScrolling();
          }
        }

        /**
         * @description: 水平滚动
         * @return {*}
         */;
        _proto.horizontalScrolling = function horizontalScrolling() {
          this.contentParentWH = this.content.parent.getComponent(UITransform).width;
          // 每一页展示的 item 数量
          var onePageItemCount = Math.ceil(this.contentParentWH / (this.itemWidth + this.paddingX));
          // 最左边和最右边的动画相关位置
          this.aniPos = -(this.contentParentWH / 2 - this.itemWidth / 2);

          // 最左边和最右边的位置
          if (this.contentPonit === 0) {
            // itemCount = Math.floor((this.contentParentWH - this.paddingLeft - this.paddingRight) / ((this.itemWidth + this.paddingX)));
            this.itemCount = this.data.length;
          } else if (this.contentPonit === -1) {
            // 最顶部/左边的位置，超过回收
            this.tLPos = -((this.itemWidth + this.paddingX) * (this.overViewCount - 1) + this.itemWidth / 2 + this.contentParentWH / 2);
            // 最底部/右边的位置，超过回收
            this.bRPos = (this.itemWidth + this.paddingX) * (this.overViewCount + onePageItemCount - 1) + this.itemWidth / 2 - this.contentParentWH / 2;
            this.itemCount = Math.ceil(this.contentParentWH / (this.itemWidth + this.paddingX)) + (this.overViewCount | 0) * 2;
          }
          // 根据父节点计算需要创建的item个数
          trace('最左边位置', this.tLPos, '最右边位置', this.bRPos, '列表大小', this.itemCount);
          // if (this.startIndex >= this.itemCount) {
          //     traceError('startIndex大于默认开始需要创建的item个数, 如果数据总量较少, 无需使用virtualScrollView');
          //     return;
          // }
          this.initBaseItem(this.itemCount);
        }

        /**
         * @description: 垂直滚动
         * @return {*}
         */;
        _proto.verticalScrolling = function verticalScrolling() {
          this.contentParentWH = this.content.parent.getComponent(UITransform).height;
          var onePageItemCount = Math.ceil(this.contentParentWH / (this.itemHeight + this.paddingY));

          //最顶部和最底部的位置
          this.tLPos = (this.itemHeight + this.paddingY) * (this.overViewCount - 1) + this.itemHeight / 2 + this.contentParentWH / 2;
          this.bRPos = -((this.itemHeight + this.paddingY) * (this.overViewCount + onePageItemCount - 1) + this.itemHeight / 2 - this.contentParentWH / 2);
          // 最顶部和最底部的动画相关位置
          this.aniPos = this.contentParentWH / 2 - this.itemHeight / 2;

          //根据父节点计算需要创建的item个数
          this.itemCount = Math.ceil(this.contentParentWH / (this.itemHeight + this.paddingY)) + (this.overViewCount | 0) * 2;
          trace('最顶部位置', this.tLPos, '最底部位置', this.bRPos, '列表大小', this.itemCount);

          // if (this.startIndex >= this.itemCount) {
          //     traceError('startIndex大于默认开始需要创建的item个数, 如果数据总量较少, 无需使用virtualScrollView');
          //     return;
          // }
          this.initBaseItem(this.itemCount);
        }

        /**
         * @description: 初始化基础item个数
         * @param {number} itemCount item 数量
         * @return {*}
         */;
        _proto.initBaseItem = function initBaseItem(itemCount) {
          this.tLIndex = this.startIndex;
          this.bRIndex = this.startIndex + itemCount - 1;
          if (this.horizontal) {
            // 水平
            var totalWidth = this.data.length * this.itemWidth;
            // 间隔数
            var divisor = this.data.length / 2 - 0.5;
            // 计算偏移量，使布局容器可视区域居中
            this.offsetX = -totalWidth / 2 - this.paddingX * divisor + this.paddingLeft;
          }
          for (var i = 0; i < itemCount; i++) {
            var itemNode = this.instantiateItem();
            this.itemNodeList.tailAppend(itemNode);
            this.content.addChild(itemNode);
            var index = i + this.startIndex;
            this.itemUpdate(itemNode, index);
            var relY = itemNode.position.y + this.content.position.y;
          }
          if (this.horizontal) {
            this.setHorizontalContentPos();
          }
        }

        /**
         * @description: 设置水平滚动 content 位置
         * @return {*}
         */;
        _proto.setHorizontalContentPos = function setHorizontalContentPos() {
          // item 内容
          var contentTra = this.content.getComponent(UITransform);
          var size = this.node.getComponent(UITransform);
          // 内容宽度
          var contenwidth = (this.itemWidth + this.paddingX) * (this.data.length - 1) + this.itemWidth + this.paddingLeft + this.paddingRight;
          if (contenwidth <= size.width) {
            // 设置锚点为中间
            contentTra.setAnchorPoint(0.5, 0.5);
            this.content.setPosition(0, 0, 0);
          }
          this.content.parent.getComponent(Widget).updateAlignment();
        }

        /**
         * @description: 设置垂直滚动 content 位置
         * @return {*}
         */;
        _proto.setVerticalContentPos = function setVerticalContentPos() {}

        /**
         * @description: 更新节点位置
         * @param {Node} itemNode item 节点
         * @param {number} index 索引
         * @return {*}
         */;
        _proto.itemUpdate = function itemUpdate(itemNode, index) {
          var itemPos = null;
          // 设置位置
          if (this.horizontal) {
            // 水平滚动
            if (this.contentPonit === 0) {
              itemPos = this.offsetX + this.itemWidth / 2;
              itemNode.setPosition(itemPos, 0, 0);
              this.offsetX += this.itemWidth + this.paddingX;
            } else if (this.contentPonit === -1) {
              itemPos = this.paddingLeft + (this.itemWidth + this.paddingX) * index + this.itemWidth / 2;
              itemNode.setPosition(itemPos, 0, 0);
            }
          }
          if (this.vertical) {
            // 垂直滚动
            itemPos = this.paddingTop + (this.itemHeight + this.paddingY) * index + this.itemHeight / 2;
            itemNode.setPosition(0, -itemPos, 0);
          }
          // 点击 item 回调方法设置
          var scrollViewItem = itemNode.getComponent(ScrollViewItem);
          scrollViewItem.onUpdateData(index, this.data[index]);
          // if (index >= 0 && index < this.data.length) {
          //     func.call(comp, index, this.data[index], (index: number) => {
          //         trace('点击了item', index)
          //         this.clickCallback && this.clickCallback(index);
          //     });
          // }
          // itemNode.components.forEach(comp => {
          //     const func = comp[virtualScrollViewFunc.virtualScrollViewData];
          //     if (typeof func === 'function') {
          //         // item 数据处理
          //         if (index >= 0 && index < this.data.length) {
          //             func.call(comp, index, this.data[index], (index: number) => {
          //                 trace('点击了item', index)
          //                 this.clickCallback && this.clickCallback(index);
          //             });
          //         }
          //     }
          // })
        }

        /**
         * @description: item 垂直滑动动画
         * @return {*}
         */;
        _proto.itemAniVer = function itemAniVer() {
          var _this2 = this;
          this.itemNodeList.forEach(function (itemNode) {
            var relY = itemNode.position.y + _this2.content.position.y;
            if (relY > _this2.aniPos) {
              var ratio = (relY - _this2.aniPos) / _this2.itemHeight;
              var opacity = 255 - ratio * 255;
              _this2.setOpacity(itemNode, opacity);
              var scale = _this2.scaleRange(1 - ratio, 0, 1, 0.9, 1);
              _this2.setScale(itemNode, scale);
            } else if (relY < -_this2.aniPos) {
              var _ratio = (-_this2.aniPos - relY) / _this2.itemHeight;
              var _opacity = 255 - _ratio * 255;
              _this2.setOpacity(itemNode, _opacity);
              var _scale = _this2.scaleRange(1 - _ratio, 0, 1, 0.9, 1);
              _this2.setScale(itemNode, _scale);
            } else {
              _this2.setOpacity(itemNode, 255);
              _this2.setScale(itemNode, 1);
            }
          });
        }

        /**
         * @description: item 水平滑动动画
         * @return {*}
         */;
        _proto.itemAniHor = function itemAniHor() {
          var _this3 = this;
          this.itemNodeList.forEach(function (itemNode) {
            var relX = itemNode.position.x + _this3.content.position.x;
            if (relX < _this3.aniPos) {
              // 左滑
              var ratio = (relX - _this3.aniPos) / _this3.itemWidth;
              var opacity = 255 + ratio * 255;
              _this3.setOpacity(itemNode, opacity);
              var scale = _this3.scaleRange(1 + ratio, 0, 1, 0.9, 1);
              _this3.setScale(itemNode, scale);
            } else if (relX > -_this3.aniPos) {
              // 右滑
              var _ratio2 = (-_this3.aniPos - relX) / _this3.itemWidth;
              var _opacity2 = 255 + _ratio2 * 255;
              _this3.setOpacity(itemNode, _opacity2);
              var _scale2 = _this3.scaleRange(1 + _ratio2, 0, 1, 0.9, 1);
              _this3.setScale(itemNode, _scale2);
            } else {
              _this3.setOpacity(itemNode, 255);
              _this3.setScale(itemNode, 1);
            }
          });
        }

        /**
         * @description: 设置 item 透明度
         * @param {Node} node item 节点
         * @param {number} opacity 透明度
         * @return {*}
         */;
        _proto.setOpacity = function setOpacity(node, opacity) {
          opacity = opacity > 255 ? 255 : opacity;
          opacity = opacity < 0 ? 0 : opacity;
          var itemNodeOpacity = node.getComponent(UIOpacity);
          if (!itemNodeOpacity) {
            itemNodeOpacity = node.addComponent(UIOpacity);
          }
          itemNodeOpacity.opacity = opacity;
        }

        /**
         * @description: 设置节点的缩放
         * @param {Node} node item 节点
         * @param {number} scale 缩放值
         * @return {*}
         */;
        _proto.setScale = function setScale(node, scale) {
          node.setScale(v3(scale, scale, 1));
        }

        /**
         * @description: 在滑动scrollView
         * @return {*}
         */;
        _proto.onScrolling = function onScrolling() {
          var contentPos = this.content.position;
          if (this.horizontal) {
            // 水平滑动
            this.beSlidingHor(contentPos);
          }
          if (this.vertical) {
            // 垂直滑动
            this.beSlidingVer(contentPos);
          }
        }

        /**
         * @description: 正在垂直滑动
         * @param {Readonly} contentPos
         * @return {*}
         */;
        _proto.beSlidingVer = function beSlidingVer(contentPos) {
          //上滑
          if (contentPos.y > this.lastContentPos && this.bRIndex < this.data.length - 1) {
            for (var i = 0; i < this.overViewCount; i++) {
              var relY = this.itemNodeList.First.position.y + contentPos.y;
              if (relY > this.aniPos) {
                if (relY > this.tLPos) {
                  this.bRIndex++;
                  this.tLIndex++;
                  var firstNode = this.itemNodeList.popFirst();
                  this.itemUpdate(firstNode, this.bRIndex);
                  this.itemNodeList.tailAppend(firstNode);
                  this.setOpacity(firstNode, 255);
                }
              } else {
                break;
              }
            }
          }
          //下滑
          if (contentPos.y < this.lastContentPos && this.tLIndex > 0) {
            for (var _i = 0; _i < this.overViewCount; _i++) {
              var _relY = this.itemNodeList.Last.position.y + contentPos.y;
              trace('位置信息', _relY, this.aniPos, this.bRPos);
              if (_relY < -this.aniPos) {
                if (_relY < this.bRPos) {
                  this.tLIndex--;
                  this.bRIndex--;
                  var lastNode = this.itemNodeList.popLast();
                  this.itemNodeList.headAppend(lastNode);
                  this.itemUpdate(lastNode, this.tLIndex);
                  this.setOpacity(lastNode, 255);
                }
              } else {
                break;
              }
            }
          }
          this.itemAniVer();
          this.lastContentPos = contentPos.y;
        }

        /**
         * @description: 正在水平滑动
         * @param {Readonly} contentPos
         * @return {*}
         */;
        _proto.beSlidingHor = function beSlidingHor(contentPos) {
          // 左滑
          if (contentPos.x < this.lastContentPos && this.bRIndex < this.data.length - 1) {
            // content 位置
            var relX = this.itemNodeList.First.position.x + contentPos.x;
            if (relX < this.tLPos) {
              trace('this.bRIndex:', this.bRIndex, 'data.length -1:', this.data.length - 1);
              this.bRIndex++;
              this.tLIndex++;
              var firstNode = this.itemNodeList.popFirst();
              this.itemUpdate(firstNode, this.bRIndex);
              this.itemNodeList.tailAppend(firstNode);
              this.setOpacity(firstNode, 255);
            }
          }

          // 右滑
          if (contentPos.x > this.lastContentPos && this.tLIndex > 0) {
            // content 位置
            var _relX = this.itemNodeList.Last.position.x + contentPos.x;
            if (_relX > this.bRPos) {
              this.tLIndex--;
              this.bRIndex--;
              var lastNode = this.itemNodeList.popLast();
              this.itemNodeList.headAppend(lastNode);
              this.itemUpdate(lastNode, this.tLIndex);
              this.setOpacity(lastNode, 255);
            }
          }
          this.itemAniHor();
          this.lastContentPos = contentPos.x;
        }

        /**
         * @description: 缩放范围
         * @param {number} value
         * @param {number} min
         * @param {number} max
         * @param {number} newMin
         * @param {number} newMax
         * @return {*}
         */;
        _proto.scaleRange = function scaleRange(value, min, max, newMin, newMax) {
          var percent = (value - min) / (max - min);
          return percent * (newMax - newMin) + newMin;
        }

        /**
         * @description: 垂直滑动到下标
         * @param {number} index 缩影
         * @param {number} time 时间
         * @return {*}
         */;
        _proto.verScrollToIndex = function verScrollToIndex(index, time) {
          var offsetY = this.paddingTop + (this.itemHeight + this.paddingY) * index - this.itemHeight / 2;
          this.scrollToOffset(v2(0, offsetY), time);
        }

        /**
         * @description: 水平滑动到下标
         * @param {number} index 缩影
         * @param {number} time 时间
         * @return {*}
         */;
        _proto.horScrollToIndex = function horScrollToIndex(index, time) {
          var offsetX = this.paddingLeft + (this.itemWidth + this.paddingX) * index - this.itemWidth / 2;
          this.scrollToOffset(v2(offsetX, 0), time);
        };
        return VirtualList;
      }(ScrollView), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "itemHeight", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return -1;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "paddingTop", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "paddingBottom", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "paddingY", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "itemWidth", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor6 = _applyDecoratedDescriptor(_class2.prototype, "paddingLeft", [_dec7], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor7 = _applyDecoratedDescriptor(_class2.prototype, "paddingRight", [_dec8], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor8 = _applyDecoratedDescriptor(_class2.prototype, "paddingX", [_dec9], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 0;
        }
      }), _descriptor9 = _applyDecoratedDescriptor(_class2.prototype, "itemPre", [_dec10], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return null;
        }
      }), _descriptor10 = _applyDecoratedDescriptor(_class2.prototype, "itemNode", [_dec11], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: null
      })), _class2)) || _class));

      /**
       * @description:  生命周期方法
       */
      var virtualScrollViewFunc = exports('virtualScrollViewFunc', /*#__PURE__*/function (virtualScrollViewFunc) {
        virtualScrollViewFunc["virtualScrollViewData"] = "virtualScrollViewData";
        return virtualScrollViewFunc;
      }({}));
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/WebSock.ts", ['cc', './Oops.ts'], function (exports) {
  var cclegacy, oops;
  return {
    setters: [function (module) {
      cclegacy = module.cclegacy;
    }, function (module) {
      oops = module.oops;
    }],
    execute: function () {
      cclegacy._RF.push({}, "c64a5SjW8BMTIEw9UrOqACd", "WebSock", undefined);
      /**
       * WebSocket 封装
       * 1. 连接/断开相关接口
       * 2. 网络异常回调
       * 3. 数据发送与接收
       */
      var WebSock = exports('WebSock', /*#__PURE__*/function () {
        function WebSock() {
          this._ws = null;
          // websocket对象
          /** 网络连接成功事件 */
          this.onConnected = null;
          /** 接受到网络数据事件 */
          this.onMessage = null;
          /** 网络错误事件 */
          this.onError = null;
          /** 网络断开事件 */
          this.onClosed = null;
        }
        var _proto = WebSock.prototype;
        /** 请求连接 */
        _proto.connect = function connect(options) {
          var _this = this;
          if (this._ws) {
            if (this._ws.readyState === WebSocket.CONNECTING) {
              oops.log.logNet("websocket connecting, wait for a moment...");
              return false;
            }
          }
          var url = null;
          if (options.url) {
            url = options.url;
          } else {
            var ip = options.ip;
            var port = options.port;
            var protocol = options.protocol;
            url = protocol + "://" + ip + ":" + port;
          }
          this._ws = new WebSocket(url);
          this._ws.binaryType = options.binaryType ? options.binaryType : "arraybuffer";
          this._ws.onmessage = function (event) {
            var onMessage = _this.onMessage;
            onMessage(event.data);
          };
          this._ws.onopen = this.onConnected;
          this._ws.onerror = this.onError;
          this._ws.onclose = this.onClosed;
          return true;
        }

        /**
         * 发送数据 
         * @param buffer 网络数据
         */;
        _proto.send = function send(buffer) {
          if (this._ws && this._ws.readyState == WebSocket.OPEN) {
            this._ws.send(buffer);
            return 1;
          }
          return -1;
        }

        /**
         * 网络断开
         * @param code      关闭码
         * @param reason    关闭原因
         */;
        _proto.close = function close(code, reason) {
          if (this._ws) {
            this._ws.close(code, reason);
          }
        };
        _proto.clearCB = function clearCB() {
          if (this._ws != null) {
            this._ws.onopen = null;
            this._ws.onerror = null;
            this._ws.onclose = null;
            this.onMessage = null;
          }
        };
        return WebSock;
      }());
      cclegacy._RF.pop();
    }
  };
});

System.register("chunks:///_virtual/ZECLabel.ts", ['./rollupPluginModLoBabelHelpers.js', 'cc'], function (exports) {
  var _applyDecoratedDescriptor, _inheritsLoose, _initializerDefineProperty, _assertThisInitialized, cclegacy, _decorator, error, Color, Label;
  return {
    setters: [function (module) {
      _applyDecoratedDescriptor = module.applyDecoratedDescriptor;
      _inheritsLoose = module.inheritsLoose;
      _initializerDefineProperty = module.initializerDefineProperty;
      _assertThisInitialized = module.assertThisInitialized;
    }, function (module) {
      cclegacy = module.cclegacy;
      _decorator = module._decorator;
      error = module.error;
      Color = module.Color;
      Label = module.Label;
    }],
    execute: function () {
      var _dec, _dec2, _dec3, _dec4, _dec5, _dec6, _class, _class2, _descriptor, _descriptor2, _descriptor3, _descriptor4, _descriptor5;
      cclegacy._RF.push({}, "d2555xUXQZHKIRmPM5wM4rH", "ZECLabel", undefined);
      var ccclass = _decorator.ccclass,
        property = _decorator.property;
      var ZECLabel = exports('ZECLabel', (_dec = ccclass('ZECLabel'), _dec2 = property({
        tooltip: "是否有符号"
      }), _dec3 = property({
        tooltip: "是否带%"
      }), _dec4 = property({
        tooltip: "正数颜色"
      }), _dec5 = property({
        tooltip: "负数颜色"
      }), _dec6 = property({
        tooltip: "保留小数点位数"
      }), _dec(_class = (_class2 = /*#__PURE__*/function (_Label) {
        _inheritsLoose(ZECLabel, _Label);
        function ZECLabel() {
          var _this;
          for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
            args[_key] = arguments[_key];
          }
          _this = _Label.call.apply(_Label, [this].concat(args)) || this;
          _initializerDefineProperty(_this, "isSigned", _descriptor, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "isPercent", _descriptor2, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "colorPositive", _descriptor3, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "colorNegative", _descriptor4, _assertThisInitialized(_this));
          _initializerDefineProperty(_this, "fixed", _descriptor5, _assertThisInitialized(_this));
          _this.symbol = "";
          _this.num = 0;
          _this.base = 0;
          return _this;
        }
        var _proto = ZECLabel.prototype;
        // string: any;
        /** 刷新文本 */
        _proto.updateLabel = function updateLabel(value, base) {
          if (typeof value != "number") {
            error("[ZECLabel] value不是一个合法数字");
          }
          this.num = value;
          this.base = base || 0;
          if (this.base > 0) {
            if (this.num > this.base) {
              this.color = this.colorPositive;
            } else {
              this.color = this.colorNegative;
            }
          } else {
            if (this.num > 0) {
              this.color = this.colorPositive;
              if (this.isSigned) {
                this.symbol = "+";
              } else {
                this.symbol = "";
              }
            } else {
              this.color = this.colorNegative;
              // if (this.isSigned && this.num < 0) {
              //     this.symbol = "-";
              // }
              // else {
              //     this.symbol = "";
              // }
              this.symbol = "";
            }
          }
          if (this.fixed > 0) {
            var result = this.num.toFixed(this.fixed);
            if (result.match(/\.0+$/)) {
              this.string = this.symbol + Math.floor(this.num + 0.1);
            } else {
              this.string = this.symbol + this.num.toFixed(this.fixed);
            }
            if (this.isPercent) this.string += "%";
            return;
          }
          this.string = this.num.toString();
          if (this.isPercent) this.string += "%";
        }

        //设置数据为空时，显示默认值
        ;

        _proto.reset = function reset() {
          this.num = 0;
          this.string = "--";
          this.color = Color.BLACK;
        };
        return ZECLabel;
      }(Label), (_descriptor = _applyDecoratedDescriptor(_class2.prototype, "isSigned", [_dec2], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor2 = _applyDecoratedDescriptor(_class2.prototype, "isPercent", [_dec3], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return false;
        }
      }), _descriptor3 = _applyDecoratedDescriptor(_class2.prototype, "colorPositive", [_dec4], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color("#E53434");
        }
      }), _descriptor4 = _applyDecoratedDescriptor(_class2.prototype, "colorNegative", [_dec5], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return new Color("#3CA953");
        }
      }), _descriptor5 = _applyDecoratedDescriptor(_class2.prototype, "fixed", [_dec6], {
        configurable: true,
        enumerable: true,
        writable: true,
        initializer: function initializer() {
          return 2;
        }
      })), _class2)) || _class));
      cclegacy._RF.pop();
    }
  };
});

(function(r) {
  r('virtual:///prerequisite-imports/GameFrame', 'chunks:///_virtual/GameFrame'); 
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