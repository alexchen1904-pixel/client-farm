import { _decorator, Component, EditBox, Enum, error, Label, RichText, Sprite, SpriteFrame, UITransform, warn } from 'cc';
import { LanguageEvent } from "db://assets/GameFrame/Language/Language";
import { GameComponent } from "./Component/GameComponent";
import { LanguageData } from "./Language/LanguageData";
import { oops } from "./Oops";
// import {} from 'cc.decorator';
const { ccclass, property, executeInEditMode } = _decorator;

enum VariableType {
    NONE = 1,
    Label = 2,
    Sprite = 3,
    RichText = 4,
    Variable = 5,
    EditBox = 6,
    // Component = 5,
    // Node = 6,
    // List = 7,
    // ProgressBar = 8,
}

@ccclass("VariableComponentItem")
export class VariableComponentItem {
    // @property
    // name: string = "";
    @property({
        visible: function () {
            return this.type == VariableType.Label || this.type == VariableType.RichText || this.type == VariableType.Sprite || this.type == VariableType.EditBox
        }
    })
    value: string = "";
    @property({
        type: Component,
        // visible: function () {
        //     return this.type != VariableType.Node && this.type != VariableType.List;}
    })
    component: Component;
    @property({
        type: Enum(VariableType),
        displayName: "Type",
        tooltip: "变量类型"
    })
    type: VariableType = VariableType.NONE;
    @property({
        visible: function () {
            return this.type == VariableType.Sprite;
        }
    })
    bundleName: string = "";
    @property({
        visible: function () {
            return this.type == VariableType.Sprite;
        },
        tooltip: "是否设置为图片原始资源大小"
    })
    isRawSize: boolean = true;
}

@ccclass('Variable')
@executeInEditMode(true)
export class Variable extends GameComponent {
    private comMap: Map<string, any> = new Map();

    //Component
    @property({
        type: VariableComponentItem,
        displayName: "Component"
    })
    private _components: Array<VariableComponentItem> = [];

    @property({
        type: VariableComponentItem,
        displayName: "Component"
    })
    set components(value: Array<VariableComponentItem>) {
        this._components = value;
    }
    get components(): Array<VariableComponentItem> {
        return this._components || [];
    }

    // @property({
    //     type: Node,
    // })
    // private _list: Array<Node> = [];
    //
    // @property({
    //     type: Node,
    //     displayName: "List"
    // })
    // set list(value: Array<Node>) {
    //     this._list = value;
    // }
    // get list(): Array<Node> {
    //     return this._list || [];
    // }


    onLoad() {
        // this.initComponents();
        // this.updateLanguage();
    }

    start() {
        this.enter()
    }

    enter() {
        // this.addEvent();
    }

    private addEvent() {
        this.on(LanguageEvent.CHANGE, this.onHandler, this);
    }

    private onHandler(event: string, args: any) {
        switch (event) {
            case LanguageEvent.CHANGE:
                this.updateLanguage();
                break;
        }
    }

    public getComponentByName<T extends any>(name: string): T | null {
        return this.comMap.get(name) as T | null;
    }

    public initComponents() {
        // for (let i = 0; i < this.components.length; i++) {
        // const item = this.components[i];
        // switch (item.type) {
        //     case VariableType.Label:
        //         if(item.name != null && item.name != "") {
        //             this.comMap.set(item.name, item.component.getComponent(Label))
        //         }
        //         break;
        //     case VariableType.Sprite:
        //         if(item.name != null && item.name != "") {
        //             this.comMap.set(item.name, item.component.getComponent(Sprite))
        //         }
        //         break;
        //     case VariableType.RichText:
        //         if(item.name != null && item.name != "") {
        //             this.comMap.set(item.name, item.component.getComponent(RichText))
        //         }
        //         break;
        //     case VariableType.Variable:
        //
        //         break
        // case VariableType.Component:
        //     this.comMap.set(item.name, item.component);
        //     break;
        // case VariableType.List:
        //     this.comMap.set(item.name, this._list);
        //     break;
        // case VariableType.ProgressBar:
        //     this.comMap.set(item.name, item.component.getComponent(ProgressBar));
        //     break;
        // }
        // }
    }

    private warnMissingComponent(item: VariableComponentItem, context: string): void {
        warn(`[Variable] ${context}：component 引用为空，请检查预制体 Variable 配置 (type=${item.type}, value=${item.value})`);
    }

    updateLanguage(): void {
        this.components.forEach((item) => {
            if (item.value != "" || item.type == VariableType.Variable) {
                if (item.type == VariableType.Label || item.type == VariableType.RichText) {
                    this.updateLabels(item)
                }
                else if (item.type == VariableType.Sprite) {
                    this.updateSprites(item)
                } else if (item.type == VariableType.Variable) {
                    //嵌套的只用处理多语言
                    this.updateVariable(item)
                } else if (item.type == VariableType.EditBox) {
                    if (item.component == null) {
                        this.warnMissingComponent(item, "EditBox");
                        return;
                    }
                    let _string = LanguageData.getLangByID(item.value);
                    if (!_string) {
                        warn("[LanguageLabel] 未找到语言标识，使用value替换");
                        _string = item.value;
                    }
                    const editBox = item.component.getComponent(EditBox);
                    if (editBox == null) {
                        warn("[LanguageLabel] 未找到 EditBox 组件，请检查节点是否正确");
                        return;
                    }
                    editBox.placeholder = _string
                }
            }
        })
    }

    private updateVariable(item: VariableComponentItem) {
        if (item.component == null) {
            this.warnMissingComponent(item, "嵌套 Variable");
            return;
        }
        let varComp = item.component.getComponent(Variable)
        if (varComp == null) {
            warn("[Variable] 嵌套节点未找到 Variable 组件");
            return;
        }
        varComp.updateLanguage()
    }

    private updateLabels(item: VariableComponentItem) {
        if (item.component == null) {
            this.warnMissingComponent(item, "Label/RichText");
            return;
        }
        //let label = item.component//this.comMap.get(item.name)
        //label = item.type == VariableType.Label ? label as Label : label as RichText;
        let _string = LanguageData.getLangByID(item.value);
        if (!_string) {
            warn("[LanguageLabel] 未找到语言标识，使用value替换");
            _string = item.value;
        }
        if (item.type == VariableType.Label) {
            let label = item.component.getComponent(Label)
            if (label == null) {
                warn("[LanguageLabel] 未找到Label组件，请检查节点是否正确" + item.component.node.name);
                return;
            }
            label.string = _string
        } else if (item.type == VariableType.RichText) {
            const richText = item.component.getComponent(RichText);
            if (richText == null) {
                warn("[LanguageLabel] 未找到 RichText 组件，请检查节点是否正确");
                return;
            }
            richText.string = _string
        }
    }

    private updateSprites(item: VariableComponentItem) {
        if (item.component == null) {
            this.warnMissingComponent(item, "Sprite");
            return;
        }
        //let sprite = this.comMap.get(item.name) as Sprite;
        let sprite = item.component.getComponent(Sprite)
        if (item.value != "" && item.bundleName != "") {
            let path = `${LanguageData.current}/${item.value}/spriteFrame`;
            // oops.log.logView(path);
            oops.res.load(item.bundleName, path, SpriteFrame, (err: Error | null, data: SpriteFrame) => {
                if (err) {
                    error(err);
                    return;
                }
                if (!data) {
                    warn(`[Variable] SpriteFrame is null: bundle=${item.bundleName}, path=${path}`);
                    return;
                }
                if (sprite == null || sprite.node == null) {
                    return;
                }
                sprite.spriteFrame = data;

                /** 修改节点为原始图片资源大小 */
                if (item.isRawSize) {
                    //@ts-ignore
                    let rawSize = data?._originalSize as Size;
                    if (rawSize) {
                        sprite?.getComponent(UITransform)?.setContentSize(rawSize);
                    }
                }
            });

        }
    }
}


