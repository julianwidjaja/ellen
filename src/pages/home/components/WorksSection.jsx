import ImagePlaceholder from '../../../shared/components/ImagePlaceholder.jsx'
import TextLink from '../../../shared/components/TextLink.jsx'
import { worksIntroCopy } from '../../../data/homePage.js'
import exploreImage from '../../../assets/explore.png'

function ProjectCard({ category, variant = 'project', image, showImageIcon = false }) {
  return (
    <article className="relative isolate flex min-h-[325px] items-center overflow-hidden rounded-xl bg-[#4a4a48] max-[800px]:min-h-[270px] max-[560px]:min-h-[230px] max-[560px]:rounded-[9px]">
      <div className="absolute inset-0 -z-10">
        {image ? (
          <>
            <img src={image} alt={`${category} project`} className="h-full w-full object-cover" />
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background: 'radial-gradient(ellipse farthest-side at left center, rgba(0, 0, 0, 1) 0%, rgba(7, 7, 7, 0.99) 13%, rgba(9, 9, 9, 0.98) 24%, rgba(21, 21, 21, 0.96) 34%, rgba(33, 33, 33, 0.94) 43%, rgba(51, 51, 51, 0.9) 57%, rgba(77, 77, 77, 0.86) 73%, rgba(102, 102, 102, 0.81) 92%)',
              }}
            />
          </>
        ) : (
          <ImagePlaceholder label={`${category} project`} variant={variant} className="h-full w-full" />
        )}
      </div>
      <span className="relative ml-[62px] text-[34px] font-normal tracking-[-0.04em] text-white/70 max-[560px]:ml-6 max-[560px]:text-2xl">
        {category}
      </span>
      {showImageIcon && (
        <svg className="absolute left-[82%] top-1/2 h-5 w-5 -translate-y-1/2 text-black/80 max-[560px]:left-[76%] max-[560px]:h-[18px] max-[560px]:w-[18px]" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="9" cy="9" r="1.6" fill="currentColor" />
          <path d="m5 17 4.5-4.5 3.2 3.2 2.2-2.2 4.1 4.1" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
      )}
      <TextLink href="#contact" className="absolute bottom-[27px] right-[34px] max-[560px]:bottom-4 max-[560px]:right-[18px] max-[560px]:text-xs">
        view work
      </TextLink>
    </article>
  )
}

function WorksSection() {
  return (
    <section className="relative bg-transparent px-[6.2vw] pb-[130px] pt-[90px] max-[800px]:px-[5vw] max-[800px]:pb-[100px] max-[800px]:pt-[70px] max-[560px]:px-[18px] max-[560px]:pb-[78px] max-[560px]:pt-[60px]" id="works">
      <div className="mb-[95px] grid grid-cols-2 items-center gap-x-[52px] max-[800px]:mb-[65px] max-[800px]:gap-5 max-[560px]:mb-12 max-[560px]:block">
        <div className="relative col-start-1 row-start-1 justify-self-start text-[clamp(54px,6vw,84px)] max-[560px]:text-5xl">
          <h2 className="m-0 text-[clamp(54px,6vw,84px)] font-extrabold leading-[0.9] tracking-[-0.065em] text-paper max-[560px]:text-5xl">
            EXPLORE
          </h2>
          <span className="absolute top-[0.25em] left-[6.5em] font-beyong text-[0.7em] leading-none max-[560px]:left-[6.2em] max-[560px]:text-[0.65em]">
            my
          </span>
        </div>
        <span className="col-start-1 row-start-2 ml-[2.1em] text-[clamp(54px,6vw,84px)] font-extrabold leading-[0.82] tracking-[-0.065em] text-white/65 max-[560px]:my-[-2px] max-[560px]:mb-6 max-[560px]:ml-[1.5em] max-[560px]:block max-[560px]:text-5xl">
          WORKS
        </span>
        <p className="col-start-2 row-span-2 row-start-1 m-0 max-w-[570px] self-end justify-self-end font-apercu font-light text-sm leading-[1.45] text-white/75 max-[800px]:text-[13px] max-[560px]:text-xs">
          {worksIntroCopy}
        </p>
      </div>
      <div className="grid gap-5 max-[560px]:gap-[13px]">
        <ProjectCard category="MARLOWE" image={exploreImage} />
        <ProjectCard category="VFX" variant="project-secondary" showImageIcon />
        <ProjectCard category="CFX" variant="project-secondary" showImageIcon />
      </div>
    </section>
  )
}

export default WorksSection
