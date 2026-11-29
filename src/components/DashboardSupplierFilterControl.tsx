import { Building2 } from 'lucide-react';

interface DashboardSupplierFilterControlProps {
  /** 当前供应商筛选，'全部' 表示不过滤 */
  value: string;
  /** 供应商选项：'全部' 在首位，其后为各供应商名称 */
  options: string[];
  /** 各选项对应的物料条数 */
  counts: Record<string, number>;
  /** 供应商筛选变化回调 */
  onChange: (value: string) => void;
}

/**
 * 首页看板清单供应商筛选：下拉选择供应商，
 * 同时作用于待检、检验中、检验结果三张清单，
 * 选项后显示该供应商在三张清单中的合计条数。
 */
export default function DashboardSupplierFilterControl({ value, options, counts, onChange }: DashboardSupplierFilterControlProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 px-4 py-3 flex items-center gap-2 shrink-0">
      <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
      <span className="text-xs text-slate-500 whitespace-nowrap">供应商</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-xs font-bold text-slate-700 bg-slate-100 rounded-md px-2 py-1 outline-none cursor-pointer hover:bg-slate-200 transition max-w-[160px]"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}（{counts[option] ?? 0}）
          </option>
        ))}
      </select>
    </div>
  );
}
