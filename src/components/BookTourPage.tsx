import { useState } from 'react'

type StepId = 1 | 2 | 3 | 4 | 5
type ServiceType = 'Tour' | 'PT Consultation'

const STEPS: { id: StepId; num: string; label: string }[] = [
  { id: 1, num: '01', label: 'Visit' },
  { id: 2, num: '02', label: 'Gym' },
  { id: 3, num: '03', label: 'Time' },
  { id: 4, num: '04', label: 'Details' },
  { id: 5, num: '05', label: 'Review' },
]

const TIME_SLOTS = [
  '8:00 AM',
  '10:00 AM',
  '12:30 PM',
  '4:00 PM',
  '6:00 PM',
  '8:00 PM',
]

export function BookTourPage() {
  const [step, setStep] = useState<StepId>(1)
  const [service, setService] = useState<ServiceType>('Tour')
  const [date, setDate] = useState<string>('2026-12-26')
  const [timeSlot, setTimeSlot] = useState<string>('10:00 AM')
  const [fullName, setFullName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [phone, setPhone] = useState<string>('')
  const [confirmed, setConfirmed] = useState(false)

  const handleSelectService = (choice: ServiceType) => {
    setService(choice)
    setStep(2)
  }

  return (
    <section id="book-tour" className="pt-section pt-page-view book-section">
      <div className="pt-container">
        <div className="pt-eyebrow">
          <span className="why-badge-dot" aria-hidden="true" />
          <span>VISIT</span>
        </div>

        <h1 className="book-headline">BOOK A TOUR</h1>

        {/* 5-Step Progress Bar */}
        <div className="book-steps" role="tablist" aria-label="Booking steps">
          {STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`book-step ${step === s.id ? 'is-active' : ''} ${step > s.id ? 'is-done' : ''}`}
              onClick={() => {
                if (!confirmed) setStep(s.id)
              }}
            >
              <span className="book-step-num">{s.num}</span>
              <span className="book-step-label">{s.label}</span>
            </button>
          ))}
        </div>

        <p className="book-breadcrumb">
          {service} &nbsp;•&nbsp; Aangi Heights, Bhavnagar
        </p>

        {/* Step 01: Visit */}
        {step === 1 && (
          <div className="book-panel">
            <h2 className="book-question">What brings you in?</h2>
            <div className="book-choice-grid">
              <button
                type="button"
                className={`book-choice-card ${service === 'Tour' ? 'is-selected' : ''}`}
                onClick={() => handleSelectService('Tour')}
              >
                <div className="book-choice-top">
                  <h3 className="book-choice-title">
                    Tour <span className="why-badge-dot" aria-hidden="true" />
                  </h3>
                  <span className="book-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
                <p className="book-choice-desc">
                  Walk the floor with our team and see the space first-hand.
                </p>
                <span className="book-choice-meta">30 MINUTES</span>
              </button>

              <button
                type="button"
                className={`book-choice-card ${service === 'PT Consultation' ? 'is-selected' : ''}`}
                onClick={() => handleSelectService('PT Consultation')}
              >
                <div className="book-choice-top">
                  <h3 className="book-choice-title">PT Consultation</h3>
                  <span className="book-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
                <p className="book-choice-desc">
                  Sit down with a trainer and map out your training plan.
                </p>
                <span className="book-choice-meta">30 MINUTES</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 02: Gym */}
        {step === 2 && (
          <div className="book-panel">
            <h2 className="book-question">Confirm your club</h2>
            <div className="book-choice-grid">
              <button
                type="button"
                className="book-choice-card is-selected"
                onClick={() => setStep(3)}
              >
                <div className="book-choice-top">
                  <h3 className="book-choice-title">
                    GYMBVN — Bhavnagar{' '}
                    <span className="why-badge-dot" aria-hidden="true" />
                  </h3>
                  <span className="book-arrow" aria-hidden="true">
                    →
                  </span>
                </div>
                <p className="book-choice-desc">
                  Aangi Heights, 1st Floor, Ring Road, Bhavnagar, Gujarat
                </p>
                <span className="book-choice-meta">OPEN 5:30AM – 11:00PM</span>
              </button>
            </div>
            <div className="book-nav-actions">
              <button
                type="button"
                className="book-back-btn"
                onClick={() => setStep(1)}
              >
                ← Back
              </button>
              <button
                type="button"
                className="book-next-btn"
                onClick={() => setStep(3)}
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 03: Time */}
        {step === 3 && (
          <div className="book-panel">
            <h2 className="book-question">Pick a date &amp; time</h2>
            <div className="book-time-grid">
              <label className="book-field">
                <span className="book-field-label">PREFERRED DATE</span>
                <input
                  type="date"
                  className="tour-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>

              <div className="book-slots-wrap">
                <span className="book-field-label">AVAILABLE SLOTS</span>
                <div className="book-slots">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`book-slot-btn ${timeSlot === slot ? 'is-selected' : ''}`}
                      onClick={() => setTimeSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="book-nav-actions">
              <button
                type="button"
                className="book-back-btn"
                onClick={() => setStep(2)}
              >
                ← Back
              </button>
              <button
                type="button"
                className="book-next-btn"
                onClick={() => setStep(4)}
              >
                Continue →
              </button>
            </div>
          </div>
        )}

        {/* Step 04: Details */}
        {step === 4 && (
          <form
            className="book-panel"
            onSubmit={(e) => {
              e.preventDefault()
              setStep(5)
            }}
          >
            <h2 className="book-question">Your details</h2>
            <div className="book-details-grid">
              <input
                type="text"
                className="tour-input"
                placeholder="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <input
                type="email"
                className="tour-input"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="tel"
                className="tour-input"
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>
            <div className="book-nav-actions">
              <button
                type="button"
                className="book-back-btn"
                onClick={() => setStep(3)}
              >
                ← Back
              </button>
              <button type="submit" className="book-next-btn">
                Review Booking →
              </button>
            </div>
          </form>
        )}

        {/* Step 05: Review */}
        {step === 5 && (
          <div className="book-panel">
            <h2 className="book-question">
              {confirmed ? 'You’re booked.' : 'Review your visit'}
            </h2>
            <div className="book-review-card">
              <div className="book-review-row">
                <span>Visit Type</span>
                <strong>{service} (30 min)</strong>
              </div>
              <div className="book-review-row">
                <span>Location</span>
                <strong>Aangi Heights, 1st Floor, Ring Road, Bhavnagar</strong>
              </div>
              <div className="book-review-row">
                <span>Date &amp; Time</span>
                <strong>
                  {date} • {timeSlot}
                </strong>
              </div>
              <div className="book-review-row">
                <span>Guest</span>
                <strong>
                  {fullName || 'Guest'} ({email || '—'})
                </strong>
              </div>
            </div>

            {confirmed ? (
              <p className="book-confirmed-msg">
                Your {service.toLowerCase()} is confirmed. We look forward to
                welcoming you at GYMBVN.
              </p>
            ) : (
              <div className="book-nav-actions">
                <button
                  type="button"
                  className="book-back-btn"
                  onClick={() => setStep(4)}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  className="book-next-btn"
                  onClick={() => setConfirmed(true)}
                >
                  Confirm {service}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}
