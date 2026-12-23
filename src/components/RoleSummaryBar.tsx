import type { RoleSummary } from '../types';

/** 角色汇总条：数字由当前筛选结果推导，名称/启动状态筛选与启停切换后自动联动 */
export default function RoleSummaryBar({ summary }: { summary: RoleSummary }) {
  const items = [
    { label: '角色总数', value: summary.total, cls: 'text-slate-800' },
    { label: '启用', value: summary.enabled, cls: 'text-emerald-600' },
    { label: '停用', value: summary.disabled, cls: 'text-rose-600' },
    { label: '启用占比', value: summary.enabledRate, cls: 'text-emerald-600' },
    { label: '权限范围', value: summary.permissionCount, cls: 'text-indigo-600' },
    { label: '操作人', value: summary.operatorCount, cls: 'text-indigo-600' },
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
