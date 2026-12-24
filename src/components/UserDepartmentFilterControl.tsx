import { Building2 } from 'lucide-react';
import type { UserDepartmentFilter } from '../types';

interface UserDepartmentFilterControlProps {
  value: UserDepartmentFilter;
  departments: string[];
  counts: Record<string, number>;
  onChange: (value: UserDepartmentFilter) => void;
}

/** 用户所属部门筛选：部门选项由当前清单推导，切换即筛选，选项带各部门条数 */
export default function UserDepartmentFilterControl({
  value,
  departments,
  counts,
  onChange,
}: UserDepartmentFilterControlProps) {
  const options = ['全部', ...departments];
  return (
    <div className="flex items-center space-x-2">
      <span className="flex items-center space-x-1">
        <Building2 className="w-3.5 h-3.5 text-slate-400" />
        <span>所属部门:</span>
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
