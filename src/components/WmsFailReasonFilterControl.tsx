import { Filter } from 'lucide-react';
import type { WmsFailReasonFilter } from '../types';

interface WmsFailReasonFilterControlProps {
  /** 当前自动派单失败原因筛选 */
  value: WmsFailReasonFilter;
  /** 失败原因筛选变化回调 */
  onChange: (value: WmsFailReasonFilter) => void;
  /** 有无失败原因的任务条数 */
  counts: Record<WmsFailReasonFilter, number>;
}

const FAIL_REASON_OPTIONS: WmsFailReasonFilter[] = ['全部', '有失败原因', '无失败原因'];

/**
 * WMS待单自动派单失败原因筛选：全部 / 有失败原因 / 无失败原因，
 * 切换后立即重新筛选待单任务列表，按钮上显示各分组条数。
 */
export default function WmsFailReasonFilterControl({ value, onChange, counts }: WmsFailReasonFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs font-semibold text-slate-600 flex items-center space-x-1">
        <Filter className="w-3.5 h-3.5 text-slate-400" />
        <span>失败原因:</span>
      </span>
      <div className="flex items-center space-x-1">
        {FAIL_REASON_OPTIONS.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition ${
              value === option
                ? 'bg-indigo-600 text-white shadow-md'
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
