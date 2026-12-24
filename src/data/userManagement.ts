import type { UserDepartmentFilter, UserItem, UserSummary } from '../types';

/** 用户管理初始清单（权限管理 -> 用户管理） */
export const INITIAL_USER_MANAGEMENT_LIST: UserItem[] = Array.from({ length: 60 }, (_, i) => {
  const id = i + 1;
  const names = ['张伟', '王伟', '李娜', '王芳', '张敏', '李伟', '刘洋', '陈静', '杨洋', '黄健', '吴杰', '郑晨', '王强', '刘涛', '李强', '赵磊', '孙涛', '郭敏', '周涛', '林峰'];
  const operators = ['张伟', '李娜', '王强', '刘洋', '陈静', '张敏', '李伟', '王芳', '刘军', '陈涛'];
  const name = names[i % names.length];
  const operator = operators[i % operators.length];
  const account = 10001 + i;
  return {
    id,
    enabled: true,
    account: String(account),
    name: `${name}${i > 19 ? Math.floor(i / 20) + 1 : ''}`,
    department: i % 3 === 0 ? '质检部' : i % 3 === 1 ? '计量室' : '实验室',
    dispatchOrder: i + 1,
    signRole: i % 2 === 0 ? '外检组长' : '质检经理',
    userRole: 'IQC检验员',
    inspectorCode: `QC${String(i + 1).padStart(3, '0')}`,
    autoDispatch: i % 3 === 0 ? '否' : '是',
    materialGroup: i % 2 === 0 ? '主控MCU与微处理器' : 'SMT车规贴片电容',
    ip: `192.168.1.${101 + (i % 100)}`,
    email: `user${account}@company.com`,
    leaveStart: '—',
    leaveEnd: '—',
    operator,
    updateTime: '2026-10-20 12:12',
  };
});

/** 按关键字筛选用户：账号、姓名或检验员代号包含关键字，空关键字返回原列表 */
export function filterUsersByKeyword(items: UserItem[], keyword: string): UserItem[] {
  const trimmed = keyword.trim();
  if (!trimmed) return items;
  return items.filter(
    (item) =>
      item.account.includes(trimmed) ||
      item.name.includes(trimmed) ||
      item.inspectorCode.includes(trimmed),
  );
}

/** 当前用户清单中的所属部门（去重并保持首次出现顺序），供部门筛选控件使用 */
export function getUserDepartments(items: UserItem[]): string[] {
  return [...new Set(items.map((item) => item.department))];
}

/** 按所属部门筛选用户，'全部' 返回原列表，与关键字筛选组合生效 */
export function filterUsersByDepartment(
  items: UserItem[],
  filter: UserDepartmentFilter,
): UserItem[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.department === filter);
}

/** 汇总各所属部门条数，'全部' 为总数，供部门筛选控件使用 */
export function getUserDepartmentCounts(items: UserItem[]): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) {
    counts[item.department] = (counts[item.department] ?? 0) + 1;
  }
  return counts;
}

/**
 * 汇总用户：总数、启用/停用、参与自动派单人数、所属部门与检验物料组数
 * （均去重），以及启用占比；无数据时占比为 '—'。
 */
export function getUserSummary(items: UserItem[]): UserSummary {
  const enabled = items.filter((item) => item.enabled).length;
  return {
    total: items.length,
    enabled,
    disabled: items.length - enabled,
    autoDispatchCount: items.filter((item) => item.autoDispatch === '是').length,
    departmentCount: new Set(items.map((item) => item.department)).size,
    materialGroupCount: new Set(items.map((item) => item.materialGroup)).size,
    enabledRate: items.length > 0 ? `${((enabled / items.length) * 100).toFixed(1)}%` : '—',
  };
}
