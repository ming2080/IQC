import { UserRound } from 'lucide-react';
import type { EmailGroupOperatorFilter } from '../types';

interface EmailGroupOperatorFilterControlProps {
  value: EmailGroupOperatorFilter;
  operators: string[];
  counts: Record<string, number>;
  onChange: (value: EmailGroupOperatorFilter) => void;
}

/** 邮件组操作人筛选：操作人选项由当前清单推导，切换即筛选，选项带各操作人条数 */
export default function EmailGroupOperatorFilterControl({ value, operators, counts, onChange }: EmailGroupOperatorFilterControlProps) {
  const options = ['全部', ...operators];
  return (
    <div className="flex items-center space-x-2">
      <span className="flex items-center space-x-1">
        <UserRound className="w-3.5 h-3.5 text-slate-400" />
        <span>操作人:</span>
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-1.5 border border-slate-300 rounded focus:border-blue-500 outline-none text-xs bg-white cursor-pointer"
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
