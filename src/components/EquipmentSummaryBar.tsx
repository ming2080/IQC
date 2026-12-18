import type { EquipmentSummary } from '../types';

/** 设备管理汇总条：数字由当前设备列表推导，查询/状态筛选/增删后自动联动 */
export default function EquipmentSummaryBar({ summary }: { summary: EquipmentSummary }) {
  const items = [
    { label: '设备总数', value: summary.total, cls: 'text-slate-800' },
    { label: '在用', value: summary.inUse, cls: 'text-emerald-600' },
    { label: '报废', value: summary.scrapped, cls: 'text-rose-600' },
    { label: '设备类别', value: summary.categoryCount, cls: 'text-blue-600' },
    { label: '使用单位', value: summary.departmentCount, cls: 'text-indigo-600' },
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
