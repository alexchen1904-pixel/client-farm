import { _decorator, Component, EventTouch, instantiate, Node, tween, Tween, UIOpacity, UITransform, v3 } from "cc";

//循环滚动组件，实现循环滚动效果
const { ccclass, property } = _decorator;

const biggistRotation = 90
//摩擦力
const friction = 0.98
//自动滚动时间
const autoMoveTime = 0.1

@ccclass
export default class LoopScroll extends Component {
    @property({ tooltip: "滚动节点", type: Node })
    item: Node = null
    @property({ tooltip: "滚动节点父节点", type: Node })
    content: Node = null
    @property({ tooltip: "显示节点数,目前只支持设置成奇数" })
    showItemNum = 0
    @property({ tooltip: "惯性大小,取值0~1" })
    inertiaScale = 1

    //触摸事件ID
    _touchId = null
    //滚动节点初始化时开始位置
    _startPosY = 0
    //上次触摸位置
    _lastPos = null
    //滚动节点列表
    _scrollItem: Array<Node> = []
    //中间item位置
    _centerItemIndex = 0
    //更新节点回调
    _onUpdateItem!: (data, curSelectData: number, item: Node) => void
    //更新天数节点回调
    _onUpdateDayItem!: () => void
    //滚动视图数据
    _dataList = []
    //中心位置数据索引
    _dataIndex = 0
    //滚动速度
    _scrollSpeed = 0
    //开始触摸时间
    _startTouchTime = 0
    //开始滚动
    _startMove = false
    //自动滚动
    _startAutoMove = false
    //是否循环滚动
    _isLoopScroll = true
    //不是循环滚动的话，滑动回弹上限
    _scrollBiggestLength = 0
    //选择的年份和月份是否符合天数的选择
    //需要滚动的总次数
    _needDayItemTotalScrllCount = 0
    //当前滚动的次数
    _curDayItemTotalScrllCount = 0
    //控制自动滚动天数
    _isScorllcurDayItem = false

    private _itemHeight = 0
    private _scrollItemOpacity = new Map<Node, UIOpacity>()

    onLoad() {
        this.item.active = false
        if (this.inertiaScale < 0) {
            this.inertiaScale = 0
        } else if (this.inertiaScale > 1) {
            this.inertiaScale = 1
        }
    }

    start() {
        this.node.on(Node.EventType.TOUCH_START, this.onEventStart, this);
        this.node.on(Node.EventType.TOUCH_END, this.onEventEnd, this);
        this.node.on(Node.EventType.TOUCH_MOVE, this.onEventMove, this);
        this.node.on(Node.EventType.TOUCH_CANCEL, this.onEventCancel, this)
        const itemTransform = this.item.getComponent(UITransform)
        const contentTransform = this.content.getComponent(UITransform)
        this._itemHeight = itemTransform.height
        this._startPosY = contentTransform.height / 2 + (this._itemHeight / 2)
        this._centerItemIndex = Math.floor((this.showItemNum + 2) / 2)
        this._scrollBiggestLength = Math.floor(this.showItemNum / 2) * this._itemHeight
        this.init()
        this.refreshAllItemVisuals()
    }

    onDestroy() {
        this.node.off(Node.EventType.TOUCH_START, this.onEventStart, this)
        this.node.off(Node.EventType.TOUCH_END, this.onEventEnd, this)
        this.node.off(Node.EventType.TOUCH_MOVE, this.onEventMove, this)
        this.node.off(Node.EventType.TOUCH_CANCEL, this.onEventCancel, this)
        this.unscheduleAllCallbacks()
        for (let i = 0; i < this._scrollItem.length; i++) {
            Tween.stopAllByTarget(this._scrollItem[i])
        }
    }

    private needsVisualUpdate(): boolean {
        return this._scrollSpeed !== 0 || this._startAutoMove || this._touchId != null || this._startMove
    }

    private refreshAllItemVisuals() {
        for (let i = 0; i < this._scrollItem.length; i++) {
            this.updateItemVal(this._scrollItem[i])
        }
    }

    update(dt: number) {
        if (this.needsVisualUpdate()) {
            for (let i = 0; i < this._scrollItem.length; i++) {
                this.updateItemVal(this._scrollItem[i])
            }
        }
        if (this._scrollSpeed > 0) {
            this._scrollSpeed -= friction * dt
            if (this._scrollSpeed <= 0) {
                this._scrollSpeed = 0
            }
        } else if (this._scrollSpeed < 0) {
            this._scrollSpeed += friction * dt
            if (this._scrollSpeed >= 0) {
                this._scrollSpeed = 0
            }
        } else {
            if (this._startMove) {
                this.scrollEnd()
                this._startMove = false
            }
        }
        if (this._scrollSpeed !== 0) {
            this.scrollMove(this._scrollSpeed * dt * 1000)
        }
    }

    onEventStart(event: EventTouch) {
        if (event.getID() != this._touchId && this._touchId != null) {
            return
        }
        if (this._startAutoMove) {
            return
        }
        this._touchId = event.getID()
        this._lastPos = event.getLocation()
        this._startTouchTime = new Date().getTime()
        this._scrollSpeed = 0
    }

    onEventEnd(event: EventTouch) {
        if (event.getID() != this._touchId) {
            return
        }
        if (this._startAutoMove) {
            return
        }
        this._touchId = null
        let nowPos = event.getLocation()
        let startPos = event.getStartLocation()
        this._scrollSpeed = (nowPos.y - startPos.y) / (new Date().getTime() - this._startTouchTime)
        if (this._scrollSpeed > 1.4) {
            this._scrollSpeed = 1.4
        } else if (this._scrollSpeed < -1.4) {
            this._scrollSpeed = -1.4
        }
        this._scrollSpeed *= this.inertiaScale
        this._startMove = true
    }

    onEventMove(event: EventTouch) {
        if (event.getID() != this._touchId) {
            return
        }
        if (this._startAutoMove) {
            return
        }
        this.scrollMove(event.getLocation().y - this._lastPos.y)
        this._lastPos = event.getLocation()
    }

    onEventCancel(event: EventTouch) {
        if (event.getID() != this._touchId) {
            return
        }
        if (this._startAutoMove) {
            return
        }
        this._touchId = null
        let nowPos = event.getLocation()
        let startPos = event.getStartLocation()
        this._scrollSpeed = (nowPos.y - startPos.y) / (new Date().getTime() - this._startTouchTime)
        if (this._scrollSpeed > 1.4) {
            this._scrollSpeed = 1.4
        } else if (this._scrollSpeed < -1.4) {
            this._scrollSpeed = -1.4
        }
        this._scrollSpeed *= this.inertiaScale
        this._startMove = true
    }

    init() {
        for (let i = 0; i < this.showItemNum + 2; i++) {
            let item = instantiate(this.item)
            item.active = true
            item.parent = this.content
            item.position = v3(0, this._startPosY - i * this._itemHeight, 0)
            this._scrollItem[this._scrollItem.length] = item
            this._scrollItemOpacity.set(item, item.getComponent(UIOpacity) || item.addComponent(UIOpacity))
            //初始化节点数据
            this.updateItem(i, item)
        }
    }

    /**
     * 初始化数据
     * @param dataList 数据列表
     * @param onUpdateItem 更新节点回调 (节点数据，节点)
     * @param startIndex 滚动节点开始的位置
     */
    initData(dataList: number[], onUpdateDayItem: () => void, onUpdateItem: (data, curSelectData: number, item: Node) => void, startIndex: number = 0) {
        if (!onUpdateItem) {
            console.error("LoopScroll.initData:", "滚动更新节点回调为空")
        }
        if (!dataList || dataList.length === 0) {
            console.error("LoopScroll.initData:", "dataList为空")
        }
        if (startIndex < 0 || startIndex >= dataList.length) {
            console.error("LoopScroll.initData:", "startIndex取值不正确，应该在数据列表长度范围内")
        }
        this._dataList = dataList
        this._onUpdateItem = onUpdateItem
        this._onUpdateDayItem = onUpdateDayItem
        this._dataIndex = startIndex

        if (this._dataList.length <= this.showItemNum) {
            this._isLoopScroll = false
        }
    }

    /**
     * 滚动视图
     * @param dir 向上滚动dir>0,向下滚动dir<0
     */
    scrollMove(dir: number) {
        let tempDir = dir
        while (tempDir > 5) {
            this.moveItem(dir, 5)
            tempDir -= 5
        }
        this.moveItem(dir, tempDir)
    }

    moveItem(dir: number, length: number) {
        if (this._isLoopScroll) {
            for (let i = 0; i < this._scrollItem.length; i++) {
                const element = this._scrollItem[i];
                element.setPosition(v3(element.position.x, element.position.y + length, element.position.z))
            }
            if (dir > 0) {
                if (this._scrollItem[this._centerItemIndex + 1].position.y >= 0) {
                    //调整节点位置
                    this.changeItem(dir, this._scrollItem[this._centerItemIndex + 1].position.y)
                }
            } else {
                if (this._scrollItem[this._centerItemIndex - 1].position.y <= 0) {
                    //调整节点位置
                    this.changeItem(dir, this._scrollItem[this._centerItemIndex - 1].position.y)
                }
            }
        } else {
            if ((this._dataIndex === 0 && dir <= 0) ||
                (this._dataIndex === this._dataList.length - 1 && dir >= 0)) {
                this._scrollSpeed = 0
                if (this._scrollItem[this._centerItemIndex].position.y > -this._scrollBiggestLength &&
                    this._scrollItem[this._centerItemIndex].position.y < this._scrollBiggestLength) {
                    for (let i = 0; i < this._scrollItem.length; i++) {
                        const element = this._scrollItem[i];
                        element.setPosition(v3(element.position.x, element.position.y + length, element.position.z))
                    }
                }
                return
            }
            for (let i = 0; i < this._scrollItem.length; i++) {
                const element = this._scrollItem[i];
                element.setPosition(v3(element.position.x, element.position.y + length, element.position.z))
            }
            if (dir > 0) {
                if (this._scrollItem[this._centerItemIndex + 1].position.y >= 0) {
                    //调整节点位置
                    this.changeItem(dir, this._scrollItem[this._centerItemIndex + 1].position.y)
                }
            } else {
                if (this._scrollItem[this._centerItemIndex - 1].position.y <= 0) {
                    //调整节点位置
                    this.changeItem(dir, this._scrollItem[this._centerItemIndex - 1].position.y)
                }
            }
        }
    }

    /**
     * 调整节点位置（向上滚动的时候，将头部节点移动到尾部，向下滚动的时候，将尾部节点移动到头部）
     * @param dir 向上滚动dir>0,向下滚动dir<0
     * @param middleItemPos 中心节点的位置
     */
    changeItem(dir: number, middleItemPos: number) {
        if (dir > 0) {
            let item = this._scrollItem.shift()
            this._scrollItem[this._scrollItem.length] = item
            item.setPosition(v3(item.position.x, this._startPosY - (this._scrollItem.length - 1) * this._itemHeight + middleItemPos, item.position.z))

            this._dataIndex++
            if (this._dataIndex >= this._dataList.length) {
                this._dataIndex = 0
            }
            this.updateItem(this._scrollItem.length - 1, item)
        } else {
            let item = this._scrollItem.pop()
            this._scrollItem.splice(0, 0, item)
            item.setPosition(v3(item.position.x, this._startPosY + middleItemPos, item.position.z))
            this._dataIndex--
            if (this._dataIndex < 0) {
                this._dataIndex = this._dataList.length - 1
            }
            this.updateItem(0, item)
        }
    }

    setIsScorllcurDayItem(isScorll: boolean) {
        this._isScorllcurDayItem = isScorll
    }

    getIsScorllcurDayItem(): boolean {
        return this._isScorllcurDayItem
    }

    /**
     * 更新节点数据
     * @param i 索引
     * @param item 节点
     */
    updateItem(i: number, item: Node) {
        let index = i - this._centerItemIndex + this._dataIndex
        if (this._isLoopScroll) {
            if (index < 0) {
                index += this._dataList.length
            } else if (index >= this._dataList.length) {
                index -= this._dataList.length
            }
        }
        if (this._onUpdateItem) {
            this._onUpdateItem(this._dataList[index], this._dataList[this._dataIndex], item)
        }
    }

    updateItemVal(item: Node) {
        let y = item.position.y
        if (y > this._startPosY) {
            y = this._startPosY
        } else if (y < -this._startPosY) {
            y = -this._startPosY
        }
        // item.eulerAngles = v3((y / this._startPosY) * biggistRotation, 0, 0)
        const uiOpacity = this._scrollItemOpacity.get(item)
        if (uiOpacity != null) {
            uiOpacity.opacity = 255 - Math.abs(y)
        }
        item.scale = v3(1 - Math.abs(y / this._startPosY) * 0.5, 1 - Math.abs(y / this._startPosY) * 0.5, 1 - Math.abs(y / this._startPosY) * 0.5)
    }

    /**滚动停止 */
    scrollEnd() {
        this._startAutoMove = true
        let moveLength = this._itemHeight - Math.abs(this._scrollItem[this._centerItemIndex].position.y)
        if (this._isLoopScroll) {
            if (this._scrollItem[this._centerItemIndex].position.y > this._itemHeight / 2) {  //向上自动滚动一格
                for (let i = 0; i < this._scrollItem.length; i++) {
                    const element = this._scrollItem[i];
                    if (i === this._scrollItem.length - 1) {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y + moveLength, element.position.z) })
                            .call(() => {
                                this.changeItem(1, 0)
                                this._startAutoMove = false
                                if (!this._isScorllcurDayItem) {
                                    if (this._onUpdateDayItem) {
                                        this._onUpdateDayItem()
                                    }
                                }
                            })
                            .start()
                    } else {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y + moveLength, element.position.z) }).start()
                    }
                }
            } else if (this._scrollItem[this._centerItemIndex].position.y < -this._itemHeight / 2) {  //向下自动滚动一格
                for (let i = 0; i < this._scrollItem.length; i++) {
                    const element = this._scrollItem[i];
                    if (i === this._scrollItem.length - 1) {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y - moveLength, element.position.z) })
                            .call(() => {
                                this.changeItem(-1, 0)
                                this._startAutoMove = false
                                if (!this._isScorllcurDayItem) {
                                    if (this._onUpdateDayItem) {
                                        this._onUpdateDayItem()
                                    }
                                }
                            })
                            .start()
                    } else {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y - moveLength, element.position.z) }).start()
                    }
                }
            } else {   //滚动回中间
                for (let i = 0; i < this._scrollItem.length; i++) {
                    const element = this._scrollItem[i];
                    if (i === this._scrollItem.length - 1) {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y - this._scrollItem[this._centerItemIndex].position.y, element.position.z) })
                            .call(() => {
                                this._startAutoMove = false
                                if (!this._isScorllcurDayItem) {
                                    if (this._onUpdateDayItem) {
                                        this._onUpdateDayItem()
                                    }
                                }
                            })
                            .start()
                    } else {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y - this._scrollItem[this._centerItemIndex].position.y, element.position.z) }).start()
                    }
                }
            }
        } else {
            if (this._scrollItem[this._centerItemIndex].position.y > this._itemHeight / 2 && this._dataIndex < this._dataList.length - 1) {  //向上自动滚动一格
                for (let i = 0; i < this._scrollItem.length; i++) {
                    const element = this._scrollItem[i];
                    if (i === this._scrollItem.length - 1) {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y + moveLength, element.position.z) })
                            .call(() => {
                                this.changeItem(1, 0)
                                this._startAutoMove = false
                            })
                            .start()
                    } else {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y + moveLength, element.position.z) }).start()
                    }
                }
            } else if (this._scrollItem[this._centerItemIndex].position.y < -this._itemHeight / 2 && this._dataIndex > 0) {  //向下自动滚动一格
                for (let i = 0; i < this._scrollItem.length; i++) {
                    const element = this._scrollItem[i];
                    if (i === this._scrollItem.length - 1) {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y - moveLength, element.position.z) })
                            .call(() => {
                                this.changeItem(-1, 0)
                                this._startAutoMove = false
                            })
                            .start()
                    } else {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y - moveLength, element.position.z) }).start()
                    }
                }
            } else {   //滚动回中间
                for (let i = 0; i < this._scrollItem.length; i++) {
                    const element = this._scrollItem[i];
                    if (i === this._scrollItem.length - 1) {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y - this._scrollItem[this._centerItemIndex].position.y, element.position.z) })
                            .call(() => {
                                this._startAutoMove = false
                            })
                            .start()
                    } else {
                        tween(element).to(autoMoveTime, { position: v3(element.position.x, element.position.y - this._scrollItem[this._centerItemIndex].position.y, element.position.z) }).start()
                    }
                }
            }
        }
    }

    /**滚动停止后判断选择的年份和月份是否符合天数的选择*/
    scrollDayItem(days: number) {
        this._needDayItemTotalScrllCount = days
        let funScroll: Function = () => {
            for (let i = 0; i < this._scrollItem.length; i++) {
                const element = this._scrollItem[i];
                if (i === this._scrollItem.length - 1) {
                    tween(element).to(0.05, { position: v3(element.position.x, element.position.y - this._itemHeight, element.position.z) })
                        .call(() => {
                            this.changeItem(-1, 0)
                            this._curDayItemTotalScrllCount += 1
                            if (this._curDayItemTotalScrllCount == this._needDayItemTotalScrllCount) {
                                this._curDayItemTotalScrllCount = 0
                                this._needDayItemTotalScrllCount = 0
                                this.setIsScorllcurDayItem(false)
                                this._startAutoMove = false
                                return
                            }
                            funScroll()
                        })
                        .start()
                } else {
                    tween(element).to(0.05, { position: v3(element.position.x, element.position.y - this._itemHeight, element.position.z) }).start()
                }
            }
        }

        this._startAutoMove = true
        this.scheduleOnce(() => {
            funScroll()
        }, 0.2)
    }
}



