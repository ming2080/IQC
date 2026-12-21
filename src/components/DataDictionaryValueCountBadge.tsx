interface DataDictionaryValueCountBadgeProps {
  /** 该字典的字典值个数，由字典值按 '/' 分隔推导 */
  count: number;
}

/** 数据字典值个数徽标：值越多颜色越深，便于一眼看出字典规模 */
export default function DataDictionaryValueCountBadge({ count }: DataDictionaryValueCountBadgeProps) {
  const cls =
    count >= 8
      ? 'bg-indigo-100 text-indigo-700'
      : count >= 5
        ? 'bg-blue-100 text-blue-700'
        : 'bg-slate-100 text-slate-600';
  return (
    <span className={`inline-block min-w-7 px-1.5 py-0.5 rounded-full text-[11px] font-bold text-center ${cls}`}>
      {count}
    </span>
  );
}
