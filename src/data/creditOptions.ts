/** 自填徵信選項 */

/** 年收入、總收入：五個區間單選 */
export const INCOME_OPTIONS = [
  { value: 'under50', label: '50萬以下' },
  { value: '50-100', label: '50萬～100萬' },
  { value: '100-200', label: '100萬～200萬' },
  { value: '200-500', label: '200萬～500萬' },
  { value: 'over500', label: '500萬以上' },
]

/** 投資經歷：複選 */
export const INVESTMENT_EXP_OPTIONS = [
  { value: 'stock', label: '股票' },
  { value: 'futures', label: '期貨' },
  { value: 'options', label: '選擇權' },
  { value: 'fund', label: '基金' },
  { value: 'other', label: '其他' },
]

/** 資金來源：複選 */
export const FUND_SOURCE_OPTIONS = [
  { value: 'salary', label: '薪資' },
  { value: 'investment', label: '投資收益' },
  { value: 'savings', label: '儲蓄' },
  { value: 'inheritance', label: '繼承／贈與' },
  { value: 'other', label: '其他' },
]
