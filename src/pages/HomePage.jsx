import Hero from '../components/sections/Hero.jsx'
import AboutSection from '../components/sections/AboutSection.jsx'
import MenuPreview from '../components/sections/MenuPreview.jsx'
import FeaturesSection from '../components/sections/FeaturesSection.jsx'
import VisitSection from '../components/sections/VisitSection.jsx'

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <MenuPreview />
      <FeaturesSection />
      <VisitSection />
    </>
  )
}
