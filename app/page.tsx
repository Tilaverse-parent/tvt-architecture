import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import SectionThesis from '@/components/sections/SectionThesis'
import SectionArchitecture from '@/components/sections/SectionArchitecture'
import SectionAI from '@/components/sections/SectionAI'
import SectionFlywheel from '@/components/sections/SectionFlywheel'
import SectionTokenomics from '@/components/sections/SectionTokenomics'
import SectionRevenue from '@/components/sections/SectionRevenue'
import SectionRoadmap from '@/components/sections/SectionRoadmap'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <hr className="divider" />
        <SectionThesis />
        <hr className="divider" />
        <SectionArchitecture />
        <hr className="divider" />
        <SectionAI />
        <hr className="divider" />
        <SectionFlywheel />
        <hr className="divider" />
        <SectionTokenomics />
        <hr className="divider" />
        <SectionRevenue />
        <hr className="divider" />
        <SectionRoadmap />
      </main>
      <Footer />
    </>
  )
}
