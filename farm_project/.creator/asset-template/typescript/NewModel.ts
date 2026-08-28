import { _decorator } from 'cc';
const { ccclass, property } = _decorator;
import {oops, NetMgr} from "../Oops";

let c2s = new Map<string, (data: any) => void>([
    
])

let s2c = new Map<string, (data: any) => void>([
    
])

class <%Name%> {

    private static _inst: <%Name%>;
    public static get inst(): <%Name%> {
        if (this._inst == null) {
            this._inst = new <%Name%>();
        }
        return this._inst;
    }
    constructor(){
    }

    public static registProto(network: NetMgr) {
        network.addProtoFun(c2s, s2c);
    }
    
    onClear() {
        
    }
}

export { <%Name%> }
