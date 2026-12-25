export type ModalType =
  | 'locations'
  | 'memberships'
  | 'training'
  | 'shop'
  | 'tour'
  | 'menu'
  | null

export const LOCATIONS = [
  { name: 'Aangi Heights', address: 'Aangi Heights, 1st Floor, Ring Road, Bhavnagar' },
  { name: '1st Floor', address: '1st Floor, Aangi Heights, Ring Road, Bhavnagar' },
  { name: 'Ring Road', address: 'Ring Road, Bhavnagar, Gujarat' },
  { name: 'Bhavnagar', address: 'Aangi Heights, 1st Floor, Ring Road, Bhavnagar' },
]

export const MANTRA_LINES = ['Train Better.', 'Feel Better.', 'Live Better.']

export const PILLARS = [
  {
    num: '01',
    title: 'Family-owned',
    desc: 'Bhavnagar.',
  },
  {
    num: '02',
    title: 'Prime location',
    desc: 'Aangi Heights, 1st Floor, Ring Road, Bhavnagar.',
  },
  {
    num: '03',
    title: 'Your safe haven',
    desc: 'Quiet floors, serious equipment, and room to train without the wait.',
  },
]

export const STAT_CARDS = [
  {
    id: '1',
    image: '/media/card-2016.webp',
    value: '2016',
    caption: 'Established in Bhavnagar.',
  },
  {
    id: '2',
    image: '/media/card-locations.webp',
    value: '1',
    caption: 'Flagship club at Aangi Heights, 1st Floor, Ring Road, Bhavnagar.',
  },
  {
    id: '3',
    image: '/media/card-hours.webp',
    value: '5:30am–11pm',
    caption:
      'Open 7 days a week. Earliest open to latest close across our locations.',
  },
]

export type RateTab = 'MEMBERSHIPS' | 'PASSES' | 'TRAINERS'

export interface RateItem {
  plan: string
  badge?: string
  price: string
  unit?: string
  details: string
  featured?: boolean
  primaryButton?: boolean
}

export const RATE_TABS: Record<RateTab, RateItem[]> = {
  MEMBERSHIPS: [
    {
      plan: 'Month-to-Month',
      price: '$175',
      unit: '/mo',
      details: 'EFT recurring • $375 to start, then $175/mo',
      featured: true,
      primaryButton: true,
    },
    {
      plan: '1 Month',
      price: '$275',
      details: 'Paid in full • $275 one-time (out-of-state)',
    },
    {
      plan: '3 Months',
      price: '$525',
      details: 'Paid in full • no initiation',
    },
    {
      plan: '6 Months',
      price: '$950',
      details: 'Paid in full • no initiation',
    },
    {
      plan: '12 Months',
      badge: 'BEST VALUE',
      price: '$1,850',
      details: 'Paid in full • no initiation',
      primaryButton: true,
    },
  ],
  PASSES: [
    {
      plan: 'Day Pass',
      price: '$40',
      details: 'Single-day full club access • valid at selected location',
      featured: true,
      primaryButton: true,
    },
    {
      plan: '3-Day Pass',
      price: '$95',
      details: '3 consecutive days • ideal for weekend visitors',
    },
    {
      plan: '1-Week Pass',
      price: '$150',
      details: '7 consecutive days • full equipment & locker access',
      primaryButton: true,
    },
  ],
  TRAINERS: [
    {
      plan: 'Drop-In Session',
      price: '$35',
      unit: '/session',
      details: 'Per client session • no monthly commitment',
      featured: true,
      primaryButton: true,
    },
    {
      plan: '10-Session Pack',
      price: '$300',
      details: 'Valid 90 days • flexible scheduling across open hours',
    },
    {
      plan: 'Unlimited Trainer Tier',
      badge: 'PRO',
      price: '$650',
      unit: '/mo',
      details: 'Unlimited client training • dedicated turf & rack access',
      primaryButton: true,
    },
  ],
}

export interface CoachProfile {
  location: string
  address: string
  coachName: string
  role: string
  bio: string
  videoSrc: string
  packages: {
    sessions: string
    price: string
    total: string
    cadence: string
    bestValue?: boolean
  }[]
}

export type ShopCategory = 'ALL' | 'APPAREL' | 'HEADWEAR' | 'ACCESSORIES'

export interface ShopItem {
  id: string
  name: string
  price: string
  category: Exclude<ShopCategory, 'ALL'>
  image: string
}

export const SHOP_ITEMS: ShopItem[] = [
  {
    id: 'black-tshirt',
    name: 'HEAVYWEIGHT BLACK TEE',
    price: '$45',
    category: 'APPAREL',
    image: '/media/shop-tee-black.jpg',
  },
  {
    id: 'white-tshirt',
    name: 'HEAVYWEIGHT WHITE TEE',
    price: '$45',
    category: 'APPAREL',
    image: '/media/shop-tee-white.jpg',
  },
  {
    id: 'hoodie',
    name: 'HEAVYWEIGHT FLEECE HOODIE',
    price: '$85',
    category: 'APPAREL',
    image: '/media/shop-hoodie.jpg',
  },
  {
    id: 'snapback-cap',
    name: 'STRUCTURED SNAPBACK CAP',
    price: '$38',
    category: 'HEADWEAR',
    image: '/media/shop-cap.jpg',
  },
  {
    id: 'steel-shaker',
    name: 'INSULATED STEEL SHAKER',
    price: '$32',
    category: 'ACCESSORIES',
    image: '/media/shop-shaker.jpg',
  },
  {
    id: 'lifting-kit',
    name: 'LEVER BELT & WRIST WRAPS',
    price: '$110',
    category: 'ACCESSORIES',
    image: '/media/shop-gear.jpg',
  },
]

export const PT_COACHES: CoachProfile[] = [
  {
    location: 'Aangi Heights',
    address: 'Aangi Heights, Ring Road',
    coachName: 'Matthew',
    role: 'PERSONAL TRAINING MANAGER • HEAD COACH',
    bio: 'Matthew runs personal training at Aangi Heights. Ask him anything: programming, equipment, session packages, or what to expect from the floor.',
    videoSrc: '/media/coach-matthew.mp4',
    packages: [
      { sessions: '6 SESSIONS', price: '$155', total: '$930 total', cadence: 'INTRO' },
      { sessions: '12 SESSIONS', price: '$145', total: '$1,740 total', cadence: '~1×/WEEK' },
      { sessions: '24 SESSIONS', price: '$135', total: '$3,240 total', cadence: '~2×/WEEK' },
      {
        sessions: '48 SESSIONS',
        price: '$125',
        total: '$6,000 total',
        cadence: '~3×/WEEK • LONG-TERM',
        bestValue: true,
      },
    ],
  },
  {
    location: '1st Floor',
    address: '1st Floor, Aangi Heights',
    coachName: 'Matthew',
    role: 'PERSONAL TRAINING MANAGER • HEAD COACH',
    bio: 'Matthew leads strength & hypertrophy coaching on the 1st Floor. Reach out for custom programming, mobility work, or session packs.',
    videoSrc: '/media/coach-matthew.mp4',
    packages: [
      { sessions: '6 SESSIONS', price: '$155', total: '$930 total', cadence: 'INTRO' },
      { sessions: '12 SESSIONS', price: '$145', total: '$1,740 total', cadence: '~1×/WEEK' },
      { sessions: '24 SESSIONS', price: '$135', total: '$3,240 total', cadence: '~2×/WEEK' },
      {
        sessions: '48 SESSIONS',
        price: '$125',
        total: '$6,000 total',
        cadence: '~3×/WEEK • LONG-TERM',
        bestValue: true,
      },
    ],
  },
  {
    location: 'Ring Road',
    address: 'Ring Road, Bhavnagar',
    coachName: 'Matthew',
    role: 'PERSONAL TRAINING MANAGER • HEAD COACH',
    bio: 'Matthew oversees coaching at Ring Road. Get paired with a coach for powerlifting, body recomposition, or athletic conditioning.',
    videoSrc: '/media/coach-matthew.mp4',
    packages: [
      { sessions: '6 SESSIONS', price: '$150', total: '$900 total', cadence: 'INTRO' },
      { sessions: '12 SESSIONS', price: '$140', total: '$1,680 total', cadence: '~1×/WEEK' },
      { sessions: '24 SESSIONS', price: '$130', total: '$3,120 total', cadence: '~2×/WEEK' },
      {
        sessions: '48 SESSIONS',
        price: '$120',
        total: '$5,760 total',
        cadence: '~3×/WEEK • LONG-TERM',
        bestValue: true,
      },
    ],
  },
  {
    location: 'Bhavnagar',
    address: 'Main Club, Bhavnagar',
    coachName: 'Matthew',
    role: 'PERSONAL TRAINING MANAGER • HEAD COACH',
    bio: 'Matthew directs personal training across our Bhavnagar clubs. Book a consult to map out your training split and nutrition targets.',
    videoSrc: '/media/coach-matthew.mp4',
    packages: [
      { sessions: '6 SESSIONS', price: '$155', total: '$930 total', cadence: 'INTRO' },
      { sessions: '12 SESSIONS', price: '$145', total: '$1,740 total', cadence: '~1×/WEEK' },
      { sessions: '24 SESSIONS', price: '$135', total: '$3,240 total', cadence: '~2×/WEEK' },
      {
        sessions: '48 SESSIONS',
        price: '$125',
        total: '$6,000 total',
        cadence: '~3×/WEEK • LONG-TERM',
        bestValue: true,
      },
    ],
  },
]
