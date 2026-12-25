import { useEffect, useState } from 'react'
import './App.css'
import type { ModalType } from './data/gymData'
import { Navbar } from './components/Navbar'
import { HeroPage } from './components/HeroPage'
import { WhyGymPage } from './components/WhyGymPage'
import { StatementPage } from './components/StatementPage'
import { PricePage } from './components/PricePage'
import { MembershipsPage } from './components/MembershipsPage'
import { PersonalTrainingPage } from './components/PersonalTrainingPage'
import { Footer } from './components/Footer'
import { InfoModal } from './components/InfoModal'

type ActivePage = 'home' | 'memberships' | 'personal-training'

export function App() {
  const [activePage, setActivePage] = useState<ActivePage>('home')
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeModal, setActiveModal] = useState<ModalType>(null)
  const [tourSubmitted, setTourSubmitted] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navigateTo = (page: ActivePage) => {
    setActivePage(page)
    setActiveModal(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openLocationModal = () => {
    setActiveModal('locations')
  }

  const openTourModal = () => {
    setTourSubmitted(false)
    setActiveModal('tour')
  }

  return (
    <div className="site-shell" id="top">
      <Navbar
        isScrolled={isScrolled || activePage !== 'home'}
        onNavigateHome={() => navigateTo('home')}
        onOpenMemberships={() => navigateTo('memberships')}
        onOpenPersonalTraining={() => navigateTo('personal-training')}
        onOpenModal={(modal) => {
          if (activePage !== 'home') {
            setActivePage('home')
          }
          setActiveModal(modal)
        }}
        onOpenTour={openTourModal}
      />

      {activePage === 'home' && (
        <>
          <HeroPage
            onSelectLocation={openLocationModal}
            onOpenTour={openTourModal}
            onOpenMemberships={() => navigateTo('memberships')}
          />

          <WhyGymPage />

          <StatementPage />

          <PricePage onSelectPlan={() => openTourModal()} />
        </>
      )}

      {activePage === 'memberships' && (
        <MembershipsPage
          onSelectPlan={() => openTourModal()}
          onBookTour={openTourModal}
          onOpenPersonalTraining={() => navigateTo('personal-training')}
        />
      )}

      {activePage === 'personal-training' && (
        <PersonalTrainingPage onBookConsult={openTourModal} />
      )}

      <Footer
        onNavigateHome={() => navigateTo('home')}
        onOpenMemberships={() => navigateTo('memberships')}
        onOpenPersonalTraining={() => navigateTo('personal-training')}
        onOpenTour={openTourModal}
      />

      <InfoModal
        activeModal={activeModal}
        tourSubmitted={tourSubmitted}
        onClose={() => setActiveModal(null)}
        onSubmitTour={() => setTourSubmitted(true)}
        onOpenModal={setActiveModal}
        onOpenMemberships={() => navigateTo('memberships')}
        onOpenPersonalTraining={() => navigateTo('personal-training')}
      />
    </div>
  )
}

export default App
