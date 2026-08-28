import { _decorator, Component, ResolutionPolicy, screen, view } from 'cc';
const { ccclass, executionOrder } = _decorator;

@ccclass('IpadFitBlackBar')
@executionOrder(-100) // 最早执行
export class IpadFitBlackBar extends Component {
    onLoad() {
        // 判断是否是 iPad / 平板
        const isTablet = screen.windowSize.height / screen.windowSize.width < 16 / 9; // 大屏平板
        if (isTablet) {
            view.setResolutionPolicy(ResolutionPolicy.FIXED_HEIGHT);
            view.resizeWithBrowserSize(true);
            // console.log('当前是平板 → 开启上下黑边模式');
        } else {
            //手机：全屏适配，无黑边,这里设置了,项目设置里面就没用了
            // view.setResolutionPolicy(ResolutionPolicy.FIXED_HEIGHT);
            // console.log('当前是手机 → 正常全屏');
        }
    }
}