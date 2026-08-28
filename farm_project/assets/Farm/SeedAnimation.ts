import { _decorator, Component, Node, Sprite, Animation } from 'cc';
import { oops, Constant } from 'db://assets/GameFrame';
const { ccclass, property } = _decorator;

@ccclass('SeedAnimation')
export class SeedAnimation extends Component {
    @property(Sprite)
    icon: Sprite = null!;
    @property(Animation)
    animation: Animation = null!;

    public playAnimation(plant_id: number) {
        oops.res.loadSpriteFrame(this.icon, "texture/farmSeed", "farm_seed_" + plant_id, Constant.bundle_type.Farm)
        this.animation.play()
    }
}


