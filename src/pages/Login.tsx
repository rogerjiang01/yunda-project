import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Login.css'

export function Login() {
  const navigate = useNavigate()
  const coverRef = useRef<HTMLDivElement>(null)
  const [account, setAccount] = useState('')
  const [password, setPassword] = useState('')

  /* 雙指 touchmove 時阻止預設行為，避免整頁被拖曳 */
  useEffect(() => {
    const el = coverRef.current
    if (!el) return
    const handler = (e: TouchEvent) => {
      if (e.touches.length >= 2) e.preventDefault()
    }
    el.addEventListener('touchmove', handler, { passive: false })
    return () => el.removeEventListener('touchmove', handler)
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: 串接登入 API
    console.log('登入', { account, password })
  }

  const handleOnlineOpen = () => {
    navigate('/open-account/identity')
  }

  const handleGuestLogin = () => {
    // TODO: 訪客登入
    console.log('訪客登入')
  }

  return (
    <div className="login-cover" ref={coverRef}>
      <form id="main" className="login-cover__form" onSubmit={handleLogin} tabIndex={-1}>
        <div className="login-cover__field">
          <label className="login-cover__label" htmlFor="account">
            帳號
          </label>
          <input
            id="account"
            type="text"
            className="login-cover__input"
            placeholder="請輸入帳號"
            value={account}
            onChange={(e) => setAccount(e.target.value)}
            autoComplete="username"
          />
        </div>
        <div className="login-cover__field">
          <label className="login-cover__label" htmlFor="password">
            密碼
          </label>
          <input
            id="password"
            type="password"
            className="login-cover__input"
            placeholder="請輸入密碼"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </div>
        <button type="submit" className="login-cover__submit">
          登入
        </button>
        <div className="login-cover__divider" aria-hidden />
        <div className="login-cover__links">
          <button
            type="button"
            className="login-cover__link"
            onClick={handleOnlineOpen}
          >
            線上開戶
          </button>
          <button
            type="button"
            className="login-cover__link login-cover__link--secondary"
            onClick={handleGuestLogin}
          >
            訪客登入
          </button>
        </div>
      </form>
    </div>
  )
}
