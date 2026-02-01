import { useNavigate } from 'react-router-dom'
import { useOpenAccount } from '../context/OpenAccountContext'
import { SearchableSelect } from '../components/SearchableSelect'
import { BANK_OPTIONS } from '../data/branches'
import { stripAccountNumber } from '../utils/validation'
import './Agreements.css'

export function Agreements() {
  const navigate = useNavigate()
  const { getStep, updateStep } = useOpenAccount()
  const step2 = (getStep('step2') as { openSecuritiesToo?: boolean }) ?? {}
  const step6 = (getStep('step6') as Record<string, unknown>) ?? {}
  const openSecurities = step2.openSecuritiesToo ?? false

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault()
    navigate('/open-account/credit')
  }

  const outAccount = (step6.outAccount as string) ?? ''
  const inSameAsOut = (step6.inSameAsOut as boolean) ?? true

  return (
    <form className="page-card agreements-page" onSubmit={handleNext}>
      <h1 className="page-card__title">重要約定事項</h1>

      <section className="agreements-page__section">
        <h2 className="agreements-page__subtitle">期貨重要約定事項</h2>
        <div className="form-field">
          <label className="form-field__label">開戶文件領取</label>
          <p className="agreements-page__readonly">網頁下載</p>
        </div>
        <div className="form-field">
          <label className="form-field__label">對帳單領取方式（可複選）</label>
          <div className="agreements-page__chips">
            {['電子郵件', '郵寄', '親取'].map((opt) => (
              <label key={opt} className="agreements-page__chip">
                <input
                  type="checkbox"
                  checked={((step6.statementMethod as string[]) ?? []).includes(opt)}
                  onChange={(e) => {
                    const arr = ((step6.statementMethod as string[]) ?? []).filter((x) => x !== opt)
                    if (e.target.checked) arr.push(opt)
                    updateStep('step6', { statementMethod: arr })
                  }}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="form-field">
          <label className="form-field__label">失敗時補寄方式</label>
          <input
            type="text"
            className="form-field__input"
            placeholder="請選擇或輸入"
            value={(step6.statementFailMethod as string) ?? ''}
            onChange={(e) => updateStep('step6', { statementFailMethod: e.target.value })}
          />
        </div>
        <div className="form-field">
          <label className="form-field__label">盤中高風險及盤後追繳通知方式（可複選）</label>
          <div className="agreements-page__chips">
            {['電話', '簡訊', '電子郵件'].map((opt) => (
              <label key={opt} className="agreements-page__chip">
                <input
                  type="checkbox"
                  checked={((step6.riskNotifyMethod as string[]) ?? []).includes(opt)}
                  onChange={(e) => {
                    const arr = ((step6.riskNotifyMethod as string[]) ?? []).filter((x) => x !== opt)
                    if (e.target.checked) arr.push(opt)
                    updateStep('step6', { riskNotifyMethod: arr })
                  }}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
        <div className="form-field">
          <label className="form-field__label">電子交易（數位憑證）</label>
          <div className="agreements-page__row">
            <label className="agreements-page__radio">
              <input
                type="radio"
                name="digitalCert"
                checked={(step6.digitalCert as boolean) === true}
                onChange={() => updateStep('step6', { digitalCert: true })}
              />
              <span>同意申請（使用元大交易平台）</span>
            </label>
            <label className="agreements-page__radio">
              <input
                type="radio"
                name="digitalCert"
                checked={(step6.digitalCert as boolean) === false}
                onChange={() => updateStep('step6', { digitalCert: false })}
              />
              <span>不同意</span>
            </label>
          </div>
        </div>
        <div className="form-field">
          <label className="form-field__label">密碼核發</label>
          <div className="agreements-page__row">
            <label className="agreements-page__radio">
              <input
                type="radio"
                name="reissuePassword"
                checked={(step6.reissuePassword as boolean) === true}
                onChange={() => updateStep('step6', { reissuePassword: true })}
              />
              <span>是（新戶或遺忘密碼者選此）</span>
            </label>
            <label className="agreements-page__radio">
              <input
                type="radio"
                name="reissuePassword"
                checked={(step6.reissuePassword as boolean) === false}
                onChange={() => updateStep('step6', { reissuePassword: false })}
              />
              <span>否</span>
            </label>
          </div>
        </div>
        <div className="form-field">
          <label className="form-field__label">是否約定外幣存摺出入金帳戶</label>
          <div className="agreements-page__row">
            <label className="agreements-page__radio">
              <input
                type="radio"
                name="hasForeignAccount"
                checked={(step6.hasForeignAccount as boolean) === true}
                onChange={() => updateStep('step6', { hasForeignAccount: true })}
              />
              <span>是</span>
            </label>
            <label className="agreements-page__radio">
              <input
                type="radio"
                name="hasForeignAccount"
                checked={(step6.hasForeignAccount as boolean) === false}
                onChange={() => updateStep('step6', { hasForeignAccount: false })}
              />
              <span>否</span>
            </label>
          </div>
        </div>
        {(step6.hasForeignAccount as boolean) && (
          <div className="form-field">
            <label className="form-field__label">英文姓名（與護照/信用卡相同）</label>
            <input
              type="text"
              className="form-field__input"
              placeholder="請輸入英文姓名"
              value={(step6.englishName as string) ?? ''}
              onChange={(e) => updateStep('step6', { englishName: e.target.value })}
            />
          </div>
        )}
        <div className="form-field">
          <label className="form-field__label">約定出金帳戶（台幣）</label>
          <p className="form-field__hint">帳號請勿含符號「-」，系統將自動去除。</p>
          <SearchableSelect
            label="銀行別"
            value={(step6.outBankCode as string) ?? ''}
            options={BANK_OPTIONS}
            placeholder="請選擇或搜尋銀行"
            onChange={(v) => updateStep('step6', { outBankCode: v })}
          />
          <input
            type="text"
            className="form-field__input"
            placeholder="分行別"
            value={(step6.outBranchCode as string) ?? ''}
            onChange={(e) => updateStep('step6', { outBranchCode: e.target.value })}
          />
          <input
            type="text"
            className="form-field__input"
            placeholder="帳號（不含 -）"
            value={outAccount}
            onChange={(e) => updateStep('step6', { outAccount: stripAccountNumber(e.target.value) })}
          />
        </div>
        <div className="form-field">
          <label className="form-field__label">約定台幣入金帳戶</label>
          <label className="agreements-page__check">
            <input
              type="checkbox"
              checked={inSameAsOut}
              onChange={(e) => updateStep('step6', { inSameAsOut: e.target.checked })}
            />
            <span>同台幣出金帳戶</span>
          </label>
          {!inSameAsOut && (
            <>
              <SearchableSelect
                label="銀行別"
                value={(step6.inBankCode as string) ?? ''}
                options={BANK_OPTIONS}
                placeholder="請選擇或搜尋銀行"
                onChange={(v) => updateStep('step6', { inBankCode: v })}
              />
              <input
                type="text"
                className="form-field__input"
                placeholder="分行別、帳號"
                value={(step6.inAccount as string) ?? ''}
                onChange={(e) => updateStep('step6', { inAccount: stripAccountNumber(e.target.value) })}
              />
            </>
          )}
        </div>
      </section>

      {openSecurities && (
        <section className="agreements-page__section">
          <h2 className="agreements-page__subtitle">證券及複委託重要約定事項</h2>
          <div className="form-field">
            <label className="form-field__label">對帳單領取方式</label>
            <p className="agreements-page__readonly">電子郵件（失敗改郵寄）</p>
          </div>
          <label className="agreements-page__check">
            <input
              type="checkbox"
              checked={(step6.secEBook as boolean) ?? false}
              onChange={(e) => updateStep('step6', { secEBook: e.target.checked })}
            />
            <span>申請集保 e 存摺</span>
          </label>
          <label className="agreements-page__check">
            <input
              type="checkbox"
              checked={(step6.cmaAgree as boolean) ?? false}
              onChange={(e) => updateStep('step6', { cmaAgree: e.target.checked })}
            />
            <span>同意開立 CMA（資金管理帳戶）</span>
          </label>
          {(step6.cmaAgree as boolean) && (
            <>
              <div className="form-field">
                <label className="form-field__label">約定扣款及出金帳戶</label>
                <label className="agreements-page__check">
                  <input
                    type="checkbox"
                    checked={(step6.cmaAccountSame as boolean) ?? false}
                    onChange={(e) => updateStep('step6', { cmaAccountSame: e.target.checked })}
                  />
                  <span>同既有期貨戶之台幣出金帳戶</span>
                </label>
              </div>
              {!(step6.cmaAccountSame as boolean) && (
                <>
                  <SearchableSelect
                    label="銀行別"
                    value={(step6.cmaBankCode as string) ?? ''}
                    options={BANK_OPTIONS}
                    onChange={(v) => updateStep('step6', { cmaBankCode: v })}
                  />
                  <input
                    type="text"
                    className="form-field__input"
                    placeholder="分行別、帳號"
                    value={(step6.cmaAccount as string) ?? ''}
                    onChange={(e) => updateStep('step6', { cmaAccount: stripAccountNumber(e.target.value) })}
                  />
                </>
              )}
            </>
          )}
          <div className="form-field">
            <label className="form-field__label">個人資料共同行銷同意書</label>
            <div className="agreements-page__row">
              <label className="agreements-page__radio">
                <input
                  type="radio"
                  name="marketingAgree"
                  checked={(step6.marketingAgree as boolean) === true}
                  onChange={() => updateStep('step6', { marketingAgree: true })}
                />
                <span>同意</span>
              </label>
              <label className="agreements-page__radio">
                <input
                  type="radio"
                  name="marketingAgree"
                  checked={(step6.marketingAgree as boolean) === false}
                  onChange={() => updateStep('step6', { marketingAgree: false })}
                />
                <span>不同意</span>
              </label>
            </div>
          </div>
        </section>
      )}

      <button type="submit" className="btn-primary">下一步：自填徵信</button>
    </form>
  )
}
