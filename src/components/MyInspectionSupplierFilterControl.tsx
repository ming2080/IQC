import { Building2 } from 'lucide-react';

interface MyInspectionSupplierFilterControlProps {
  /** 当前供方筛选，'全部' 表示不过滤 */
  value: string;
  /** 供方选项：'全部' 在首位，其后为各供方简称 */
  options: string[];
  /** 各选项对应的任务条数 */
  counts: Record<string, number>;
  /** 供方筛选变化回调 */
  onChange: (value: string) => void;
}

/**
 * 我的检验任务供方筛选：下拉选择供方简称，
 * 切换后立即重新筛选任务列表，选项后显示各供方任务条数。
 */
export default function MyInspectionSupplierFilterControl({ value, options, counts, onChange }: MyInspectionSupplierFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs font-semibold text-slate-600 flex items-center space-x-1">
        <Building2 className="w-3.5 h-3.5 text-slate-400" />
        <span>供方:</span>
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 outline-none cursor-pointer hover:bg-slate-200 transition max-w-[180px]"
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
