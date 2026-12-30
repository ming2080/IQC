import type { MaterialManagementSummary } from '../types';

/** 物料管理汇总条：数字由当前筛选结果推导，物料组/编码/类型/自动派单/维护人筛选与增删改后自动联动 */
export default function MaterialManagementSummaryBar({ summary }: { summary: MaterialManagementSummary }) {
  const items = [
    { label: '物料总数', value: summary.total, cls: 'text-slate-800' },
    { label: '物料组数', value: summary.groupCount, cls: 'text-blue-600' },
    { label: '物料类别数', value: summary.categoryCount, cls: 'text-blue-600' },
    { label: '加严检验', value: summary.strictCount, cls: 'text-indigo-600' },
    { label: '自动派单', value: summary.autoDispatchCount, cls: 'text-indigo-600' },
    { label: '标准工时合计', value: `${summary.stdHoursTotal}h`, cls: 'text-slate-800' },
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
