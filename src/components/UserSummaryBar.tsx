import type { UserSummary } from '../types';

/** 用户汇总条：数字由当前筛选结果推导，关键字/部门筛选与增删、启停后自动联动 */
export default function UserSummaryBar({ summary }: { summary: UserSummary }) {
  const items = [
    { label: '用户总数', value: summary.total, cls: 'text-slate-800' },
    { label: '启用', value: summary.enabled, cls: 'text-emerald-600' },
    { label: '停用', value: summary.disabled, cls: 'text-rose-600' },
    { label: '启用占比', value: summary.enabledRate, cls: 'text-emerald-600' },
    { label: '参与自动派单', value: summary.autoDispatchCount, cls: 'text-indigo-600' },
    { label: '所属部门', value: summary.departmentCount, cls: 'text-indigo-600' },
    { label: '检验物料组', value: summary.materialGroupCount, cls: 'text-indigo-600' },
  ];
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-600">
      {items.map((item) => (
        <span key={item.label}>
          {item.label} <span className={`font-bold ${item.cls}`}>{item.value}</span>
        </span>
      ))}
    </div>
  );
}
