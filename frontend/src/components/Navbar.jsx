import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  const { lang, setLang, t } = useLanguage()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <NavLink to="/" className="brand">
          <span className="brand-ball">🎾</span>
          <span className="brand-text">PADEL<span className="brand-accent">PLAY</span></span>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end>{t('nav.home')}</NavLink>
          <NavLink to="/courts">{t('nav.courts')}</NavLink>
          <NavLink to="/book">{t('nav.book')}</NavLink>
          <NavLink to="/bookings">{t('nav.bookings')}</NavLink>
        </nav>

        <div className="nav-right">
          <div className="lang-toggle">
            <button className={lang === 'en' ? 'active' : ''} onClick={() => setLang('en')}>EN</button>
            <button className={lang === 'ka' ? 'active' : ''} onClick={() => setLang('ka')}>ქარ</button>
          </div>

          <div className="nav-auth">
            {user ? (
              <>
                <span className="nav-user">{t('nav.greeting', { name: user.username })}</span>
                <button className="btn btn-ghost btn-small" onClick={handleLogout}>{t('nav.logout')}</button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn btn-ghost btn-small">{t('nav.login')}</NavLink>
                <NavLink to="/register" className="btn btn-accent btn-small">{t('nav.signup')}</NavLink>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
