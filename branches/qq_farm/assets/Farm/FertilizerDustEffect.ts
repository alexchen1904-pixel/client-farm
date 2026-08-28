import {
    Color,
    Node,
    Sprite,
    SpriteFrame,
    tween,
    Tween,
    UIOpacity,
    UITransform,
    v3,
    Vec3,
} from 'cc';
import { oops, Constant } from 'db://assets/GameFrame';

const DUST_BUNDLE = Constant.bundle_type.Farm;
const DUST_TEXTURE_PATH = 'texture/farmHall';
const DUST_SPRITE_NAME = 'img_huafei1';

const STREAM_DURATION = 0.32;
const WAVE_COUNT = 8;
const PARTICLES_PER_WAVE = 6;
const PARTICLE_FALL_DURATION = 0.48;
const PUFF_DURATION = 0.42;
/** 落地扬尘：等洒落结束且颗粒落稳后再出现 */
const PUFF_LAND_DELAY = STREAM_DURATION + PARTICLE_FALL_DURATION * 0.55;

/** 粉尘节点自毁前总时长（化肥动画回收时需把粉尘挂到地块上） */
export function fertilizerDustTotalDuration(): number {
    return PUFF_LAND_DELAY + PUFF_DURATION + 0.1;
}

/** 相对袋口略抬高（根节点坐标） */
const SPAWN_Y_ABOVE_MOUTH = 8;
const SPAWN_X_OFFSET = -6;
const SPAWN_X_JITTER = 22;
const SPAWN_Y_JITTER = 12;
/** 落点相对种子中心散布 */
const LAND_X_JITTER = 50;
const LAND_Y_JITTER = 28;
/** 下落中段横向飘散幅度 */
const MID_DRIFT_X = 38;

export class FertilizerDustEffect {
    static play(
        attachRoot: Node,
        iconNode: Node,
        mouthLocal: Vec3,
        seedTarget: Vec3,
    ): Node {
        const root = new Node('fertilizer_dust');
        root.layer = attachRoot.layer;
        root.addComponent(UITransform);
        attachRoot.addChild(root);
        root.setSiblingIndex(attachRoot.children.length - 1);

        const spawn = (spriteFrame: SpriteFrame) => {
            if (!root.isValid || !iconNode.isValid) {
                return;
            }
            for (let wave = 0; wave < WAVE_COUNT; wave++) {
                const waveDelay = (wave / WAVE_COUNT) * STREAM_DURATION;
                tween(root)
                    .delay(waveDelay)
                    .call(() => {
                        if (!root.isValid || !iconNode.isValid) {
                            return;
                        }
                        const mouth = FertilizerDustEffect.getMouthInParent(
                            attachRoot, iconNode, mouthLocal,
                        );
                        for (let j = 0; j < PARTICLES_PER_WAVE; j++) {
                            const idx = wave * PARTICLES_PER_WAVE + j;
                            FertilizerDustEffect.playParticle(
                                root, mouth, seedTarget, idx, spriteFrame,
                            );
                        }
                    })
                    .start();
            }

            tween(root)
                .delay(PUFF_LAND_DELAY)
                .call(() => {
                    if (root.isValid) {
                        FertilizerDustEffect.playPuff(root, seedTarget, spriteFrame);
                    }
                })
                .start();
        };

        FertilizerDustEffect.loadDustSprite((spriteFrame) => {
            if (spriteFrame && root.isValid) {
                spawn(spriteFrame);
            }
        });

        const life = fertilizerDustTotalDuration();
        tween(root)
            .delay(life)
            .call(() => {
                if (root.isValid) {
                    root.destroy();
                }
            })
            .start();

        return root;
    }

    static stop(root: Node | null) {
        if (!root?.isValid) {
            return;
        }
        Tween.stopAllByTarget(root);
        const children = root.children.slice();
        for (const child of children) {
            Tween.stopAllByTarget(child);
            const opacity = child.getComponent(UIOpacity);
            if (opacity != null) {
                Tween.stopAllByTarget(opacity);
            }
        }
        root.destroy();
    }

    private static loadDustSprite(onReady: (sf: SpriteFrame | null) => void) {
        const path = `${DUST_TEXTURE_PATH}/${DUST_SPRITE_NAME}/spriteFrame`;
        oops.res.load(DUST_BUNDLE, path, SpriteFrame, (err, sf) => {
            onReady(err ? null : (sf ?? null));
        });
    }

    private static getMouthInParent(attachRoot: Node, iconNode: Node, mouthLocal: Vec3): Vec3 {
        const iconUi = iconNode.getComponent(UITransform);
        const rootUi = attachRoot.getComponent(UITransform);
        if (iconUi == null || rootUi == null) {
            return mouthLocal.clone();
        }
        const world = iconUi.convertToWorldSpaceAR(mouthLocal);
        return rootUi.convertToNodeSpaceAR(world);
    }

    private static playPuff(parent: Node, seedTarget: Vec3, spriteFrame: SpriteFrame) {
        if (!parent.isValid) {
            return;
        }
        const landX = seedTarget.x + (Math.random() - 0.5) * LAND_X_JITTER * 1.2;
        const landY = seedTarget.y + (Math.random() - 0.5) * LAND_Y_JITTER * 1.2;

        const node = FertilizerDustEffect.createSprite(
            parent, spriteFrame, 110, new Color(255, 255, 255, 230),
        );
        node.setPosition(v3(landX, landY, 0));

        const opacity = node.getComponent(UIOpacity)!;
        opacity.opacity = 200;
        node.setScale(v3(0.3, 0.3, 1));

        tween(node)
            .to(PUFF_DURATION, { scale: v3(1.5, 1.05, 1) }, { easing: 'sineOut' })
            .start();
        tween(opacity)
            .to(PUFF_DURATION, { opacity: 0 }, { easing: 'quadIn' })
            .start();
    }

    private static playParticle(
        parent: Node,
        mouth: Vec3,
        seedTarget: Vec3,
        index: number,
        spriteFrame: SpriteFrame,
    ) {
        if (!parent.isValid) {
            return;
        }
        const size = 20 + (index % 5) * 6;
        const node = FertilizerDustEffect.createSprite(
            parent, spriteFrame, size, new Color(255, 255, 255, 255),
        );

        const startX = mouth.x + SPAWN_X_OFFSET + (Math.random() - 0.5) * SPAWN_X_JITTER;
        const startY = mouth.y + SPAWN_Y_ABOVE_MOUTH + Math.random() * SPAWN_Y_JITTER;
        const endX = seedTarget.x + (Math.random() - 0.5) * LAND_X_JITTER;
        const endY = seedTarget.y + (Math.random() - 0.5) * LAND_Y_JITTER;
        const driftX = (Math.random() - 0.5) * MID_DRIFT_X;

        node.setPosition(v3(startX, startY, 0));
        node.setScale(v3(0.42 + Math.random() * 0.12, 0.42 + Math.random() * 0.12, 1));

        const opacity = node.getComponent(UIOpacity)!;
        opacity.opacity = 0;

        const fallDur = PARTICLE_FALL_DURATION + Math.random() * 0.08;

        tween(node)
            .to(fallDur, {}, {
                easing: 'linear',
                onUpdate(_target, ratio) {
                    if (!node.isValid) {
                        return;
                    }
                    const p = ratio ?? 0;
                    const x = startX + (endX - startX) * p + driftX * Math.sin(p * Math.PI);
                    const y = startY + (endY - startY) * p * p;
                    node.setPosition(x, y, 0);
                },
            })
            .start();

        tween(node)
            .to(fallDur, { scale: v3(0.16, 0.16, 1) }, { easing: 'sineIn' })
            .start();
        tween(opacity)
            .to(0.04, { opacity: 255 })
            .to(fallDur * 0.5, { opacity: 200 })
            .to(fallDur * 0.46, { opacity: 0 }, { easing: 'quadIn' })
            .start();
    }

    private static createSprite(
        parent: Node,
        spriteFrame: SpriteFrame,
        size: number,
        color: Color,
    ): Node {
        const node = new Node('dust_particle');
        node.layer = parent.layer;

        const ui = node.addComponent(UITransform);
        ui.setContentSize(size, size);
        ui.setAnchorPoint(0.5, 0.5);

        const sprite = node.addComponent(Sprite);
        sprite.sizeMode = Sprite.SizeMode.CUSTOM;
        sprite.spriteFrame = spriteFrame;
        sprite.color = color;

        node.addComponent(UIOpacity);
        parent.addChild(node);
        node.setSiblingIndex(parent.children.length - 1);
        return node;
    }
}
