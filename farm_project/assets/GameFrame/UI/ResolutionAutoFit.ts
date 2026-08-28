import { _decorator, Component, view, screen, Size, size, ResolutionPolicy, sys, macro } from 'cc';
const { ccclass } = _decorator;

/** 竖屏专用：固定 FIXED_WIDTH（与设计分辨率 1080×1920 一致），不在 FIXED_HEIGHT/FIXED_WIDTH 间切换，避免全屏/resize 时画面跳变 */
@ccclass('ResolutionAutoFit')
export class ResolutionAutoFit extends Component {
    private _oldSize: Size = size();

    onLoad() {
        this.adjustResolutionPolicy(true);

        screen.on('window-resize', () => {
            this.adjustResolutionPolicy(false);
        });
    }

    /**
     * 竖屏适配策略：
     * - 手机：强制竖屏 + FIXED_WIDTH（避免弹窗被裁切/跳变）
     * - 平板：不在这里强制策略（由 IpadFitBlackBar 等组件接管）
     */
    adjustResolutionPolicy(force: boolean) {
        const winSize = screen.windowSize;
        if (!force && this._oldSize.equals(winSize)) return;
        this._oldSize.set(winSize);

        // 简易平板判断：更“横向”的大屏（与 IpadFitBlackBar 判断保持一致）
        const isTablet = winSize.height / winSize.width < 16 / 9;
        if (isTablet) return;

        if (sys.isMobile || sys.isBrowser) {
            view.setOrientation(macro.ORIENTATION_PORTRAIT);
        }
        view.setResolutionPolicy(ResolutionPolicy.FIXED_WIDTH);
        view.resizeWithBrowserSize(true);
    }
}
