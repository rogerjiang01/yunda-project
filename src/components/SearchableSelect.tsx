import { useState, useMemo } from 'react'
import './SearchableSelect.css'

type SearchableSelectProps = {
  label: string
  value: string
  options: { value: string; label: string }[]
  placeholder?: string
  onChange: (value: string) => void
  disabled?: boolean
}

export function SearchableSelect({
  label,
  value,
  options,
  placeholder = '請選擇或搜尋',
  onChange,
  disabled,
}: SearchableSelectProps) {
  const [open, setOpen] = useState(false)
  const [keyword, setKeyword] = useState('')

  const filtered = useMemo(() => {
    if (!keyword.trim()) return options
    const k = keyword.trim().toLowerCase()
    return options.filter(
      (o) => o.label.toLowerCase().includes(k) || o.value.toLowerCase().includes(k)
    )
  }, [options, keyword])

  const selectedLabel = options.find((o) => o.value === value)?.label ?? value

  return (
    <div className="searchable-select">
      <label className="form-field__label">{label}</label>
      <button
        type="button"
        className="searchable-select__trigger"
        onClick={() => !disabled && setOpen(true)}
        disabled={disabled}
      >
        <span className={value ? '' : 'searchable-select__placeholder'}>
          {value ? selectedLabel : placeholder}
        </span>
        <span className="searchable-select__arrow">▼</span>
      </button>

      {open && (
        <div className="searchable-select__backdrop" onClick={() => setOpen(false)} />
      )}
      {open && (
        <div className="searchable-select__sheet" role="dialog" aria-label={label}>
          <div className="searchable-select__sheet-header">
            <input
              type="search"
              className="searchable-select__input"
              placeholder="輸入關鍵字搜尋"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              autoFocus
            />
          </div>
          <ul className="searchable-select__list">
            {filtered.length === 0 ? (
              <li className="searchable-select__empty">無符合項目</li>
            ) : (
              filtered.map((opt) => (
                <li key={opt.value}>
                  <button
                    type="button"
                    className={`searchable-select__option ${opt.value === value ? 'selected' : ''}`}
                    onClick={() => {
                      onChange(opt.value)
                      setOpen(false)
                      setKeyword('')
                    }}
                  >
                    {opt.label}
                  </button>
                </li>
              ))
            )}
          </ul>
          <button
            type="button"
            className="searchable-select__close"
            onClick={() => setOpen(false)}
          >
            關閉
          </button>
        </div>
      )}
    </div>
  )
}
