import type { InspectorTimelinessSummary } from '../types';

/** 检验员及时性汇总条：数字由当前查询结果推导，姓名/时间查询与重置后自动联动 */
export default function InspectorTimelinessSummaryBar({ summary }: { summary: InspectorTimelinessSummary }) {
  const items = [
    { label: '检验员', value: summary.inspectorCount, cls: 'text-slate-800' },
    { label: '检验总批数', value: summary.totalBatches, cls: 'text-slate-800' },
    { label: '完成批数', value: summary.completedBatches, cls: 'text-blue-600' },
    { label: '整体完成率', value: summary.completionRate, cls: 'text-emerald-600' },
    { label: '按时完成批数', value: summary.timelyBatches, cls: 'text-blue-600' },
    { label: '整体按时率', value: summary.timelyRate, cls: 'text-emerald-600' },
    { label: '合格', value: summary.passed, cls: 'text-emerald-600' },
    { label: '让步接收', value: summary.concession, cls: 'text-amber-600' },
    { label: '退货', value: summary.rejected, cls: 'text-rose-600' },
    { label: '评审', value: summary.review, cls: 'text-indigo-600' },
  ];
  return (
    <div className="bg-white rounded-lg px-4 py-2.5 border border-slate-200 shadow-2xs flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-slate-600">
      {items.map((item) => (
        <span key={item.label}>
          {item.label} <span className={`font-bold ${item.cls}`}>{item.value}</span>
        </span>
      ))}
    </div>
  );
}
