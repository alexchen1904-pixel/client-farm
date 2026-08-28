class FarmTaskOnceTask {
  /** 任务ID */
  task_id: number;
  /** 标题（兜底文案） */
  title: string;
  /** 事件类型（与后端上报/统计口径一致） */
  event_type: string;
  /** 道具奖励类型 1=seed,2=land_ticket,3=fertilizer,9=other */
  reward_prop_kind: number;
  /** 道具奖励ID */
  reward_prop_id: number;
  /** 道具奖励数量 */
  reward_prop_qty: number;
  /** 是否启用：1启用 0禁用 */
  enabled: number;
  /** 排序值（从小到大） */
  sort_order: number;
  /** 完成状态  0=未完成 1=可领取 2=已领取 */
  status: number;
  /** 完成数量 */
  count: string;
  /** 目标值（完成所需数量） */
  target_value: Number;
}

export class FarmTaskOnceConfig {
  public config: Array<FarmTaskOnceTask> = [];

  constructor(config: any) {
    config.forEach((item) => {
      const value = new FarmTaskOnceTask();
      value.task_id = item.task_id;
      value.title = item.title;
      value.event_type = item.event_type;
      value.target_value = item.target_value;
      value.reward_prop_id = item.reward_prop_id;
      value.reward_prop_qty = item.reward_prop_qty;
      value.enabled = item.enabled;
      value.sort_order = item.sort_order;
      this.config.push(value);
    });
  }
}
