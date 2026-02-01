import { useNavigate } from 'react-router-dom'
import { useOpenAccount } from '../context/OpenAccountContext'
import { SearchableSelect } from '../components/SearchableSelect'
import { OCCUPATION_OPTIONS } from '../data/branches'
import './BasicInfo.css'

export function BasicInfoStep4() {
  const navigate = useNavigate()
  const { getStep, updateStep } = useOpenAccount()
  const step5 = (getStep('step5') as Record<string, unknown>) ?? {}

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/open-account/basic/5')
  }

  return (
    <form className="page-card basic-info-page" onSubmit={handleNext}>
      <h1 className="page-card__title">職業資料</h1>

      <SearchableSelect
        label="職業類別"
        value={(step5.occupationType as string) ?? ''}
        options={OCCUPATION_OPTIONS}
        onChange={(v) => updateStep('step5', { occupationType: v })}
      />
      <div className="form-field">
        <label className="form-field__label">工作內容/職務</label>
        <input
          type="text"
          className="form-field__input"
          placeholder="請輸入"
          value={(step5.occupationDetail as string) ?? ''}
          onChange={(e) => updateStep('step5', { occupationDetail: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">服務機關名稱</label>
        <input
          type="text"
          className="form-field__input"
          placeholder="請輸入"
          value={(step5.employer as string) ?? ''}
          onChange={(e) => updateStep('step5', { employer: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">工作地點</label>
        <input
          type="text"
          className="form-field__input"
          placeholder="請輸入"
          value={(step5.workLocation as string) ?? ''}
          onChange={(e) => updateStep('step5', { workLocation: e.target.value })}
        />
      </div>

      <div className="basic-info-page__nav">
        <button type="button" className="btn-secondary" onClick={() => navigate('/open-account/basic/3')}>
          上一步
        </button>
        <button type="submit" className="btn-primary">
          下一步
        </button>
      </div>
    </form>
  )
}
