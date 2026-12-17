import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import SectionThesis from '@/components/sections/SectionThesis'
import SectionArchitecture from '@/components/sections/SectionArchitecture'
import SectionValidation from '@/components/sections/SectionValidation'
import SectionFlywheel from '@/components/sections/SectionFlywheel'
import SectionTokenomics from '@/components/sections/SectionTokenomics'
import SectionRevenue from '@/components/sections/SectionRevenue'
import SectionRoadmap from '@/components/sections/SectionRoadmap'
import SectionDecisions from '@/components/sections/SectionDecisions'
import SectionSources from '@/components/sections/SectionSources'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Nav />
      <main id="main-content">
        <Hero />
        <SectionThesis />
        <SectionArchitecture />
        <SectionValidation />
        <SectionFlywheel />
        <SectionTokenomics />
        <SectionRevenue />
        <SectionRoadmap />
        <SectionDecisions />
        <SectionSources />
      </main>
      <Footer />
    </>
  )
}
