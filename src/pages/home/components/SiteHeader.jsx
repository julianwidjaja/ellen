import rielLogo from '../../../assets/riel-logo.png'

function SiteHeader() {
  return (
    <header className="relative z-10 grid h-[98px] grid-cols-[1fr_auto_1fr] items-center bg-forest px-[42px] text-white max-[800px]:h-[78px] max-[800px]:px-6 max-[560px]:h-[68px] max-[560px]:px-4">
      <a className="font-coolvetica text-[16px] font-normal leading-[100%] tracking-[0em]" href="#home" aria-label="Gabriela Ellen. Lie, home">
        GABRIELA ELLEN. LIE
      </a>
      <a className="flex items-center" href="#home">
        <img className="h-[74px] w-auto object-contain max-[800px]:h-[42px] max-[560px]:h-9" src={rielLogo} alt="Riel logo, return home" />
      </a>
      <a className="font-coolvetica text-[16px] font-normal leading-[100%] tracking-[0em] justify-self-end" href="#contact">
        contact me
      </a>
    </header>
  )
}

export default SiteHeader
