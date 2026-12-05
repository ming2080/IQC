import { Filter } from 'lucide-react';
import type { QmAuditIqcConclusionFilter } from '../types';

interface QmAuditIqcConclusionFilterControlProps {
  /** 当前 IQC 主管结论筛选 */
  value: QmAuditIqcConclusionFilter;
  /** 结论筛选变化回调 */
  onChange: (value: QmAuditIqcConclusionFilter) => void;
  /** 各结论的任务条数 */
  counts: Record<QmAuditIqcConclusionFilter, number>;
}

const CONCLUSION_OPTIONS: QmAuditIqcConclusionFilter[] = ['全部', '合格', '让步接收', '退货'];

/**
 * 质量主管审核 IQC 主管结论筛选：全部 / 合格 / 让步接收 / 退货，
 * 切换后立即重新筛选审核任务列表，按钮上显示各结论条数。
 */
export default function QmAuditIqcConclusionFilterControl({ value, onChange, counts }: QmAuditIqcConclusionFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="text-xs font-semibold text-slate-600 flex items-center space-x-1">
        <Filter className="w-3.5 h-3.5 text-slate-400" />
        <span>IQC主管结论:</span>
      </span>
      <div className="flex items-center space-x-1">
        {CONCLUSION_OPTIONS.map((option) => (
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
