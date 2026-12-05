import FeaturedSection from './FeaturedSection.jsx'
import WorksSection from './WorksSection.jsx'
import BackgroundStar from '../../../shared/components/BackgroundStar.jsx'

function WorkShowcase() {
  return (
    <div className="relative isolate overflow-hidden bg-[#091107]">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_78%_66%_at_50%_44%,rgba(25,40,22,0.62)_0%,rgba(25,40,22,0.25)_54%,transparent_88%)]"
        aria-hidden="true"
      />
      <BackgroundStar width="min(300px, 62vw)" height="min(300px, 62vw)" fillOpacity={70} className="left-[2.1%] top-[3.5%] max-[560px]:left-[1%]" />
      <BackgroundStar width={100} height={100} fillOpacity={70} className="left-[69%] top-[5.8%] max-[560px]:left-[68%]" />
      <BackgroundStar width={100} height={100} fillOpacity={70} className="left-[13.5%] top-[51.4%] max-[560px]:left-[8%]" />
      <BackgroundStar width="min(340px, 62vw)" height="min(340px, 62vw)" fillOpacity={70} className="right-0 top-[38%] max-[560px]:right-[2%]" />
      <div className="relative z-10">
        <FeaturedSection />
        <WorksSection />
      </div>
    </div>
  )
}

export default WorkShowcase
