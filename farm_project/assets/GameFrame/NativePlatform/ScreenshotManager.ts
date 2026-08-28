import { _decorator, Camera, director, Director, ImageAsset, instantiate, Node, RenderTexture, Sprite, SpriteFrame, Texture2D, tween, UITransform, v3, Vec2, Vec3, view } from 'cc';
import { CommonHelper } from '../Managers/CommonHelper';
import { NativeHelper } from './NativeHelper';
import { Constant } from '../Constant';
import { oops } from '../Oops';
const { ccclass } = _decorator;

/**
 * 截图工具类（单例模式）- 用于捕获指定节点/全屏并保存到相册
 */
@ccclass('ScreenshotManager')
export class ScreenshotManager {
    // 单例实例
    private static _instance: ScreenshotManager = null;

    // 防止重复截图的锁
    private isCapturing: boolean = false;
    // 保存按钮节点
    private saveBtnNode: Node = null;

    private bIsReduce: boolean = false;

    private shotFinishCallback: Function = null;

    private scaleStep: Vec3 = v3(1, 1, 1);

    //偏移量
    private offsetX: number = null;
    private offsetY: number = null;

    /**
     * 获取单例实例
     */
    public static getInstance(): ScreenshotManager {
        if (!this._instance) {
            this._instance = new ScreenshotManager();
        }
        return this._instance;
    }

    // 私有构造函数
    private constructor() { }

    /**
     * 捕获指定节点并保存到相册
     * @param targetPageNode 要截图的目标页面节点
     * @param successSpriteNode 截图成功的展示节点
     * @param saveBtnNode 保存按钮节点（动画目标）
     */
    public captureCurrentPageToAlbum(
        targetPageNode: Node,
        successSpriteNode: Node,
        saveBtnNode: Node,
        offsetPos: Vec2 = Vec2.ZERO,
        bIsReduce: boolean = false,  //是否压缩图片质量
        scaleStep: Vec3 = new Vec3(1, 1, 1),
        shotFinishCallback?: Function //截图完成回调
    ): void {
        CommonHelper.hideToast();

        if (this.isCapturing) {
            CommonHelper.toast("You are saving images!");
            return;
        }

        this.isCapturing = true;
        this.saveBtnNode = saveBtnNode;
        this.offsetX = offsetPos.x;
        this.offsetY = offsetPos.y;
        this.bIsReduce = bIsReduce;
        this.shotFinishCallback = shotFinishCallback;
        this.scaleStep = scaleStep;
        // 1. 创建渲染纹理
        const rt = new RenderTexture();
        rt.reset({
            width: view.getVisibleSize().width,
            height: view.getVisibleSize().height
        });

        // 2. 获取场景相机并创建临时相机
        const sceneCamera = director.getScene().getComponentInChildren(Camera);
        if (!sceneCamera) {
            this.isCapturing = false;
            console.error('ScreenshotManager: 场景中未找到相机组件');
            return;
        }

        const camNode = instantiate(sceneCamera.node);
        const cam = camNode.getComponent(Camera);
        camNode.setParent(sceneCamera.node.parent);
        camNode.scale = v3(1, -1, 1); // 垂直翻转纠正
        cam.targetTexture = rt;

        director.once(Director.EVENT_AFTER_DRAW, () => {
            if (camNode.isValid && rt.isValid) {
                this.capturePageContent(rt, targetPageNode, successSpriteNode);
            }
            if (camNode.isValid) {
                camNode.destroy();
            }
        });
    }

    /**
     * 捕获页面节点内容并处理保存逻辑
     */
    private capturePageContent(
        rt: RenderTexture,
        targetPageNode: Node,
        successSpriteNode: Node
    ): void {
        if (!targetPageNode.isValid) {
            this.isCapturing = false;
            return;
        }

        // 获取目标节点的尺寸

        const uiTransform = targetPageNode.getComponent(UITransform);

        //原生webview截图的时候,宽高必须是整数，否则会有问题
        const width = Math.round(uiTransform.width * this.scaleStep.x);
        const height = Math.round(uiTransform.height * this.scaleStep.y);

        // console.log("截图的尺寸", width, height);


        // 计算截图区域
        const x = view.getVisibleSize().width / 2 - width / 2 - this.offsetX;
        const y = view.getVisibleSize().height / 2 - height / 2 - this.offsetY;

        // 读取像素数据
        let buffer = rt.readPixels(x, y, width, height);

        if (!buffer || buffer.length === 0) {
            console.error('ScreenshotManager: 像素缓冲区为空，截图失败');
            CommonHelper.toast("Screenshot failed!");
            this.isCapturing = false;
            return;
        }

        // 水平翻转纠正
        this.flipBufferHorizontally(buffer, width, height);

        //保存图片到相册
        const base64Str: string = this.bufferToBase64(buffer, width, height);
        //club
        if (oops.login.account_type == Constant.account_type.club) {
            location.href = "gjavaobjectgclub://setSaveScreenshot?buffer=" + base64Str + "&width=" + width + "&height=" + height;
        } else if (NativeHelper.isApk()) {

            NativeHelper.setSaveScreenshot("screenShot.png", base64Str);
        } else {
            this.saveImageBufferToH5Album(buffer, width, height);
        }

        // 显示截图成功动画
        this.showCaptureSuccessAnim(buffer, width, height, successSpriteNode);
    }

    /**
     * 水平翻转像素缓冲区（纠正截图左右颠倒问题）
     * 完全复用原 ShareView 的翻转逻辑
     */
    private flipBufferHorizontally(buffer: Uint8Array, width: number, height: number): void {
        const pixelBytes = 4; // RGBA 每个像素4字节
        const rowBytes = width * pixelBytes;

        for (let row = 0; row < height; row++) {
            const rowStart = row * rowBytes;
            for (let col = 0; col < width / 2; col++) {
                const left = rowStart + col * pixelBytes;
                const right = rowStart + (width - 1 - col) * pixelBytes;

                // 交换RGBA四个通道
                for (let i = 0; i < pixelBytes; i++) {
                    const temp = buffer[left + i];
                    buffer[left + i] = buffer[right + i];
                    buffer[right + i] = temp;
                }
            }
        }
    }

    /**
     * 显示截图成功的动画效果
     */
    private showCaptureSuccessAnim(
        buffer: Uint8Array,
        width: number,
        height: number,
        successSpriteNode: Node
    ): void {
        if (!successSpriteNode.isValid) {
            this.isCapturing = false;
            return;
        }

        // 创建图片资源
        const imgAsset = new ImageAsset();
        imgAsset.reset({
            _data: buffer,
            width: width,
            height: height,
            format: Texture2D.PixelFormat.RGBA8888,
            _compressed: false
        });

        const texture = new Texture2D();
        texture.image = imgAsset;

        const spriteFrame = new SpriteFrame();
        spriteFrame.texture = texture;
        spriteFrame.packable = false;

        // 设置成功节点显示
        const successSprite = successSpriteNode.getComponent(Sprite);
        successSprite.spriteFrame = spriteFrame;
        successSpriteNode.active = true;
        successSpriteNode.scale = v3(1, 1, 1);
        successSpriteNode.position = v3(0, 0, 0);

        // 计算动画目标位置
        const targetPos = this.saveBtnNode.getComponent(UITransform).convertToWorldSpaceAR(v3(0, 0, 0));
        const targetPosInLocal = successSpriteNode.getComponent(UITransform).convertToNodeSpaceAR(targetPos);

        this.shotFinishCallback && this.shotFinishCallback();
        // 执行动画
        tween(successSpriteNode)
            .stop()
            .to(0.3, { scale: v3(0.8, 0.8, 0.8) })
            .delay(0.5)
            .to(0.5, { scale: v3(0, 0, 0), position: targetPosInLocal })
            .call(() => {
                // 重置节点状态
                if (successSpriteNode.isValid) {
                    successSpriteNode.active = false;
                    successSpriteNode.position = v3(0, 0, 0);
                    successSpriteNode.scale = v3(1, 1, 1);
                }

                this.isCapturing = false;
                CommonHelper.toast("Save image successfully!");

            })
            .start();
    }

    /**
     * @param {Uint8Array} buffer 截图像素数据
     * @param {number} width 宽
     * @param {number} height 高
     * @returns {string} base64图片
    */
    private bufferToBase64(buffer: Uint8Array, width: number, height: number): string {
        try {
            const canvas: HTMLCanvasElement = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;

            const ctx = canvas.getContext('2d');
            if (!ctx) return '';

            const imageData = ctx.createImageData(width, height);
            imageData.data.set(buffer);
            ctx.putImageData(imageData, 0, 0);

            if (this.bIsReduce)
                return canvas.toDataURL('image/jpeg', 0.8);
            else
                return canvas.toDataURL('image/png');
        } catch (e) {
            console.error('转换失败', e);
            return '';
        }
    }
    /**
     * 手动重置截图状态
     */
    public resetCaptureState(): void {
        this.isCapturing = false;
        this.saveBtnNode = null;
    }

    /**
     * H5平台 - 将像素缓冲区保存到相册（通过下载方式）
     */
    private saveImageBufferToH5Album(
        buffer: Uint8Array,
        width: number,
        height: number
    ): void {
        try {
            // 1. 创建canvas并写入像素数据
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            if (!ctx) {
                throw new Error('获取Canvas 2D上下文失败');
            }
            canvas.width = width;
            canvas.height = height;

            // 创建ImageData并填充像素
            const imageData = ctx.createImageData(width, height);
            imageData.data.set(buffer);
            ctx.putImageData(imageData, 0, 0);

            // 2. 创建下载链接
            const link = document.createElement('a');
            // 将canvas转为base64格式（PNG）
            link.href = canvas.toDataURL('image/png');
            // 设置下载文件名
            link.download = `screenshot_${Date.now()}.png`;
            // 隐藏链接元素
            link.style.display = 'none';

            // 先添加到DOM，再触发点击
            document.body.appendChild(link);

            // 3. 触发下载（移动端会弹出保存/分享选项）
            // 兼容异步触发（部分浏览器要求用户交互上下文）
            setTimeout(() => {
                link.click();
                if (link.parentNode === document.body) {
                    document.body.removeChild(link);
                }
                // 释放URL资源
                URL.revokeObjectURL(link.href);
            }, 0);

            // 4. 提示用户（移动端需手动选择保存到相册）
            if (/(iPhone|iPad|iPod|Android)/i.test(navigator.userAgent)) {
                CommonHelper.toast("Please save to album manually!");
            } else {
                CommonHelper.toast("Save image successfully!");
            }
        } catch (err) {
            console.error('ScreenshotManager: H5保存图片失败', err);
            CommonHelper.toast("Save image failed!");
        } finally {

        }
    }
}