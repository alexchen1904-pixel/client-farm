import { _decorator, Node, Sprite, Label, UITransform, find, v2 } from 'cc';
import { oops, BasePanel, GameUtil, UIQRCode, ShareModel, CommonHelper, NetEvt } from "db://assets/GameFrame";
import { ScreenshotManager } from '../GameFrame/NativePlatform/ScreenshotManager';
import { Constant } from '../GameFrame/Constant';
import { ServerAddressModel } from '../GameFrame/Models/ServerAddressModel';
const { ccclass, property } = _decorator;

@ccclass('FarmShareView')
export class FarmShareView extends BasePanel {

    @property(UIQRCode)
    qrcode: UIQRCode
    @property(Sprite)
    bg_icon: Sprite
    @property(Sprite)
    icon: Sprite
    @property(Label)
    myname: Label
    @property(Label)
    code: Label
    @property(Node)
    SaveBtn: Node = null;

    protected onInitEvent() {
        super.onInitEvent()
        this.on(NetEvt.req_customer_service_config, this.onCustomerServiceConfig, this)
    }

    protected onShow(args?: any) {
        /** 我的昵称 */
        this.myname.string = oops.login.user_info.nickname

        /** 我的邀请码 */
        let invite_code = oops.login.user_info.user_invite_code
        if (oops.login.account_type == Constant.account_type.club) {
            invite_code = oops.login.user_info.account_id
        }
        this.code.string = oops.language.getLangByID("promotion_share_comp_2") + invite_code

        /** 我的头像 */
        GameUtil.set_head_img(this.icon, oops.login.user_info.img_url, oops.login.user_info.face_id)

        /** 刷新分享二维码 */
        this.refreshShareQRCode()

        /** 如果分享链接为空，则请求客服配置 */
        if (!this.getShareUrl()) {
            ShareModel.inst.reqGetCustomerServiceConfig()
        }
    }

    private onCustomerServiceConfig(_evt: string, _args: any) {
        this.refreshShareQRCode()
    }

    private refreshShareQRCode() {
        if (this.qrcode != null) {
            this.qrcode.string = this.getShareUrl()
        }
    }

    protected getShareUrl() {
        let channel_config = ShareModel.inst.getChannelConfig()
        oops.log.logView("channel_config = " + JSON.stringify(channel_config))
        oops.log.logView("account_type = " + oops.login.account_type)
        const share_link = channel_config?.share_link
        if (share_link) {
            if (oops.login.account_type == Constant.account_type.club) {
                let farmSharePackageId = ServerAddressModel.inst.getFarmSharePackageId()
                let channal = `c=${farmSharePackageId}`;
                let promotionCode = `&t=2`;
                let account_id = `&a=${oops.login.user_info.account_id}`;
                return share_link + "?" + channal + promotionCode + account_id;
            } else {
                let user_invite_code = oops.login.user_info.user_invite_code || "1"
                let user_invite_agent_code = oops.login.user_info.user_invite_agent_code || "1"
                return share_link + "?t=" + user_invite_agent_code + "&a=" + user_invite_code
            }
        } else {
            oops.log.logView("channel_config is null")
            return ""
        }
    }

    protected getShareContent() {
        let channel_config = ShareModel.inst.getChannelConfig()
        oops.log.logView("channel_config = " + JSON.stringify(channel_config))
        const share_content = channel_config?.share_content
        if (share_content) {
            return share_content
        } else {
            oops.log.logView("channel_config is null")
            return ""
        }
    }

    private getShareMessage(): string {
        const text = this.getShareContent()
        const url = this.getShareUrl()
        if (text && url) {
            return `${text}\n${url}`
        }
        return text || url
    }

    //保存图片
    public onClickSavePictrue() {
        const spr_success = find("main/spr_success", this.node);
        const currItem = find("main/Sprite", this.node);
        ScreenshotManager.getInstance().captureCurrentPageToAlbum(
            currItem,
            spr_success,
            this.SaveBtn,
            v2(0, 50),
            true
        );
    }

    //保存链接 
    public onClickSavelink() {
        const message = this.getShareMessage()
        CommonHelper.copyToClipboard(message)
    }

    //tg
    public onClickTelegram() {
        const message = this.getShareMessage()
        const shareLink = `tg://msg?text=${encodeURIComponent(message)}`
        CommonHelper.copyToClipboard(message)
        CommonHelper.openUrl(shareLink)
    }

    //whatsapp
    public onClickWhatsApp() {
        const message = this.getShareMessage()
        const shareLink = `https://wa.me/?text=${encodeURIComponent(message)}`
        CommonHelper.copyToClipboard(message)
        CommonHelper.openUrl(shareLink)
    }

}


