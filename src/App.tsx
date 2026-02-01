import { Routes, Route, Navigate } from 'react-router-dom'
import { OpenAccountProvider } from './context/OpenAccountContext'
import { Login } from './pages/Login'
import { OpenAccountLayout } from './layouts/OpenAccountLayout'
import { Identity } from './pages/Identity'
import { Quiz } from './pages/Quiz'
import { Upload } from './pages/Upload'
import { BasicInfoLayout } from './layouts/BasicInfoLayout'
import { BasicInfoStep1 } from './pages/BasicInfoStep1'
import { BasicInfoStep2 } from './pages/BasicInfoStep2'
import { BasicInfoStep3 } from './pages/BasicInfoStep3'
import { BasicInfoStep4 } from './pages/BasicInfoStep4'
import { BasicInfoStep5 } from './pages/BasicInfoStep5'
import { Agreements } from './pages/Agreements'
import { Credit } from './pages/Credit'
import { Sign } from './pages/Sign'

function App() {
  return (
    <OpenAccountProvider>
      <a href="#main" className="skip-link">
        跳至主內容
      </a>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/open-account" element={<OpenAccountLayout />}>
          <Route index element={<Navigate to="identity" replace />} />
          <Route path="identity" element={<Identity />} />
          <Route path="quiz" element={<Quiz />} />
          <Route path="upload" element={<Upload />} />
          <Route path="basic" element={<BasicInfoLayout />}>
            <Route index element={<Navigate to="1" replace />} />
            <Route path="1" element={<BasicInfoStep1 />} />
            <Route path="2" element={<BasicInfoStep2 />} />
            <Route path="3" element={<BasicInfoStep3 />} />
            <Route path="4" element={<BasicInfoStep4 />} />
            <Route path="5" element={<BasicInfoStep5 />} />
          </Route>
          <Route path="agreements" element={<Agreements />} />
          <Route path="credit" element={<Credit />} />
          <Route path="sign" element={<Sign />} />
        </Route>
      </Routes>
    </OpenAccountProvider>
  )
}

export default App
