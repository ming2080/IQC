import { MessageSquare } from 'lucide-react';
import type { FeedbackStatusFilter } from '../types';

interface FeedbackStatusFilterControlProps {
  value: FeedbackStatusFilter;
  counts: Record<FeedbackStatusFilter, number>;
  onChange: (value: FeedbackStatusFilter) => void;
}

const OPTIONS: FeedbackStatusFilter[] = ['全部', '待处理', '处理中', '已处理'];

/** 意见反馈处理状态筛选：切换即筛选，选项带各状态条数 */
export default function FeedbackStatusFilterControl({ value, counts, onChange }: FeedbackStatusFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="flex items-center space-x-1">
        <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
        <span>处理状态:</span>
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as FeedbackStatusFilter)}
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
