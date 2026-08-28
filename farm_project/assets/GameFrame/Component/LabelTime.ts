import { Label, _decorator } from "cc";

const { ccclass, property, menu } = _decorator;

@ccclass("LabelTime")
@menu('ui/label/LabelTime')
export default class LabelTime extends Label {
    @property({
        tooltip: "到计时间总时间（单位秒）"
    })
    countDown: number = 1000;

    @property({
        tooltip: "天数数据格式化"
    })
    dayFormat: string = "{0} day";

    @property({
        tooltip: "时间格式化"
    })
    timeFormat: string = "{0}:{1}:{2}";

    @property({
        tooltip: "是否有00"
    })
    zeroize: boolean = true;

    @property({
        tooltip: "是否只显示秒数"
    })
    isOnlySecond: boolean = false;

    private dateDisable!: boolean;
    private result!: string;
    private endTime: number = 0;

    /** 每秒触发事件 */
    onSecond: Function = null!;
    /** 倒计时完成事件 */
    onComplete: Function = null!;
    /** 是否倒计时 */
    isDescend: boolean = true;
    /** 是否格式化 */
    isFormat: boolean = true;

    private replace(value: string, ...args: any): string {
        return value.replace(/\{(\d+)\}/g,
            function (m, i) {
                return args[i];
            });
    }

    /** 格式化字符串 */
    private format() {
        if (!this.isFormat)
            return;
        if (this.isOnlySecond) {
            this.result = this.countDown.toString();
        }
        else {
            let c: number = this.countDown;
            let date: number = Math.floor(c / 86400);
            c = c - date * 86400;
            let hours: number = Math.floor(c / 3600);
            c = c - hours * 3600;
            let minutes: number = Math.floor(c / 60);
            c = c - minutes * 60;
            let seconds: number = c;

            this.dateDisable = this.dateDisable || false;
            if (date == 0 && hours == 0 && minutes == 0 && seconds == 0) {
                if (this.zeroize) {
                    this.result = this.replace(this.timeFormat, "00", "00", "00");
                }
                else {
                    this.result = this.replace(this.timeFormat, "0", "0", "0");
                }
            }
            else if (date > 0 && !this.dateDisable) {
                let dataFormat = this.dayFormat;
                let index = dataFormat.indexOf("{1}");
                if (hours == 0 && index > -1) {
                    dataFormat = dataFormat.substring(0, index - 1);
                }
                let df = dataFormat;
                if (date > 1 && dataFormat.indexOf("days") < 0) {
                    df = df.replace("day", "days");
                }
                if (date < 2) {
                    df = df.replace("days", "day");
                }
                this.result = this.replace(df, date, hours);                      // 如果天大于1，则显示 "1 Day..."
            }
            else {
                hours += date * 24;
                if (this.zeroize) {
                    this.result = this.replace(
                        this.timeFormat,
                        this.coverString(hours),
                        this.coverString(minutes),
                        this.coverString(seconds));                                            // 否则显示 "01:12:24"
                }
                else {
                    this.result = this.replace(
                        this.timeFormat,
                        hours,
                        minutes,
                        seconds);
                }
            }
        }
        this.string = this.result;
    }

    /** 个位数的时间数据将字符串补位 */
    private coverString(value: number) {
        if (value < 10)
            return "0" + value;
        return value.toString();
    }

    /** 设置时间能否由天数显示 */
    setDateDisable(flag: boolean) {
        this.dateDisable = flag;
    }

    /** 设置倒计时时间 */
    setTime(second: number) {
        this.countDown = second;                                             // 倒计时，初始化显示字符串
        this.timing_end();
        this.timing_start();
    }

    /** 设置持续时间时间与结束时间 */
    setTime2(second: number, endTime: number) {
        this.countDown = second;
        this.endTime = endTime;
        this.timing_end();
        this.timing_start();
    }

    start() {
        // this.timing_start();
    }

    private onScheduleSecond() {
        if (this.isDescend)
            this.countDown--;
        else
            this.countDown++;
        this.format();
        if (this.onSecond) this.onSecond(this.countDown);

        if (this.isDescend) {
            if (this.countDown <= 0) {
                this.onScheduleComplete();
            }
        }
        else {
            if (this.countDown >= this.endTime) {
                this.onScheduleComplete();
            }
        }
    }

    private onScheduleComplete() {
        this.timing_end();
        if (this.onComplete) this.onComplete(this.node);
    }

    /** 开始计时 */
    private timing_start() {
        this.schedule(this.onScheduleSecond, 1);
        this.format();
    }

    private timing_end() {
        this.unscheduleAllCallbacks();
        this.format();
    }
}
