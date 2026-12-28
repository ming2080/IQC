import type { SamplingPlanSummary } from '../types';

/** 抽样方案汇总条：数字由当前筛选结果推导，抽样方案/检验方案/AQL 筛选与增删改后自动联动 */
export default function SamplingPlanSummaryBar({ summary }: { summary: SamplingPlanSummary }) {
  const items = [
    { label: '方案总数', value: summary.total, cls: 'text-slate-800' },
    { label: '抽样方案种数', value: summary.schemeCount, cls: 'text-blue-600' },
    { label: '检验方案种数', value: summary.testPlanCount, cls: 'text-blue-600' },
    { label: 'AQL种数', value: summary.aqlCount, cls: 'text-indigo-600' },
    { label: '抽样数量合计', value: summary.sampleQtyTotal, cls: 'text-slate-800' },
    { label: '加严抽样合计', value: summary.strictSampleQtyTotal, cls: 'text-slate-800' },
    { label: '维护人数', value: summary.maintainerCount, cls: 'text-indigo-600' },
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
