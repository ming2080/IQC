/** 首页看板物料行基础字段 */
export interface DashboardMaterialBase {
  code: string;
  name: string;
  qty: number;
  supplier: string;
  batch: string;
  useTime: string;
}

/** 首页看板物料行（待检 / 检验中清单共用） */
export interface DashboardMaterial extends DashboardMaterialBase {
  inspector: string;
}

/** 检验结论 */
export type InspectionConclusion = '合格' | '让步接收' | '退货';

/** 检验结果清单行 */
export interface InspectionResult extends DashboardMaterialBase {
  conclusion: InspectionConclusion;
}

/** 物料组批数排行榜行 */
export interface RankingItem {
  name: string;
  count: number;
}

/** 不良分布行 */
export interface DefectItem {
  name: string;
  value: number;
  color: string;
}

/** 检验结果结论筛选（含全部） */
export type InspectionConclusionFilter = '全部' | InspectionConclusion;

/** 看板清单排序方式：默认保持原顺序，批次最新按批次倒序，数量最多按数量倒序 */
export type DashboardMaterialSort = '默认' | '批次最新' | '数量最多';

/** 看板清单卡片主题色：待检蓝、检验中青、检验结果绿 */
export type DashboardListAccent = 'blue' | 'cyan' | 'emerald';

/** 我的检验任务状态 */
export type MyInspectionStatus = '待抽样' | '检验中';

/** 我的检验任务状态筛选（含全部） */
export type MyInspectionStatusFilter = '全部' | MyInspectionStatus;

/** 我的检验任务加急筛选：全部 / 仅加急（urgent 字段为 '是' 的任务） */
export type MyInspectionUrgentFilter = '全部' | '仅加急';

/** IQC主管审核检验员结论 */
export type IqcAuditConclusion = '合格' | '不合格';

/** IQC主管审核结论筛选（含全部） */
export type IqcAuditConclusionFilter = '全部' | IqcAuditConclusion;

/** 质量主管审核 IQC 主管结论 */
export type QmAuditIqcConclusion = '合格' | '让步接收' | '退货';

/** 质量主管审核 IQC 主管结论筛选（含全部） */
export type QmAuditIqcConclusionFilter = '全部' | QmAuditIqcConclusion;

/** 零星物料派单状态 */
export type DispatchStatus = '已派单' | '主管审核' | '待抽样' | '检验中';

/** 零星物料派单状态筛选（含全部） */
export type DispatchStatusFilter = '全部' | DispatchStatus;

/** 综合查询检验进度 */
export type CompProgress = '待抽样' | '检验中' | 'IQC主管审核' | '质量主管审核' | '已完结';

/** 综合查询检验进度筛选（含全部） */
export type CompProgressFilter = '全部' | CompProgress;

/** WMS待单自动派单失败原因筛选：全部 / 有失败原因 / 无失败原因（failReason 为空） */
export type WmsFailReasonFilter = '全部' | '有失败原因' | '无失败原因';

/** 检验设备状态 */
export type EquipmentStatus = '在用' | '报废';

/** 检验设备状态筛选（含全部） */
export type EquipmentStatusFilter = '全部' | EquipmentStatus;

/** 检验设备汇总：由当前设备列表推导，筛选/增删后自动联动 */
export interface EquipmentSummary {
  total: number;
  inUse: number;
  scrapped: number;
  categoryCount: number;
  departmentCount: number;
}

/** 检验员及时性汇总：由当前查询结果推导，姓名/时间查询与重置后自动联动 */
export interface InspectorTimelinessSummary {
  inspectorCount: number;
  totalBatches: number;
  completedBatches: number;
  /** 整体完成率 = 完成批数 / 检验总批数，一位小数百分比，无数据时为 '—' */
  completionRate: string;
  timelyBatches: number;
  /** 整体按时率 = 按时完成批数 / 完成批数，一位小数百分比，无数据时为 '—' */
  timelyRate: string;
  passed: number;
  concession: number;
  rejected: number;
  review: number;
}

/** 数据字典行（基础管理 -> 数据字典） */
export interface DataDictionaryItem {
  id: number;
  dictName: string;
  dictCode: string;
  /** 字典值，多个值以 '/' 分隔 */
  dictValue: string;
  updateTime: string;
  maintainer: string;
}

/** 数据字典汇总：由当前查询/筛选结果推导，查询、维护人筛选与增删后自动联动 */
export interface DataDictionarySummary {
  total: number;
  maintainerCount: number;
  /** 各字典的字典值个数之和 */
  totalValueCount: number;
  /** 单个字典最多的字典值个数，无数据时为 0 */
  maxValueCount: number;
  /** 最近一次更新时间，无数据时为 '—' */
  latestUpdateTime: string;
}

/** 意见反馈处理状态 */
export type FeedbackStatus = '待处理' | '处理中' | '已处理';

/** 意见反馈处理状态筛选（含全部） */
export type FeedbackStatusFilter = '全部' | FeedbackStatus;

/** 意见反馈行（帮助中心 -> 意见反馈） */
export interface FeedbackItem {
  id: number;
  type: string;
  title: string;
  content: string;
  operator: string;
  contact: string;
  status: FeedbackStatus;
  updateTime: string;
}

/** 意见反馈汇总：由当前分类/状态/关键字筛选结果推导，筛选与新增后自动联动 */
export interface FeedbackSummary {
  total: number;
  pending: number;
  processing: number;
  handled: number;
  /** 反馈分类数（去重） */
  typeCount: number;
  /** 提交人数（去重） */
  operatorCount: number;
  /** 已处理占比 = 已处理 / 总数，一位小数百分比，无数据时为 '—' */
  handledRate: string;
}

/** 角色启动状态筛选（含全部）：启用为 enabled 为真，停用为 enabled 为假 */
export type RoleEnabledFilter = '全部' | '启用' | '停用';

/** 角色行（权限管理 -> 角色管理） */
export interface RoleItem {
  id: number;
  enabled: boolean;
  roleCode: string;
  roleName: string;
  roleDesc: string;
  permissions: string;
  operator: string;
  updateTime: string;
}

/** 角色汇总：由当前名称/启动状态筛选结果推导，筛选与启停切换后自动联动 */
export interface RoleSummary {
  total: number;
  enabled: number;
  disabled: number;
  /** 权限范围数（去重） */
  permissionCount: number;
  /** 操作人数（去重） */
  operatorCount: number;
  /** 启用占比 = 启用 / 总数，一位小数百分比，无数据时为 '—' */
  enabledRate: string;
}

/** 用户行（权限管理 -> 用户管理） */
export interface UserItem {
  id: number;
  enabled: boolean;
  account: string;
  name: string;
  department: string;
  dispatchOrder: number;
  signRole: string;
  userRole: string;
  inspectorCode: string;
  autoDispatch: string;
  materialGroup: string;
  ip: string;
  email: string;
  leaveStart: string;
  leaveEnd: string;
  operator: string;
  updateTime: string;
  inspectionCategory?: string;
  workStatus?: string;
}

/** 用户所属部门筛选（含全部，部门选项由当前用户清单推导） */
export type UserDepartmentFilter = '全部' | string;

/** 用户汇总：由当前关键字/部门筛选结果推导，筛选与增删、启停后自动联动 */
export interface UserSummary {
  total: number;
  enabled: number;
  disabled: number;
  /** 参与自动派单人数（autoDispatch 为 '是'） */
  autoDispatchCount: number;
  /** 所属部门数（去重） */
  departmentCount: number;
  /** 检验物料组数（去重） */
  materialGroupCount: number;
  /** 启用占比 = 启用 / 总数，一位小数百分比，无数据时为 '—' */
  enabledRate: string;
}

/** 邮件组行（权限管理 -> 邮件组管理） */
export interface EmailGroupItem {
  id: number;
  groupCode: string;
  groupName: string;
  groupDesc: string;
  operator: string;
  updateTime: string;
}

/** 邮件组操作人筛选（含全部，操作人选项由当前邮件组清单推导） */
export type EmailGroupOperatorFilter = '全部' | string;

/** 邮件组汇总：由当前代号/名称/操作人筛选结果推导，筛选与增删改后自动联动 */
export interface EmailGroupSummary {
  total: number;
  /** 邮件组代号数（去重） */
  codeCount: number;
  /** 邮件组名称数（去重） */
  nameCount: number;
  /** 操作人数（去重） */
  operatorCount: number;
  /** 最近一次更新时间，无数据时为 '—' */
  latestUpdateTime: string;
}

/** 自动派单设置行（权限管理 -> 自动派单设置） */
export interface AutoDispatchItem {
  id: number;
  materialGroup: string;
  enabled: boolean;
  operator: string;
  updateTime: string;
}

/** 自动派单启用状态筛选（全部/启用/关闭，选项条数由当前清单推导） */
export type AutoDispatchEnabledFilter = '全部' | '启用' | '关闭';

/** 自动派单汇总：由当前物料组/启用状态筛选结果推导，筛选与启停、批量启停后自动联动 */
export interface AutoDispatchSummary {
  total: number;
  enabled: number;
  disabled: number;
  /** 物料组数（去重） */
  materialGroupCount: number;
  /** 操作人数（去重） */
  operatorCount: number;
  /** 启用占比 = 启用 / 总数，一位小数百分比，无数据时为 '—' */
  enabledRate: string;
  /** 最近一次更新时间，无数据时为 '—' */
  latestUpdateTime: string;
}

/** 抽样方案行（基础管理 -> 抽样方案） */
export interface SamplingPlanItem {
  id: number;
  samplingScheme: string;
  testPlan: string;
  aql: string;
  qtyMax: number;
  qtyMin: number;
  sampleQty: number;
  strictSampleQty: number;
  updateTime: string;
  maintainer: string;
}

/** 抽样方案筛选（含全部，方案选项由当前抽样方案清单推导） */
export type SamplingSchemeFilter = '全部' | string;

/** 抽样方案汇总：由当前抽样方案/检验方案/AQL 筛选结果推导，筛选与增删改后自动联动 */
export interface SamplingPlanSummary {
  total: number;
  /** 抽样方案种数（去重） */
  schemeCount: number;
  /** 检验方案种数（去重） */
  testPlanCount: number;
  /** AQL 种数（去重） */
  aqlCount: number;
  /** 维护人数（去重） */
  maintainerCount: number;
  /** 抽样数量合计 */
  sampleQtyTotal: number;
  /** 加严抽样数量合计 */
  strictSampleQtyTotal: number;
  /** 最近一次更新时间，无数据时为 '—' */
  latestUpdateTime: string;
}

/** 物料行（基础管理 -> 物料管理） */
export interface MaterialManagementItem {
  id: number;
  group: string;
  code: string;
  name: string;
  spec: string;
  drawingNo: string;
  unit: string;
  strictDays: number;
  isStrict: string;
  stdHours: number;
  autoDispatch: string;
  category: string;
  lastPatternTime: string;
  patternInterval: number;
  nextPatternTime: string;
  updateTime: string;
  maintainer: string;
}

/** 物料维护人筛选（含全部，维护人选项由当前物料清单推导） */
export type MaterialMaintainerFilter = '全部' | string;

/** 物料汇总：由当前物料组/编码/类型/自动派单/维护人筛选结果推导，筛选与增删改后自动联动 */
export interface MaterialManagementSummary {
  total: number;
  /** 物料组数（去重） */
  groupCount: number;
  /** 物料类别数（去重） */
  categoryCount: number;
  /** 维护人数（去重） */
  maintainerCount: number;
  /** 加严检验物料数 */
  strictCount: number;
  /** 自动派单物料数 */
  autoDispatchCount: number;
  /** 标准工时合计（h，一位小数） */
  stdHoursTotal: number;
  /** 最近一次更新时间，无数据时为 '—' */
  latestUpdateTime: string;
}

/** 供应商行（定点信息 -> 供应商清单） */
export interface SupplierItem {
  id: number;
  code: string;
  abbr: string;
  fullName: string;
  updateTime: string;
  updater: string;
}

/** 供应商更新人筛选（含全部，更新人选项由当前供应商清单推导） */
export type SupplierUpdaterFilter = '全部' | string;

/** 供应商汇总：由当前供方代号/简称/更新人筛选结果推导，筛选与增删改后自动联动 */
export interface SupplierSummary {
  total: number;
  /** 供方代号数（去重） */
  codeCount: number;
  /** 供方简称数（去重） */
  abbrCount: number;
  /** 更新人数（去重） */
  updaterCount: number;
  /** 最近一次更新时间，无数据时为 '—' */
  latestUpdateTime: string;
}

/** 物料组行（基础管理 -> 物料组） */
export interface MaterialGroupItem {
  id: number;
  code: string;
  name: string;
  samplingPlan: string;
  updateTime: string;
  maintainer: string;
}

/** 物料组抽样方案筛选（含全部，方案选项由当前物料组清单推导） */
export type MaterialGroupSamplingPlanFilter = '全部' | string;

/** 物料组汇总：由当前代号/名称/抽样方案筛选结果推导，筛选与增删改后自动联动 */
export interface MaterialGroupSummary {
  total: number;
  /** 物料组代号数（去重） */
  codeCount: number;
  /** 抽样方案种数（去重） */
  samplingPlanCount: number;
  /** 维护人数（去重） */
  maintainerCount: number;
  /** 最近一次维护时间，无数据时为 '—' */
  latestUpdateTime: string;
}
