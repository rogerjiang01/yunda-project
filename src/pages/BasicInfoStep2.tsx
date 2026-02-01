import { useNavigate } from 'react-router-dom'
import { useOpenAccount } from '../context/OpenAccountContext'
import { SearchableSelect } from '../components/SearchableSelect'
import { BRANCH_OPTIONS, SALES_PERSON_OPTIONS } from '../data/branches'
import './BasicInfo.css'

export function BasicInfoStep2() {
  const navigate = useNavigate()
  const { getStep, updateStep } = useOpenAccount()
  const step5 = (getStep('step5') as Record<string, unknown>) ?? {}

  const addressSame = (step5.addressSame as boolean) ?? false
  const addressResidence = (step5.addressResidence as string) ?? ''
  const addressContact = (step5.addressContact as string) ?? addressResidence

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    updateStep('step5', { addressSame, addressResidence, addressContact })
    navigate('/open-account/basic/3')
  }

  return (
    <form className="page-card basic-info-page" onSubmit={handleNext}>
      <h1 className="page-card__title">聯絡地址與開戶單位</h1>
      <p className="basic-info-page__hint">
        通訊地址不可填郵政信箱。
      </p>

      <div className="basic-info-page__section">
        <p className="basic-info-page__section-title">聯絡地址</p>
        <div className="form-field">
          <label className="form-field__label">戶籍地址（需與身分證一致）</label>
          <input
            type="text"
            className="form-field__input"
            placeholder="請輸入戶籍地址"
            value={addressResidence}
            onChange={(e) => updateStep('step5', { addressResidence: e.target.value })}
          />
        </div>
        <label className="basic-info-page__check">
          <input
            type="checkbox"
            checked={addressSame}
            onChange={(e) => {
              const v = e.target.checked
              updateStep('step5', {
                addressSame: v,
                addressContact: v ? addressResidence : (step5.addressContact as string),
              })
            }}
          />
          <span>戶籍地址同通訊地址</span>
        </label>
        {!addressSame && (
          <div className="form-field">
            <label className="form-field__label">通訊地址（不可填郵政信箱）</label>
            <input
              type="text"
              className="form-field__input"
              placeholder="請輸入通訊地址"
              value={addressContact}
              onChange={(e) => updateStep('step5', { addressContact: e.target.value })}
            />
          </div>
        )}
      </div>

      <div className="basic-info-page__section">
        <p className="basic-info-page__section-title">開戶單位</p>
        <SearchableSelect
          label="開戶分公司"
          value={(step5.branchName as string) ?? ''}
          options={BRANCH_OPTIONS}
          placeholder="請選擇或搜尋分公司"
          onChange={(v) => updateStep('step5', { branchName: v })}
        />
        <SearchableSelect
          label="營業員"
          value={(step5.salesPerson as string) ?? ''}
          options={SALES_PERSON_OPTIONS}
          placeholder="請選擇或搜尋營業員"
          onChange={(v) => updateStep('step5', { salesPerson: v })}
        />
      </div>

      <div className="basic-info-page__nav">
        <button type="button" className="btn-secondary" onClick={() => navigate('/open-account/basic/1')}>
          上一步
        </button>
        <button type="submit" className="btn-primary">
          下一步
        </button>
      </div>
    </form>
  )
}
