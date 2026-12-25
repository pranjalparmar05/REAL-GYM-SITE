import { useEffect, useRef, useState } from 'react'
import { MANTRA_LINES, PILLARS, STAT_CARDS } from '../data/gymData'

export function WhyGymPage() {
  const [inView, setInView] = useState(false)
  const [activeMantraIndex, setActiveMantraIndex] = useState(1)
  const sectionRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true)
        }
      },
      { threshold: 0.16 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveMantraIndex((prev) => (prev + 1) % MANTRA_LINES.length)
    }, 1800)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section
      ref={sectionRef}
      id="why-gymbvn"
      className={`why-section ${inView ? 'in-view' : ''}`}
    >
      <div className="why-container">
        <div className="why-badge">
          <span className="why-badge-dot" aria-hidden="true" />
          <span>WHY GYMBVN</span>
        </div>

        <div className="why-header-row">
          <p className="why-lead">
            An old-school iron paradise, built for people who came to lift.
          </p>

          <div
            className="why-mantra"
            aria-label="Train Better. Feel Better. Live Better."
          >
            {MANTRA_LINES.map((line, idx) => (
              <span
                key={line}
                className={`mantra-line ${activeMantraIndex === idx ? 'is-active' : ''}`}
              >
                {line}
              </span>
            ))}
          </div>
        </div>

        <div className="why-pillars">
          {PILLARS.map((pillar) => (
            <div key={pillar.num} className="pillar-item">
              <span className="pillar-num">{pillar.num}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
            </div>
          ))}
        </div>

        <div className="why-cards-grid">
          {STAT_CARDS.map((card) => (
            <article key={card.id} className={`stat-card stat-card--${card.id}`}>
              <img
                src={card.image}
                alt={card.caption}
                className="stat-card-img"
              />
              <div className="stat-card-overlay">
                <div className="stat-card-box">
                  <p className="stat-card-value">{card.value}</p>
                  <p className="stat-card-caption">{card.caption}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
