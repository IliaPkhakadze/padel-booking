import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const location = useLocation()
  const redirectTo = location.state?.from || '/'

  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!form.username.trim() || !form.password) {
      setError(t('valid.loginFields'))
      return
    }

    setSubmitting(true)
    try {
      await login(form.username.trim(), form.password)
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || t('error.generic'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page auth-page">
      <div className="card auth-card">
        <h1 className="auth-title">{t('login.title')}</h1>
        <p className="auth-sub">{t('login.subtitle')}</p>

        {error && <div className="message error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>
            {t('login.username')}
            <input type="text" name="username" value={form.username} onChange={handleChange} />
          </label>
          <label>
            {t('login.password')}
            <input type="password" name="password" value={form.password} onChange={handleChange} />
          </label>
          <button type="submit" className="btn btn-accent btn-lg btn-block" disabled={submitting}>
            {submitting ? t('login.loading') : t('login.submit')}
          </button>
        </form>

        <p className="auth-switch">
          {t('login.switch')} <Link to="/register">{t('login.switchLink')}</Link>
        </p>
      </div>
    </div>
  )
}
