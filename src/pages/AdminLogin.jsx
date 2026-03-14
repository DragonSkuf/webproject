import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'
import './Auth.css'
import './AdminLogin.css'

export default function AdminLogin() {
  const { signIn, fetchProfile } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const { data, error: signInError } = await signIn(form.email, form.password)
    if (signInError) {
      setLoading(false)
      setError(signInError.message)
      return
    }

    // Fetch profile to check role
    if (data?.user) {
      await fetchProfile(data.user.id)
    }

    // Give AuthContext a moment to update profile
    // then check role via fresh DB query
    const { supabase } = await import('../lib/supabase.js')
    const { data: profileData } = await supabase
      .from('users')
      .select('role_id')
      .eq('id', data.user.id)
      .single()

    setLoading(false)

    if (profileData?.role_id !== 1) {
      // Sign out and show error
      await supabase.auth.signOut()
      setError(t('admin.access_denied'))
      return
    }

    navigate('/admin')
  }

  return (
    <div className="authPage adminLoginPage">
      <div className="authPageBg" />

      <div className="authCard adminLoginCard">
        <div className="authCardTop">
          <Link to="/" className="authLogo">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L3 6V12C3 16.97 7.02 21.61 12 23C16.98 21.61 21 16.97 21 12V6L12 2Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>SecureNet</span>
          </Link>
        </div>

        <div className="adminLoginBadge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0110 0v4"/>
          </svg>
          {t('admin.admin_zone')}
        </div>

        <h1 className="authCardTitle">{t('admin.login_title')}</h1>
        <p className="adminLoginSubtitle">{t('admin.login_subtitle')}</p>

        {error && <div className="authError">{error}</div>}

        <form className="authForm" onSubmit={handleSubmit}>
          <div className="authField">
            <label className="authLabel">{t('auth.email')}</label>
            <input
              className="authInput"
              type="email"
              name="email"
              placeholder={t('auth.email_placeholder')}
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>
          <div className="authField">
            <label className="authLabel">{t('auth.password')}</label>
            <input
              className="authInput"
              type="password"
              name="password"
              placeholder={t('auth.password_placeholder')}
              value={form.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>
          <button className="authSubmit" type="submit" disabled={loading}>
            {loading ? '...' : t('admin.login_btn')}
          </button>
        </form>

        <p className="adminLoginBack">
          <Link to="/">{t('admin.back_to_site')}</Link>
        </p>
      </div>
    </div>
  )
}
