import { useState } from 'react'
import { RATE_TABS, type RateTab } from '../data/gymData'

interface PricePageProps {
  onSelectPlan: (planName: string) => void
}

const TABS: RateTab[] = ['MEMBERSHIPS', 'PASSES', 'TRAINERS']

export function PricePage({ onSelectPlan }: PricePageProps) {
  const [activeTab, setActiveTab] = useState<RateTab>('MEMBERSHIPS')
  const rows = RATE_TABS[activeTab]

  return (
    <section id="rates" className="rates-section">
      <div className="rates-container">
        <div className="rates-eyebrow">
          <span className="why-badge-dot" aria-hidden="true" />
          <span>RATE CARD</span>
        </div>

        <div className="rates-header">
          <h2 className="rates-title">Aangi Heights Rates</h2>
          <p className="rates-subtitle">
            Paid-in-full plans, month-to-month, day and week passes, and rates
            for independent trainers.
          </p>
        </div>

        <div className="rates-card">
          <div className="rates-tabs" role="tablist" aria-label="Rate categories">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`rates-tab ${activeTab === tab ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="rates-rows" role="tabpanel">
            {rows.map((item) => (
              <div
                key={item.plan}
                className={`rate-row ${item.featured ? 'is-featured' : ''}`}
              >
                <div className="rate-plan">
                  <span>{item.plan}</span>
                  {item.badge && (
                    <span className="rate-badge">{item.badge}</span>
                  )}
                </div>

                <div className="rate-price">
                  <span className="rate-amount">{item.price}</span>
                  {item.unit && <span className="rate-unit">{item.unit}</span>}
                </div>

                <div className="rate-details">{item.details}</div>

                <div className="rate-action">
                  <button
                    type="button"
                    className={
                      item.primaryButton
                        ? 'rate-btn-primary'
                        : 'rate-btn-secondary'
                    }
                    onClick={() => onSelectPlan(item.plan)}
                  >
                    BUY NOW
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rates-card-footer">
            <strong>$200</strong> initiation fee for month-to-month membership
            only.
          </div>
        </div>

        <p className="rates-footnote">
          All memberships require a signed waiver. Rates effective 10.10.2025.
        </p>
      </div>
    </section>
  )
}
