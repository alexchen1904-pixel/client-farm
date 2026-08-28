import {_decorator, Color, Component, error, Label} from 'cc';
const { ccclass, property } = _decorator;

@ccclass('ZECLabel')
export class ZECLabel extends Label {
    @property({tooltip: "是否有符号"})
    isSigned: boolean = false;
    @property({tooltip: "是否带%"})
    isPercent: boolean = false;
    @property({tooltip: "正数颜色"})
    colorPositive: Color = new Color("#E53434");
    @property({tooltip: "负数颜色"})
    colorNegative: Color = new Color("#3CA953");
    @property({ tooltip: "保留小数点位数" })
    fixed: number = 2;

    private symbol: string = "";
    private num: number = 0;
    private base: number = 0;
    // string: any;

    /** 刷新文本 */
    public updateLabel(value: number, base?: number) {
        if (typeof (value) != "number") {
            error("[ZECLabel] value不是一个合法数字");
        }
        this.num = value;
        this.base = base || 0;
        if (this.base > 0) {
            if (this.num > this.base) {
                this.color = this.colorPositive;
            }
            else {
                this.color = this.colorNegative;
            }
        }
        else {
            if (this.num > 0) {
                this.color = this.colorPositive;
                if (this.isSigned) {
                    this.symbol = "+";
                }
                else {
                    this.symbol = "";
                }
            }
            else {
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
            let result = this.num.toFixed(this.fixed)
            if (result.match(/\.0+$/)) {
                this.string = this.symbol + Math.floor(this.num + 0.1);
            }
            else {
                this.string = this.symbol + this.num.toFixed(this.fixed);
            }
            if (this.isPercent)
                this.string += "%";
            return;
        }
        this.string = this.num.toString();
        if (this.isPercent)
            this.string += "%";
    }

    //设置数据为空时，显示默认值
    public reset() {
        this.num = 0;
        this.string = "--"
        this.color = Color.BLACK;
    }

}


