import { Link } from 'react-router-dom'
import './StepIndicator.css'

const STEPS = [
  { path: '/open-account/identity', label: '基本資料' },
  { path: '/open-account/quiz', label: '風險測驗' },
  { path: '/open-account/upload', label: '證件上傳' },
  { path: '/open-account/basic', label: '填寫資料' },
  { path: '/open-account/agreements', label: '約定簽署' },
] as const

type StepIndicatorProps = {
  currentStep: number
}

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  return (
    <nav className="step-indicator" aria-label="開戶進度">
      <ol className="step-indicator__list">
        {STEPS.map((step, index) => {
          const isActive = index + 1 === currentStep
          const isPast = index + 1 < currentStep
          return (
            <li
              key={step.path}
              className={`step-indicator__item ${isActive ? 'step-indicator__item--active' : ''} ${isPast ? 'step-indicator__item--past' : ''}`}
            >
              <span className="step-indicator__dot" aria-hidden />
              {index < STEPS.length - 1 && (
                <span className="step-indicator__line" aria-hidden />
              )}
              <Link
                to={step.path}
                className="step-indicator__label"
                aria-current={isActive ? 'step' : undefined}
              >
                {step.label}
              </Link>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export function getStepIndex(pathname: string): number {
  if (pathname.includes('/open-account/identity')) return 1
  if (pathname.includes('/open-account/quiz')) return 2
  if (pathname.includes('/open-account/upload')) return 3
  if (pathname.includes('/open-account/basic')) return 4
  if (
    pathname.includes('/open-account/agreements') ||
    pathname.includes('/open-account/credit') ||
    pathname.includes('/open-account/sign')
  )
    return 5
  const i = STEPS.findIndex((s) => pathname.startsWith(s.path))
  return i >= 0 ? i + 1 : 1
}

export { STEPS }
