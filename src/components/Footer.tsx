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
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <button
              type="button"
              className="footer-logo-btn"
              aria-label="GYMBVN Home"
              onClick={onNavigateHome}
            >
              <BrandLogo variant="nav" />
            </button>
            <p className="footer-tagline">FAMILY-OWNED • BFF BVN CITY</p>
          </div>

          <div className="footer-col">
            <span className="footer-label">ADDRESS</span>
            <p className="footer-text">
              Aangi Heights, 1st Floor,
              <br />
              Ring Road, Bhavnagar, Gujarat
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-label">HOURS</span>
            <p className="footer-text">
              Open 7 Days a Week
              <br />
              5:30am – 11:00pm
            </p>
          </div>

          <div className="footer-col">
            <span className="footer-label">EXPLORE</span>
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
        </div>

        <div className="footer-bottom">
          <span>© 2026 GYMBVN. All rights reserved.</span>
          <div className="footer-socials">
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
    </footer>
  )
}
