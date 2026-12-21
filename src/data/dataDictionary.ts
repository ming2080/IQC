import type { DataDictionaryItem, DataDictionarySummary } from '../types';

/** 数据字典初始清单（基础管理 -> 数据字典），按更新时间倒序 */
export const INITIAL_DATA_DICTIONARY_LIST: DataDictionaryItem[] = [
  { id: 1, dictName: '抽样方案', dictCode: 'samplePlan', dictValue: 'I / II / III / IV / V / VI', updateTime: '2026-10-20 18:35:10', maintainer: '枫叶' },
  { id: 2, dictName: '科室', dictCode: 'group', dictValue: '外检组/外管组/理化组/计量室/可靠性试验室', updateTime: '2026-10-20 17:40:22', maintainer: '枫叶' },
  { id: 3, dictName: '封存类型', dictCode: 'suspendType', dictValue: '封存物料/整改物料/暂停供货/质量预警', updateTime: '2026-10-20 16:55:00', maintainer: '枫叶' },
  { id: 4, dictName: '物料类别', dictCode: 'materialCategory', dictValue: '常规检验物料/常规免检物料/化工检验物料/高精密核心器件', updateTime: '2026-10-20 15:20:18', maintainer: '枫叶' },
  { id: 5, dictName: '检验方式', dictCode: 'inspectionMethod', dictValue: '手动输入/手动计量/卡尺输入/仪器检测/视觉AI在线质检', updateTime: '2026-10-20 14:15:30', maintainer: '陈静' },
  { id: 6, dictName: '检验方案', dictCode: 'testPlan', dictValue: 'S-1/S-2/S-3/S-4/正常检验/加严检验/放宽检验', updateTime: '2026-10-20 11:30:45', maintainer: '李明' },
  { id: 7, dictName: '检验项目类别', dictCode: 'itemCategory', dictValue: '常规/化工/关键/主要/次要/型式试验', updateTime: '2026-10-20 10:05:12', maintainer: '周浩' },
  { id: 8, dictName: 'AQL标准值', dictCode: 'aqlStandard', dictValue: '0/0.065/0.10/0.15/0.25/0.40/0.65/1.0/1.5/2.5/4.0/6.5', updateTime: '2026-10-19 18:40:25', maintainer: '王强' },
  { id: 9, dictName: '缺陷等级', dictCode: 'defectLevel', dictValue: '致命缺陷(CR)/严重缺陷(MA)/轻微缺陷(MI)', updateTime: '2026-10-19 16:15:00', maintainer: '赵磊' },
  { id: 10, dictName: '判定结论', dictCode: 'inspectionResult', dictValue: '合格/不合格/特采让步/挑选使用/返修/退货', updateTime: '2026-10-19 14:30:10', maintainer: '刘洋' },
  { id: 11, dictName: '物料组类别', dictCode: 'materialGroupType', dictValue: '芯片IC/阻容感/二三极管/连接器/PCB光板/塑胶五金/线束组件', updateTime: '2026-10-19 11:10:00', maintainer: '张伟' },
  { id: 12, dictName: '异常处置方式', dictCode: 'dispositionType', dictValue: '隔离封存/退回供应商/全检挑选/现场返工/报废销毁/降级降价', updateTime: '2026-10-18 17:25:40', maintainer: '郭敏' },
  { id: 13, dictName: '计量单位', dictCode: 'unitCode', dictValue: '件/个/批/箱/卷/米/千克/PCS/SET', updateTime: '2026-10-18 15:10:15', maintainer: '孙涛' },
  { id: 14, dictName: '审核状态', dictCode: 'auditStatus', dictValue: '待质检员审核/待IQC主管审核/待质量主管审核/审核通过/驳回重检', updateTime: '2026-10-18 13:45:00', maintainer: '林芳' },
  { id: 15, dictName: '加严判定标识', dictCode: 'strictFlag', dictValue: '是/否/转常规/转放宽', updateTime: '2026-10-18 10:20:30', maintainer: '徐婷' },
  { id: 16, dictName: '检验类型', dictCode: 'inspectionType', dictValue: '到货全检/抽样检验/首件检验/型式试验/出厂复验', updateTime: '2026-10-17 16:50:00', maintainer: '枫叶' },
  { id: 17, dictName: '异常等级', dictCode: 'abnormalLevel', dictValue: '一般质量异常/严重质量隐患/重大质量停线事故', updateTime: '2026-10-17 14:15:20', maintainer: '陈静' },
  { id: 18, dictName: '纸质标识', dictCode: 'paperlessTag', dictValue: '电子化单据/纸质伴随单/混合流转', updateTime: '2026-10-17 11:00:10', maintainer: '李明' },
  { id: 19, dictName: '派单模式', dictCode: 'dispatchMode', dictValue: '自动派单/人工指定/抢单分配/应急派单', updateTime: '2026-10-16 16:30:45', maintainer: '周浩' },
  { id: 20, dictName: '抽样体系标准', dictCode: 'samplingStandard', dictValue: 'GB/T 2828.1-2012/ISO 2859-1/MIL-STD-105E/ANSI ASQ Z1.4', updateTime: '2026-10-16 14:10:00', maintainer: '王强' },
  { id: 21, dictName: '设备计量状态', dictCode: 'gaugeStatus', dictValue: '合格在用/待校准/停用封存/报废/送外检', updateTime: '2026-10-16 10:05:30', maintainer: '赵磊' },
  { id: 22, dictName: '供应商等级', dictCode: 'supplierLevel', dictValue: '战略核心(A)/合格优质(B)/整改观察(C)/黑名单淘汰(D)', updateTime: '2026-10-15 16:40:00', maintainer: '刘洋' },
  { id: 23, dictName: '复核结论', dictCode: 'recheckResult', dictValue: '维持原判/改判合格/改判特采/安排加严复验', updateTime: '2026-10-15 14:20:15', maintainer: '张伟' },
  { id: 24, dictName: '物料状态', dictCode: 'materialStatus', dictValue: '正常采购/冻结禁用/生命周期EOL/试产备料', updateTime: '2026-10-15 10:50:00', maintainer: '郭敏' },
  { id: 25, dictName: '质量归因类别', dictCode: 'causeCategory', dictValue: '供方制程不良/运输包装破损/来料混料/尺寸超差/电气性能不达标', updateTime: '2026-10-14 17:15:30', maintainer: '孙涛' },
].sort((a, b) => b.updateTime.localeCompare(a.updateTime));

/** 字典值个数：字典值以 '/' 分隔，空值计 0；分隔符两侧空格不影响计数 */
export function getDataDictionaryValueCount(item: Pick<DataDictionaryItem, 'dictValue'>): number {
  if (!item.dictValue.trim()) return 0;
  return item.dictValue.split('/').map((s) => s.trim()).filter(Boolean).length;
}

/** 按字典名称（包含）与字典 code（包含、不区分大小写）查询，空条件不限制 */
export function searchDataDictionary(
  items: DataDictionaryItem[],
  nameKeyword: string,
  codeKeyword: string,
): DataDictionaryItem[] {
  let filtered = items;
  if (nameKeyword.trim()) {
    filtered = filtered.filter((i) => i.dictName.includes(nameKeyword.trim()));
  }
  if (codeKeyword.trim()) {
    filtered = filtered.filter((i) => i.dictCode.toLowerCase().includes(codeKeyword.trim().toLowerCase()));
  }
  return filtered;
}

/** 数据字典维护人去重列表（保持首次出现顺序），供维护人筛选下拉使用 */
export function getDataDictionaryMaintainers(items: DataDictionaryItem[]): string[] {
  return Array.from(new Set(items.map((item) => item.maintainer)));
}

/** 按维护人筛选数据字典，'全部' 返回原列表，与名称/code 查询结果组合生效 */
export function filterDataDictionaryByMaintainer(
  items: DataDictionaryItem[],
  maintainer: string,
): DataDictionaryItem[] {
  if (maintainer === '全部') return items;
  return items.filter((item) => item.maintainer === maintainer);
}

/** 汇总数据字典各维护人的条数，'全部' 为总数，供维护人筛选控件使用 */
export function getDataDictionaryMaintainerCounts(
  items: DataDictionaryItem[],
): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) {
    counts[item.maintainer] = (counts[item.maintainer] ?? 0) + 1;
  }
  return counts;
}

/**
 * 汇总数据字典：字典总数、维护人数（去重）、字典值总个数（各字典值个数之和），
 * 以及单字典最多字典值个数；无数据时最多为 0、最近更新为 '—'。
 */
export function getDataDictionarySummary(items: DataDictionaryItem[]): DataDictionarySummary {
  const valueCounts = items.map(getDataDictionaryValueCount);
  return {
    total: items.length,
    maintainerCount: new Set(items.map((item) => item.maintainer)).size,
    totalValueCount: valueCounts.reduce((acc, n) => acc + n, 0),
    maxValueCount: valueCounts.length > 0 ? Math.max(...valueCounts) : 0,
    latestUpdateTime: items.length > 0 ? items.map((i) => i.updateTime).sort().at(-1) ?? '—' : '—',
  };
}
