import { User } from 'lucide-react';

interface DispatchInspectorFilterControlProps {
  /** 当前检验员筛选，'全部' 表示不过滤 */
  value: string;
  /** 检验员选项：'全部' 在首位，其后为各检验员姓名 */
  options: string[];
  /** 各选项对应的任务条数 */
  counts: Record<string, number>;
  /** 检验员筛选变化回调 */
  onChange: (value: string) => void;
}

/**
 * 零星物料派单检验员筛选：下拉选择检验员，
 * 切换后立即重新筛选派单任务列表，选项后显示各检验员任务条数。
 */
export default function DispatchInspectorFilterControl({ value, options, counts, onChange }: DispatchInspectorFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs font-semibold text-slate-600 flex items-center space-x-1">
        <User className="w-3.5 h-3.5 text-slate-400" />
        <span>检验员:</span>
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
