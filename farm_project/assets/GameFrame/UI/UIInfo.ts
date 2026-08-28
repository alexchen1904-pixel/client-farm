
class UIInfo {
    private static _idBase = 1;
    prefab: string //UI的预制路径
    layer: number //UI层级
    bundleName: string //所属的bundle
    id;
    isBlock: boolean //是否阻止点击事件

    constructor(prefab: string, layer: number, bundleName: string, isBlock: boolean = true) {
        this.prefab = prefab;
        this.layer = layer;
        this.bundleName = bundleName;
        this.id = UIInfo._idBase++;
        this.isBlock = isBlock;
    }
}

export { UIInfo };

