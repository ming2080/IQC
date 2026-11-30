import { Zap } from 'lucide-react';
import type { MyInspectionUrgentFilter } from '../types';

interface MyInspectionUrgentFilterControlProps {
  /** 当前加急筛选 */
  value: MyInspectionUrgentFilter;
  /** 加急筛选变化回调 */
  onChange: (value: MyInspectionUrgentFilter) => void;
  /** 各选项的任务条数 */
  counts: Record<MyInspectionUrgentFilter, number>;
}

const URGENT_OPTIONS: MyInspectionUrgentFilter[] = ['全部', '仅加急'];

/**
 * 我的检验任务加急筛选：全部 / 仅加急，
 * 切换后立即重新筛选任务列表，按钮上显示各选项条数。
 */
export default function MyInspectionUrgentFilterControl({ value, onChange, counts }: MyInspectionUrgentFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs font-semibold text-slate-600 flex items-center space-x-1">
        <Zap className="w-3.5 h-3.5 text-slate-400" />
        <span>加急:</span>
      </span>
      <div className="flex items-center space-x-1">
        {URGENT_OPTIONS.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
              value === option
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            {option} ({counts[option]})
          </button>
        ))}
      </div>
    </div>
  );
}
