import { PricePage } from './PricePage'

interface MembershipsPageProps {
  onSelectPlan: (planName: string) => void
  onBookTour: () => void
  onOpenPersonalTraining: () => void
}

const MEMBERSHIP_PERKS = [
  {
    num: '01',
    title: '5:30am – 11:00pm Daily',
    desc: 'Open 7 days a week at Aangi Heights, 1st Floor, Ring Road, Bhavnagar.',
  },
  {
    num: '02',
    title: 'Competition-Grade Iron',
    desc: 'Calibrated plates, specialty bars, heavy dumbbells, and dedicated lifting platforms.',
  },
  {
    num: '03',
    title: 'Zero-Wait Culture',
    desc: 'Intentional floor layout and capped membership so racks stay open when you train.',
  },
]

export function MembershipsPage({
  onSelectPlan,
  onBookTour,
  onOpenPersonalTraining,
}: MembershipsPageProps) {
  return (
    <div className="memberships-page-view">
      <section className="pt-section pt-page-view memberships-hero">
        <div className="pt-container">
          <div className="pt-eyebrow">
            <span className="why-badge-dot" aria-hidden="true" />
            <span>MEMBERSHIPS</span>
          </div>

          <h2 className="pt-headline">
            JOIN THE
            <br />
            FLOOR.
          </h2>

          <p className="pt-lead">
            No crowds, no gimmicks, no long waits. Choose a membership at Aangi
            Heights, 1st Floor, Ring Road, Bhavnagar.
          </p>

          <div className="memberships-perks-grid">
            {MEMBERSHIP_PERKS.map((perk) => (
              <div key={perk.num} className="membership-perk-card">
                <span className="pillar-num">{perk.num}</span>
                <h3 className="pillar-title">{perk.title}</h3>
                <p className="pillar-desc">{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PricePage onSelectPlan={onSelectPlan} />

      <section className="pt-section memberships-cta-section">
        <div className="pt-container">
          <div className="pt-cta-block memberships-cta-block">
            <h3 className="pt-cta-title">
              COME SEE THE
              <br />
              GYM FIRST.
            </h3>
            <p className="pt-cta-subtitle">
              Walk the floor at Aangi Heights, 1st Floor, Ring Road, Bhavnagar
              and meet our team before you join.
            </p>
            <button type="button" className="pt-cta-btn" onClick={onBookTour}>
              BOOK A TOUR
            </button>
            <button
              type="button"
              className="pt-trainer-link"
              onClick={onOpenPersonalTraining}
            >
              EXPLORE PERSONAL TRAINING →
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
