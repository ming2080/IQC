import type { AutoDispatchSummary } from '../types';

/** 自动派单汇总条：数字由当前筛选结果推导，物料组/启用状态筛选与启停、批量启停后自动联动 */
export default function AutoDispatchSummaryBar({ summary }: { summary: AutoDispatchSummary }) {
  const items = [
    { label: '设置总数', value: summary.total, cls: 'text-slate-800' },
    { label: '已启用', value: summary.enabled, cls: 'text-blue-600' },
    { label: '已关闭', value: summary.disabled, cls: 'text-slate-500' },
    { label: '启用占比', value: summary.enabledRate, cls: 'text-blue-600' },
    { label: '物料组数', value: summary.materialGroupCount, cls: 'text-indigo-600' },
    { label: '操作人数', value: summary.operatorCount, cls: 'text-indigo-600' },
    { label: '最近更新', value: summary.latestUpdateTime, cls: 'text-slate-800' },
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
