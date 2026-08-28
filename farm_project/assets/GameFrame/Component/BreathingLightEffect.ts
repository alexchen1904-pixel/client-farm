import { _decorator, Component, Node, Tween, tween, UIOpacity, Vec3, v3 } from 'cc';

const { ccclass, property, menu } = _decorator;

/**
 * 呼吸灯动效：缩放 + 透明度循环，节点隐藏时自动停止。
 */
@ccclass('BreathingLightEffect')
@menu('ui/effect/BreathingLightEffect')
export class BreathingLightEffect extends Component {
    @property({ type: Node, tooltip: '动效目标节点，留空则使用挂载节点' })
    target: Node = null;

    @property({ tooltip: '相对初始缩放的最小倍率' })
    minScale = 0.92;

    @property({ tooltip: '相对初始缩放的最大倍率' })
    maxScale = 1.08;

    @property({ tooltip: '半次呼吸时长（放大或缩小各一次）' })
    halfDuration = 0.8;

    @property({ tooltip: '是否叠加透明度呼吸' })
    useOpacity = true;

    @property
    minOpacity = 130;

    @property
    maxOpacity = 255;

    private _originScale: Vec3 = null;
    private _uiOpacity: UIOpacity = null;

    onLoad() {
        if (!this.target) {
            this.target = this.node;
        }
    }

    onEnable() {
        this.play();
    }

    onDisable() {
        this.stop();
    }

    onDestroy() {
        this.stop();
    }

    public play() {
        const node = this.target ?? this.node;
        if (!node || !node.isValid) {
            return;
        }
        this.stop();

        this._originScale = node.scale.clone();
        const min = v3(
            this._originScale.x * this.minScale,
            this._originScale.y * this.minScale,
            this._originScale.z,
        );
        const max = v3(
            this._originScale.x * this.maxScale,
            this._originScale.y * this.maxScale,
            this._originScale.z,
        );

        tween(node)
            .to(this.halfDuration, { scale: max }, { easing: 'sineInOut' })
            .to(this.halfDuration, { scale: min }, { easing: 'sineInOut' })
            .union()
            .repeatForever()
            .start();

        if (!this.useOpacity) {
            return;
        }
        this._uiOpacity = node.getComponent(UIOpacity) ?? node.addComponent(UIOpacity);
        this._uiOpacity.opacity = this.maxOpacity;
        tween(this._uiOpacity)
            .to(this.halfDuration, { opacity: this.maxOpacity }, { easing: 'sineInOut' })
            .to(this.halfDuration, { opacity: this.minOpacity }, { easing: 'sineInOut' })
            .union()
            .repeatForever()
            .start();
    }

    public stop() {
        const node = this.target ?? this.node;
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
    }
}
