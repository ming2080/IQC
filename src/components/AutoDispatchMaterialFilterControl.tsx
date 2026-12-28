interface AutoDispatchMaterialFilterControlProps {
  value: string;
  materialGroups: string[];
  counts: Record<string, number>;
  onChange: (value: string) => void;
}

/** 自动派单物料组筛选：物料组选项由当前清单推导（不再写死），切换即筛选，选项带各物料组条数 */
export default function AutoDispatchMaterialFilterControl({ value, materialGroups, counts, onChange }: AutoDispatchMaterialFilterControlProps) {
  const options = ['全部', ...materialGroups];
  return (
    <div className="flex items-center space-x-2">
      <span>物料组:</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-56 px-3 py-1.5 border border-slate-300 rounded focus:border-blue-500 outline-none text-xs bg-white cursor-pointer"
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
