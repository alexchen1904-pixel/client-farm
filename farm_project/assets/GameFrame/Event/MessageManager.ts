import { log, warn } from "cc";
import { EventMessage, ListenerFunc } from "./EventMessage";

/**
 * 装饰器预加载数据
 */
interface PreloadData {
    /** 事件名 */
    event: string;
    /** 事件回调函数名 */
    funcName: string;
    /** 事件是否只会触发一次 */
    once: boolean;
}

class EventData {
    public event!: string;
    public listener!: ListenerFunc;
    public object: any;
}
//#region 装饰器

/**
 * 重写类方法
 * @param constructor 构造函数
 * @param onKey 在该方法内部调用Events.targetOn
 * @param offKey 在该方法内部调用Events.targetOff
 * @param onSuper 是否注册父类成员方法上绑定的事件，默认true
 */
function rewrite(constructor: any, onKey: string, offKey: string, onSuper: boolean = true): void {
    let onFunc = constructor.prototype[onKey];
    let offFunc = constructor.prototype[offKey];
    constructor.prototype[onKey] = function () {
        message.targetOn(this, onSuper);
        onFunc && onFunc.call(this);
    }
    constructor.prototype[offKey] = function () {
        message.targetOff(this);
        offFunc && offFunc.call(this);
    }
}

/**
 * 类装饰器。用于覆盖onLoad和onDestroy方法，在onLoad中注册preloadEvent绑定的所有事件，在onDestroy注销绑定的所有事件
 * @param onSuper 是否注册父类成员方法上绑定的事件，默认true
 */
export function eventsOnLoad(onSuper: boolean = true): (constructor: any) => void {
    return function (constructor: any) {
        rewrite(constructor, "onLoad", "onDestroy", onSuper);
    };
}

/**
 * 类装饰器。用于覆盖onEnable和onDisable方法，在onEnable中注册preloadEvent绑定的所有事件，在onDisable注销绑定的所有事件
 * @param onSuper 是否注册父类成员方法上绑定的事件，默认true
 */
export function eventsOnEnable(onSuper: boolean = true): (constructor: any) => void {
    return function (constructor: any) {
        rewrite(constructor, "onEnable", "onDisable", onSuper);
    };
}

/**
 * 非静态成员方法装饰器。用于预先载入待注册的事件，配合eventsOnLoad、eventsOnEnable、targetOn使用
 * @param event 事件名
 * @param once 事件是否只会触发一次，默认false
 */
export function preloadEvent(event: string, once: boolean = false): (target: any, funcName: string, desc: PropertyDescriptor) => void {
    return function (target: any, funcName: string, desc: PropertyDescriptor) {
        let arr = message.classMap.get(target.constructor);
        if (arr === undefined) {
            arr = [];
            message.classMap.set(target.constructor, arr);
        }
        else {
            let find = arr.find((e) => {
                return e.event === event && e.funcName === funcName;
            });
            if (find) {
                console.error(`event: ${EventMessage[event]} 重复注册`);
                return;
            }
        }
        arr.push({
            event: event,
            funcName: funcName,
            once: once,
        })
    }
}

//#endregion

/** 批量注册、移除全局事件对象 */
export class MessageEventData {
    private events: Map<string, Array<EventData>> = new Map();

    /**
     * 注册全局事件
     * @param event      事件名
     * @param listener   处理事件的侦听器函数
     * @param object     侦听函数绑定的作用域对象
     */
    on(event: string, listener: ListenerFunc, object: object) {
        let eds = this.events.get(event);
        if (eds == null) {
            eds = [];
            this.events.set(event, eds);
        }
        let ed: EventData = new EventData();
        ed.event = event;
        ed.listener = listener;
        ed.object = object;
        eds.push(ed);

        message.on(event, listener, object);
    }

    /**
     * 移除全局事件
     * @param event     事件名
     */
    off(event: string) {
        let eds = this.events.get(event);
        if (!eds) return;

        for (let eb of eds) {
            message.off(event, eb.listener, eb.object);
        }
        this.events.delete(event);
    }

    /**
     * 触发全局事件
     * @param event      事件名
     * @param args       事件参数
     */
    dispatchEvent(event: string, ...args: any) {
        message.dispatchEvent(event, ...args);
    }

    /** 清除所有的全局事件监听 */
    clear() {
        const keys = Array.from(this.events.keys());
        for (let event of keys) {
            this.off(event)
        }
    }
}

/**
 * 全局消息管理
 * @help    https://gitee.com/dgflash/oops-framework/wikis/pages?sort_id=12037894&doc_id=2873565
 * @example
 // 注册持续监听的全局事件
 export class RoleViewComp extends Component{
 onLoad(){
 // 监听全局事件
 oops.message.on(GameEvent.GameServerConnected, this.onHandler, this);
 }

 protected onDestroy() {
 // 对象释放时取消注册的全局事件
 oops.message.off(GameEvent.GameServerConnected, this.onHandler, this);
 }

 private onHandler(event: string, args: any) {
 switch (event) {
 case GameEvent.GameServerConnected:
 console.log("处理游戏服务器连接成功后的逻辑");
 break;
 }
 }
 }

 // 注册只触发一次的全局事件
 export class RoleViewComp extends Component{
 onLoad(){
 // 监听一次事件，事件响应后，该监听自动移除
 oops.message.once(GameEvent.GameServerConnected, this.onHandler, this);
 }

 private onHandler(event: string, args: any) {
 switch (event) {
 case GameEvent.GameServerConnected:
 console.log("处理游戏服务器连接成功后的逻辑");
 break;
 }
 }
 }
 */
export class MessageManager {
    /**
     * 预加载数据，存储构造函数、监听事件、监听函数名，用于实例化时注册事件
     */
    public classMap: Map<Function, PreloadData[]> = new Map();
    private events: Map<string, Array<EventData>> = new Map();

    /**
     * 注册与target构造函数预先绑定的所有事件
     * @param target 注册目标
     * @param onSuper 是否注册父类成员方法上绑定的事件，默认true
     */
    public targetOn(target: Object, onSuper: boolean = true): void {
        if (onSuper) {
            this.classMap.forEach((value: PreloadData[], key: Function) => {
                if (target instanceof key) {
                    for (let i = 0; i < value.length; i++) {
                        let e = value[i];
                        if (e.once) {
                            this.once(e.event, target[e.funcName], target);
                        }
                        else {
                            this.on(e.event, target[e.funcName], target);
                        }
                    }
                }
            });
        } else {
            let arr = this.classMap.get(target.constructor);
            if (arr) {
                for (let i = 0; i < arr.length; i++) {
                    let e = arr[i];
                    if (e.once) {
                        this.once(e.event, target[e.funcName], target);
                    }
                    else {
                        this.on(e.event, target[e.funcName], target);
                    }
                }
            }
        }
    }

    /**
     * 注册全局事件
     * @param event      事件名
     * @param listener   处理事件的侦听器函数
     * @param object     侦听函数绑定的作用域对象
     */
    on(event: string, listener: ListenerFunc, object: object) {
        if (!event || !listener) {
            warn(`注册【${event}】事件的侦听器函数为空`);
            return;
        }

        let eds = this.events.get(event);
        if (eds == null) {
            eds = [];
            this.events.set(event, eds);
        }

        let length = eds.length;
        for (let i = 0; i < length; i++) {
            let bin = eds[i];
            if (bin.listener == listener && bin.object == object) {
                warn(`名为【${event}】的事件重复注册侦听器`);
            }
        }


        let data: EventData = new EventData();
        data.event = event;
        data.listener = listener;
        data.object = object;
        eds.push(data);
    }

    /**
     * 监听一次事件，事件响应后，该监听自动移除
     * @param event     事件名
     * @param listener  事件触发回调方法
     * @param object    侦听函数绑定的作用域对象
     */
    once(event: string, listener: ListenerFunc, object: object) {
        let _listener: any = ($event: string, ...$args: any) => {
            this.off(event, _listener, object);
            _listener = null;
            listener.call(object, $event, $args);
        }
        this.on(event, _listener, object);
    }

    /**
     * 移除全局事件
     * @param event     事件名
     * @param listener  处理事件的侦听器函数
     * @param object    侦听函数绑定的作用域对象
     */
    off(event: string, listener: Function, object: object) {
        let eds = this.events.get(event);

        if (!eds) {
            log(`名为【${event}】的事件不存在`);
            return;
        }

        let length = eds.length;
        for (let i = 0; i < length; i++) {
            let bin: EventData = eds[i];
            if (bin.listener == listener && bin.object == object) {
                eds.splice(i, 1);
                break;
            }
        }

        if (eds.length == 0) {
            this.events.delete(event);
        }
    }

    /**
     * 移除target上注册的所有事件
     * @param target 注册目标
     */
    targetOff(target: Object): void {
        if (!target) {
            console.error(`event: ${target} target不能为空`);
            return;
        }

        // 删除events中所有符合target的对象，如果item中全部off后要从events中删除
        this.events.forEach((value: EventData[], key: string) => {
            value.forEach((data: EventData) => {
                if (data.object == target) {
                    value.splice(value.indexOf(data), 1);
                }
            })
            if (value.length == 0) {
                this.events.delete(key);
            }
        })
    }

    /**
     * 触发全局事件
     * @param event      事件名
     * @param args       事件参数
     */
    dispatchEvent(event: string, ...args: any) {
        let list = this.events.get(event);

        if (list != null) {
            let eds: Array<EventData> = list.concat();
            let length = eds.length;
            for (let i = 0; i < length; i++) {
                let eventBin = eds[i];
                eventBin.listener.call(eventBin.object, event, ...args);
            }
        }
    }
}

export const message = new MessageManager();