import { Outlet, useLocation } from 'react-router-dom'
import './BasicInfoLayout.css'

const TOTAL_STEPS = 5
const STEP_LABELS = [
  '填寫基本資料',
  '聯絡地址與開戶單位',
  '背景資料',
  '職業資料',
  '其他',
]

export function BasicInfoLayout() {
  const { pathname } = useLocation()
  const stepSegment = pathname.split('/').pop()
  const current = Math.min(Math.max(1, parseInt(stepSegment ?? '1', 10) || 1), TOTAL_STEPS)
  const progress = (current / TOTAL_STEPS) * 100

  return (
    <div className="basic-info-layout">
      <div className="basic-info-layout__progress">
        <span className="basic-info-layout__progress-text">
          第 {current} / {TOTAL_STEPS} 頁 · {STEP_LABELS[current - 1]}
        </span>
        <div className="basic-info-layout__progress-bar">
          <div
            className="basic-info-layout__progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="basic-info-layout__progress-pct">{Math.round(progress)}%</span>
      </div>
      <Outlet context={{ current, total: TOTAL_STEPS }} />
    </div>
  )
}
