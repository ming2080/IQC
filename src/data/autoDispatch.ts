import type { AutoDispatchEnabledFilter, AutoDispatchItem, AutoDispatchSummary } from '../types';

/** 自动派单设置初始清单（权限管理 -> 自动派单设置） */
export const INITIAL_AUTO_DISPATCH_LIST: AutoDispatchItem[] = Array.from({ length: 25 }, (_, i) => {
  const id = i + 1;
  const materialGroups = [
    '物料组1', '物料组2', '物料组3', '物料组4', '物料组5',
    '物料组6', '物料组7', '物料组8', '物料组9', '物料组10',
    '主控MCU与微处理器', 'SMT车规贴片电容', '功率半导体MOSFET',
    '高密度双面PCB电路板', '高精度贴片电阻', '车规级晶振谐振器',
  ];
  const materialGroup = materialGroups[i % materialGroups.length];
  const operators = ['张伟', '李娜', '王强', '刘洋', '陈静', '张敏', '李伟', '王芳', '刘军', '陈涛'];
  const operator = operators[i % operators.length];
  const dateObj = new Date(Date.now() - i * 3600 * 1000 * 2);
  const updateTime = dateObj.toISOString().replace('T', ' ').substring(0, 16);
  return {
    id,
    materialGroup,
    enabled: i % 4 !== 0,
    operator,
    updateTime,
  };
});

/** 当前清单中的物料组（去重并保持首次出现顺序），供物料组筛选控件使用 */
export function getAutoDispatchMaterialGroups(items: AutoDispatchItem[]): string[] {
  return [...new Set(items.map((item) => item.materialGroup))];
}

/** 汇总各物料组条数，'全部' 为总数，供物料组筛选控件使用 */
export function getAutoDispatchMaterialGroupCounts(items: AutoDispatchItem[]): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) {
    counts[item.materialGroup] = (counts[item.materialGroup] ?? 0) + 1;
  }
  return counts;
}

/** 按物料组筛选自动派单设置，'全部' 返回原列表，与启用状态筛选组合生效 */
export function filterAutoDispatchByMaterialGroup(items: AutoDispatchItem[], materialGroup: string): AutoDispatchItem[] {
  if (!materialGroup || materialGroup === '全部') return items;
  return items.filter((item) => item.materialGroup === materialGroup);
}

/** 按启用状态筛选自动派单设置，'全部' 返回原列表，与物料组筛选组合生效 */
export function filterAutoDispatchByEnabled(items: AutoDispatchItem[], filter: AutoDispatchEnabledFilter): AutoDispatchItem[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.enabled === (filter === '启用'));
}

/** 汇总各启用状态条数，供启用状态筛选控件使用 */
export function getAutoDispatchEnabledCounts(items: AutoDispatchItem[]): Record<AutoDispatchEnabledFilter, number> {
  const enabled = items.filter((item) => item.enabled).length;
  return { '全部': items.length, '启用': enabled, '关闭': items.length - enabled };
}

/** 汇总自动派单设置：总数、启用/关闭数、物料组与操作人数（均去重）、启用占比与最近更新时间 */
export function getAutoDispatchSummary(items: AutoDispatchItem[]): AutoDispatchSummary {
  const enabled = items.filter((item) => item.enabled).length;
  return {
    total: items.length,
    enabled,
    disabled: items.length - enabled,
    materialGroupCount: new Set(items.map((item) => item.materialGroup)).size,
    operatorCount: new Set(items.map((item) => item.operator)).size,
    enabledRate: items.length > 0 ? `${((enabled / items.length) * 100).toFixed(1)}%` : '—',
    latestUpdateTime: items.length > 0 ? items.map((item) => item.updateTime).sort().at(-1) ?? '—' : '—',
  };
}
