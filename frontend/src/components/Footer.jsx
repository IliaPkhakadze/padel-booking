import { useLanguage } from '../context/LanguageContext.jsx'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-text">PADEL<span className="brand-accent">PLAY</span></span>
          <p className="footer-tagline">{t('footer.tagline')}</p>
        </div>

        <div className="footer-contact">
          <h4>{t('footer.contact')}</h4>
          <a href="mailto:dmzhavanadze11@gmail.com" className="footer-line">
            <svg viewBox="0 0 24 24" className="footer-icon" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            dmzhavanadze11@gmail.com
          </a>
          <a href="tel:+995599995452" className="footer-line">
            <svg viewBox="0 0 24 24" className="footer-icon" aria-hidden="true">
              <path d="M5 4h4l1.5 5-2 1.5a12 12 0 005 5l1.5-2 5 1.5v4a1.5 1.5 0 01-1.6 1.5A17 17 0 013 6.6 1.5 1.5 0 014.5 4z"
                fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            </svg>
            599 99 54 52
          </a>
        </div>

        <div className="footer-social">
          <a href="#" aria-label="Facebook" className="social-btn">
            <svg viewBox="0 0 24 24" className="social-icon">
              <path d="M14 8h2V5h-2.5C11.6 5 11 6.2 11 7.5V9H9v3h2v7h3v-7h2.2l.4-3H14V8z" fill="currentColor" />
            </svg>
          </a>
          <a href="#" aria-label="Instagram" className="social-btn">
            <svg viewBox="0 0 24 24" className="social-icon">
              <rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="12" cy="12" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="17" cy="7" r="1.1" fill="currentColor" />
            </svg>
          </a>
          <a href="#" aria-label="X" className="social-btn">
            <svg viewBox="0 0 24 24" className="social-icon">
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>🎾 PADELPLAY — {t('footer.rights')}</span>
      </div>
    </footer>
  )
}
