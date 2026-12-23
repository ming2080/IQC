import type { RoleEnabledFilter, RoleItem, RoleSummary } from '../types';

/** 角色管理初始清单（权限管理 -> 角色管理） */
export const INITIAL_ROLE_MANAGEMENT_LIST: RoleItem[] = Array.from({ length: 25 }, (_, i) => {
  const id = i + 1;
  const roleNames = [
    '系统管理员', '质量总监', '质检经理', '外检组长', 'IQC检验员',
    'IPQC检验员', 'FQC检验员', '计量管理员', '质量审计员', '仓管主管',
    '生产组长', '工艺工程师', '设备维护员', '供应商协同员', '客诉专员',
    '可靠性测试员', '实验室主任', '数据统计员', '文档管理员', '安全员',
    '高级检验专家', '来料检验长', '过程巡检长', '成品放行长', '质量协调员'
  ];
  const roleCodes = [
    'ROLE_ADMIN', 'ROLE_QUALITY_DIR', 'ROLE_QUALITY_MGR', 'ROLE_LEADER_EXT', 'ROLE_INSPECTOR_IQC',
    'ROLE_INSPECTOR_IPQC', 'ROLE_INSPECTOR_FQC', 'ROLE_METROLOGY', 'ROLE_AUDITOR', 'ROLE_WAREHOUSE',
    'ROLE_PROD_LEADER', 'ROLE_PROCESS_ENG', 'ROLE_EQUIP_MAINT', 'ROLE_SUPPLIER_CO', 'ROLE_CUSTOMER_SVC',
    'ROLE_RELIABILITY', 'ROLE_LAB_DIRECTOR', 'ROLE_DATA_ANALYST', 'ROLE_DOC_ADMIN', 'ROLE_SAFETY',
    'ROLE_SENIOR_EXP', 'ROLE_IQC_HEAD', 'ROLE_IPQC_HEAD', 'ROLE_FQC_HEAD', 'ROLE_QUALITY_COORD'
  ];
  const operators = ['张伟', '李娜', '王强', '刘洋', '陈静', '张敏', '李伟', '王芳', '刘军', '陈涛'];
  const name = roleNames[i % roleNames.length];
  const code = roleCodes[i % roleCodes.length];
  const operator = operators[i % operators.length];
  return {
    id,
    enabled: true,
    roleCode: code,
    roleName: name,
    roleDesc: `${name}负责相关模块的管理与日常质量管控审批工作`,
    permissions: '全部权限 / 检验 / 审核 / 报表',
    operator,
    updateTime: '2026-10-20 14:30'
  };
});

/** 按启动状态筛选角色，'全部' 返回原列表，与角色名称/编码筛选组合生效 */
export function filterRolesByEnabled(
  items: RoleItem[],
  filter: RoleEnabledFilter,
): RoleItem[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.enabled === (filter === '启用'));
}

/** 汇总各启动状态条数，'全部' 为总数，供启动状态筛选控件使用 */
export function getRoleEnabledCounts(
  items: RoleItem[],
): Record<RoleEnabledFilter, number> {
  const enabled = items.filter((item) => item.enabled).length;
  return {
    '全部': items.length,
    '启用': enabled,
    '停用': items.length - enabled,
  };
}

/**
 * 汇总角色：总数、启用/停用条数、权限范围与操作人数（均去重），
 * 以及启用占比；无数据时占比为 '—'。
 */
export function getRoleSummary(items: RoleItem[]): RoleSummary {
  const counts = getRoleEnabledCounts(items);
  return {
    total: items.length,
    enabled: counts['启用'],
    disabled: counts['停用'],
    permissionCount: new Set(items.map((item) => item.permissions)).size,
    operatorCount: new Set(items.map((item) => item.operator)).size,
    enabledRate: items.length > 0 ? `${((counts['启用'] / items.length) * 100).toFixed(1)}%` : '—',
  };
}
