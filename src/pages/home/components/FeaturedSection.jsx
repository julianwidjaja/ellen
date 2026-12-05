import { useRef } from 'react'
import ExpandIcon from '../../../shared/components/ExpandIcon.jsx'
import TextLink from '../../../shared/components/TextLink.jsx'
import { featuredCopy } from '../../../data/homePage.js'
import featuredStillsImage from '../../../assets/featured-stills.png'

function FeaturedCard() {
  const zoomDialogRef = useRef(null)

  return (
    <article className="relative isolate h-[640px] w-[min(940px,86vw)] overflow-hidden rounded-[24px] bg-[#29342a] shadow-[0_22px_70px_rgba(0,0,0,0.23)] max-[800px]:h-[540px] max-[560px]:h-[470px] max-[560px]:w-full max-[560px]:rounded-[14px]">
      <div className="absolute inset-0 -z-10">
        <img src={featuredStillsImage} alt="Marlowe among rocks" className="h-full w-full object-cover" />
      </div>
      <button
        type="button"
        onClick={() => zoomDialogRef.current?.showModal()}
        aria-label="Expand featured still"
        className="absolute right-[30px] top-7 grid h-11 w-11 place-items-center border-0 bg-transparent p-0 text-white/80 transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-[560px]:right-[15px] max-[560px]:top-[15px]"
      >
        <ExpandIcon className="h-[38px] w-[38px]" />
      </button>
      <span className="absolute left-1/2 top-[47%] -translate-x-1/2 -translate-y-1/2 bg-black/70 px-[18px] py-2 text-[22px] font-bold max-[560px]:text-[17px]">
        MARLOWE
      </span>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-[30px] bg-forest/80 px-[80px] pt-[45px] pb-[67px] max-[800px]:p-6 max-[560px]:block max-[560px]:px-[18px] max-[560px]:pb-4 max-[560px]:pt-[18px]">
        <p className="m-0 w-full max-w-[800px] text-sm leading-[1.45] text-white/80 max-[800px]:text-xs max-[560px]:line-clamp-4 max-[560px]:text-[11px]">
          {featuredCopy}
        </p>
        <TextLink href="#works" className="absolute bottom-[29px] right-[38px] max-[800px]:bottom-6 max-[800px]:right-6 max-[560px]:static max-[560px]:mt-3 max-[560px]:text-xs">view work</TextLink>
      </div>
      <dialog
        ref={zoomDialogRef}
        aria-label="Expanded featured still"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
        className="max-h-[92vh] max-w-[94vw] overflow-visible border-0 bg-transparent p-0 text-paper backdrop:bg-black/90"
      >
        <div className="relative">
          <button
            type="button"
            onClick={() => zoomDialogRef.current?.close()}
            aria-label="Close expanded still"
            className="absolute -right-3 -top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#091107] text-2xl leading-none text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            ×
          </button>
          <img src={featuredStillsImage} alt="Marlowe among rocks" className="block max-h-[92vh] w-[94vw] max-w-[1400px] rounded-[16px] object-contain" />
        </div>
      </dialog>
    </article>
  )
}

function FeaturedSection() {
  return (
    <section className="relative flex flex-col items-center bg-transparent px-6 py-[145px] pb-[160px] max-[800px]:px-[22px] max-[800px]:py-[110px] max-[800px]:pb-[120px] max-[560px]:px-4 max-[560px]:py-[85px] max-[560px]:pb-[95px]" id="featured">
      <div className="relative mb-[95px] w-fit -translate-x-[6vw] pb-[85px] text-paper max-[800px]:mb-[85px] max-[800px]:pb-[75px] max-[560px]:mb-[70px] max-[560px]:-translate-x-[7vw] max-[560px]:pb-[45px]">
        <h2 className="m-0 font-agfatumc text-[85px] font-bold leading-[117%] tracking-[0em] max-[560px]:text-[clamp(42px,12vw,60px)]">
          FEATURED
        </h2>
        <span className="absolute left-[78%] top-[0.78em] whitespace-nowrap font-beyong text-[94px] font-normal leading-[117%] tracking-[0em] max-[560px]:left-[70%] max-[560px]:text-[clamp(48px,13vw,70px)]">
          stills
        </span>
      </div>
      <FeaturedCard />
      <nav className="mt-[55px] flex items-center gap-5 max-[560px]:mt-[34px] max-[560px]:gap-3" aria-label="Featured projects">
        <button className="inline-flex items-center gap-[7px] bg-transparent py-1 text-xs font-semibold text-paper max-[560px]:gap-1 max-[560px]:text-[10px]" type="button" aria-label="Previous featured project">
          <span className="text-[25px] font-light leading-[0.7]">‹</span> PREV
        </button>
        <span className="relative block h-[3px] w-[125px] bg-white/25 max-[560px]:w-[76px]" aria-hidden="true">
          <span className="absolute inset-y-0 left-0 right-[42%] bg-white/75" />
        </span>
        <button className="inline-flex items-center gap-[7px] bg-transparent py-1 text-xs font-semibold text-paper max-[560px]:gap-1 max-[560px]:text-[10px]" type="button" aria-label="Next featured project">
          NEXT <span className="text-[25px] font-light leading-[0.7]">›</span>
        </button>
      </nav>
    </section>
  )
}

export default FeaturedSection
