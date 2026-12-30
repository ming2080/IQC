import type { MaterialManagementItem, MaterialManagementSummary, MaterialMaintainerFilter } from '../types';

/** 物料初始清单（基础管理 -> 物料管理） */
export const INITIAL_MATERIAL_MANAGEMENT_LIST: MaterialManagementItem[] = [
  { id: 1, group: '结构连接器物料组', code: '900000000002', name: '螺钉', spec: 'M8x2', drawingNo: '0.000.001', unit: '件', strictDays: 180, isStrict: '否', stdHours: 3, autoDispatch: '是', category: '常规检验物料', lastPatternTime: '2026-07-01 00:00:00', patternInterval: 90, nextPatternTime: '2026-10-01 00:00:00', updateTime: '2026-10-20 16:45:00', maintainer: '陈静' },
  { id: 2, group: '电容物料组', code: '900000000003', name: '车规级多层陶瓷电容器 22uF', spec: 'CL21-22uF-16V', drawingNo: '0.000.002', unit: '件', strictDays: 180, isStrict: '否', stdHours: 3, autoDispatch: '是', category: '常规检验物料', lastPatternTime: '2026-07-01 00:00:00', patternInterval: 90, nextPatternTime: '2026-10-01 00:00:00', updateTime: '2026-10-20 14:10:00', maintainer: '周浩' },
  { id: 3, group: '电阻物料组', code: '900000000004', name: '高精度厚膜片式电阻 10K', spec: '0805-1%-10K', drawingNo: '0.000.003', unit: '件', strictDays: 180, isStrict: '否', stdHours: 3, autoDispatch: '是', category: '常规检验物料', lastPatternTime: '2026-07-01 00:00:00', patternInterval: 90, nextPatternTime: '2026-10-01 00:00:00', updateTime: '2026-10-19 18:20:00', maintainer: '李明' },
  { id: 4, group: '二极管/三极管物料组', code: '900000000005', name: '功率MOSFET 60V 30A', spec: 'TO-252-3L 60V/30A', drawingNo: '0.000.004', unit: '件', strictDays: 90, isStrict: '是', stdHours: 2, autoDispatch: '是', category: '加严检验物料', lastPatternTime: '2026-07-15 00:00:00', patternInterval: 60, nextPatternTime: '2026-09-15 00:00:00', updateTime: '2026-10-19 11:15:00', maintainer: '张伟' },
  { id: 5, group: '芯片IC物料组', code: '900000000006', name: '车载电源管理IC 5V/2A', spec: 'SOP-8-EP 5V/2A', drawingNo: '0.000.005', unit: '件', strictDays: 180, isStrict: '否', stdHours: 4, autoDispatch: '是', category: '常规检验物料', lastPatternTime: '2026-07-01 00:00:00', patternInterval: 90, nextPatternTime: '2026-10-01 00:00:00', updateTime: '2026-10-18 16:05:00', maintainer: '刘洋' },
  { id: 6, group: '电容物料组', code: '900000000007', name: '贴片铝电解电容 100uF 35V', spec: 'CD288-35V-100uF', drawingNo: '0.000.006', unit: '件', strictDays: 180, isStrict: '否', stdHours: 3, autoDispatch: '是', category: '常规检验物料', lastPatternTime: '2026-07-01 00:00:00', patternInterval: 90, nextPatternTime: '2026-10-01 00:00:00', updateTime: '2026-10-18 09:40:00', maintainer: '郭敏' },
  { id: 7, group: '传感器组件物料组', code: '900000000008', name: '高灵敏度霍尔传感器', spec: 'HAL-S220-SOT23', drawingNo: '0.000.007', unit: '件', strictDays: 360, isStrict: '否', stdHours: 1.5, autoDispatch: '否', category: '免检物料', lastPatternTime: '2026-06-01 00:00:00', patternInterval: 180, nextPatternTime: '2026-12-01 00:00:00', updateTime: '2026-10-17 15:30:00', maintainer: '王强' },
  { id: 8, group: '光电耦合器件物料组', code: '900000000009', name: '高速光耦 10Mbit/s', spec: 'SOIC-8 10Mbps', drawingNo: '0.000.008', unit: '件', strictDays: 180, isStrict: '否', stdHours: 2.5, autoDispatch: '是', category: '常规检验物料', lastPatternTime: '2026-07-01 00:00:00', patternInterval: 90, nextPatternTime: '2026-10-01 00:00:00', updateTime: '2026-10-17 09:10:00', maintainer: '徐婷' },
  { id: 9, group: '芯片IC物料组', code: '900000000010', name: '车规级高压驱动芯片', spec: 'SOP-16 600V', drawingNo: '0.000.009', unit: '件', strictDays: 90, isStrict: '是', stdHours: 3.5, autoDispatch: '是', category: '加严检验物料', lastPatternTime: '2026-07-10 00:00:00', patternInterval: 60, nextPatternTime: '2026-09-10 00:00:00', updateTime: '2026-10-16 14:20:00', maintainer: '赵磊' },
  { id: 10, group: '芯片IC物料组', code: '900000000011', name: '低压差线性稳压器 LDO 3.3V', spec: 'SOT-223 3.3V', drawingNo: '0.000.010', unit: '件', strictDays: 180, isStrict: '否', stdHours: 3, autoDispatch: '是', category: '常规检验物料', lastPatternTime: '2026-07-01 00:00:00', patternInterval: 90, nextPatternTime: '2026-10-01 00:00:00', updateTime: '2026-10-16 10:45:00', maintainer: '孙涛' },
].sort((a, b) => b.updateTime.localeCompare(a.updateTime));

/** 当前清单中的维护人（去重并保持首次出现顺序），供维护人筛选控件使用 */
export function getMaterialMaintainers(items: MaterialManagementItem[]): string[] {
  return [...new Set(items.map((item) => item.maintainer))];
}

/** 汇总各维护人条数，'全部' 为总数，供维护人筛选控件使用 */
export function getMaterialMaintainerCounts(items: MaterialManagementItem[]): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) counts[item.maintainer] = (counts[item.maintainer] ?? 0) + 1;
  return counts;
}

/** 按维护人筛选，'全部' 返回原列表，与物料组/编码/类型/自动派单查询组合生效 */
export function filterMaterialsByMaintainer(items: MaterialManagementItem[], filter: MaterialMaintainerFilter): MaterialManagementItem[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.maintainer === filter);
}

/** 当前清单中的物料类别（去重），供物料类型下拉推导选项 */
export function getMaterialCategories(items: MaterialManagementItem[]): string[] {
  return [...new Set(items.map((item) => item.category))];
}

/** 按物料组/编码关键字、物料类型与自动派单精确筛选，空条件不限制 */
export function searchMaterialManagement(items: MaterialManagementItem[], group: string, code: string, category: string, autoDispatch: string): MaterialManagementItem[] {
  return items.filter((item) => {
    if (group.trim() && !item.group.toLowerCase().includes(group.trim().toLowerCase())) return false;
    if (code.trim() && !item.code.toLowerCase().includes(code.trim().toLowerCase())) return false;
    if (category && item.category !== category) return false;
    if (autoDispatch && item.autoDispatch !== autoDispatch) return false;
    return true;
  });
}

/** 汇总物料：总数、物料组/类别/维护人数（去重）、加严与自动派单数、标准工时合计与最近更新时间 */
export function getMaterialManagementSummary(items: MaterialManagementItem[]): MaterialManagementSummary {
  return {
    total: items.length,
    groupCount: new Set(items.map((item) => item.group)).size,
    categoryCount: new Set(items.map((item) => item.category)).size,
    maintainerCount: new Set(items.map((item) => item.maintainer)).size,
    strictCount: items.filter((item) => item.isStrict === '是').length,
    autoDispatchCount: items.filter((item) => item.autoDispatch === '是').length,
    stdHoursTotal: Math.round(items.reduce((sum, item) => sum + item.stdHours, 0) * 10) / 10,
    latestUpdateTime: items.length > 0 ? items.map((item) => item.updateTime).sort().at(-1) ?? '—' : '—',
  };
}
