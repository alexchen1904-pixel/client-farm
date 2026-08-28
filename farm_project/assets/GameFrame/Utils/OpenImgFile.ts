import { input, SpriteFrame } from "cc";

export default class OpenImgFile {
    private static readonly tagName = 'OpenImageFile';
    private static canRepeatUpload() {
        const inputImgFile = document.getElementById(OpenImgFile.tagName);
        if (!inputImgFile) {
            console.info('上传失败！！！');
            return;
        }

        if (inputImgFile.outerHTML) {
            inputImgFile.outerHTML = inputImgFile.outerHTML;
        }

        if (inputImgFile.nodeValue) {
            inputImgFile.nodeValue = null;
        }
    }

    public static openFile(setSpriteFrame: (spriteFrame: SpriteFrame, strImg: string | ArrayBuffer | null, upType: string | null) => void) {
        const inputImgFile = document.getElementById(OpenImgFile.tagName);
        if (inputImgFile) {
            console.info('openFile success！！！！');
            inputImgFile.onchange = (e) => {
                const files = (<HTMLInputElement>e.target).files;
                const upType = files[0].type;
                if (upType == 'image/gif' || upType.indexOf('image') < 0) {
                    console.info('Only Support Image File！！！');
                    OpenImgFile.canRepeatUpload();
                    return;
                }
                try {
                    if (window.FileReader) {
                        const curFile = files[0];
                        const fileReader = new FileReader();
                        fileReader.readAsDataURL(curFile);
                        if (curFile.size > 1024 * 1024 * 5) {
                            console.info('Image is too big！！！');
                            OpenImgFile.canRepeatUpload();
                            return;
                        }
                        fileReader.onload = (ee) => {
                            if (fileReader.readyState == fileReader.DONE) {
                                OpenImgFile.canRepeatUpload();
                                const strImg = <string>ee.target.result;
                                if (setSpriteFrame) {
                                    const img = new Image();
                                    img.src = strImg;

                                    img.onload = () => {
                                        const spriteFrame = SpriteFrame.createWithImage(img);
                                        setSpriteFrame(spriteFrame, strImg, upType);
                                    }
                                }
                            }
                        }

                    }
                    else {
                        console.info('not support browser！！！');
                    }
                }
                catch (err) {
                    console.info('read file failed try again！');
                    OpenImgFile.canRepeatUpload();
                    return;
                }
            }
        }
        else {
            console.info('openFile失败！！！！');
        }
        if (inputImgFile) {
            inputImgFile.click();
        }
    }
}