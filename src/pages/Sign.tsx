import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOpenAccount } from '../context/OpenAccountContext'
import './Sign.css'

const CONTRACTS = [
  '期貨受託契約',
  '期貨交易風險預告書',
  '期貨交易人須知',
  '交易細則與相關規定',
]

export function Sign() {
  const navigate = useNavigate()
  const { getStep, updateStep, clearDraft } = useOpenAccount()
  const step9 = (getStep('step9') as Record<string, unknown>) ?? {}
  const [contractRead, setContractRead] = useState((step9.contractRead as boolean) ?? false)
  const [groupMarketingAgree, setGroupMarketingAgree] = useState((step9.groupMarketingAgree as boolean) ?? false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!contractRead) return
    updateStep('step9', {
      contractRead: true,
      groupMarketingAgree,
      submitted: true,
    })
    setSubmitted(true)
    clearDraft()
  }

  if (submitted) {
    return (
      <div className="page-card sign-page sign-page--done">
        <h1 className="page-card__title">申請完成</h1>
        <p className="sign-page__message">
          感謝您完成線上開戶申請。我們將於 1～3 個工作天內進行電話照會，審核通過後將寄送開戶文件與密碼函。
        </p>
        <button
          type="button"
          className="btn-primary"
          onClick={() => navigate('/')}
        >
          返回首頁
        </button>
      </div>
    )
  }

  return (
    <form className="page-card sign-page" onSubmit={handleSubmit}>
      <h1 className="page-card__title">簽署條款與聲明</h1>

      <section className="sign-page__section">
        <p className="sign-page__section-title">請閱讀以下契約並確認</p>
        <ul className="sign-page__contract-list">
          {CONTRACTS.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
        <p className="sign-page__contract-note">
          （契約內容可於開戶文件領取方式中下載）
        </p>
        <label className="sign-page__check">
          <input
            type="checkbox"
            checked={contractRead}
            onChange={(e) => setContractRead(e.target.checked)}
          />
          <span>我已確認上述契約內容</span>
        </label>
      </section>

      <section className="sign-page__section">
        <p className="sign-page__section-title">元大金控集團共同行銷同意書</p>
        <p className="sign-page__desc">
          是否同意元大金控集團子公司得交互運用您的個人資料進行共同行銷？
        </p>
        <div className="sign-page__row">
          <label className="sign-page__radio">
            <input
              type="radio"
              name="groupMarketing"
              checked={groupMarketingAgree === true}
              onChange={() => setGroupMarketingAgree(true)}
            />
            <span>同意</span>
          </label>
          <label className="sign-page__radio">
            <input
              type="radio"
              name="groupMarketing"
              checked={groupMarketingAgree === false}
              onChange={() => setGroupMarketingAgree(false)}
            />
            <span>不同意</span>
          </label>
        </div>
      </section>

      <button
        type="submit"
        className="btn-primary"
        disabled={!contractRead}
      >
        申請完成
      </button>
    </form>
  )
}
