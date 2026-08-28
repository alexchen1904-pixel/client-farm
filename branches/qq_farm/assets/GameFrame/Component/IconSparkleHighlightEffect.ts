import {
    Color,
    Component,
    Graphics,
    Node,
    Sprite,
    SpriteFrame,
    Tween,
    UITransform,
    UIOpacity,
    Vec3,
    _decorator,
    isValid,
    tween,
    v3,
} from 'cc';
import { oops } from '../Oops';
import { Constant } from '../Constant';

const { ccclass, property, menu } = _decorator;

const STAR_BUNDLE = Constant.bundle_type.Farm;
const STAR_TEXTURE_PATH = 'texture/farmHall';
const STAR_SPRITE_NAME = 'xing0_resized';
const BACK_PLATE_SPRITE_NAME = 'huaban';

interface SparkleItem {
    node: Node;
    opacity: UIOpacity;
}

/**
 * 图标星光闪烁挂件：huaban 底板在图标最下层旋转，星星在上层闪烁。
 * 组件挂在图标旁空节点；可选指定 Icon Node 为图标 Sprite。
 */
@ccclass('IconSparkleHighlightEffect')
@menu('ui/effect/IconSparkleHighlightEffect')
export class IconSparkleHighlightEffect extends Component {
    @property({ type: Node, tooltip: '图标 Sprite 节点，底板会渲染在它下面一层' })
    iconNode: Node = null;

    @property({ type: SpriteFrame, tooltip: '星光贴图，留空则自动加载 xing0_resized' })
    starSpriteFrame: SpriteFrame = null;

    @property({ tooltip: '同时存在的星星数量' })
    starCount = 3;

    @property({ tooltip: '单颗星光显示尺寸（像素）' })
    starSize = 32;

    @property({ tooltip: '星光整体缩放' })
    starScale = 1.15;

    @property({ tooltip: '星光分布半径（相对挂载点中心）' })
    highlightRadius = 40;

    @property({ tooltip: '出现时长（秒）' })
    fadeInDuration = 0.22;

    @property({ tooltip: '消失时长（秒）' })
    fadeOutDuration = 0.28;

    @property({ tooltip: '最亮停留时长（秒）' })
    holdDuration = 0.35;

    @property({ tooltip: '两次闪烁之间的间隔（秒）' })
    twinkleInterval = 0.5;

    @property({ tooltip: '星光颜色（贴图加载失败时的备用绘制）' })
    starColor: Color = new Color(255, 248, 120, 255);

    @property({ type: SpriteFrame, tooltip: '底板贴图，留空则自动加载 huaban' })
    backPlateSpriteFrame: SpriteFrame = null;

    @property({ tooltip: '是否显示 huaban 旋转底板（取消勾选则不加载、不显示）' })
    enableBackPlate = true;

    @property({
        tooltip: '底板显示尺寸（像素）',
        visible(this: IconSparkleHighlightEffect) {
            return this.enableBackPlate;
        },
    })
    backPlateSize = 140;

    @property({
        tooltip: '底板旋转一圈时长（秒）',
        visible(this: IconSparkleHighlightEffect) {
            return this.enableBackPlate;
        },
    })
    backPlateRotateDuration = 8;

    private _fxRoot: Node = null;
    private _backPlateNode: Node = null;
    private _sparkles: SparkleItem[] = [];
    private _resolvedStarFrame: SpriteFrame = null;
    private _resolvedBackPlateFrame: SpriteFrame = null;
    private _playing = false;
    private _started = false;

    onLoad() {
        this.preloadSprites();
    }

    start() {
        if (!this._started) {
            this.play();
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

    /** 开始播放闪烁效果 */
    public play() {
        if (!this.node?.isValid) {
            return;
        }
        this._started = true;
        this.stop();
        this._playing = true;
        this.ensureSprites(() => {
            if (!this._playing || !this.node?.isValid) {
                return;
            }
            this.spawnSparkles();
        });
    }

    /** 是否正在显示 huaban 底板 */
    public get isBackPlateVisible(): boolean {
        return this._backPlateNode?.isValid === true && this._backPlateNode.active;
    }

    /** 显示 huaban 旋转底板（不影响星星闪烁） */
    public showBackPlate() {
        this.setBackPlateVisible(true);
    }

    /** 隐藏 huaban 旋转底板（不影响星星闪烁） */
    public hideBackPlate() {
        this.setBackPlateVisible(false);
    }

    /**
     * 开关 huaban 底板显示。
     * @param visible true 显示，false 隐藏
     * @param rebuild 隐藏后再次显示时是否立即重建（默认 true）
     */
    public setBackPlateVisible(visible: boolean, rebuild = true) {
        this.enableBackPlate = visible;
        if (!visible) {
            this.destroyBackPlate();
            return;
        }
        if (!this._playing || !rebuild) {
            return;
        }
        if (this._backPlateNode?.isValid) {
            this._backPlateNode.active = true;
            return;
        }
        this.ensureBackPlateSprite(() => {
            if (!this._playing || !this.enableBackPlate || !this.node?.isValid) {
                return;
            }
            if (!this._backPlateNode?.isValid) {
                this.createBackPlateUnderIcon();
            }
        });
    }

    /** 停止并清理效果 */
    public stop() {
        this._playing = false;
        this.destroyBackPlate();
        for (const item of this._sparkles) {
            if (item.node?.isValid) {
                Tween.stopAllByTarget(item.node);
                Tween.stopAllByTarget(item.opacity);
            }
        }
        this._sparkles.length = 0;
        if (this._fxRoot?.isValid) {
            Tween.stopAllByTarget(this._fxRoot);
            this._fxRoot.destroy();
        }
        this._fxRoot = null;
    }

    private preloadSprites() {
        this.preloadSprite(STAR_SPRITE_NAME, (sf) => {
            if (sf && !this.starSpriteFrame) {
                this._resolvedStarFrame = sf;
            }
        });
        if (this.enableBackPlate) {
            this.preloadSprite(BACK_PLATE_SPRITE_NAME, (sf) => {
                if (sf && !this.backPlateSpriteFrame) {
                    this._resolvedBackPlateFrame = sf;
                }
            });
        }
    }

    private destroyBackPlate() {
        if (this._backPlateNode?.isValid) {
            Tween.stopAllByTarget(this._backPlateNode);
            this._backPlateNode.destroy();
        }
        this._backPlateNode = null;
    }

    private ensureBackPlateSprite(onReady: () => void) {
        if (!this.enableBackPlate) {
            onReady();
            return;
        }
        this.loadSprite(
            BACK_PLATE_SPRITE_NAME,
            this.backPlateSpriteFrame,
            this._resolvedBackPlateFrame,
            (sf) => {
                this._resolvedBackPlateFrame = sf;
                onReady();
            },
        );
    }

    private preloadSprite(name: string, onLoaded?: (sf: SpriteFrame | null) => void) {
        const resPath = `${STAR_TEXTURE_PATH}/${name}/spriteFrame`;
        const cached = oops.res.get<SpriteFrame>(resPath, SpriteFrame, STAR_BUNDLE);
        if (cached) {
            onLoaded?.(cached);
            return;
        }
        oops.res.load(STAR_BUNDLE, resPath, SpriteFrame, (err, spriteFrame) => {
            if (!err && spriteFrame) {
                onLoaded?.(spriteFrame);
            }
        });
    }

    private loadSprite(
        name: string,
        assigned: SpriteFrame | null,
        cached: SpriteFrame | null,
        onReady: (sf: SpriteFrame | null) => void,
    ) {
        if (assigned) {
            onReady(assigned);
            return;
        }
        if (cached?.isValid) {
            onReady(cached);
            return;
        }
        const resPath = `${STAR_TEXTURE_PATH}/${name}/spriteFrame`;
        const fromBundle = oops.res.get<SpriteFrame>(resPath, SpriteFrame, STAR_BUNDLE);
        if (fromBundle) {
            onReady(fromBundle);
            return;
        }
        oops.res.load(STAR_BUNDLE, resPath, SpriteFrame, (err, spriteFrame) => {
            if (!this._playing) {
                return;
            }
            if (err || !spriteFrame) {
                oops.log.logView(`IconSparkleHighlightEffect: load ${name} failed`);
                onReady(null);
                return;
            }
            onReady(spriteFrame);
        });
    }

    private ensureSprites(onReady: () => void) {
        let starReady = false;
        let plateReady = !this.enableBackPlate;
        const tryFinish = () => {
            if (starReady && plateReady) {
                onReady();
            }
        };

        this.loadSprite(
            STAR_SPRITE_NAME,
            this.starSpriteFrame,
            this._resolvedStarFrame,
            (sf) => {
                this._resolvedStarFrame = sf;
                starReady = true;
                tryFinish();
            },
        );

        if (!this.enableBackPlate) {
            return;
        }
        this.loadSprite(
            BACK_PLATE_SPRITE_NAME,
            this.backPlateSpriteFrame,
            this._resolvedBackPlateFrame,
            (sf) => {
                this._resolvedBackPlateFrame = sf;
                plateReady = true;
                tryFinish();
            },
        );
    }

    private spawnSparkles() {
        if (!this.node?.isValid) {
            return;
        }

        this._fxRoot = new Node('IconSparkleFX');
        this._fxRoot.layer = this.node.layer;
        const rootUi = this._fxRoot.addComponent(UITransform);
        rootUi.setContentSize(this.highlightRadius * 2.5, this.highlightRadius * 2.5);
        this._fxRoot.setPosition(this.getIconAnchorLocal());
        this.node.addChild(this._fxRoot);
        this._fxRoot.setSiblingIndex(this.node.children.length - 1);

        if (this.enableBackPlate) {
            this.createBackPlateUnderIcon();
        }

        for (let i = 0; i < this.starCount; i++) {
            const starNode = this.createStarNode();
            this._fxRoot.addChild(starNode);
            const item: SparkleItem = {
                node: starNode,
                opacity: starNode.getComponent(UIOpacity)!,
            };
            this._sparkles.push(item);
            this.playTwinkleCycle(item, Math.random() * this.twinkleInterval);
        }
    }

    /** 取图标节点：优先 Inspector，其次子节点 icon，再退回第一个 Sprite 子节点 */
    private resolveIconNode(): Node | null {
        if (this.iconNode?.isValid) {
            return this.iconNode;
        }
        const namedIcon = this.node.getChildByName('icon');
        if (namedIcon?.isValid) {
            return namedIcon;
        }
        for (const child of this.node.children) {
            if (child.getComponent(Sprite)) {
                return child;
            }
        }
        const parent = this.node.parent;
        if (!parent?.isValid) {
            return null;
        }
        const myIndex = this.node.getSiblingIndex();
        if (myIndex > 0) {
            return parent.children[myIndex - 1] ?? null;
        }
        return null;
    }

    private getIconAnchorLocal(): Vec3 {
        const icon = this.resolveIconNode();
        if (icon?.isValid && icon.parent === this.node) {
            return icon.position.clone();
        }
        return v3(0, 0, 0);
    }

    /** huaban 挂在按钮节点内、图标正下方一层（图标挡住底板） */
    private createBackPlateUnderIcon() {
        const spriteFrame = this.backPlateSpriteFrame ?? this._resolvedBackPlateFrame;
        if (!spriteFrame) {
            return;
        }

        const icon = this.resolveIconNode();
        const anchor = this.getIconAnchorLocal();

        const plateNode = new Node('BackPlate');
        plateNode.layer = this.node.layer;
        const size = this.backPlateSize;
        plateNode.addComponent(UITransform).setContentSize(size, size);
        const sprite = plateNode.addComponent(Sprite);
        sprite.spriteFrame = spriteFrame;
        sprite.sizeMode = Sprite.SizeMode.CUSTOM;

        this.node.addChild(plateNode);
        plateNode.setPosition(anchor);
        if (icon?.isValid && icon.parent === this.node) {
            plateNode.setSiblingIndex(icon.getSiblingIndex());
        } else {
            plateNode.setSiblingIndex(0);
        }
        this._backPlateNode = plateNode;

        const duration = Math.max(0.5, this.backPlateRotateDuration);
        tween(plateNode)
            .by(duration, { eulerAngles: v3(0, 0, -360) })
            .repeatForever()
            .start();
    }

    private createStarNode(): Node {
        const starNode = new Node('Star');
        starNode.layer = this._fxRoot.layer;
        const size = this.starSize;
        const ui = starNode.addComponent(UITransform);
        ui.setContentSize(size, size);
        starNode.setScale(this.starScale, this.starScale, 1);

        const opacity = starNode.addComponent(UIOpacity);
        opacity.opacity = 0;

        const spriteFrame = this.starSpriteFrame ?? this._resolvedStarFrame;
        if (spriteFrame) {
            const sprite = starNode.addComponent(Sprite);
            sprite.spriteFrame = spriteFrame;
            sprite.sizeMode = Sprite.SizeMode.CUSTOM;
        } else {
            const g = starNode.addComponent(Graphics);
            this.drawCrossStar(g, size * 0.5, this.starColor);
        }
        return starNode;
    }

    private drawCrossStar(g: Graphics, radius: number, color: Color) {
        const arm = radius * 0.28;
        g.clear();
        g.fillColor = color;
        g.rect(-arm * 0.5, -radius, arm, radius * 2);
        g.fill();
        g.rect(-radius, -arm * 0.5, radius * 2, arm);
        g.fill();
        g.circle(0, 0, arm * 0.8);
        g.fill();
    }

    private playTwinkleCycle(item: SparkleItem, startDelay: number) {
        if (!item.node?.isValid || !this._fxRoot?.isValid) {
            return;
        }

        this.randomizeStarPosition(item);
        item.opacity.opacity = 0;

        const wait = this.twinkleInterval * (0.6 + Math.random() * 0.8);
        const dimScale = this.starScale * 0.55;
        const peakScale = this.starScale;

        item.node.setScale(dimScale, dimScale, 1);
        tween(item.node)
            .delay(startDelay)
            .to(this.fadeInDuration, { scale: v3(peakScale, peakScale, 1) }, { easing: 'quadOut' })
            .delay(this.holdDuration)
            .to(this.fadeOutDuration, { scale: v3(dimScale, dimScale, 1) }, { easing: 'quadIn' })
            .delay(wait)
            .call(() => this.playTwinkleCycle(item, 0))
            .start();

        tween(item.opacity)
            .delay(startDelay)
            .to(this.fadeInDuration, { opacity: 255 }, { easing: 'quadOut' })
            .delay(this.holdDuration)
            .to(this.fadeOutDuration, { opacity: 0 }, { easing: 'quadIn' })
            .start();
    }

    private randomizeStarPosition(item: SparkleItem) {
        if (!isValid(item.node)) {
            return;
        }
        const angle = Math.random() * Math.PI * 2;
        const dist = this.highlightRadius * (0.55 + Math.random() * 0.45);
        item.node.setPosition(
            Math.cos(angle) * dist,
            Math.sin(angle) * dist,
            0,
        );
    }
}
