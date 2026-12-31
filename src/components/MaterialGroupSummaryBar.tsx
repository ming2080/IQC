import type { MaterialGroupSummary } from '../types';

/** 物料组汇总条：数字由当前筛选结果推导，代号/名称/抽样方案筛选与增删改后自动联动 */
export default function MaterialGroupSummaryBar({ summary }: { summary: MaterialGroupSummary }) {
  const items = [
    { label: '物料组总数', value: summary.total, cls: 'text-slate-800' },
    { label: '物料组代号数', value: summary.codeCount, cls: 'text-blue-600' },
    { label: '抽样方案种数', value: summary.samplingPlanCount, cls: 'text-blue-600' },
    { label: '维护人数', value: summary.maintainerCount, cls: 'text-indigo-600' },
    { label: '最近维护', value: summary.latestUpdateTime, cls: 'text-slate-800' },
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
