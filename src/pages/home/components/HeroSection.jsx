import ArrowIcon from '../../../shared/components/ArrowIcon.jsx'
import ImagePlaceholder from '../../../shared/components/ImagePlaceholder.jsx'
import marloweHeroBackground from '../../../assets/marlowe-hero-background.png'

function HeroLink({ label, href, className = '' }) {
  return (
    <a className={`flex items-end gap-1.5 border-r border-b border-white/40 px-[42px] pb-[25px] text-xs font-semibold uppercase leading-none max-[800px]:px-6 max-[800px]:text-[10px] max-[560px]:px-[10px] max-[560px]:pb-[18px] max-[560px]:text-[8px] ${className}`} href={href}>
      {label}
      <ArrowIcon diagonal className="h-[15px] w-[15px] max-[560px]:h-[11px] max-[560px]:w-[11px]" />
    </a>
  )
}

function HeroSection() {
  return (
    <section className="relative isolate h-[clamp(610px,49vw,710px)] overflow-hidden max-[800px]:h-[620px] max-[560px]:h-[570px]" id="home" aria-label="Introduction">
      <div className="absolute inset-0 -z-10">
        <ImagePlaceholder label="Marlowe hero background" variant="hero" src={marloweHeroBackground} className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute inset-0 z-0 bg-black/45" aria-hidden="true" />
      <div className="absolute inset-0 z-10 grid grid-cols-3 grid-rows-2 max-[560px]:grid-cols-2 max-[560px]:grid-rows-[0.7fr_0.7fr_2fr_0.5fr]">
        <HeroLink label="HOME" href="#home" className="max-[560px]:col-start-1 max-[560px]:row-start-1" />
        <HeroLink label="PORTFOLIO" href="#featured" className="max-[560px]:col-start-2 max-[560px]:row-start-1 max-[560px]:border-r-0" />
        <HeroLink label="VFX" href="#works" className="max-[560px]:col-start-1 max-[560px]:row-start-2" />
        <a className="flex items-end border-r border-b border-white/40 px-[42px] pb-[27px] max-[800px]:px-6 max-[560px]:col-span-2 max-[560px]:row-start-3 max-[560px]:border-r-0 max-[560px]:border-b-0 max-[560px]:px-5 max-[560px]:pb-[18px]" href="#about">
          <h1 className="m-0 text-[clamp(50px,4.6vw,68px)] font-bold leading-[1.05] tracking-[-0.06em] max-[800px]:text-[clamp(42px,7vw,58px)] max-[560px]:text-[clamp(40px,12vw,52px)]">
            GABRIELA<br />E.<br />LIE
          </h1>
        </a>
        <HeroLink label="CFX" href="#works" className="max-[560px]:col-start-2 max-[560px]:row-start-2 max-[560px]:border-r-0" />
        <HeroLink label="RESUME" href="#about" className="border-r-0 max-[560px]:col-span-2 max-[560px]:row-start-4 max-[560px]:border-b-0 max-[560px]:px-5" />
      </div>
    </section>
  )
}

export default HeroSection
