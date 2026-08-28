import { _decorator, Label, Button, Toggle, Node, UITransform, Size, v3 } from 'cc';
import { oops, BasePanel } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('PromptView')
export class PromptView extends BasePanel {

    @property(Label)
    title: Label = null;

    @property(Label)
    content: Label = null;

    @property(Label)
    rightLabel: Label = null;

    @property(Label)
    leftLabel: Label = null;

    @property(Button)
    btnClose: Button = null;

    @property(Button)
    btnRight: Button = null;

    @property(Button)
    btnLeft: Button = null;

    @property(Node)
    agreeToggleNode: Node = null;

    @property(Toggle)
    agreeToggle: Toggle = null;

    @property(Node)
    btnNode: Node = null;

    @property(Node)
    lineNode: Node = null;

    @property(Node)
    bgNode: Node = null;


    private config: any = {};
    private is_close: boolean = false;
    /** 弹窗背景宽度（px），与 bgNode UITransform 宽度一致 */
    private width: number = 1000;
    /** 弹窗背景总高度基准（px）；随「不再提示」、底部按钮、分割线是否显示而扣减 */
    private total_height: number = 900;
    /** 「不再提示」勾选区域（agreeToggleNode）在纵向占用的估算高度 */
    private check_node_height: number = 110;
    /** 底部按钮区域（btnNode）在纵向占用的估算高度 */
    private btn_node_height: number = 100;
    /** 按钮区上方分割线（lineNode）在纵向占用的估算高度 */
    private line_node_height: number = 30;

    /**
     *
     * @param args 参数
     * {
     *     title:      标题
     *     content:    内容
     *     leftWord:   左侧按钮上的文字
     *     leftFunc:   左侧按钮点击时执行的方法
     *     rightWord:  右侧按钮上的文字
     *     rightFunc:  右侧按钮点击时执行的方法
     *     needClose:  是否需要关闭按钮
     *     needDontShowAgain:  是否需要显示不再提示按钮
     * }
     */
    protected onCreated(args?: any) {
        super.onCreated(args);
        this.config = args || {};
        this.title.string = this.config.title || oops.language.getLangByID("prompt_title");
        this.content.string = this.config.content;
        this.leftLabel.string = this.config.leftWord || oops.language.getLangByID("btn_ok");
        this.rightLabel.string = this.config.rightWord || oops.language.getLangByID("btn_cancel");
        this.btnLeft.node.active = this.config.leftFunc != null;
        this.btnRight.node.active = this.config.rightFunc != null;
        this.btnClose.node.active = this.config.needClose || false;
        this.agreeToggleNode.active = this.config.needDontShowAgain || false;

        // 计算弹窗背景总高度基准
        if (!this.config.needDontShowAgain) {
            this.total_height = this.total_height - this.check_node_height;
            this.content.node.position = v3(0, 110 - this.check_node_height / 2, 0);
        }
        if (!this.btnLeft.node.active && !this.btnRight.node.active) {
            this.total_height = this.total_height - this.btn_node_height;
            this.content.node.position = v3(0, 110 - this.btn_node_height / 2, 0);
        }
        if (!this.config.needDontShowAgain && !this.btnLeft.node.active && !this.btnRight.node.active) {
            this.total_height = this.total_height - this.line_node_height;
            this.content.node.position = v3(0, 110 - (this.line_node_height + this.btn_node_height + this.check_node_height) / 2, 0);
        }
        // 设置弹窗背景大小
        const bgUi = this.bgNode.getComponent(UITransform) ?? this.bgNode.addComponent(UITransform);
        bgUi.setContentSize(this.width, this.total_height);
    }

    public onClickClose(event: any, customEventData: any) {
        if (!this.config.needClose) {
            return
        }
        super.onClickClose(event, customEventData);
    }

    public onClickLeft(event: any, customEventData: any) {
        if (this.is_close) {
            return
        }
        this.is_close = true
        this.close();
        if (this.config.leftFunc) {
            this.config.leftFunc(this.agreeToggle.isChecked);
        }
    }

    public onClickRight(event: any, customEventData: any) {
        if (this.is_close) {
            return
        }
        this.is_close = true
        this.close();
        if (this.config.rightFunc) {
            this.config.rightFunc(this.agreeToggle.isChecked);
        }
    }

    public onClickAgreeToggle(event: any, customEventData: any) {
        this.agreeToggle.isChecked = !this.agreeToggle.isChecked;
    }
}


