import type { AutoDispatchEnabledFilter } from '../types';

interface AutoDispatchEnabledFilterControlProps {
  value: AutoDispatchEnabledFilter;
  counts: Record<AutoDispatchEnabledFilter, number>;
  onChange: (value: AutoDispatchEnabledFilter) => void;
}

const OPTIONS: AutoDispatchEnabledFilter[] = ['全部', '启用', '关闭'];

/** 自动派单启用状态筛选：全部/启用/关闭切换即筛选，选项带各状态条数，与物料组筛选组合生效 */
export default function AutoDispatchEnabledFilterControl({ value, counts, onChange }: AutoDispatchEnabledFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span>启用状态:</span>
      <div className="flex items-center rounded border border-slate-300 overflow-hidden">
        {OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
              value === option ? 'bg-blue-600 text-white' : 'bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            {option} ({counts[option] ?? 0})
          </button>
        ))}
      </div>
    </div>
  );
}
