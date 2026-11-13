import FeaturedSection from './FeaturedSection.jsx'
import WorksSection from './WorksSection.jsx'
import showcaseEllipse from '../../../assets/work-showcase-ellipse.png'

function WorkShowcase() {
  return (
    <div className="relative isolate overflow-hidden bg-[#091107]">
      <img
        className="pointer-events-none absolute left-1/2 top-0 z-0 w-[clamp(1100px,100vw,1433px)] max-w-none -translate-x-1/2 max-[560px]:w-[1000px]"
        src={showcaseEllipse}
        alt=""
        aria-hidden="true"
      />
      <div className="relative z-10">
        <FeaturedSection />
        <WorksSection />
      </div>
    </div>
  )
}

export default WorkShowcase
