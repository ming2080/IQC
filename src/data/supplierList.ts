import type { SupplierItem, SupplierSummary, SupplierUpdaterFilter } from '../types';

/** 供应商初始清单（定点信息 -> 供应商清单） */
export const INITIAL_SUPPLIER_LIST: SupplierItem[] = [
  { id: 1, code: '101001', abbr: '村田中国', fullName: '村田电子（中国）有限公司', updateTime: '2026-10-20 16:30:00', updater: '陈静' },
  { id: 2, code: '101002', abbr: '长电科技', fullName: '江苏长电科技股份有限公司', updateTime: '2026-10-20 14:15:00', updater: '周浩' },
  { id: 3, code: '101003', abbr: '华天科技', fullName: '天水华天科技股份有限公司', updateTime: '2026-10-19 18:20:00', updater: '李明' },
  { id: 4, code: '101004', abbr: '京东方', fullName: '京东方科技集团股份有限公司', updateTime: '2026-10-19 11:45:00', updater: '张伟' },
  { id: 5, code: '101005', abbr: '胜宏科技', fullName: '胜宏科技（惠州）股份有限公司', updateTime: '2026-10-18 16:10:00', updater: '刘洋' },
  { id: 6, code: '101006', abbr: '顺络电子', fullName: '深圳顺络电子股份有限公司', updateTime: '2026-10-18 10:05:00', updater: '郭敏' },
  { id: 7, code: '101007', abbr: '歌尔股份', fullName: '歌尔股份有限公司', updateTime: '2026-10-17 15:50:00', updater: '王强' },
  { id: 8, code: '101008', abbr: '立讯精密', fullName: '立讯精密工业股份有限公司', updateTime: '2026-10-17 09:30:00', updater: '徐婷' },
  { id: 9, code: '101009', abbr: '风华高科', fullName: '广东风华高新科技股份有限公司', updateTime: '2026-10-16 14:40:00', updater: '赵磊' },
  { id: 10, code: '101010', abbr: '三环集团', fullName: '潮州三环（集团）股份有限公司', updateTime: '2026-10-16 11:15:00', updater: '林芳' },
  { id: 11, code: '101011', abbr: '士兰微', fullName: '杭州士兰微电子股份有限公司', updateTime: '2026-10-15 17:00:00', updater: '孙涛' },
  { id: 12, code: '101012', abbr: '扬杰科技', fullName: '扬州扬杰电子科技股份有限公司', updateTime: '2026-10-15 10:25:00', updater: '黄健' },
  { id: 13, code: '101013', abbr: '韦尔股份', fullName: '上海韦尔半导体股份有限公司', updateTime: '2026-10-14 16:00:00', updater: '吴杰' },
  { id: 14, code: '101014', abbr: '圣邦股份', fullName: '圣邦微电子（北京）股份有限公司', updateTime: '2026-10-14 09:10:00', updater: '杨洋' },
  { id: 15, code: '101015', abbr: '兆易创新', fullName: '兆易创新科技集团股份有限公司', updateTime: '2026-10-13 15:35:00', updater: '郑晨' },
].sort((a, b) => b.updateTime.localeCompare(a.updateTime));

/** 当前清单中的更新人（去重并保持首次出现顺序），供更新人筛选控件使用 */
export function getSupplierUpdaters(items: SupplierItem[]): string[] {
  return [...new Set(items.map((item) => item.updater))];
}

/** 汇总各更新人条数，'全部' 为总数，供更新人筛选控件使用 */
export function getSupplierUpdaterCounts(items: SupplierItem[]): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) counts[item.updater] = (counts[item.updater] ?? 0) + 1;
  return counts;
}

/** 按更新人筛选，'全部' 返回原列表，与供方代号/简称查询组合生效 */
export function filterSuppliersByUpdater(items: SupplierItem[], filter: SupplierUpdaterFilter): SupplierItem[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.updater === filter);
}

/** 按供方代号/简称关键字筛选，空条件不限制 */
export function searchSuppliers(items: SupplierItem[], code: string, abbr: string): SupplierItem[] {
  return items.filter((item) => {
    if (code.trim() && !item.code.includes(code.trim())) return false;
    if (abbr.trim() && !item.abbr.includes(abbr.trim())) return false;
    return true;
  });
}

/** 汇总供应商：总数、供方代号/简称数（去重）、更新人数（去重）与最近更新时间 */
export function getSupplierSummary(items: SupplierItem[]): SupplierSummary {
  return {
    total: items.length,
    codeCount: new Set(items.map((item) => item.code)).size,
    abbrCount: new Set(items.map((item) => item.abbr)).size,
    updaterCount: new Set(items.map((item) => item.updater)).size,
    latestUpdateTime: items.length > 0 ? items.map((item) => item.updateTime).sort().at(-1) ?? '—' : '—',
  };
}
