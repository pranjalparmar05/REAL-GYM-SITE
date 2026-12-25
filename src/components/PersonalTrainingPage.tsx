import { useRef, useState } from 'react'
import { PT_COACHES } from '../data/gymData'
import { BrandLogo } from './BrandLogo'

interface PersonalTrainingPageProps {
  onBookConsult: () => void
}

export function PersonalTrainingPage({
  onBookConsult,
}: PersonalTrainingPageProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const current = PT_COACHES[0]

  const handleTogglePlay = () => {
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      void el.play()
      setIsPlaying(true)
    } else {
      el.pause()
      setIsPlaying(false)
    }
  }

  return (
    <section id="personal-training" className="pt-section pt-page-view">
      <div className="pt-container">
        <div className="pt-eyebrow">
          <span className="why-badge-dot" aria-hidden="true" />
          <span>PERSONAL TRAINING</span>
        </div>

        <h2 className="pt-headline">
          TRAIN WITH
          <br />
          INTENTION.
        </h2>

        <p className="pt-lead">
          Personal coaching built around where you are now, and where you want
          to go. Meet the coach leading personal training at GYMBVN.
        </p>

        {/* Coach Video Showcase */}
        <div className="pt-video-card" onClick={handleTogglePlay}>
          <video
            ref={videoRef}
            src={current.videoSrc}
            className="pt-video-el"
            playsInline
            controls={isPlaying}
            onEnded={() => setIsPlaying(false)}
          />

          {!isPlaying && (
            <div className="pt-video-overlay">
              <div className="pt-video-center">
                <BrandLogo variant="hero" />
                <button
                  type="button"
                  className="pt-play-btn"
                  aria-label={`Play ${current.coachName} intro video`}
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                </button>
                <span className="pt-meet-label">
                  MEET {current.coachName.toUpperCase()}
                </span>
              </div>

              <div className="pt-video-meta">
                <h3 className="pt-coach-name">{current.coachName}</h3>
                <p className="pt-coach-role">{current.role}</p>
              </div>
            </div>
          )}
        </div>

        <div className="pt-coach-footer">
          <p className="pt-coach-bio">
            Matthew runs personal training at GYMBVN. Ask him anything:
            programming, equipment, session packages, or what to expect from the
            floor.
          </p>
          <button
            type="button"
            className="pt-consult-btn"
            onClick={onBookConsult}
          >
            BOOK A CONSULT WITH {current.coachName.toUpperCase()}
          </button>
        </div>

        {/* Personal Training Packages */}
        <div className="pt-pricing-block">
          <div className="pt-eyebrow">
            <span className="why-badge-dot" aria-hidden="true" />
            <span>PRICING</span>
          </div>

          <div className="pt-pricing-header">
            <h3 className="pt-pricing-title">Personal Training Packages</h3>
            <p className="pt-pricing-note">
              Sessions are sold in packs: the more you buy, the lower the
              per-session rate.
            </p>
          </div>

          <div className="pt-packages-grid">
            {current.packages.map((pkg) => (
              <div
                key={pkg.sessions}
                className={`pt-pkg-card ${pkg.bestValue ? 'is-best' : ''}`}
              >
                <div className="pt-pkg-top">
                  <span className="pt-pkg-sessions">{pkg.sessions}</span>
                  {pkg.bestValue && (
                    <span className="rate-badge">BEST VALUE</span>
                  )}
                </div>

                <div className="pt-pkg-price">
                  <span className="pt-pkg-amount">{pkg.price}</span>
                  <span className="pt-pkg-unit">/session</span>
                </div>

                <p className="pt-pkg-total">{pkg.total}</p>

                <p
                  className={`pt-pkg-cadence ${pkg.bestValue ? 'is-blue' : ''}`}
                >
                  {pkg.cadence}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA: Start With a Conversation */}
        <div className="pt-cta-block">
          <h3 className="pt-cta-title">
            START WITH A
            <br />
            CONVERSATION.
          </h3>
          <p className="pt-cta-subtitle">
            Meet with a GYMBVN coach to discuss your goals, your starting point,
            and the personal training package that fits your plan.
          </p>
          <button
            type="button"
            className="pt-cta-btn"
            onClick={onBookConsult}
          >
            BOOK A CONSULT
          </button>
          <button
            type="button"
            className="pt-trainer-link"
            onClick={onBookConsult}
          >
            ARE YOU AN INDEPENDENT TRAINER? →
          </button>
        </div>
      </div>
    </section>
  )
}
