import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getCourts } from '../api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

function courtLabel(name, t) {
  const parts = name.split(' ')
  const color = parts[0].toLowerCase()
  const number = parts[1] || ''
  const colorKey = color === 'blue' ? 'court.blue' : color === 'red' ? 'court.red' : null
  return colorKey ? t(colorKey) + ' ' + number : name
}

export default function Courts() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [courts, setCourts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getCourts()
      .then((res) => setCourts(res.data))
      .catch(() => setError(t('error.courts')))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="loading">{t('loading.courts')}</p>
  if (error) return <div className="message error">{error}</div>

  return (
    <div className="page">
      <header className="page-head">
        <h1 className="page-title">{t('courts.title')}</h1>
        <p className="page-sub">{t('courts.count', { n: courts.length })}</p>
      </header>

      <div className="court-grid">
        {courts.map((court) => {
          const isBlue = court.name.toLowerCase().startsWith('blue')
          const desc = isBlue ? t('courts.indoor') : t('courts.outdoor')
          return (
            <div className={'court-card ' + (isBlue ? 'court-blue' : 'court-red')} key={court.id}>
              <div className="court-card-top">
                <span className="court-tag">{t('courts.tag')}</span>
                <span className="court-price-badge">
                  {t('currency')}{Number(court.pricePerHour).toFixed(0)}<small>{t('unit.perHour')}</small>
                </span>
              </div>
              <h3 className="court-name">{courtLabel(court.name, t)}</h3>
              <p className="court-location">📍 {t('location.mziuri')}</p>
              <p className="court-desc">{desc}</p>
              <Link to={user ? '/book' : '/login'} className="btn btn-primary btn-block">
                {t('courts.book')}
              </Link>
            </div>
          )
        })}
      </div>
    </div>
  )
}
