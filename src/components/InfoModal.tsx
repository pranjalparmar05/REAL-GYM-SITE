import type { ModalType } from '../data/gymData'

interface InfoModalProps {
  activeModal: ModalType
  tourSubmitted: boolean
  onClose: () => void
  onSubmitTour: () => void
  onOpenLocations: () => void
  onOpenMemberships: () => void
  onOpenPersonalTraining: () => void
  onOpenShop: () => void
}

export function InfoModal({
  activeModal,
  tourSubmitted,
  onClose,
  onSubmitTour,
  onOpenLocations,
  onOpenMemberships,
  onOpenPersonalTraining,
  onOpenShop,
}: InfoModalProps) {
  if (!activeModal) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {activeModal === 'locations' && 'Our Location'}
            {activeModal === 'memberships' && 'Memberships'}
            {activeModal === 'training' && 'Personal Training'}
            {activeModal === 'shop' && 'GYMBVN Shop'}
            {activeModal === 'tour' && 'Book a Tour'}
            {activeModal === 'menu' && 'Navigation'}
          </h2>
          <button
            type="button"
            className="modal-close"
            aria-label="Close modal"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="modal-body">
          {activeModal === 'locations' && (
            <>
              <p>
                Family-owned strength &amp; conditioning club in Bhavnagar.
              </p>
              <ul className="modal-list">
                <li className="modal-list-item">
                  <strong>GYMBVN — Bhavnagar</strong>
                  <span>Aangi Heights, 1st Floor, Ring Road, Bhavnagar</span>
                </li>
              </ul>
            </>
          )}

          {activeModal === 'memberships' && (
            <ul className="modal-list">
              <li className="modal-list-item">
                <strong>Month-to-Month — $175/mo</strong>
                <span>
                  Unlimited access at Aangi Heights, 1st Floor, Ring Road,
                  Bhavnagar.
                </span>
              </li>
              <li className="modal-list-item">
                <strong>Paid-in-Full Plans — From $275</strong>
                <span>
                  1, 3, 6, and 12-month memberships with no initiation fee.
                </span>
              </li>
            </ul>
          )}

          {activeModal === 'training' && (
            <p>
              Work 1-on-1 with our certified strength coaches for custom
              programming, powerlifting, hypertrophy, and athletic conditioning
              tailored to your goals.
            </p>
          )}

          {activeModal === 'shop' && (
            <p>
              Apparel, lifting belts, wrist wraps, and GYMBVN essentials are
              available at the front desk at Aangi Heights, 1st Floor, Ring Road,
              Bhavnagar.
            </p>
          )}

          {activeModal === 'tour' &&
            (tourSubmitted ? (
              <p>
                Thanks! Your tour request for{' '}
                <strong>Aangi Heights, 1st Floor, Ring Road, Bhavnagar</strong>{' '}
                has been received. Our team will reach out shortly.
              </p>
            ) : (
              <form
                className="tour-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  onSubmitTour()
                }}
              >
                <input
                  className="tour-input"
                  type="text"
                  placeholder="Full Name"
                  required
                />
                <input
                  className="tour-input"
                  type="email"
                  placeholder="Email Address"
                  required
                />
                <button type="submit" className="tour-submit">
                  Confirm Tour Request
                </button>
              </form>
            ))}

          {activeModal === 'menu' && (
            <div className="tour-form">
              <button
                type="button"
                className="glass-btn"
                onClick={onOpenLocations}
              >
                Locations
              </button>
              <button
                type="button"
                className="glass-btn"
                onClick={onOpenMemberships}
              >
                Memberships
              </button>
              <button
                type="button"
                className="glass-btn"
                onClick={onOpenPersonalTraining}
              >
                Personal Training
              </button>
              <button
                type="button"
                className="glass-btn"
                onClick={onOpenShop}
              >
                Shop
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
