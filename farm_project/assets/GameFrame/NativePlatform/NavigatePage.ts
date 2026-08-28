/** G_JavaObject4H5.navigateToPage 支持的页面参数 */
export const NativeNavigatePage = {
    bind_phone: "bind_phone",
    bind_bank: "bind_bank",
    set_avatar: "set_avatar",
    follow_anchor: "follow_anchor",
    join_club: "join_club",
    jump_to_hall: "jump_to_hall",
    jump_to_recharge: "jump_to_recharge",
} as const

export type NativeNavigatePageType = typeof NativeNavigatePage[keyof typeof NativeNavigatePage]

/** 农场任务 event_type -> navigateToPage 参数 */
export const FarmTaskNavigatePage: Record<string, NativeNavigatePageType> = {
    bind_phone: NativeNavigatePage.bind_phone,
    bind_bank: NativeNavigatePage.bind_bank,
    set_avatar: NativeNavigatePage.set_avatar,
    follow_anchor: NativeNavigatePage.follow_anchor,
    join_club: NativeNavigatePage.join_club,
    recharge_self_amount: NativeNavigatePage.jump_to_recharge,
}
