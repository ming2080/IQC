import type { FeedbackItem, FeedbackStatus, FeedbackStatusFilter, FeedbackSummary } from '../types';

/** 意见反馈初始清单（帮助中心 -> 意见反馈），提交时间按序号递减生成 */
export const INITIAL_FEEDBACK_LIST: FeedbackItem[] = Array.from({ length: 25 }, (_, i) => {
  const id = i + 1;
  const types = ['功能建议', '界面优化', '缺陷报错', '性能体验', '其它'];
  const titles = [
    '建议增加移动端扫码验货便捷通道', '优化IQC质检表单自动填充字段', '物料组筛选下拉菜单反应偶发延迟',
    '质检看板增加导出Excel报表快捷按钮', '批量启用派单时提示信息不够明显', '检验员及时性统计报表增加月度环比',
    '邮件组管理页面支持一键测试发送', '设备管理页面的校准提醒颜色加深', '用户管理角色权限分配支持多选折叠',
    '自动派单设置增加规则生效时间段配置'
  ];
  const contents = [
    '在车间现场使用平板或手机时，希望能够直接调用摄像头扫码进行物料录入与派单确认，减少手工输入错误。',
    '希望在录入检验批次时，系统能够根据物料编码自动带出默认的标准检验项目和抽样方案，提高录入效率。',
    '在数据量较大时，物料组下拉选择框偶有轻微卡顿，建议进行前端虚拟滚动或列表缓存优化。',
    '目前的图表分析功能很实用，如果能支持一键导出为Excel或PDF格式的完整质量周报/月报就更完美了。',
    '批量启用/关闭操作执行后，弹出的提示不够醒目，建议增加Toast浮动提示条。',
    '希望能为各检验小组或个人增加月度、季度质量合格率及工作效率的环比趋势图表。'
  ];
  const statuses: FeedbackStatus[] = ['已处理', '处理中', '待处理'];
  const operators = ['张伟', '李娜', '王强', '刘洋', '陈静', '张敏', '李伟', '王芳', '刘军', '陈涛'];

  const dateObj = new Date(Date.now() - i * 3600 * 1000 * 3);

  return {
    id,
    type: types[i % types.length],
    title: titles[i % titles.length],
    content: contents[i % contents.length],
    operator: operators[i % operators.length],
    contact: `1380013${String(1000 + i).slice(-4)}`,
    status: statuses[i % statuses.length],
    updateTime: dateObj.toISOString().replace('T', ' ').substring(0, 16),
  };
});

/** 按处理状态筛选意见反馈，'全部' 返回原列表，与分类、关键字筛选组合生效 */
export function filterFeedbackByStatus(
  items: FeedbackItem[],
  status: FeedbackStatusFilter,
): FeedbackItem[] {
  if (status === '全部') return items;
  return items.filter((item) => item.status === status);
}

/** 汇总各处理状态条数，'全部' 为总数，供状态筛选控件使用 */
export function getFeedbackStatusCounts(
  items: FeedbackItem[],
): Record<FeedbackStatusFilter, number> {
  const counts: Record<FeedbackStatusFilter, number> = {
    '全部': items.length,
    '待处理': 0,
    '处理中': 0,
    '已处理': 0,
  };
  for (const item of items) {
    counts[item.status] += 1;
  }
  return counts;
}

/**
 * 汇总意见反馈：总数、各状态条数、分类数与提交人数（均去重），
 * 以及已处理占比；无数据时占比为 '—'。
 */
export function getFeedbackSummary(items: FeedbackItem[]): FeedbackSummary {
  const counts = getFeedbackStatusCounts(items);
  return {
    total: items.length,
    pending: counts['待处理'],
    processing: counts['处理中'],
    handled: counts['已处理'],
    typeCount: new Set(items.map((item) => item.type)).size,
    operatorCount: new Set(items.map((item) => item.operator)).size,
    handledRate: items.length > 0 ? `${((counts['已处理'] / items.length) * 100).toFixed(1)}%` : '—',
  };
}
