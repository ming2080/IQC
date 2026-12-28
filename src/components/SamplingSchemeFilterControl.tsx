import type { SamplingSchemeFilter } from '../types';

interface SamplingSchemeFilterControlProps {
  value: SamplingSchemeFilter;
  schemes: string[];
  counts: Record<string, number>;
  onChange: (value: SamplingSchemeFilter) => void;
}

/** 抽样方案筛选：方案选项由当前清单推导，切换即筛选，选项带各方案条数，与检验方案/AQL 查询组合生效 */
export default function SamplingSchemeFilterControl({ value, schemes, counts, onChange }: SamplingSchemeFilterControlProps) {
  const options = ['全部', ...schemes];
  return (
    <div className="flex items-center space-x-2">
      <span>抽样方案:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-40 px-3 py-1.5 border border-slate-300 rounded focus:border-blue-500 outline-none text-xs bg-white cursor-pointer"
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
