import type { SupplierSummary } from '../types';

/** 供应商清单汇总条：数字由当前筛选结果推导，供方代号/简称/更新人筛选与增删改后自动联动 */
export default function SupplierSummaryBar({ summary }: { summary: SupplierSummary }) {
  const items = [
    { label: '供应商总数', value: summary.total, cls: 'text-slate-800' },
    { label: '供方代号数', value: summary.codeCount, cls: 'text-blue-600' },
    { label: '供方简称数', value: summary.abbrCount, cls: 'text-blue-600' },
    { label: '更新人数', value: summary.updaterCount, cls: 'text-indigo-600' },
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
