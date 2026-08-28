import { Color, Component, Label, Node, UITransform, Widget, _decorator } from "cc";
import { GameUILayers } from "../UILayer";
import { oops } from "../Oops";

const { ccclass, property, menu } = _decorator;

/** 居底左偏 50px 客户端版本号（读取 config.json → config.version） */
@ccclass("VersionLabel")
@menu("ui/label/VersionLabel")
export class VersionLabel extends Component {
    @property(Label)
    label: Label | null = null;

    @property
    prefix = "v";

    @property
    showTestSuffix = true;

    start() {
        this.refresh();
    }

    /** 与 ServerAddressModel 一致：__appConfig 优先，否则读 config.serverTest */
    private isTestServerEnv(): boolean {
        const game = oops.config?.game;
        if (!game) return false;
        const appConfig = globalThis.__appConfig;
        if (appConfig?.httpUrl) {
            return appConfig.httpUrl === game.httpServerTest;
        }
        if (appConfig?.websocketServer) {
            return appConfig.websocketServer === game.websocketServerTest;
        }
        return game.isTestServer;
    }

    refresh() {
        const lbl = this.label ?? this.getComponent(Label);
        if (!lbl) return;
        const ver = oops.config?.game?.version;
        if (!ver) return;
        let text = `${this.prefix}${ver}`;
        if (this.showTestSuffix && this.isTestServerEnv()) {
            text += " (test)";
        }
        lbl.string = text;
    }

    private static readonly LEFT_OFFSET = 50;

    private static applyBottomLeftLayout(node: Node) {
        const ui = node.getComponent(UITransform) ?? node.addComponent(UITransform);
        ui.setAnchorPoint(0, 0);
        ui.setContentSize(220, 30);

        const widget = node.getComponent(Widget) ?? node.addComponent(Widget);
        widget.isAlignLeft = true;
        widget.isAlignBottom = true;
        widget.isAlignRight = false;
        widget.isAlignTop = false;
        widget.isAlignHorizontalCenter = false;
        widget.left = VersionLabel.LEFT_OFFSET;
        widget.bottom = 0;
        widget.right = 0;
        widget.top = 0;
        widget.horizontalCenter = 0;
        widget.alignMode = Widget.AlignMode.ALWAYS;
        widget.updateAlignment();

        const label = node.getComponent(Label);
        if (label) {
            label.horizontalAlign = Label.HorizontalAlign.LEFT;
            label.verticalAlign = Label.VerticalAlign.CENTER;
        }
    }

    /** config 与 UIMgr.setup 完成后，挂到 overlay 层居底、距左 50px */
    static ensureOnCanvas(canvas: Node) {
        // 清理旧版挂在 UICanvas 根上的节点（会被 ui_root 挡住）
        const stale = canvas.getChildByName("VersionLabel");
        if (stale) {
            stale.destroy();
        }

        const parent = oops.ui?.getLayerNode(GameUILayers.OVERLAY);
        if (!parent) return;

        let node = parent.getChildByName("VersionLabel");
        if (!node) {
            node = new Node("VersionLabel");
            node.layer = parent.layer;
            parent.addChild(node);

            const label = node.addComponent(Label);
            label.fontSize = 24;
            label.lineHeight = 26;
            label.color = new Color(255, 255, 255, 60);
            label.enableOutline = true;
            label.outlineColor = new Color(0, 0, 0, 200);
            label.outlineWidth = 1;

            const refLabel = canvas.getChildByPath("bg/Label")?.getComponent(Label);
            if (refLabel?.font) {
                label.font = refLabel.font;
            }

            const comp = node.addComponent(VersionLabel);
            comp.label = label;
        }
        VersionLabel.applyBottomLeftLayout(node);
        node.setSiblingIndex(parent.children.length - 1);
        const lbl = node.getComponent(Label);
        if (lbl) {
            lbl.fontSize = 24;
            lbl.lineHeight = 26;
            lbl.outlineWidth = 1;
        }
        node.getComponent(VersionLabel)?.refresh();
    }
}
