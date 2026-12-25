import { useEffect, useRef, useState } from 'react'
import { LOCATIONS } from '../data/gymData'
import { BrandLogo } from './BrandLogo'

interface HeroPageProps {
  onSelectLocation: (name: string) => void
  onOpenTour: () => void
  onOpenMemberships: () => void
}

export function HeroPage({
  onSelectLocation,
  onOpenTour,
  onOpenMemberships,
}: HeroPageProps) {
  const [showVideo, setShowVideo] = useState(false)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    // Show gymnyc-hero.webp first for 1 second, then transition to east3rd-hero-720p.mp4
    const timer = window.setTimeout(() => {
      setShowVideo(true)
      const videoEl = videoRef.current
      if (videoEl) {
        videoEl.currentTime = 0
        void videoEl.play().catch(() => {
          // Ignore autoplay restrictions if browser blocks playback
        })
      }
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section className="hero-page">
      <div className="hero-bg-layer" aria-hidden="true">
        <img
          src="/media/gymnyc-hero.webp"
          alt=""
          className={`hero-bg-image ${showVideo ? 'is-hidden' : ''}`}
        />
        <video
          ref={videoRef}
          src="/media/east3rd-hero-720p.mp4"
          className={`hero-bg-video ${showVideo ? 'is-visible' : ''}`}
          muted
          loop
          playsInline
          preload="auto"
        />
      </div>
      <div className="hero-overlay" aria-hidden="true" />

      <main className="hero-content">
        <p className="hero-eyebrow">FAMILY-OWNED &nbsp;•&nbsp; BFF BVN CITY</p>

        <h1 className="hero-title" aria-label="GYMBVN">
          <BrandLogo variant="hero" />
        </h1>

        <nav className="hero-locations" aria-label="Gym locations">
          {LOCATIONS.map((loc, index) => (
            <span
              key={loc.name}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '14px' }}
            >
              <button
                type="button"
                className="location-link"
                onClick={() => onSelectLocation(loc.name)}
              >
                {loc.name}
              </button>
              {index < LOCATIONS.length - 1 && (
                <span className="location-dot" aria-hidden="true">
                  •
                </span>
              )}
            </span>
          ))}
        </nav>

        <div className="hero-actions">
          <button
            type="button"
            className="hero-btn-primary"
            onClick={onOpenTour}
          >
            BOOK A TOUR
          </button>
          <button
            type="button"
            className="hero-btn-secondary"
            onClick={onOpenMemberships}
          >
            MEMBERSHIPS
          </button>
        </div>
      </main>
    </section>
  )
}
