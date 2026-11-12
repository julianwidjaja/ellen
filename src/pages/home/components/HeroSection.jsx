import { useState } from 'react'
import ArrowIcon from '../../../shared/components/ArrowIcon.jsx'
import ImagePlaceholder from '../../../shared/components/ImagePlaceholder.jsx'
import marloweHeroBackground from '../../../assets/marlowe-hero-background.png'

function HeroTile({ label, href, menuTitle, menuItem, className = '', isTitle = false }) {
  const [isFlipped, setIsFlipped] = useState(false)

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      setIsFlipped(false)
      event.currentTarget.querySelector(':focus')?.blur()
    }
  }

  return (
    <div
      className={`hero-flip-container relative min-h-0 border-r border-b border-white/40 ${isFlipped ? 'is-flipped' : ''} ${className}`}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setIsFlipped(false)
      }}
      onFocus={() => setIsFlipped(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsFlipped(false)
      }}
      onKeyDown={handleKeyDown}
    >
      <div className="hero-flip-inner">
        <div className="hero-flip-face hero-flip-front">
          <button
            type="button"
            className={`flex h-full w-full cursor-pointer items-end bg-transparent px-[42px] pb-[25px] text-left font-coolvetica text-[16px] font-normal leading-[100%] tracking-[0em] max-[800px]:px-6 max-[560px]:px-[10px] max-[560px]:pb-[18px] ${isTitle ? 'pb-[27px] max-[560px]:px-5 max-[560px]:pb-[18px]' : ''}`}
            onClick={() => setIsFlipped((current) => !current)}
            aria-expanded={isFlipped}
            aria-label={`Show ${menuTitle} menu`}
          >
            {isTitle ? (
              <span className="font-coolvetica text-[70px] font-normal leading-[100%] tracking-[0em] text-[#F0E9DB] max-[800px]:text-[56px] max-[560px]:text-[clamp(40px,12vw,52px)]">
                GABRIELA<br />E.<br />LIE
              </span>
            ) : (
              <span className="flex items-center gap-1.5">
                {label}
                <ArrowIcon diagonal className="h-4 w-4 shrink-0" />
              </span>
            )}
          </button>
        </div>

        <div className="hero-flip-face hero-flip-back flex flex-col items-center bg-forest pt-[16%] text-center" onClick={(event) => {
          if (event.target === event.currentTarget) setIsFlipped(false)
        }}>
          <p className="m-0 pb-[14px] font-coolvetica text-[16px] font-normal leading-[100%] tracking-[0em] max-[560px]:pb-2">{menuTitle}</p>
          <a className="w-full bg-paper px-2 py-2 text-center font-coolvetica text-[16px] font-normal leading-[100%] tracking-[0em] text-ink max-[560px]:py-1.5" href={href}>
            {menuItem}
          </a>
        </div>
      </div>
    </div>
  )
}

function HeroSection() {
  return (
    <section className="relative isolate h-[clamp(610px,49vw,710px)] overflow-hidden max-[800px]:h-[620px] max-[560px]:h-[570px]" id="home" aria-label="Introduction">
      <div className="absolute inset-0 -z-10">
        <ImagePlaceholder label="Marlowe hero background" variant="hero" src={marloweHeroBackground} className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute inset-0 z-0 bg-black/45" aria-hidden="true" />
      <div className="absolute inset-0 z-10 grid grid-cols-3 grid-rows-2 text-[#F0E9DB] max-[560px]:grid-cols-2 max-[560px]:grid-rows-[0.7fr_0.7fr_2fr_0.5fr]">
        <HeroTile label="HOME" href="#home" menuTitle="Home" menuItem="Introduction" className="max-[560px]:col-start-1 max-[560px]:row-start-1" />
        <HeroTile label="PORTFOLIO" href="#featured" menuTitle="Animation" menuItem="Marlowe" className="max-[560px]:col-start-2 max-[560px]:row-start-1 max-[560px]:border-r-0" />
        <HeroTile label="VFX" href="#works" menuTitle="VFX" menuItem="Featured Stills" className="border-r-0 max-[560px]:col-start-1 max-[560px]:row-start-2 max-[560px]:border-r" />
        <HeroTile label="ABOUT" href="#about" menuTitle="About Me" menuItem="View Resume" isTitle className="max-[560px]:col-span-2 max-[560px]:row-start-3 max-[560px]:border-r-0 max-[560px]:border-b-0" />
        <HeroTile label="CFX" href="#works" menuTitle="CFX" menuItem="Featured Stills" className="max-[560px]:col-start-2 max-[560px]:row-start-2 max-[560px]:border-r-0" />
        <HeroTile label="RESUME" href="#contact" menuTitle="Resume" menuItem="Contact Me" className="border-r-0 max-[560px]:col-span-2 max-[560px]:row-start-4 max-[560px]:border-b-0" />
      </div>
    </section>
  )
}

export default HeroSection
