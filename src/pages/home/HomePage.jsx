import AboutSection from './components/AboutSection.jsx'
import FeaturedSection from './components/FeaturedSection.jsx'
import HeroSection from './components/HeroSection.jsx'
import ImageMarquee from './components/ImageMarquee.jsx'
import IntroSection from './components/IntroSection.jsx'
import SiteFooter from './components/SiteFooter.jsx'
import SiteHeader from './components/SiteHeader.jsx'
import WorksSection from './components/WorksSection.jsx'

function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-forest font-sans text-paper">
      <SiteHeader />
      <HeroSection />
      <IntroSection />
      <ImageMarquee />
      <FeaturedSection />
      <WorksSection />
      <AboutSection />
      <SiteFooter />
    </main>
  )
}

export default HomePage
