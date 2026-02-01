import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOpenAccount } from '../context/OpenAccountContext'
import './Upload.css'

type UploadItemKey =
  | 'idFront'
  | 'idBack'
  | 'secondId'
  | 'twBankBook'
  | 'foreignBankBook'
  | 'holdIdPhoto'
  | 'passportOrCard'
  | 'securitiesBankBook'

const UPLOAD_ITEMS: { key: UploadItemKey; label: string; required: boolean; hint?: string }[] = [
  { key: 'idFront', label: '身分證正面', required: true, hint: '需滿版拍攝，邊緣切齊' },
  { key: 'idBack', label: '身分證反面', required: true, hint: '需滿版拍攝，邊緣切齊' },
  { key: 'secondId', label: '第二證件（健保卡或駕照正面）', required: true, hint: '附照片之證件' },
  { key: 'twBankBook', label: '台幣存摺正面', required: true, hint: '需含銀行名稱、戶名、分行、帳號，封面簽名及約定日期' },
  { key: 'foreignBankBook', label: '外幣存摺正面', required: false, hint: '若有約定外幣帳戶' },
  { key: 'holdIdPhoto', label: '手持身分證合照', required: true, hint: '清晰顯示臉部及身分證，勿遮擋、勿戴帽/口罩' },
  { key: 'passportOrCard', label: '護照或信用卡（英文姓名頁）', required: false, hint: '若約定外幣帳戶' },
  { key: 'securitiesBankBook', label: '證券交割用銀行存摺正面', required: false, hint: '若開立證券帳戶' },
]

export function Upload() {
  const navigate = useNavigate()
  const { getStep, updateStep } = useOpenAccount()
  const step4 = (getStep('step4') as Record<string, string | null>) ?? {}
  const step2 = (getStep('step2') as { openSecuritiesToo?: boolean; hasDisability?: boolean }) ?? {}
  const openSecurities = step2.openSecuritiesToo ?? false
  const [cameraFor, setCameraFor] = useState<UploadItemKey | null>(null)

  const requiredItems = UPLOAD_ITEMS.filter(
    (i) =>
      i.required ||
      (i.key === 'foreignBankBook' && (getStep('step6') as { hasForeignAccount?: boolean })?.hasForeignAccount) ||
      (i.key === 'passportOrCard' && (getStep('step6') as { hasForeignAccount?: boolean })?.hasForeignAccount) ||
      (i.key === 'securitiesBankBook' && openSecurities)
  )

  const allRequiredUploaded = requiredItems.every((i) => step4[i.key])

  const handleFile = (key: UploadItemKey, dataUrl: string) => {
    updateStep('step4', { [key]: dataUrl })
    setCameraFor(null)
  }

  const handleNext = () => {
    if (allRequiredUploaded) navigate('/open-account/basic/1')
  }

  return (
    <div className="upload-page">
      <div className="page-card">
        <h1 className="page-card__title">上傳證件</h1>
        <p className="upload-page__hint">
          請上傳 JPG、BMP 或 TIFF 格式，單檔上限 5MB。
        </p>

        <div className="upload-page__list">
          {UPLOAD_ITEMS.map((item) => {
            const show =
              item.required ||
              (item.key === 'foreignBankBook' && (getStep('step6') as { hasForeignAccount?: boolean })?.hasForeignAccount) ||
              (item.key === 'passportOrCard' && (getStep('step6') as { hasForeignAccount?: boolean })?.hasForeignAccount) ||
              (item.key === 'securitiesBankBook' && openSecurities)
            if (!show) return null

            const value = step4[item.key] as string | undefined
            return (
              <div key={item.key} className="upload-item">
                <p className="upload-item__label">
                  {item.label}
                  {item.required && <span className="upload-item__required">*</span>}
                </p>
                {item.hint && <p className="upload-item__hint">{item.hint}</p>}
                <div
                  className="upload-item__box"
                  onClick={() => setCameraFor(item.key)}
                >
                  {value ? (
                    <img src={value} alt={item.label} className="upload-item__preview" />
                  ) : (
                    <div className="upload-item__placeholder">
                      <span className="upload-item__icon">📷</span>
                      <span>點擊上傳</span>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={handleNext}
          disabled={!allRequiredUploaded}
        >
          {allRequiredUploaded ? '下一步：填寫基本資料' : '請完成所有必填上傳'}
        </button>
      </div>

      {cameraFor && (
        <CameraOverlay
          title={UPLOAD_ITEMS.find((i) => i.key === cameraFor)!.label}
          onCapture={(dataUrl) => handleFile(cameraFor, dataUrl)}
          onClose={() => setCameraFor(null)}
        />
      )}
    </div>
  )
}

function CameraOverlay({
  title,
  onCapture,
  onClose,
}: {
  title: string
  onCapture: (dataUrl: string) => void
  onClose: () => void
}) {
  const [captured, setCaptured] = useState<string | null>(null)

  const handleCapture = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 400
    canvas.height = 300
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#f0f0f0'
    ctx.fillRect(0, 0, 400, 300)
    ctx.strokeStyle = '#005BAC'
    ctx.lineWidth = 2
    ctx.setLineDash([8, 8])
    ctx.strokeRect(40, 40, 320, 220)
    ctx.fillStyle = '#666'
    ctx.font = '14px sans-serif'
    ctx.fillText('模擬拍攝區域', 160, 160)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.8)
    setCaptured(dataUrl)
  }

  const handleConfirm = () => {
    if (captured) {
      onCapture(captured)
    }
  }

  return (
    <div className="camera-overlay" role="dialog" aria-modal="true" aria-label="拍照上傳">
      <div className="camera-overlay__backdrop" onClick={onClose} />
      <div className="camera-overlay__panel">
        <h2 className="camera-overlay__title">{title}</h2>
        <div className="camera-overlay__frame">
          <div className="camera-overlay__mask">
            <div className="camera-overlay__guide" />
          </div>
          {captured ? (
            <img src={captured} alt="預覽" className="camera-overlay__preview" />
          ) : (
            <div className="camera-overlay__placeholder">
              <span>請將證件對齊虛線框</span>
            </div>
          )}
        </div>
        <p className="camera-overlay__tip">請確保光源充足，避免反光</p>
        <div className="camera-overlay__actions">
          {!captured ? (
            <button type="button" className="btn-primary" onClick={handleCapture}>
              模擬拍照
            </button>
          ) : (
            <>
              <button type="button" className="btn-secondary" onClick={() => setCaptured(null)}>
                重拍
              </button>
              <button type="button" className="btn-primary" onClick={handleConfirm}>
                確認上傳
              </button>
            </>
          )}
          <button type="button" className="camera-overlay__close" onClick={onClose}>
            取消
          </button>
        </div>
      </div>
    </div>
  )
}
