import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Register() {
  const { register } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()

  const [form, setForm] = useState({ username: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const validate = () => {
    if (form.username.trim().length < 3) return t('valid.usernameLen')
    if (!form.email.includes('@')) return t('valid.email')
    if (form.password.length < 6) return t('valid.passwordLen')
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const validationError = validate()
    if (validationError) {
      setError(validationError)
      return
    }

    setSubmitting(true)
    try {
      await register(form.username.trim(), form.email.trim(), form.password)
      navigate('/courts', { replace: true })
    } catch (err) {
      setError(err.response?.data?.message || t('error.generic'))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page auth-page">
      <div className="card auth-card">
        <h1 className="auth-title">{t('register.title')}</h1>
        <p className="auth-sub">{t('register.subtitle')}</p>

        {error && <div className="message error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <label>
            {t('register.username')}
            <input type="text" name="username" value={form.username} onChange={handleChange} />
          </label>
          <label>
            {t('register.email')}
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </label>
          <label>
            {t('register.password')}
            <input type="password" name="password" value={form.password} onChange={handleChange} />
          </label>
          <button type="submit" className="btn btn-accent btn-lg btn-block" disabled={submitting}>
            {submitting ? t('register.loading') : t('register.submit')}
          </button>
        </form>

        <p className="auth-switch">
          {t('register.switch')} <Link to="/login">{t('register.switchLink')}</Link>
        </p>
      </div>
    </div>
  )
}
