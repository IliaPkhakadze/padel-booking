import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

export default function Home() {
  const { user } = useAuth()
  const { t } = useLanguage()

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <span className="hero-eyebrow">{t('home.eyebrow')}</span>
          <h1 className="hero-title">
            {t('home.title1')}<br />
            <span className="hero-highlight">{t('home.title2')}</span>
          </h1>
          <p className="hero-sub">{t('home.subtitle')}</p>
          <div className="hero-actions">
            <Link to="/courts" className="btn btn-accent btn-lg">{t('home.viewCourts')}</Link>
            {user ? (
              <Link to="/book" className="btn btn-outline-light btn-lg">{t('home.bookNow')}</Link>
            ) : (
              <Link to="/register" className="btn btn-outline-light btn-lg">{t('home.getStarted')}</Link>
            )}
          </div>
        </div>
        <div className="hero-ball" aria-hidden="true">🎾</div>
      </section>

      <section className="steps">
        <div className="step-card">
          <span className="step-number">01</span>
          <h3>{t('home.step1Title')}</h3>
          <p>{t('home.step1Text')}</p>
        </div>
        <div className="step-card">
          <span className="step-number">02</span>
          <h3>{t('home.step2Title')}</h3>
          <p>{t('home.step2Text')}</p>
        </div>
        <div className="step-card">
          <span className="step-number">03</span>
          <h3>{t('home.step3Title')}</h3>
          <p>{t('home.step3Text')}</p>
        </div>
      </section>
    </div>
  )
}
