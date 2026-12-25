import { useEffect, useRef, useState } from 'react'

export function WhyGymPage() {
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
      { threshold: 0.14 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="why-gymbvn"
      className={`choose-section ${inView ? 'in-view' : ''}`}
    >
      <div className="choose-container">
        <h2 className="choose-heading">
          Why Choose <span className="choose-accent">GYMBVN?</span>
        </h2>

        {/* Row 1: Expert Trainers (Text Left, Image Right) */}
        <div className="choose-row">
          <div className="choose-text">
            <h3 className="choose-title">Expert Trainers</h3>
            <p className="choose-desc">
              Train with verified coaches who tailor lifting mechanics,
              conditioning, and recovery plans around your schedule.
            </p>
          </div>
          <div className="choose-media">
            <img
              src="/media/why-trainers.avif"
              alt="Expert trainer coaching athlete at GYMBVN"
              className="choose-img"
            />
          </div>
        </div>

        {/* Row 2: Modern Equipment (Image Left, Text Right) */}
        <div className="choose-row choose-row--reverse">
          <div className="choose-media">
            <img
              src="/media/why-equipment.avif"
              alt="Modern gym equipment floor at GYMBVN"
              className="choose-img"
            />
          </div>
          <div className="choose-text">
            <h3 className="choose-title">Modern Equipment</h3>
            <p className="choose-desc">
              Calibrated racks, commercial free weights, and cardio machines
              engineered for smooth resistance and longevity.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
