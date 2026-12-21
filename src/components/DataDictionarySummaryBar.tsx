import type { DataDictionarySummary } from '../types';

/** 数据字典汇总条：数字由当前查询/筛选结果推导，查询、维护人筛选与增删后自动联动 */
export default function DataDictionarySummaryBar({ summary }: { summary: DataDictionarySummary }) {
  const items = [
    { label: '字典总数', value: summary.total, cls: 'text-slate-800' },
    { label: '维护人数', value: summary.maintainerCount, cls: 'text-blue-600' },
    { label: '字典值总个数', value: summary.totalValueCount, cls: 'text-emerald-600' },
    { label: '单字典最多值', value: summary.maxValueCount, cls: 'text-indigo-600' },
    { label: '最近更新', value: summary.latestUpdateTime, cls: 'text-slate-800 font-mono' },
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
