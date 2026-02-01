import { useNavigate } from 'react-router-dom'
import { useOpenAccount } from '../context/OpenAccountContext'
import './BasicInfo.css'

export function BasicInfoStep1() {
  const navigate = useNavigate()
  const { getStep, updateStep } = useOpenAccount()
  const step2 = (getStep('step2') as Record<string, unknown>) ?? {}
  const step5 = (getStep('step5') as Record<string, unknown>) ?? {}
  const idNumber = (step2.idNumber as string) ?? ''

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/open-account/basic/2')
  }

  return (
    <form className="page-card basic-info-page" onSubmit={handleNext}>
      <h1 className="page-card__title">填寫基本資料</h1>
      <p className="basic-info-page__hint">
        部分資料由身分證帶入，請檢查或自行填寫。
      </p>

      <div className="form-field">
        <label className="form-field__label">姓名</label>
        <input
          type="text"
          className="form-field__input"
          placeholder="請輸入姓名"
          value={(step5.name as string) ?? ''}
          onChange={(e) => updateStep('step5', { name: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">身分證字號</label>
        <input
          type="text"
          className="form-field__input"
          placeholder="由身分證帶入"
          value={idNumber}
          readOnly
          disabled
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">性別</label>
        <div className="basic-info-page__row">
          <label className="basic-info-page__radio">
            <input
              type="radio"
              name="gender"
              checked={(step5.gender as string) === '男'}
              onChange={() => updateStep('step5', { gender: '男' })}
            />
            <span>男</span>
          </label>
          <label className="basic-info-page__radio">
            <input
              type="radio"
              name="gender"
              checked={(step5.gender as string) === '女'}
              onChange={() => updateStep('step5', { gender: '女' })}
            />
            <span>女</span>
          </label>
        </div>
      </div>
      <div className="form-field">
        <label className="form-field__label">出生年月日</label>
        <input
          type="text"
          className="form-field__input"
          placeholder="民國年/月/日"
          value={(step5.birthDate as string) ?? ''}
          onChange={(e) => updateStep('step5', { birthDate: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">發證日期</label>
        <input
          type="text"
          className="form-field__input"
          placeholder="YYYY/MM/DD"
          value={(step5.issueDate as string) ?? ''}
          onChange={(e) => updateStep('step5', { issueDate: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">發證地點</label>
        <input
          type="text"
          className="form-field__input"
          placeholder="請輸入發證地點"
          value={(step5.issuePlace as string) ?? ''}
          onChange={(e) => updateStep('step5', { issuePlace: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">領補換類別</label>
        <input
          type="text"
          className="form-field__input"
          placeholder="初發/補發/換發"
          value={(step5.idIssueType as string) ?? ''}
          onChange={(e) => updateStep('step5', { idIssueType: e.target.value })}
        />
      </div>
      <div className="form-field">
        <label className="form-field__label">出生地</label>
        <div className="basic-info-page__row">
          <label className="basic-info-page__radio">
            <input
              type="radio"
              name="birthPlace"
              checked={(step5.birthPlace as string) === '中華民國'}
              onChange={() => updateStep('step5', { birthPlace: '中華民國' })}
            />
            <span>中華民國</span>
          </label>
          <label className="basic-info-page__radio">
            <input
              type="radio"
              name="birthPlace"
              checked={(step5.birthPlace as string) === '非中華民國'}
              onChange={() => updateStep('step5', { birthPlace: '非中華民國' })}
            />
            <span>非中華民國</span>
          </label>
        </div>
      </div>

      <div className="basic-info-page__nav">
        <button type="button" className="btn-secondary" onClick={() => navigate('/open-account/upload')}>
          上一步
        </button>
        <button type="submit" className="btn-primary">
          下一步
        </button>
      </div>
    </form>
  )
}
