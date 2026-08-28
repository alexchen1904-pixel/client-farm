import { _decorator, Node, EditBox } from 'cc';
import { oops, BasePanel, UIDef, NetEvt, CommonHelper, StringUtil } from "db://assets/GameFrame";
const { ccclass, property } = _decorator;

@ccclass('LoginView')
export class LoginView extends BasePanel {
    @property(EditBox)
    editBox: EditBox;
    @property(EditBox)
    webEditBox: EditBox;
    @property(EditBox)
    protEditBox: EditBox;
    @property(Node)
    gm_node: Node

    private key: string = "guest_openid_new1"
    private web_key: string = "guest_web_openid1"
    private port_key: string = "guest_port1"

    private game_ip: string = "192.168.1.83"
    private game_port: string = "11100"
    private token: string = "C4CA4238A0B923820DCC509A6F75849B"
    private _game_port: string = ""
    private _game_ip: string = ""

    protected onShow(args: any) {

        //默认测试地址和端口
        this.gm_node.active = true
        this._game_ip = this.game_ip
        this._game_port = this.game_port
        this.setGameAddress(this._game_ip, this._game_port)

        var openid = oops.storage.get(this.key, "")
        if (openid != null && openid != "") {
            this.editBox.string = openid
        }
        let server_ip = oops.storage.get(this.web_key, "")
        if (server_ip != null && server_ip != "") {
            this._game_ip = server_ip
            this.webEditBox.string = this._game_ip
            this.setGameAddress(this._game_ip, this._game_port)
        }
        let port = oops.storage.get(this.port_key, "")
        if (port != null && port != "") {
            this._game_port = port
            this.protEditBox.string = this._game_port
            this.setGameAddress(this._game_ip, this._game_port)
        }

        //这里修改成从链接里拿值比如192.168.1.146:7456?userid=50001
        let url = window.location.href
        let params = StringUtil.parseUrl(url)
        let account_type = params["account_type"]
        if (account_type != null && account_type != "") {
            oops.login.account_type = account_type
        }
        let userid = params["userid"]
        if (userid != null && userid != "") {
            oops.login.testAccountLogin(userid, this.token)
            oops.log.logView("userid = ", userid)
        }
    }

    public onClickLogin() {
        var openid = this.editBox.string;
        if (openid != null && openid != "") {
            oops.storage.set(this.key, openid)
            oops.login.openid = this.editBox.string;
        } else {
            //提示用户输入账号
            CommonHelper.toast("请输入账号", true)
            return
        }
        oops.login.testAccountLogin(openid, this.token)
    }


    protected onInitEvent() {
        super.onInitEvent()
        this.on(NetEvt.c2s_login, this.C2SLogin, this);
    }

    setGameAddress(ip: string, port: string) {
        let address = `ws://${ip}:${port}/ws`
        oops.config.game.setGameAddress(address)
    }

    private C2SLogin(event, args) {
        oops.log.logView("C2SLogin " + args.error_code)
        if (oops.net.checkErrorCodeOK(args.error_code)) {
            oops.ui.hideUI(UIDef.UILogin)
            oops.ui.showUI(UIDef.UILoading)
        }
    }

    onWebEditEnd(editBox: EditBox, customEventData: any) {
        let server_ip_str = editBox.string
        if (server_ip_str != null && server_ip_str != "") {
            this._game_ip = server_ip_str
            oops.storage.set(this.web_key, server_ip_str)
            this.setGameAddress(this._game_ip, this._game_port)
        }
        else {
            oops.storage.set(this.web_key, "")
            this._game_ip = this.game_ip
            this.setGameAddress(this._game_ip, this._game_port)
        }
    }

    onWebEditEnd1(editBox: EditBox, customEventData: any) {
        let prot_ip_str = editBox.string
        if (prot_ip_str != null && prot_ip_str != "") {
            oops.storage.set(this.port_key, prot_ip_str)
            this._game_port = prot_ip_str
            this.setGameAddress(this._game_ip, this._game_port)
        }
        else {
            oops.storage.set(this.port_key, "")
            this._game_port = this.game_port
            this.setGameAddress(this._game_ip, this._game_port)
        }
    }
}


