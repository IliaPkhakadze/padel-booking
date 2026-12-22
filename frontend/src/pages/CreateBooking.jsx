import { useEffect, useState } from 'react'
import { getCourts, createBooking } from '../api.js'
import { useLanguage } from '../context/LanguageContext.jsx'

const emptyForm = {
  courtId: '',
  customerName: '',
  customerContact: '',
  bookingDate: '',
  startTime: '',
  durationHours: 1,
  cardNumber: '',
  cardName: '',
  cardExpiry: '',
  cardCvv: '',
}

function courtLabel(name, t) {
  const parts = name.split(' ')
  const color = parts[0].toLowerCase()
  const number = parts[1] || ''
  const colorKey = color === 'blue' ? 'court.blue' : color === 'red' ? 'court.red' : null
  return colorKey ? t(colorKey) + ' ' + number : name
}

export default function CreateBooking() {
  const { t } = useLanguage()
  const [courts, setCourts] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState(null)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    getCourts()
      .then((res) => setCourts(res.data))
      .catch(() => setMessage({ type: 'error', text: t('error.courts') }))
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const selectedCourt = courts.find((c) => String(c.id) === String(form.courtId))
  const totalPrice =
    selectedCourt && form.durationHours
      ? (Number(selectedCourt.pricePerHour) * Number(form.durationHours)).toFixed(0)
      : null

  const validate = () => {
    if (!form.courtId) return t('valid.court')
    if (!form.customerName.trim()) return t('valid.name')
    if (!form.customerContact.trim()) return t('valid.contact')
    if (!form.bookingDate) return t('valid.date')
    if (!form.startTime) return t('valid.startTime')
    if (new Date(form.bookingDate + 'T' + form.startTime) < new Date()) return t('valid.past')
    if (!form.durationHours || Number(form.durationHours) < 1) return t('valid.duration')

    const digits = form.cardNumber.replace(/\s/g, '')
    if (!/^\d{13,19}$/.test(digits)) return t('valid.cardNumber')
    if (!form.cardName.trim()) return t('valid.cardName')
    if (!/^\d{2}\/\d{2}$/.test(form.cardExpiry)) return t('valid.expiry')
    if (!/^\d{3,4}$/.test(form.cardCvv)) return t('valid.cvv')
    return null
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage(null)

    const validationError = validate()
    if (validationError) {
      setMessage({ type: 'error', text: validationError })
      return
    }

    setSubmitting(true)
    try {
      const digits = form.cardNumber.replace(/\s/g, '')
      await createBooking({
        courtId: Number(form.courtId),
        customerName: form.customerName.trim(),
        customerContact: form.customerContact.trim(),
        bookingDate: form.bookingDate,
        startTime: form.startTime,
        durationHours: Number(form.durationHours),
        cardLast4: digits.slice(-4),
      })
      setMessage({ type: 'success', text: t('book.success') })
      setForm(emptyForm)
    } catch (err) {
      const text = err.response?.data?.message || t('error.generic')
      setMessage({ type: 'error', text })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="page form-page">
      <header className="page-head">
        <h1 className="page-title">{t('book.title')}</h1>
        <p className="page-sub">{t('book.subtitle')}</p>
      </header>

      {message && <div className={'message ' + message.type}>{message.text}</div>}

      <form className="card booking-form" onSubmit={handleSubmit}>
        <label>
          {t('book.court')}
          <select name="courtId" value={form.courtId} onChange={handleChange}>
            <option value="">{t('book.selectCourt')}</option>
            {courts.map((court) => (
              <option key={court.id} value={court.id}>
                {courtLabel(court.name, t)} — {t('currency')}{Number(court.pricePerHour).toFixed(0)}{t('unit.perHour')}
              </option>
            ))}
          </select>
        </label>

        <div className="form-row">
          <label>
            {t('book.name')}
            <input type="text" name="customerName" value={form.customerName} onChange={handleChange} />
          </label>
          <label>
            {t('book.contact')}
            <input type="text" name="customerContact" value={form.customerContact} onChange={handleChange} />
          </label>
        </div>

        <div className="form-row">
          <label>
            {t('book.date')}
            <input type="date" name="bookingDate" value={form.bookingDate} onChange={handleChange} />
          </label>
          <label>
            {t('book.startTime')}
            <input type="time" name="startTime" value={form.startTime} onChange={handleChange} />
          </label>
          <label>
            {t('book.duration')}
            <input type="number" name="durationHours" min="1" max="8" value={form.durationHours} onChange={handleChange} />
          </label>
        </div>

        <div className="pay-section">
          <div className="pay-header">
            <h3>{t('pay.title')}</h3>
            <span className="pay-demo">{t('pay.demo')}</span>
          </div>
          <label>
            {t('pay.cardNumber')}
            <input type="text" name="cardNumber" value={form.cardNumber} onChange={handleChange}
                   placeholder="4242 4242 4242 4242" inputMode="numeric" maxLength={23} />
          </label>
          <label>
            {t('pay.cardName')}
            <input type="text" name="cardName" value={form.cardName} onChange={handleChange} />
          </label>
          <div className="form-row">
            <label>
              {t('pay.expiry')}
              <input type="text" name="cardExpiry" value={form.cardExpiry} onChange={handleChange}
                     placeholder="12/27" maxLength={5} />
            </label>
            <label>
              {t('pay.cvv')}
              <input type="text" name="cardCvv" value={form.cardCvv} onChange={handleChange}
                     placeholder="123" inputMode="numeric" maxLength={4} />
            </label>
          </div>
        </div>

        {totalPrice && (
          <div className="price-preview">
            {t('book.total')}: <strong>{t('currency')}{totalPrice}</strong>
          </div>
        )}

        <button type="submit" className="btn btn-accent btn-lg btn-block" disabled={submitting}>
          {submitting ? t('book.processing') : t('book.confirm')}
        </button>
      </form>
    </div>
  )
}
