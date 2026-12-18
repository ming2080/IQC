import { Wrench } from 'lucide-react';
import type { EquipmentStatusFilter } from '../types';

interface EquipmentStatusFilterControlProps {
  value: EquipmentStatusFilter;
  counts: Record<EquipmentStatusFilter, number>;
  onChange: (value: EquipmentStatusFilter) => void;
}

const OPTIONS: EquipmentStatusFilter[] = ['全部', '在用', '报废'];

/** 设备管理状态筛选：切换即筛选，选项带各状态台数 */
export default function EquipmentStatusFilterControl({ value, counts, onChange }: EquipmentStatusFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="flex items-center space-x-1">
        <Wrench className="w-3.5 h-3.5 text-slate-400" />
        <span>设备状态:</span>
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as EquipmentStatusFilter)}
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
