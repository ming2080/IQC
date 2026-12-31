import type { MaterialGroupItem, MaterialGroupSamplingPlanFilter, MaterialGroupSummary } from '../types';

/** 物料组初始清单（基础管理 -> 物料组） */
export const INITIAL_MATERIAL_GROUP_LIST: MaterialGroupItem[] = [
  { id: 1, code: 'G001', name: '电容物料组', samplingPlan: 'I', updateTime: '2026-10-20 16:30:00', maintainer: '陈静' },
  { id: 2, code: 'G002', name: '电阻物料组', samplingPlan: 'I', updateTime: '2026-10-20 14:15:00', maintainer: '周浩' },
  { id: 3, code: 'G003', name: '芯片IC物料组', samplingPlan: 'II', updateTime: '2026-10-19 18:20:00', maintainer: '李明' },
  { id: 4, code: 'G004', name: '电感磁性器件物料组', samplingPlan: 'S-3', updateTime: '2026-10-19 11:45:00', maintainer: '张伟' },
  { id: 5, code: 'G005', name: '二极管/三极管物料组', samplingPlan: 'I', updateTime: '2026-10-18 16:10:00', maintainer: '刘洋' },
  { id: 6, code: 'G006', name: '传感器组件物料组', samplingPlan: 'S-4', updateTime: '2026-10-18 10:05:00', maintainer: '郭敏' },
  { id: 7, code: 'G007', name: '结构连接器物料组', samplingPlan: 'I', updateTime: '2026-10-17 15:50:00', maintainer: '王强' },
  { id: 8, code: 'G008', name: '光电耦合器件物料组', samplingPlan: 'II', updateTime: '2026-10-17 09:30:00', maintainer: '徐婷' },
  { id: 9, code: 'G009', name: '晶振时钟物料组', samplingPlan: 'S-3', updateTime: '2026-10-16 14:40:00', maintainer: '赵磊' },
  { id: 10, code: 'G010', name: '继电器/开关物料组', samplingPlan: 'I', updateTime: '2026-10-16 11:15:00', maintainer: '林芳' },
].sort((a, b) => b.updateTime.localeCompare(a.updateTime));

/** 当前清单中的抽样方案（去重并保持首次出现顺序），供抽样方案筛选控件使用 */
export function getMaterialGroupSamplingPlans(items: MaterialGroupItem[]): string[] {
  return [...new Set(items.map((item) => item.samplingPlan))];
}

/** 汇总各抽样方案条数，'全部' 为总数，供抽样方案筛选控件使用 */
export function getMaterialGroupSamplingPlanCounts(items: MaterialGroupItem[]): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) counts[item.samplingPlan] = (counts[item.samplingPlan] ?? 0) + 1;
  return counts;
}

/** 按抽样方案筛选，'全部' 返回原列表，与物料组代号/名称查询组合生效 */
export function filterMaterialGroupsBySamplingPlan(
  items: MaterialGroupItem[],
  filter: MaterialGroupSamplingPlanFilter,
): MaterialGroupItem[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.samplingPlan === filter);
}

/** 按物料组代号/名称关键字筛选（不区分大小写），空条件不限制 */
export function searchMaterialGroups(items: MaterialGroupItem[], code: string, name: string): MaterialGroupItem[] {
  return items.filter((item) => {
    if (code.trim() && !item.code.toLowerCase().includes(code.trim().toLowerCase())) return false;
    if (name.trim() && !item.name.toLowerCase().includes(name.trim().toLowerCase())) return false;
    return true;
  });
}

/** 汇总物料组：总数、代号数（去重）、抽样方案种数（去重）、维护人数（去重）与最近维护时间 */
export function getMaterialGroupSummary(items: MaterialGroupItem[]): MaterialGroupSummary {
  return {
    total: items.length,
    codeCount: new Set(items.map((item) => item.code)).size,
    samplingPlanCount: new Set(items.map((item) => item.samplingPlan)).size,
    maintainerCount: new Set(items.map((item) => item.maintainer)).size,
    latestUpdateTime: items.length > 0 ? items.map((item) => item.updateTime).sort().at(-1) ?? '—' : '—',
  };
}
