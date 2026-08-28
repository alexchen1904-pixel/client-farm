//宏定义和枚举
export enum EarnMoneySelectDateViewType {
    YM = 0, //显示年月
    YMD //显示年月日
}

/** 可选年份下限；上限始终为「今年」，无需再维护硬编码表 */
export const YearListStart = 2024
export const MonthListConfig = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
export const DayListConfig = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31]


//获取今天的日期 
export function getCurrentDateFormatted(bIsGetDay: boolean = true): string {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    // 月份是从 0 开始计数的，所以要加 1
    const month = currentDate.getMonth() + 1;
    const day = currentDate.getDate();

    // 手动补 0，替代 padStart
    const formatMonth = month < 10 ? '0' + month : month;
    const formatDay = day < 10 ? '0' + day : day;

    return bIsGetDay ? `${year}-${formatMonth}-${formatDay}` : `${year}-${formatMonth}`;
}

/** 是否晚于今天；YM 模式传 day=null，仅比到年月 */
export function isDateAfterToday(year: number, month: number, day: number | null = null): boolean {
    const now = new Date();
    const y = now.getFullYear();
    const m = now.getMonth() + 1;
    const d = now.getDate();
    if (year !== y) return year > y;
    if (month !== m) return month > m;
    if (day == null) return false;
    return day > d;
}

/**
 * 可选年份：YearListStart … 今年。
 * 年数过少时重复一遍，保证 LoopScroll（showItemNum=3）仍能循环。
 */
export function getSelectableYearConfig(_type?: EarnMoneySelectDateViewType): number[] {
    const todayY = new Date().getFullYear();
    const start = Math.min(YearListStart, todayY);
    const years: number[] = [];
    for (let y = start; y <= todayY; y++) {
        years.push(y);
    }
    // LoopScroll：length <= showItemNum(3) 时关闭循环
    if (years.length <= 3) {
        return years.concat(years);
    }
    return years;
}

//判断给定年份是否为闰年
function isLeapYear(year: number): boolean {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

//根据当前年份和当前月份，获取该月有多少天
export function getDaysInMonth(year: number, month: number): number {
    if (month < 1 || month > 12) {
        throw new Error('月份必须是 1 到 12 之间的整数。');
    }
    const monthDays: { [key: number]: number } = {
        1: 31,
        3: 31,
        4: 30,
        5: 31,
        6: 30,
        7: 31,
        8: 31,
        9: 30,
        10: 31,
        11: 30,
        12: 31
    };

    if (month === 2) {
        return isLeapYear(year) ? 29 : 28;
    }

    return monthDays[month];
}




