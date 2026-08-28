import { Label, _decorator, error } from "cc";

const { ccclass, property, menu } = _decorator;

/** 只能显示数字的标签组件 */
@ccclass("LabelNumber")
@menu('ui/label/LabelNumber')
export default class LabelNumber extends Label {
    @property({ tooltip: "数字" })
    _num: number = 0;
    @property({ tooltip: "数字" })
    get num(): number {
        return this._num;
    }
    set num(value: number) {
        this._num = value;
        this.updateLabel();
    }

    @property({ tooltip: "货币符号" })
    symbol: string = "";

    @property({ tooltip: "保留小数点位数" })
    fixed: number = 2;

    start() {
        this.updateLabel();
    }

    /** 刷新文本 */
    protected updateLabel() {
        if (typeof (this._num) != "number") {
            error("[LabelNumber] num不是一个合法数字");
        }
        if (this.fixed > 0) {
            let result = this.num.toFixed(this.fixed)
            if (result.match(/\.0+$/)) {
                this.string = Math.floor(this.num + 0.1) + this.symbol;
            }
            else {
                this.string = this.num.toFixed(this.fixed) + this.symbol;
            }
            return;
        }
        this.string = this.num.toString() + this.symbol;
    }
}