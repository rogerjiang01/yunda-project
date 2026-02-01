import { useNavigate } from 'react-router-dom'
import { useOpenAccount } from '../context/OpenAccountContext'
import { SearchableSelect } from '../components/SearchableSelect'
import {
  BRANCH_OPTIONS,
  SALES_PERSON_OPTIONS,
  EDUCATION_OPTIONS,
  OCCUPATION_OPTIONS,
} from '../data/branches'
import './BasicInfo.css'

export function BasicInfo() {
  const navigate = useNavigate()
  const { getStep, updateStep } = useOpenAccount()
  const step2 = (getStep('step2') as Record<string, unknown>) ?? {}
  const step5 = (getStep('step5') as Record<string, unknown>) ?? {}

  const addressSame = (step5.addressSame as boolean) ?? false
  const addressResidence = (step5.addressResidence as string) ?? ''
  const addressContact = (step5.addressContact as string) ?? addressResidence
  const idNumber = (step2.idNumber as string) ?? ''

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    updateStep('step5', { addressSame, addressResidence, addressContact })
    navigate('/open-account/agreements')
  }

  return (
    <form className="page-card basic-info-page" onSubmit={handleNext}>
      <h1 className="page-card__title">填寫基本資料</h1>
      <p className="basic-info-page__hint">
        部分資料由身分證帶入，請檢查或自行填寫。通訊地址不可填郵政信箱。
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

      <div className="basic-info-page__section">
        <p className="basic-info-page__section-title">背景資料</p>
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
      </div>

      <div className="basic-info-page__section">
        <p className="basic-info-page__section-title">職業資料</p>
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
      </div>

      <div className="basic-info-page__section">
        <p className="basic-info-page__section-title">其他</p>
        <div className="form-field">
          <label className="form-field__label">開戶原因</label>
          <div className="basic-info-page__row">
            <label className="basic-info-page__radio">
              <input
                type="radio"
                name="openReason"
                checked={(step5.openReason as string) === '投資'}
                onChange={() => updateStep('step5', { openReason: '投資' })}
              />
              <span>投資</span>
            </label>
            <label className="basic-info-page__radio">
              <input
                type="radio"
                name="openReason"
                checked={(step5.openReason as string) === '避險'}
                onChange={() => updateStep('step5', { openReason: '避險' })}
              />
              <span>避險</span>
            </label>
          </div>
        </div>
        <div className="form-field">
          <label className="form-field__label">緊急聯絡人姓名</label>
          <input
            type="text"
            className="form-field__input"
            placeholder="請輸入"
            value={(step5.emergencyName as string) ?? ''}
            onChange={(e) => updateStep('step5', { emergencyName: e.target.value })}
          />
        </div>
        <div className="form-field">
          <label className="form-field__label">與緊急聯絡人關係</label>
          <input
            type="text"
            className="form-field__input"
            placeholder="請輸入"
            value={(step5.emergencyRelation as string) ?? ''}
            onChange={(e) => updateStep('step5', { emergencyRelation: e.target.value })}
          />
        </div>
        <div className="form-field">
          <label className="form-field__label">緊急聯絡人電話</label>
          <input
            type="tel"
            className="form-field__input"
            placeholder="請輸入"
            value={(step5.emergencyPhone as string) ?? ''}
            onChange={(e) => updateStep('step5', { emergencyPhone: e.target.value })}
          />
        </div>
      </div>

      <button type="submit" className="btn-primary">下一步：重要約定事項</button>
    </form>
  )
}
