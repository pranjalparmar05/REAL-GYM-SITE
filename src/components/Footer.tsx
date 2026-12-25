import { useEffect, useRef, useState } from 'react'
import { BrandLogo } from './BrandLogo'

interface FooterProps {
  onNavigateHome: () => void
  onOpenMemberships: () => void
  onOpenPersonalTraining: () => void
  onOpenTour: () => void
}

export function Footer({
  onNavigateHome,
  onOpenMemberships,
  onOpenPersonalTraining,
  onOpenTour,
}: FooterProps) {
  const [inView, setInView] = useState(false)
  const footerRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = footerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <footer
      ref={footerRef}
      className={`site-footer ${inView ? 'in-view' : ''}`}
    >
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <p className="footer-desc">
              A premier destination for serious lifters, independent trainers,
              and fitness enthusiasts who demand more.
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-label">LOCATION</span>
            <p className="footer-text">
              Aangi Heights, 1st Floor,
              <br />
              Ring Road, Bhavnagar
              <br />
              Open 7 Days • 5:30am–11pm
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-label">VISIT</span>
            <div className="footer-links">
              <button
                type="button"
                className="footer-link"
                onClick={onNavigateHome}
              >
                Home
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={onOpenMemberships}
              >
                Memberships
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={onOpenPersonalTraining}
              >
                Personal Training
              </button>
              <button
                type="button"
                className="footer-link"
                onClick={onOpenTour}
              >
                Book a Tour
              </button>
            </div>
          </div>

          <div className="footer-col">
            <span className="footer-label">FOLLOW US</span>
            <div className="footer-links">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="footer-social-link"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>

        {/* Giant GYM BVN Wordmark Animated Up From Down */}
        <div className="footer-giant-wrap" aria-hidden="true">
          <div className="footer-giant-logo">
            <BrandLogo variant="footer" />
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 GYMBVN. All rights reserved.</span>
          <div className="footer-legal">
            <span>Privacy choices</span>
            <span>Privacy policy</span>
            <span>Terms</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
