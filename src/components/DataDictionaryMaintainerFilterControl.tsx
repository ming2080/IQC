import { User } from 'lucide-react';

interface DataDictionaryMaintainerFilterControlProps {
  value: string;
  maintainers: string[];
  counts: Record<string, number>;
  onChange: (value: string) => void;
}

/** 数据字典维护人筛选：切换即筛选，选项带各维护人的字典条数，与名称/code 查询组合生效 */
export default function DataDictionaryMaintainerFilterControl({
  value,
  maintainers,
  counts,
  onChange,
}: DataDictionaryMaintainerFilterControlProps) {
  return (
    <div className="flex items-center space-x-2">
      <span className="flex items-center space-x-1">
        <User className="w-3.5 h-3.5 text-slate-400" />
        <span>维护人:</span>
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-1.5 border border-slate-300 rounded focus:border-blue-500 outline-none text-xs bg-white cursor-pointer"
      >
        <option value="全部">全部 ({counts['全部'] ?? 0})</option>
        {maintainers.map((maintainer) => (
          <option key={maintainer} value={maintainer}>
            {maintainer} ({counts[maintainer] ?? 0})
          </option>
        ))}
      </select>
    </div>
  );
}
