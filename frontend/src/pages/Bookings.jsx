import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getBookings, deleteBooking } from '../api.js'
import { useAuth } from '../context/AuthContext.jsx'
import { useLanguage } from '../context/LanguageContext.jsx'

function courtLabel(name, t) {
  if (!name) return ''
  const parts = name.split(' ')
  const color = parts[0].toLowerCase()
  const number = parts[1] || ''
  const colorKey = color === 'blue' ? 'court.blue' : color === 'red' ? 'court.red' : null
  return colorKey ? t(colorKey) + ' ' + number : name
}

export default function Bookings() {
  const { user } = useAuth()
  const { t } = useLanguage()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadBookings = () => {
    setLoading(true)
    getBookings()
      .then((res) => setBookings(res.data))
      .catch(() => setError(t('error.bookings')))
      .finally(() => setLoading(false))
  }

  useEffect(loadBookings, [])

  const handleCancel = async (id) => {
    if (!window.confirm(t('confirm.cancel'))) return
    try {
      await deleteBooking(id)
      setBookings((prev) => prev.filter((b) => b.id !== id))
    } catch {
      alert(t('error.cancel'))
    }
  }

  if (loading) return <p className="loading">{t('loading.bookings')}</p>
  if (error) return <div className="message error">{error}</div>

  return (
    <div className="page">
      <header className="page-head">
        <h1 className="page-title">{t('bookings.title')}</h1>
        <p className="page-sub">{t('bookings.count', { n: bookings.length })}</p>
      </header>

      {!user && (
        <div className="message info">
          {t('bookings.guest')} <Link to="/login">{t('nav.login')}</Link>
        </div>
      )}

      {bookings.length === 0 ? (
        <div className="empty-state">
          <p>{t('bookings.empty')}</p>
          <Link to="/book" className="btn btn-accent">{t('bookings.makeFirst')}</Link>
        </div>
      ) : (
        <div className="card table-wrapper">
          <table className="bookings-table">
            <thead>
              <tr>
                <th>{t('bookings.court')}</th>
                <th>{t('bookings.customer')}</th>
                <th>{t('bookings.contact')}</th>
                <th>{t('bookings.date')}</th>
                <th>{t('bookings.start')}</th>
                <th>{t('bookings.hrs')}</th>
                <th>{t('bookings.paid')}</th>
                {user && <th></th>}
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="cell-strong">{courtLabel(b.court?.name, t)}</td>
                  <td>{b.customerName}</td>
                  <td>{b.customerContact}</td>
                  <td>{b.bookingDate}</td>
                  <td>{b.startTime}</td>
                  <td>{b.durationHours}</td>
                  <td>{b.paid ? <span className="paid-badge">✓ •••• {b.cardLast4}</span> : '—'}</td>
                  {user && (
                    <td>
                      <button className="btn btn-danger btn-small" onClick={() => handleCancel(b.id)}>
                        {t('bookings.cancel')}
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
