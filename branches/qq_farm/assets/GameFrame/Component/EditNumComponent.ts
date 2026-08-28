import { _decorator, Component, EditBox, input, Node, CCFloat, CCInteger  } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('EditNumComponent')
export class EditNumComponent extends Component {
    @property({
        type: CCFloat,
        tooltip: "加减幅度"
    })
    interval: number = 1
    @property({
        type: CCInteger,
        tooltip: "保留小数位"
    })
    fixNum: number = 0
    @property(EditBox)
    inputEdit: EditBox
    @property({
        type: CCFloat,
        tooltip: "最小数"
    })
    minNum: number = 0
    start() {
        //this.inputEdit.editingDidEnded.push(this.onEditingDidEnded.bind(this))
    }
    //变更回调
    editChangeCB
    onClickDec() {
        let inputStr = this.inputEdit.string
        if(inputStr == null || inputStr == "") {
            return
        }
        let num = Number(inputStr)
        num = num - this.interval
        if(num < 0) {
            num = 0
        }
        this.inputEdit.string = num.toFixed(this.fixNum)
        if(this.editChangeCB != null) {
            this.editChangeCB(this.inputEdit.string)
        }
    }
    onClickAdd() {
        let inputStr = this.inputEdit.string
        if(inputStr == null || inputStr == "") {
            return
        }
        let num = Number(inputStr)
        num = num + this.interval
        this.inputEdit.string = num.toFixed(this.fixNum)
        if(this.editChangeCB != null) {
            this.editChangeCB(this.inputEdit.string)
        }
    }

    onEditingDidEnded() {
        if(this.editChangeCB != null) {
            if(this.fixNum != 0) {
                let num_str = this.inputEdit.string
                if(num_str != null && num_str != "") {
                    let nonNumbersRegex = /[^0-9.]/g;
                    // 将非数字字符替换为空字符串
                    let numbersOnly = num_str.replace(nonNumbersRegex, '')
                    if(numbersOnly == "") {
                        this.inputEdit.string = ""
                    }else {
                        let num = parseFloat(numbersOnly)
                        let percent = 10 ** this.fixNum
                        num = Math.round(num * percent) / percent
                        if(this.minNum > 0 && num < this.minNum) {
                            num = this.minNum
                        }
                        numbersOnly = num + ""
                        // 如果修改后的字符串与原始字符串不同，则说明有非数字输入，需要重置输入框的内容
                        if (num_str !== numbersOnly) {
                            // 设置输入框的内容为只包含数字的字符串
                            this.inputEdit.string = numbersOnly
                        }
                    }
                }
            }else {
                if(this.interval == 1) {
                    //是整数
                    let num_str = this.inputEdit.string
                    let num = parseInt(num_str)
                    if(num == null || Number.isNaN(num)) {
                        this.inputEdit.string = ""
                    }else {
                        this.inputEdit.string = "" + num
                    }
                }
            }
            this.editChangeCB(this.inputEdit.string)
        }
    }
}


