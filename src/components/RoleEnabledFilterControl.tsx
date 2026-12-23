import { Shield } from 'lucide-react';
import type { RoleEnabledFilter } from '../types';

interface RoleEnabledFilterControlProps {
  value: RoleEnabledFilter;
  counts: Record<RoleEnabledFilter, number>;
  onChange: (value: RoleEnabledFilter) => void;
}

const OPTIONS: RoleEnabledFilter[] = ['全部', '启用', '停用'];

/** 角色启动状态筛选：切换即筛选，选项带各状态条数 */
export default function RoleEnabledFilterControl({ value, counts, onChange }: RoleEnabledFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="flex items-center space-x-1">
        <Shield className="w-3.5 h-3.5 text-slate-400" />
        <span>启动状态:</span>
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as RoleEnabledFilter)}
        className="px-3 py-1.5 border border-slate-300 rounded focus:border-blue-500 outline-none text-xs bg-white cursor-pointer"
      >
        {OPTIONS.map((option) => (
          <option key={option} value={option}>
            {option} ({counts[option] ?? 0})
          </option>
        ))}
      </select>
    </div>
  );
}
