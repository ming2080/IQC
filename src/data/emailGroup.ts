import type { EmailGroupItem, EmailGroupOperatorFilter, EmailGroupSummary } from '../types';

/** 邮件组管理初始清单（权限管理 -> 邮件组管理） */
export const INITIAL_EMAIL_GROUP_LIST: EmailGroupItem[] = Array.from({ length: 25 }, (_, i) => {
  const id = i + 1;
  const codes = ['A001', 'A002', 'A003', 'A004', 'A005', 'A006', 'A007', 'A008', 'A009', 'A010'];
  const names = ['不合格信息通知', '质检异常提醒', '巡检超期预警', '外协件送检通知', 'IQC批次审核通知', 'IPQC巡检异常通告', 'FQC成品放行通告', '质量客诉跟进通知', '计量设备校准通知', '供方质量月报推送'];
  const descs = ['入厂检验不合格信息通知', '生产过程异常即时推送', '巡检任务超时未完成预警', '外协件到货送检提醒', 'IQC来料检验批次审核通告', 'IPQC制程巡检异常通告', 'FQC成品检验放行通知', '客诉问题跟进处理派发通知', '检验设备到期校准提醒', '供应商质量表现月报自动推送'];
  const operators = ['张伟', '李娜', '王强', '刘洋', '陈静', '张敏', '李伟', '王芳', '刘军', '陈涛'];
  const dateObj = new Date(Date.now() - i * 3600 * 1000 * 2);
  return {
    id,
    groupCode: codes[i % codes.length],
    groupName: names[i % names.length],
    groupDesc: descs[i % descs.length],
    operator: operators[i % operators.length],
    updateTime: dateObj.toISOString().replace('T', ' ').substring(0, 16),
  };
});

/** 按代号与名称关键字筛选邮件组，空关键字不限制，与操作人筛选组合生效 */
export function searchEmailGroups(items: EmailGroupItem[], code: string, name: string): EmailGroupItem[] {
  const codeKeyword = code.trim();
  const nameKeyword = name.trim();
  return items.filter((item) => {
    if (codeKeyword && !item.groupCode.includes(codeKeyword)) return false;
    if (nameKeyword && !item.groupName.includes(nameKeyword)) return false;
    return true;
  });
}

/** 当前邮件组清单中的操作人（去重并保持首次出现顺序），供操作人筛选控件使用 */
export function getEmailGroupOperators(items: EmailGroupItem[]): string[] {
  return [...new Set(items.map((item) => item.operator))];
}

/** 按操作人筛选邮件组，'全部' 返回原列表 */
export function filterEmailGroupsByOperator(items: EmailGroupItem[], filter: EmailGroupOperatorFilter): EmailGroupItem[] {
  if (filter === '全部') return items;
  return items.filter((item) => item.operator === filter);
}

/** 汇总各操作人条数，'全部' 为总数，供操作人筛选控件使用 */
export function getEmailGroupOperatorCounts(items: EmailGroupItem[]): Record<string, number> {
  const counts: Record<string, number> = { '全部': items.length };
  for (const item of items) {
    counts[item.operator] = (counts[item.operator] ?? 0) + 1;
  }
  return counts;
}

/** 汇总邮件组：总数、代号/名称/操作人数（均去重）与最近更新时间；无数据时最近更新为 '—' */
export function getEmailGroupSummary(items: EmailGroupItem[]): EmailGroupSummary {
  return {
    total: items.length,
    codeCount: new Set(items.map((item) => item.groupCode)).size,
    nameCount: new Set(items.map((item) => item.groupName)).size,
    operatorCount: new Set(items.map((item) => item.operator)).size,
    latestUpdateTime: items.length > 0 ? items.map((item) => item.updateTime).sort().at(-1) ?? '—' : '—',
  };
}
