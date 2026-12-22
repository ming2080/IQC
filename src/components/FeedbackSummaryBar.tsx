import type { FeedbackSummary } from '../types';

/** 意见反馈汇总条：数字由当前筛选结果推导，分类/状态/关键字筛选与新增后自动联动 */
export default function FeedbackSummaryBar({ summary }: { summary: FeedbackSummary }) {
  const items = [
    { label: '反馈总数', value: summary.total, cls: 'text-slate-800' },
    { label: '待处理', value: summary.pending, cls: 'text-amber-600' },
    { label: '处理中', value: summary.processing, cls: 'text-blue-600' },
    { label: '已处理', value: summary.handled, cls: 'text-emerald-600' },
    { label: '已处理占比', value: summary.handledRate, cls: 'text-emerald-600' },
    { label: '反馈分类', value: summary.typeCount, cls: 'text-indigo-600' },
    { label: '提交人', value: summary.operatorCount, cls: 'text-indigo-600' },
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
