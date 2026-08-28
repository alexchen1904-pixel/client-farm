/**
 * @zh 游戏全局的事件派发器
 * 
 *  */
export class Event {
    private static _handlersMap: any = {};
    public static on(event: string, cb: Function, thisArg?: any, args?: [], once?: boolean) {
        if (!event || !cb) {
            return;
        }

        let handlers = this._handlersMap[event];
        if (!handlers) {
            handlers = this._handlersMap[event] = [];
        }

        handlers.push({
            event: event,
            cb: cb,
            thisArg: thisArg,
            once: once,
            args: args
        });
    }

    public static once(event: string, cb: Function, thisArg: any, args: []) {
        this.on(event, cb, thisArg, args, true);
    }

    public static off(event: string, cb: Function, thisArg?: any, once?: boolean) {
        let handlers = this._handlersMap[event];
        if (!handlers) {
            return;
        }
        for (let i = 0; i < handlers.length; ++i) {
            let h = handlers[i];
            if (h.cb == cb && h.thisArg == thisArg && h.once == once) {
                handlers.splice(i, 1);
                return;
            }
        }
    }

    public static clearAll(event?: string) {
        if (event) {
            delete this._handlersMap[event];
        }
        else {
            this._handlersMap = {};
        }
    }

    public static emit(event: string, arg0?: any, arg1?: any, arg2?: any, arg3?: any, arg4?: any) {

        let handlers = this._handlersMap[event];
        if (!handlers || !handlers.length) {
            return;
        }
        let args = [arg0, arg1, arg2, arg3, arg4];
        for (let i = 0; i < handlers.length; ++i) {
            let h = handlers[i];
            if (h.event == event) {
                h.cb.apply(h.thisArg, args);
            }
        }
    }
}


