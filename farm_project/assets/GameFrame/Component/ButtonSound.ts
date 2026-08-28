import { Component, EventTouch, game, Node, _decorator, Enum, Button } from "cc";
import { oops } from "../Oops";

const { ccclass, property, menu } = _decorator;

enum ButtonSoundType {
    NORMAL = 0,
    CANCLE = 1,
    TAB = 2,
}
Enum(ButtonSoundType)

const get_audio_name_by_type = function(t: ButtonSoundType): string{
    if(t == ButtonSoundType.NORMAL) {
        return "btn_click"
    }else if(t == ButtonSoundType.CANCLE) {
        return "btn_cancel"
    }else if(t == ButtonSoundType.TAB) {
        return "tab_switch"
    }
    return "btn_click"
}

@ccclass("ButtonSound")
@menu('ui/button/ButtonSound')
export default class ButtonSound extends Component {

    @property({
        type: ButtonSoundType,
        visible: true,
    })
    soundType: ButtonSoundType = ButtonSoundType.NORMAL

    onLoad() {
        // this.node.on(Node.EventType.TOUCH_START, this.onTouchStart, this);
        // this.node.on(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        // this.node.on(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
        this.node.on(Button.EventType.CLICK, this.OnButtonClick, this)
    }

    private OnButtonClick() {
        oops.audio.playEffect("audios/" + get_audio_name_by_type(this.soundType), "Loading");
    }

    // /** 触摸开始 */
    // protected onTouchStart(event: EventTouch) { 

    // }

    // /** 触摸结束 */
    // protected onTouchEnd(event: EventTouch) {
        
    // }

    onDestroy() {
        // this.node.off(Node.EventType.TOUCH_START, this.onTouchStart, this);
        // this.node.off(Node.EventType.TOUCH_END, this.onTouchEnd, this);
        // this.node.off(Node.EventType.TOUCH_CANCEL, this.onTouchEnd, this);
        this.node.off(Button.EventType.CLICK, this.OnButtonClick, this)
    }
}
