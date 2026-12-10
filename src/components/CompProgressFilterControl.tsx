import { Filter } from 'lucide-react';
import type { CompProgressFilter } from '../types';

interface CompProgressFilterControlProps {
  /** 当前检验进度筛选 */
  value: CompProgressFilter;
  /** 检验进度筛选变化回调 */
  onChange: (value: CompProgressFilter) => void;
  /** 各进度的任务条数 */
  counts: Record<CompProgressFilter, number>;
}

const PROGRESS_OPTIONS: CompProgressFilter[] = ['全部', '待抽样', '检验中', 'IQC主管审核', '质量主管审核', '已完结'];

/**
 * 综合查询检验进度筛选：全部 / 待抽样 / 检验中 / IQC主管审核 / 质量主管审核 / 已完结，
 * 切换后立即重新筛选综合查询任务列表，按钮上显示各进度条数。
 */
export default function CompProgressFilterControl({ value, onChange, counts }: CompProgressFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs font-semibold text-slate-600 flex items-center space-x-1">
        <Filter className="w-3.5 h-3.5 text-slate-400" />
        <span>检验进度:</span>
      </span>
      <div className="flex items-center space-x-1 flex-wrap">
        {PROGRESS_OPTIONS.map((option) => (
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
