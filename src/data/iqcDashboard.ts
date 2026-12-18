import type {
  DashboardMaterial,
  DashboardMaterialBase,
  InspectionResult,
  RankingItem,
  DefectItem,
  InspectionConclusion,
  InspectionConclusionFilter,
  DashboardMaterialSort,
  MyInspectionStatusFilter,
  MyInspectionUrgentFilter,
  IqcAuditConclusionFilter,
  QmAuditIqcConclusion,
  QmAuditIqcConclusionFilter,
  DispatchStatus,
  DispatchStatusFilter,
  CompProgress,
  CompProgressFilter,
  WmsFailReasonFilter,
  EquipmentStatus,
  EquipmentStatusFilter,
  EquipmentSummary,
  InspectorTimelinessSummary,
} from '../types';

/** 首页待检物料清单 */
export const PENDING_MATERIALS: DashboardMaterial[] = [
  { code: '8020080001', name: '车规级多层陶瓷电容器 22uF', qty: 10000, supplier: '村田电子', batch: '20261020', useTime: '20261020', inspector: '李明' },
  { code: '8020080002', name: '车规级精密运算放大器', qty: 5000, supplier: '德州仪器', batch: '20261020', useTime: '20261020', inspector: '王芳' },
  { code: '8020080003', name: '超低功耗蓝牙SoC芯片', qty: 3500, supplier: 'Nordic', batch: '20261019', useTime: '20261019', inspector: '张伟' },
  { code: '8020080004', name: '高频贴片功率电感 4.7uH', qty: 15000, supplier: '顺络电子', batch: '20261019', useTime: '20261019', inspector: '刘洋' },
  { code: '8020080005', name: '车规双向TVS二极管', qty: 20000, supplier: '君耀电子', batch: '20261018', useTime: '20261018', inspector: '陈静' },
  { code: '8020080006', name: '高精度晶体振荡器 24MHz', qty: 8000, supplier: '泰艺电子', batch: '20261018', useTime: '20261018', inspector: '郭敏' },
  { code: '8020080007', name: '汽车级CAN总线收发器', qty: 6000, supplier: '纳芯微', batch: '20261017', useTime: '20261017', inspector: '周浩' },
  { code: '8020080008', name: '工业级SPI Flash存储器 128Mb', qty: 4000, supplier: '兆易创新', batch: '20261017', useTime: '20261017', inspector: '黄健' },
];

/** 首页检验中物料清单 */
export const INSPECTING_MATERIALS: DashboardMaterial[] = [
  { code: '8020080011', name: '功率MOSFET 60V 30A', qty: 5000, supplier: '英飞凌', batch: '20261020', useTime: '20261020', inspector: '王强' },
  { code: '8020080012', name: '高精度厚膜片式电阻 10K', qty: 50000, supplier: '国巨电子', batch: '20261020', useTime: '20261020', inspector: '赵磊' },
  { code: '8020080013', name: '车载电源管理IC 5V/2A', qty: 3000, supplier: '圣邦微', batch: '20261019', useTime: '20261019', inspector: '徐婷' },
  { code: '8020080014', name: '贴片铝电解电容 100uF 35V', qty: 8000, supplier: '艾华集团', batch: '20261019', useTime: '20261019', inspector: '孙涛' },
  { code: '8020080015', name: '高速光耦合器 10Mbit/s', qty: 4000, supplier: '光宝科技', batch: '20261018', useTime: '20261018', inspector: '林芳' },
  { code: '8020080016', name: '肖特基势垒二极管 40V 5A', qty: 15000, supplier: '长电科技', batch: '20261018', useTime: '20261018', inspector: '杨浩' },
  { code: '8020080017', name: '车规级EEPROM存储芯片', qty: 6000, supplier: '意法半导体', batch: '20261017', useTime: '20261017', inspector: '吴杰' },
];

/** 首页检验结果清单 */
export const INSPECTION_RESULTS: InspectionResult[] = [
  { code: '8020080021', name: '高灵敏度霍尔传感器', qty: 5000, supplier: '群创光电', batch: '20261020', useTime: '20261020', conclusion: '合格' },
  { code: '8020080022', name: '低压差线性稳压器 LDO 3.3V', qty: 8000, supplier: '德州仪器', batch: '20261020', useTime: '20261020', conclusion: '让步接收' },
  { code: '8020080023', name: '快速恢复二极管 200V 2A', qty: 12000, supplier: '扬杰科技', batch: '20261019', useTime: '20261019', conclusion: '退货' },
  { code: '8020080024', name: 'ESD静电保护二极管阵列', qty: 30000, supplier: '君耀电子', batch: '20261019', useTime: '20261019', conclusion: '合格' },
  { code: '8020080025', name: '超低功耗双通道运算放大器', qty: 4500, supplier: '圣邦微', batch: '20261018', useTime: '20261018', conclusion: '合格' },
  { code: '8020080026', name: '贴片功率电感 10uH', qty: 10000, supplier: '顺络电子', batch: '20261018', useTime: '20261018', conclusion: '让步接收' },
  { code: '8020080027', name: '车规级贴片晶振 16MHz', qty: 6000, supplier: '泰艺电子', batch: '20261017', useTime: '20261017', conclusion: '退货' },
];

/** 待检物料组批数排行榜 */
export const PENDING_RANKING_DATA: RankingItem[] = [
  { name: '电容物料组', count: 36 },
  { name: '电阻物料组', count: 32 },
  { name: '芯片IC组', count: 28 },
  { name: '电感磁性器件组', count: 25 },
  { name: '二极管/三极管组', count: 21 },
  { name: '传感器组件组', count: 18 },
  { name: '结构连接器组', count: 15 },
  { name: '光电耦合器件组', count: 12 },
  { name: '晶振时钟器件组', count: 9 },
  { name: '继电器/开关组', count: 7 },
];

/** 检验中物料组批数排行榜 */
export const INSPECTING_RANKING_DATA: RankingItem[] = [
  { name: '芯片集成电路组', count: 29 },
  { name: '车规电容物料组', count: 24 },
  { name: '功率MOSFET组', count: 20 },
  { name: '精密电阻物料组', count: 18 },
  { name: 'TVS防静电管组', count: 15 },
  { name: '高频电感物料组', count: 12 },
  { name: '传感器与模块组', count: 10 },
  { name: '时钟晶振器件组', count: 8 },
  { name: '电源管理IC组', count: 6 },
  { name: '光电传感器组', count: 4 },
];

/** 不良分布 */
export const PROGRESS_DEFECTS: DefectItem[] = [
  { name: '尺寸超差', value: 10.01, color: '#3b82f6' },
  { name: '外观划伤', value: 20.21, color: '#06b6d4' },
  { name: '性能异常', value: 30.20, color: '#10b981' },
  { name: '标志错漏', value: 49.11, color: '#f59e0b' },
  { name: '包装破损', value: 42.51, color: '#ec4899' },
];

/** 完成检验物料组分布统计（与不良分布同一组数据） */
export const DEFECT_DISTRIBUTION: DefectItem[] = PROGRESS_DEFECTS;

/**
 * 首页顶部 6 张指标卡的数值，由数据提供，不再写死在 JSX 里。
 * 评审中批数由原先误写的 -48 修正为 48（批数不可能为负）。
 */
export const DASHBOARD_METRICS = {
  pendingBatches: 230,
  inspectingBatches: 134,
  qualifiedBatches: 298,
  passRate: '92.8%',
  concessionBatches: 13,
  returnedBatches: 10,
  reviewingBatches: 48,
};

/** 按结论汇总检验结果条数 */
export function getInspectionConclusionSummary(results: InspectionResult[]): Record<InspectionConclusion, number> {
  const summary: Record<InspectionConclusion, number> = { '合格': 0, '让步接收': 0, '退货': 0 };
  for (const item of results) {
    summary[item.conclusion] += 1;
  }
  return summary;
}

/** 按结论筛选检验结果，'全部' 返回原列表 */
export function filterInspectionResultsByConclusion(
  results: InspectionResult[],
  filter: InspectionConclusionFilter,
): InspectionResult[] {
  if (filter === '全部') return results;
  return results.filter((item) => item.conclusion === filter);
}

/**
 * 按关键词筛选看板物料行：匹配物料编码、物料名称、供应商，
 * 带检验员字段的行同时匹配检验员。关键词为空或全空白时返回原列表。
 */
export function filterDashboardMaterialsByKeyword<T extends DashboardMaterialBase>(
  items: T[],
  keyword: string,
): T[] {
  const term = keyword.trim().toLowerCase();
  if (!term) return items;
  return items.filter((item) => {
    const inspector = 'inspector' in item ? String((item as DashboardMaterial).inspector) : '';
    return [item.code, item.name, item.supplier, inspector]
      .join(' ')
      .toLowerCase()
      .includes(term);
  });
}

/**
 * 看板清单排序：默认保持原顺序；批次最新按批次倒序（批次为 YYYYMMDD，
 * 字符串比较即时间倒序）；数量最多按数量倒序。返回新数组，不改动原列表。
 */
export function sortDashboardMaterials<T extends DashboardMaterialBase>(
  items: T[],
  sort: DashboardMaterialSort,
): T[] {
  if (sort === '默认') return items;
  const sorted = [...items];
  if (sort === '批次最新') {
    sorted.sort((a, b) => b.batch.localeCompare(a.batch));
  } else {
    sorted.sort((a, b) => b.qty - a.qty);
  }
  return sorted;
}

/** 首页看板清单默认显示条数，超过时卡片底部出现展开切换 */
export const DASHBOARD_LIST_VISIBLE_COUNT = 5;

/**
 * 按供应商筛选看板物料行，'全部' 返回原列表。
 * 供应商取值为具体供应商名称，与行数据的 supplier 字段一致。
 */
export function filterDashboardMaterialsBySupplier<T extends DashboardMaterialBase>(
  items: T[],
  supplier: string,
): T[] {
  if (supplier === '全部') return items;
  return items.filter((item) => item.supplier === supplier);
}

/** 汇总看板物料行的供应商（按首次出现顺序去重），供筛选控件使用 */
export function getDashboardSuppliers<T extends DashboardMaterialBase>(items: T[]): string[] {
  const suppliers: string[] = [];
  for (const item of items) {
    if (!suppliers.includes(item.supplier)) suppliers.push(item.supplier);
  }
  return suppliers;
}

/**
 * 按检验状态筛选我的检验任务，'全部' 返回原列表。
 * 状态取值为 '待抽样' / '检验中'，与任务行的 status 字段一致。
 */
export function filterMyInspectionsByStatus<T extends { status: string }>(
  items: T[],
  filter: MyInspectionStatusFilter,
): T[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.status === filter);
}

/**
 * 按加急筛选我的检验任务，'全部' 返回原列表，
 * '仅加急' 只保留 urgent 字段为 '是' 的任务。
 */
export function filterMyInspectionsByUrgent<T extends { urgent: string }>(
  items: T[],
  filter: MyInspectionUrgentFilter,
): T[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.urgent === '是');
}

/**
 * 按供方简称筛选我的检验任务，'全部' 返回原列表。
 * 供方简称取值为具体供方简称，与任务行的 supplierAbbr 字段一致。
 */
export function filterMyInspectionsBySupplier<T extends { supplierAbbr: string }>(
  items: T[],
  supplier: string,
): T[] {
  if (supplier === '全部') return items;
  return items.filter((item) => item.supplierAbbr === supplier);
}

/** 汇总我的检验任务的供方简称（按首次出现顺序去重），供筛选控件使用 */
export function getMyInspectionSuppliers<T extends { supplierAbbr: string }>(items: T[]): string[] {
  const suppliers: string[] = [];
  for (const item of items) {
    if (!suppliers.includes(item.supplierAbbr)) suppliers.push(item.supplierAbbr);
  }
  return suppliers;
}

/**
 * 按检验员结论筛选 IQC主管审核任务，'全部' 返回原列表。
 * 结论取值为 '合格' / '不合格'，与任务行的 conclusion 字段一致。
 */
export function filterIqcAuditListByConclusion<T extends { conclusion: string }>(
  items: T[],
  filter: IqcAuditConclusionFilter,
): T[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.conclusion === filter);
}

/** 汇总 IQC主管审核任务各结论的条数，'全部' 为总数，供筛选控件使用 */
export function getIqcAuditConclusionCounts<T extends { conclusion: string }>(
  items: T[],
): Record<IqcAuditConclusionFilter, number> {
  const counts: Record<IqcAuditConclusionFilter, number> = { '全部': items.length, '合格': 0, '不合格': 0 };
  for (const item of items) {
    if (item.conclusion === '合格' || item.conclusion === '不合格') {
      counts[item.conclusion] += 1;
    }
  }
  return counts;
}

/**
 * 按 IQC 主管结论筛选质量主管审核任务，'全部' 返回原列表。
 * 结论取值为 '合格' / '让步接收' / '退货'，与任务行的 iqcConclusion 字段一致。
 */
export function filterQmAuditListByIqcConclusion<T extends { iqcConclusion: string }>(
  items: T[],
  filter: QmAuditIqcConclusionFilter,
): T[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.iqcConclusion === filter);
}

/** 汇总质量主管审核任务各 IQC 主管结论的条数，'全部' 为总数，供筛选控件使用 */
export function getQmAuditIqcConclusionCounts<T extends { iqcConclusion: string }>(
  items: T[],
): Record<QmAuditIqcConclusionFilter, number> {
  const counts: Record<QmAuditIqcConclusionFilter, number> = { '全部': items.length, '合格': 0, '让步接收': 0, '退货': 0 };
  for (const item of items) {
    if (item.iqcConclusion === '合格' || item.iqcConclusion === '让步接收' || item.iqcConclusion === '退货') {
      counts[item.iqcConclusion as QmAuditIqcConclusion] += 1;
    }
  }
  return counts;
}

/**
 * 按派单状态筛选零星物料派单任务，'全部' 返回原列表。
 * 状态取值为 '已派单' / '主管审核' / '待抽样' / '检验中'，与任务行的 status 字段一致。
 */
export function filterDispatchListByStatus<T extends { status: string }>(
  items: T[],
  filter: DispatchStatusFilter,
): T[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.status === filter);
}

/** 汇总零星物料派单任务各状态的条数，'全部' 为总数，供筛选控件使用 */
export function getDispatchStatusCounts<T extends { status: string }>(
  items: T[],
): Record<DispatchStatusFilter, number> {
  const counts: Record<DispatchStatusFilter, number> = { '全部': items.length, '已派单': 0, '主管审核': 0, '待抽样': 0, '检验中': 0 };
  for (const item of items) {
    if (item.status === '已派单' || item.status === '主管审核' || item.status === '待抽样' || item.status === '检验中') {
      counts[item.status as DispatchStatus] += 1;
    }
  }
  return counts;
}

/**
 * 按检验进度筛选综合查询任务，'全部' 返回原列表。
 * 进度取值为 '待抽样' / '检验中' / 'IQC主管审核' / '质量主管审核' / '已完结'，与任务行的 progress 字段一致。
 */
export function filterComprehensiveListByProgress<T extends { progress: string }>(
  items: T[],
  filter: CompProgressFilter,
): T[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.progress === filter);
}

/** 汇总综合查询任务各检验进度的条数，'全部' 为总数，供筛选控件使用 */
export function getComprehensiveProgressCounts<T extends { progress: string }>(
  items: T[],
): Record<CompProgressFilter, number> {
  const counts: Record<CompProgressFilter, number> = { '全部': items.length, '待抽样': 0, '检验中': 0, 'IQC主管审核': 0, '质量主管审核': 0, '已完结': 0 };
  for (const item of items) {
    if (item.progress === '待抽样' || item.progress === '检验中' || item.progress === 'IQC主管审核' || item.progress === '质量主管审核' || item.progress === '已完结') {
      counts[item.progress as CompProgress] += 1;
    }
  }
  return counts;
}

/**
 * 按供方简称筛选综合查询任务，'全部' 返回原列表。
 * 供方简称取值为具体供方简称，与任务行的 supplierAbbr 字段一致。
 */
export function filterComprehensiveListBySupplier<T extends { supplierAbbr: string }>(
  items: T[],
  supplier: string,
): T[] {
  if (supplier === '全部') return items;
  return items.filter((item) => item.supplierAbbr === supplier);
}

/** 汇总综合查询任务的供方简称（按首次出现顺序去重），供筛选控件使用 */
export function getComprehensiveSuppliers<T extends { supplierAbbr: string }>(items: T[]): string[] {
  const suppliers: string[] = [];
  for (const item of items) {
    if (!suppliers.includes(item.supplierAbbr)) suppliers.push(item.supplierAbbr);
  }
  return suppliers;
}

/** 汇总综合查询任务各供方简称的条数，'全部' 为总数，供筛选控件使用 */
export function getComprehensiveSupplierCounts<T extends { supplierAbbr: string }>(
  items: T[],
): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) {
    counts[item.supplierAbbr] = (counts[item.supplierAbbr] ?? 0) + 1;
  }
  return counts;
}

/**
 * 看板清单截取：收起时只取前 DASHBOARD_LIST_VISIBLE_COUNT 条，
 * 展开时返回全部。返回新数组，不改动原列表。
 */
export function limitDashboardMaterials<T extends DashboardMaterialBase>(
  items: T[],
  expanded: boolean,
): T[] {
  if (expanded) return items;
  return items.slice(0, DASHBOARD_LIST_VISIBLE_COUNT);
}

/**
 * 按自动派单失败原因筛选 WMS 待单任务，'全部' 返回原列表。
 * '有失败原因' 只留 failReason 非空的任务，'无失败原因' 只留 failReason 为空的任务。
 */
export function filterWmsListByFailReason<T extends { failReason: string }>(
  items: T[],
  filter: WmsFailReasonFilter,
): T[] {
  if (filter === '全部') return items;
  if (filter === '有失败原因') return items.filter((item) => item.failReason !== '');
  return items.filter((item) => item.failReason === '');
}

/** 汇总 WMS 待单任务有无失败原因的条数，'全部' 为总数，供筛选控件使用 */
export function getWmsFailReasonCounts<T extends { failReason: string }>(
  items: T[],
): Record<WmsFailReasonFilter, number> {
  const counts: Record<WmsFailReasonFilter, number> = { '全部': items.length, '有失败原因': 0, '无失败原因': 0 };
  for (const item of items) {
    if (item.failReason !== '') counts['有失败原因'] += 1;
    else counts['无失败原因'] += 1;
  }
  return counts;
}

/**
 * 按供方名称筛选 WMS 待单任务，'全部' 返回原列表。
 * 供方名称取值为具体供方名称，与任务行的 supplierName 字段一致。
 */
export function filterWmsListBySupplier<T extends { supplierName: string }>(
  items: T[],
  supplier: string,
): T[] {
  if (supplier === '全部') return items;
  return items.filter((item) => item.supplierName === supplier);
}

/** 汇总 WMS 待单任务的供方名称（按首次出现顺序去重），供筛选控件使用 */
export function getWmsSuppliers<T extends { supplierName: string }>(items: T[]): string[] {
  const suppliers: string[] = [];
  for (const item of items) {
    if (!suppliers.includes(item.supplierName)) suppliers.push(item.supplierName);
  }
  return suppliers;
}

/** 汇总 WMS 待单任务各供方名称的条数，'全部' 为总数，供筛选控件使用 */
export function getWmsSupplierCounts<T extends { supplierName: string }>(
  items: T[],
): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) {
    counts[item.supplierName] = (counts[item.supplierName] ?? 0) + 1;
  }
  return counts;
}

/**
 * 按检验员筛选零星物料派单任务，'全部' 返回原列表。
 * 检验员取值为具体姓名，与任务行的 inspector 字段一致。
 */
export function filterDispatchListByInspector<T extends { inspector: string }>(
  items: T[],
  inspector: string,
): T[] {
  if (inspector === '全部') return items;
  return items.filter((item) => item.inspector === inspector);
}

/** 汇总零星物料派单任务的检验员（按首次出现顺序去重），供筛选控件使用 */
export function getDispatchInspectors<T extends { inspector: string }>(items: T[]): string[] {
  const inspectors: string[] = [];
  for (const item of items) {
    if (!inspectors.includes(item.inspector)) inspectors.push(item.inspector);
  }
  return inspectors;
}

/** 汇总零星物料派单任务各检验员的条数，'全部' 为总数，供筛选控件使用 */
export function getDispatchInspectorCounts<T extends { inspector: string }>(
  items: T[],
): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) {
    counts[item.inspector] = (counts[item.inspector] ?? 0) + 1;
  }
  return counts;
}

/**
 * 按供方简称筛选 IQC主管审核任务，'全部' 返回原列表。
 * 供方简称取值为具体供方简称，与任务行的 supplierAbbr 字段一致。
 */
export function filterIqcAuditListBySupplier<T extends { supplierAbbr: string }>(
  items: T[],
  supplier: string,
): T[] {
  if (supplier === '全部') return items;
  return items.filter((item) => item.supplierAbbr === supplier);
}

/** 汇总 IQC主管审核任务的供方简称（按首次出现顺序去重），供筛选控件使用 */
export function getIqcAuditSuppliers<T extends { supplierAbbr: string }>(items: T[]): string[] {
  const suppliers: string[] = [];
  for (const item of items) {
    if (!suppliers.includes(item.supplierAbbr)) suppliers.push(item.supplierAbbr);
  }
  return suppliers;
}

/** 汇总 IQC主管审核任务各供方简称的条数，'全部' 为总数，供筛选控件使用 */
export function getIqcAuditSupplierCounts<T extends { supplierAbbr: string }>(
  items: T[],
): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) {
    counts[item.supplierAbbr] = (counts[item.supplierAbbr] ?? 0) + 1;
  }
  return counts;
}

/** 按状态筛选检验设备，'全部' 返回原列表，与编码/名称/型号查询结果组合生效 */
export function filterEquipmentByStatus<T extends { status: string }>(
  items: T[],
  filter: EquipmentStatusFilter,
): T[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.status === filter);
}

/** 汇总检验设备各状态台数，'全部' 为总数，供状态筛选控件使用 */
export function getEquipmentStatusCounts<T extends { status: string }>(
  items: T[],
): Record<EquipmentStatusFilter, number> {
  const counts: Record<EquipmentStatusFilter, number> = { '全部': items.length, '在用': 0, '报废': 0 };
  for (const item of items) {
    if (item.status === '在用' || item.status === '报废') counts[item.status as EquipmentStatus] += 1;
  }
  return counts;
}

/** 汇总检验设备：总数、在用/报废台数及类别、使用单位去重数 */
export function getEquipmentSummary<T extends { status: string; category: string; department: string }>(
  items: T[],
): EquipmentSummary {
  const counts = getEquipmentStatusCounts(items);
  return {
    total: items.length,
    inUse: counts['在用'],
    scrapped: counts['报废'],
    categoryCount: new Set(items.map((item) => item.category)).size,
    departmentCount: new Set(items.map((item) => item.department)).size,
  };
}

/**
 * 汇总检验员及时性：批数与结论数直接累加，完成率/按时率按与单行相同的口径推导
 * （完成率 = 完成批数 / 检验总批数，按时率 = 按时完成批数 / 完成批数），
 * 分母为 0 时显示 '—'，避免出现 NaN%。
 */
export function getInspectorTimelinessSummary<
  T extends {
    totalBatches: number;
    completedBatches: number;
    timelyBatches: number;
    passed: number;
    concession: number;
    rejected: number;
    review: number;
  },
>(items: T[]): InspectorTimelinessSummary {
  const sum = (pick: (item: T) => number) => items.reduce((acc, item) => acc + pick(item), 0);
  const totalBatches = sum((item) => item.totalBatches);
  const completedBatches = sum((item) => item.completedBatches);
  const timelyBatches = sum((item) => item.timelyBatches);
  const rate = (numerator: number, denominator: number) =>
    denominator > 0 ? `${((numerator / denominator) * 100).toFixed(1)}%` : '—';
  return {
    inspectorCount: items.length,
    totalBatches,
    completedBatches,
    completionRate: rate(completedBatches, totalBatches),
    timelyBatches,
    timelyRate: rate(timelyBatches, completedBatches),
    passed: sum((item) => item.passed),
    concession: sum((item) => item.concession),
    rejected: sum((item) => item.rejected),
    review: sum((item) => item.review),
  };
}
