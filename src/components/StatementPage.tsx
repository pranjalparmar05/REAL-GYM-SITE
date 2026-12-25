import { useEffect, useRef, useState } from 'react'

export function StatementPage() {
  const [inView, setInView] = useState(false)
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
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className={`statement-section ${inView ? 'in-view' : ''}`}
    >
      <div className="statement-band">
        <p className="statement-text">
          <span className="statement-highlight">
            A premier destination for{' '}
          </span>
          <span className="statement-muted">serious lifters</span>
          <span className="statement-highlight">, </span>
          <span className="statement-muted">independent</span>{' '}
          <br className="statement-br" />
          <span className="statement-muted">trainers</span>
          <span className="statement-highlight">
            , and fitness enthusiasts who demand more.
          </span>
        </p>
      </div>
    </section>
  )
}
