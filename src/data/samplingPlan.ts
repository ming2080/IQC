import type { SamplingPlanItem, SamplingPlanSummary, SamplingSchemeFilter } from '../types';

/** 抽样方案初始清单（基础管理 -> 抽样方案） */
export const INITIAL_SAMPLING_PLAN_LIST: SamplingPlanItem[] = [
  { id: 1, samplingScheme: 'I', testPlan: 'S-3', aql: '0', qtyMax: 1200, qtyMin: 1, sampleQty: 5, strictSampleQty: 8, updateTime: '2026-10-20 18:25:12', maintainer: '枫叶' },
  { id: 2, samplingScheme: 'I', testPlan: 'S-2', aql: '0', qtyMax: 1200, qtyMin: 1, sampleQty: 3, strictSampleQty: 5, updateTime: '2026-10-20 17:50:33', maintainer: '枫叶' },
  { id: 3, samplingScheme: 'II', testPlan: '正常检验', aql: '0.65', qtyMax: 500, qtyMin: 151, sampleQty: 50, strictSampleQty: 80, updateTime: '2026-10-20 16:42:18', maintainer: '陈静' },
  { id: 4, samplingScheme: 'I', testPlan: 'S-3', aql: '0', qtyMax: 3200, qtyMin: 1201, sampleQty: 8, strictSampleQty: 13, updateTime: '2026-10-20 15:35:45', maintainer: '枫叶' },
  { id: 5, samplingScheme: 'I', testPlan: 'S-2', aql: '0', qtyMax: 3200, qtyMin: 1201, sampleQty: 5, strictSampleQty: 8, updateTime: '2026-10-20 14:18:22', maintainer: '枫叶' },
  { id: 6, samplingScheme: 'II', testPlan: '正常检验', aql: '1.0', qtyMax: 1200, qtyMin: 501, sampleQty: 80, strictSampleQty: 125, updateTime: '2026-10-20 11:20:09', maintainer: '李明' },
  { id: 7, samplingScheme: 'S-4', testPlan: '型式抽样', aql: '0.65', qtyMax: 3200, qtyMin: 501, sampleQty: 13, strictSampleQty: 20, updateTime: '2026-10-20 10:05:40', maintainer: '赵磊' },
  { id: 8, samplingScheme: 'I', testPlan: 'S-3', aql: '0', qtyMax: 10000, qtyMin: 3201, sampleQty: 13, strictSampleQty: 20, updateTime: '2026-10-19 18:30:15', maintainer: '枫叶' },
  { id: 9, samplingScheme: 'I', testPlan: 'S-2', aql: '0', qtyMax: 10000, qtyMin: 3201, sampleQty: 8, strictSampleQty: 13, updateTime: '2026-10-19 16:45:00', maintainer: '枫叶' },
  { id: 10, samplingScheme: 'III', testPlan: '加严检验', aql: '0.65', qtyMax: 3200, qtyMin: 1201, sampleQty: 200, strictSampleQty: 315, updateTime: '2026-10-19 14:12:30', maintainer: '周浩' },
  { id: 11, samplingScheme: 'I', testPlan: 'S-1', aql: '0', qtyMax: 3200, qtyMin: 1201, sampleQty: 3, strictSampleQty: 5, updateTime: '2026-10-19 11:08:44', maintainer: '赵磊' },
  { id: 12, samplingScheme: 'II', testPlan: '正常检验', aql: '0.65', qtyMax: 3200, qtyMin: 1201, sampleQty: 125, strictSampleQty: 200, updateTime: '2026-10-19 09:25:10', maintainer: '王强' },
  { id: 13, samplingScheme: 'I', testPlan: 'S-3', aql: '0', qtyMax: 35000, qtyMin: 10001, sampleQty: 20, strictSampleQty: 32, updateTime: '2026-10-18 17:40:20', maintainer: '枫叶' },
  { id: 14, samplingScheme: 'I', testPlan: 'S-2', aql: '0', qtyMax: 35000, qtyMin: 10001, sampleQty: 13, strictSampleQty: 20, updateTime: '2026-10-18 15:15:35', maintainer: '枫叶' },
  { id: 15, samplingScheme: 'II', testPlan: '正常检验', aql: '1.5', qtyMax: 10000, qtyMin: 3201, sampleQty: 200, strictSampleQty: 315, updateTime: '2026-10-18 13:50:11', maintainer: '刘洋' },
  { id: 16, samplingScheme: 'S-4', testPlan: '型式抽样', aql: '0.65', qtyMax: 5000, qtyMin: 1001, sampleQty: 20, strictSampleQty: 32, updateTime: '2026-10-18 10:30:00', maintainer: '张伟' },
  { id: 17, samplingScheme: 'I', testPlan: 'S-3', aql: '0', qtyMax: 150000, qtyMin: 35001, sampleQty: 32, strictSampleQty: 50, updateTime: '2026-10-17 16:22:45', maintainer: '枫叶' },
  { id: 18, samplingScheme: 'I', testPlan: 'S-2', aql: '0', qtyMax: 150000, qtyMin: 35001, sampleQty: 20, strictSampleQty: 32, updateTime: '2026-10-17 14:10:19', maintainer: '枫叶' },
  { id: 19, samplingScheme: 'II', testPlan: '正常检验', aql: '2.5', qtyMax: 35000, qtyMin: 10001, sampleQty: 315, strictSampleQty: 500, updateTime: '2026-10-17 11:05:50', maintainer: '郭敏' },
  { id: 20, samplingScheme: 'III', testPlan: '加严检验', aql: '0.65', qtyMax: 10000, qtyMin: 3201, sampleQty: 315, strictSampleQty: 500, updateTime: '2026-10-17 09:18:25', maintainer: '孙涛' },
  { id: 21, samplingScheme: 'I', testPlan: 'S-3', aql: '0', qtyMax: 99999999, qtyMin: 150001, sampleQty: 50, strictSampleQty: 80, updateTime: '2026-10-16 16:45:10', maintainer: '枫叶' },
  { id: 22, samplingScheme: 'I', testPlan: 'S-2', aql: '0', qtyMax: 99999999, qtyMin: 150001, sampleQty: 32, strictSampleQty: 50, updateTime: '2026-10-16 14:20:30', maintainer: '枫叶' },
  { id: 23, samplingScheme: 'I', testPlan: 'S-4', aql: '0.65', qtyMax: 99999999, qtyMin: 500001, sampleQty: 80, strictSampleQty: 125, updateTime: '2026-10-16 10:15:45', maintainer: '王强' },
  { id: 24, samplingScheme: 'II', testPlan: '正常检验', aql: '0.65', qtyMax: 150, qtyMin: 91, sampleQty: 20, strictSampleQty: 32, updateTime: '2026-10-15 16:50:00', maintainer: '林芳' },
  { id: 25, samplingScheme: 'I', testPlan: 'S-3', aql: '0', qtyMax: 500, qtyMin: 151, sampleQty: 5, strictSampleQty: 8, updateTime: '2026-10-15 14:35:20', maintainer: '枫叶' },
  { id: 26, samplingScheme: 'II', testPlan: '正常检验', aql: '1.0', qtyMax: 500, qtyMin: 151, sampleQty: 50, strictSampleQty: 80, updateTime: '2026-10-15 11:10:15', maintainer: '陈静' },
  { id: 27, samplingScheme: 'I', testPlan: 'S-1', aql: '0', qtyMax: 1200, qtyMin: 501, sampleQty: 3, strictSampleQty: 5, updateTime: '2026-10-14 17:25:30', maintainer: '赵磊' },
  { id: 28, samplingScheme: 'II', testPlan: '正常检验', aql: '4.0', qtyMax: 500, qtyMin: 151, sampleQty: 50, strictSampleQty: 80, updateTime: '2026-10-14 15:40:10', maintainer: '徐婷' },
  { id: 29, samplingScheme: 'III', testPlan: '加严检验', aql: '1.0', qtyMax: 1200, qtyMin: 501, sampleQty: 125, strictSampleQty: 200, updateTime: '2026-10-14 13:15:00', maintainer: '周浩' },
  { id: 30, samplingScheme: 'I', testPlan: 'S-4', aql: '0', qtyMax: 35000, qtyMin: 10001, sampleQty: 32, strictSampleQty: 50, updateTime: '2026-10-14 09:50:20', maintainer: '王强' },
].sort((a, b) => b.updateTime.localeCompare(a.updateTime));

/** 当前清单中的抽样方案（去重并保持首次出现顺序），供抽样方案筛选控件使用 */
export function getSamplingSchemes(items: SamplingPlanItem[]): string[] {
  return [...new Set(items.map((item) => item.samplingScheme))];
}

/** 汇总各抽样方案条数，'全部' 为总数，供抽样方案筛选控件使用 */
export function getSamplingSchemeCounts(items: SamplingPlanItem[]): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) {
    counts[item.samplingScheme] = (counts[item.samplingScheme] ?? 0) + 1;
  }
  return counts;
}

/** 按抽样方案筛选，'全部' 返回原列表，与检验方案/AQL 查询组合生效 */
export function filterSamplingPlansByScheme(items: SamplingPlanItem[], filter: SamplingSchemeFilter): SamplingPlanItem[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.samplingScheme === filter);
}

/** 按检验方案与 AQL 精确筛选抽样方案，空条件不限制 */
export function searchSamplingPlans(items: SamplingPlanItem[], testPlan: string, aql: string): SamplingPlanItem[] {
  return items.filter((item) => {
    if (testPlan && item.testPlan !== testPlan) return false;
    if (aql && item.aql !== aql) return false;
    return true;
  });
}

/** 汇总抽样方案：总数、抽样/检验方案与 AQL 种数、维护人数（均去重）、抽样数量合计与最近更新时间 */
export function getSamplingPlanSummary(items: SamplingPlanItem[]): SamplingPlanSummary {
  return {
    total: items.length,
    schemeCount: new Set(items.map((item) => item.samplingScheme)).size,
    testPlanCount: new Set(items.map((item) => item.testPlan)).size,
    aqlCount: new Set(items.map((item) => item.aql)).size,
    maintainerCount: new Set(items.map((item) => item.maintainer)).size,
    sampleQtyTotal: items.reduce((sum, item) => sum + item.sampleQty, 0),
    strictSampleQtyTotal: items.reduce((sum, item) => sum + item.strictSampleQty, 0),
    latestUpdateTime: items.length > 0 ? items.map((item) => item.updateTime).sort().at(-1) ?? '—' : '—',
  };
}
