import { useNavigate } from 'react-router-dom'
import { useOpenAccount } from '../context/OpenAccountContext'
import { SearchableSelect } from '../components/SearchableSelect'
import { EDUCATION_OPTIONS } from '../data/branches'
import './BasicInfo.css'

export function BasicInfoStep3() {
  const navigate = useNavigate()
  const { getStep, updateStep } = useOpenAccount()
  const step2 = (getStep('step2') as Record<string, unknown>) ?? {}
  const step5 = (getStep('step5') as Record<string, unknown>) ?? {}

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/open-account/basic/4')
  }

  return (
    <form className="page-card basic-info-page" onSubmit={handleNext}>
      <h1 className="page-card__title">背景資料</h1>

      <SearchableSelect
        label="教育程度"
        value={(step5.education as string) ?? ''}
        options={EDUCATION_OPTIONS}
        onChange={(v) => updateStep('step5', { education: v })}
      />
      <div className="form-field">
        <label className="form-field__label">聯絡電話（手機必填）</label>
        <input
          type="tel"
          inputMode="numeric"
          className="form-field__input"
          placeholder="手機"
          value={(step5.phoneMobile as string) ?? (step2.mobile as string) ?? ''}
          onChange={(e) => updateStep('step5', { phoneMobile: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label form-field__label--optional">公司電話</label>
        <input
          type="tel"
          className="form-field__input"
          placeholder="選填"
          value={(step5.phoneCompany as string) ?? ''}
          onChange={(e) => updateStep('step5', { phoneCompany: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label form-field__label--optional">住家電話</label>
        <input
          type="tel"
          className="form-field__input"
          placeholder="選填"
          value={(step5.phoneHome as string) ?? ''}
          onChange={(e) => updateStep('step5', { phoneHome: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label form-field__label--optional">傳真</label>
        <input
          type="tel"
          className="form-field__input"
          placeholder="選填"
          value={(step5.fax as string) ?? ''}
          onChange={(e) => updateStep('step5', { fax: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">電子信箱（需輸入兩次確認）</label>
        <input
          type="email"
          className="form-field__input"
          placeholder="請輸入電子信箱"
          value={(step5.email as string) ?? ''}
          onChange={(e) => updateStep('step5', { email: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">再次輸入電子信箱</label>
        <input
          type="email"
          className="form-field__input"
          placeholder="請再次輸入"
          value={(step5.emailConfirm as string) ?? ''}
          onChange={(e) => updateStep('step5', { emailConfirm: e.target.value })}
        />
      </div>

      <div className="basic-info-page__nav">
        <button type="button" className="btn-secondary" onClick={() => navigate('/open-account/basic/2')}>
          上一步
        </button>
        <button type="submit" className="btn-primary">
          下一步
        </button>
      </div>
    </form>
  )
}
