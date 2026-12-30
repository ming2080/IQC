import type { MaterialMaintainerFilter } from '../types';

interface MaterialMaintainerFilterControlProps {
  value: MaterialMaintainerFilter;
  maintainers: string[];
  counts: Record<string, number>;
  onChange: (value: MaterialMaintainerFilter) => void;
}

/** 物料维护人筛选：维护人选项由当前清单推导，切换即筛选，选项带各维护人条数，与物料组/编码/类型/自动派单查询组合生效 */
export default function MaterialMaintainerFilterControl({ value, maintainers, counts, onChange }: MaterialMaintainerFilterControlProps) {
  const options = ['全部', ...maintainers];
  return (
    <div className="flex items-center space-x-2">
      <span>维护人:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-36 px-3 py-1.5 border border-slate-300 rounded focus:border-blue-500 outline-none text-xs bg-white cursor-pointer"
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
