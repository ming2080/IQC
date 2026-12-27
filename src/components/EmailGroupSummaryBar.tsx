import type { EmailGroupSummary } from '../types';

/** 邮件组汇总条：数字由当前筛选结果推导，代号/名称/操作人筛选与增删改后自动联动 */
export default function EmailGroupSummaryBar({ summary }: { summary: EmailGroupSummary }) {
  const items = [
    { label: '邮件组总数', value: summary.total, cls: 'text-slate-800' },
    { label: '代号种类', value: summary.codeCount, cls: 'text-indigo-600' },
    { label: '名称种类', value: summary.nameCount, cls: 'text-indigo-600' },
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
