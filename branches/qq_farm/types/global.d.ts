interface JavaObject4H5 {
    /** 打开外链（分享 TG/WA、佣金跳转等） */
    openUrl(url: string): void;
    /** 复制文本到系统剪贴板 */
    copyText2Clipboard(text: string): void;
    /** 保存截图到系统相册（base64） */
    setSaveScreenshot(pictureName: string, base64Str: string): void;
    /** 跳转 App 原生页（回大厅 / 充值 / 任务跳转等） */
    navigateToPage(eventType: string): string;
}

declare const G_JavaObject4H5: JavaObject4H5 | undefined;
