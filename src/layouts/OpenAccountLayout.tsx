import { Outlet, useLocation } from 'react-router-dom'
import { StepIndicator, getStepIndex } from '../components/StepIndicator'
import './OpenAccountLayout.css'

export function OpenAccountLayout() {
  const { pathname } = useLocation()
  const stepIndex = getStepIndex(pathname)

  return (
    <div className="open-account-layout">
      <header className="open-account-layout__header">
        <StepIndicator currentStep={stepIndex} />
      </header>
      <main id="main" className="open-account-layout__main" tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}
