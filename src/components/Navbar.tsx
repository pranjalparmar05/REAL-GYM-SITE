import type { ModalType } from '../data/gymData'
import { BrandLogo } from './BrandLogo'

interface NavbarProps {
  isScrolled: boolean
  onNavigateHome: () => void
  onOpenMemberships: () => void
  onOpenPersonalTraining: () => void
  onOpenShop: () => void
  onOpenModal: (modal: ModalType) => void
  onOpenTour: () => void
}

export function Navbar({
  isScrolled,
  onNavigateHome,
  onOpenMemberships,
  onOpenPersonalTraining,
  onOpenShop,
  onOpenModal,
  onOpenTour,
}: NavbarProps) {
  return (
    <header className={`top-nav ${isScrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-left">
        <button
          type="button"
          className="glass-btn"
          onClick={() => onOpenModal('locations')}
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
      </div>

      <button
        type="button"
        className="glass-btn glass-icon-btn mobile-menu-btn"
        aria-label="Open menu"
        onClick={() => onOpenModal('menu')}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>

      <a
        href="#top"
        className="nav-center"
        aria-label="GYMBVN Home"
        onClick={(e) => {
          e.preventDefault()
          onNavigateHome()
        }}
      >
        <BrandLogo variant="nav" />
      </a>

      <div className="nav-right">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className="glass-btn glass-icon-btn"
          aria-label="Instagram"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="url(#ig-grad)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <defs>
              <linearGradient id="ig-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f59e0b" />
                <stop offset="50%" stopColor="#ec4899" />
                <stop offset="100%" stopColor="#a855f7" />
              </linearGradient>
            </defs>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>

        <a
          href="https://facebook.com"
          target="_blank"
          rel="noreferrer"
          className="glass-btn glass-icon-btn"
          aria-label="Facebook"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
          </svg>
        </a>

        <button
          type="button"
          className="glass-btn shop-btn"
          onClick={onOpenShop}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <span>SHOP</span>
        </button>

        <button type="button" className="nav-tour-btn" onClick={onOpenTour}>
          Book a Tour
        </button>
      </div>
    </header>
  )
}
