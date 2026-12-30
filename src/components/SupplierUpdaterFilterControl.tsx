import type { SupplierUpdaterFilter } from '../types';

interface SupplierUpdaterFilterControlProps {
  value: SupplierUpdaterFilter;
  updaters: string[];
  counts: Record<string, number>;
  onChange: (value: SupplierUpdaterFilter) => void;
}

/** 供应商更新人筛选：更新人选项由当前清单推导，切换即筛选，选项带各更新人条数，与供方代号/简称查询组合生效 */
export default function SupplierUpdaterFilterControl({ value, updaters, counts, onChange }: SupplierUpdaterFilterControlProps) {
  const options = ['全部', ...updaters];
  return (
    <div className="flex items-center space-x-2">
      <label className="font-semibold text-slate-600">更新人：</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 bg-white border border-slate-300 rounded-xl outline-none focus:border-indigo-500 w-36 cursor-pointer"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option} ({counts[option] ?? 0})
          </option>
        ))}
      </select>
    </div>
  );
}
