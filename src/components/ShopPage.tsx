import { useState } from 'react'
import { SHOP_ITEMS, type ShopCategory } from '../data/gymData'

interface ShopPageProps {
  onSelectProduct: () => void
}

const CATEGORIES: { id: ShopCategory; label: string; count: number }[] = [
  { id: 'ALL', label: 'ALL', count: SHOP_ITEMS.length },
  {
    id: 'APPAREL',
    label: 'APPAREL',
    count: SHOP_ITEMS.filter((i) => i.category === 'APPAREL').length,
  },
  {
    id: 'HEADWEAR',
    label: 'HEADWEAR',
    count: SHOP_ITEMS.filter((i) => i.category === 'HEADWEAR').length,
  },
  {
    id: 'ACCESSORIES',
    label: 'ACCESSORIES',
    count: SHOP_ITEMS.filter((i) => i.category === 'ACCESSORIES').length,
  },
]

export function ShopPage({ onSelectProduct }: ShopPageProps) {
  const [activeCategory, setActiveCategory] = useState<ShopCategory>('ALL')

  const visibleItems =
    activeCategory === 'ALL'
      ? SHOP_ITEMS
      : SHOP_ITEMS.filter((item) => item.category === activeCategory)

  return (
    <section id="shop" className="pt-section pt-page-view shop-section">
      <div className="pt-container">
        <div className="pt-eyebrow">
          <span className="why-badge-dot" aria-hidden="true" />
          <span>OFFICIAL MERCHANDISE</span>
        </div>

        <h1 className="shop-headline">
          BUILT FOR
          <br />
          THE WORK.
        </h1>

        <p className="pt-lead">
          Official GYMBVN merchandise. {SHOP_ITEMS.length} essentials: apparel,
          headwear, and training gear.
        </p>

        {/* Category Filter Bar */}
        <div className="shop-filters" role="tablist" aria-label="Shop categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={activeCategory === cat.id}
              className={`shop-filter-btn ${activeCategory === cat.id ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.label}</span>
              <span className="shop-filter-count">{cat.count}</span>
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="shop-grid shop-grid--curated">
          {visibleItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className="shop-card"
              onClick={onSelectProduct}
            >
              <div className="shop-card-media">
                <img
                  src={item.image}
                  alt={item.name}
                  className="shop-card-img"
                />
                <span className="shop-card-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
              <div className="shop-card-info">
                <span className="shop-card-name">{item.name}</span>
                <span className="shop-card-price">{item.price}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
