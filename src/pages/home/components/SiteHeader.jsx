function SiteHeader() {
  return (
    <header className="relative z-10 grid h-[98px] grid-cols-[1fr_auto_1fr] items-center bg-forest px-[42px] max-[800px]:h-[78px] max-[800px]:px-6 max-[560px]:h-[68px] max-[560px]:px-4">
      <a className="text-xs font-semibold leading-none max-[800px]:text-[10px] max-[560px]:text-[8px]" href="#home" aria-label="Gabriela E. Lie, home">
        GABRIELA E. LIE
      </a>
      <a className="flex h-[62px] items-center font-serif text-[46px] leading-none tracking-[-0.18em] max-[800px]:text-[38px] max-[560px]:h-12 max-[560px]:text-[32px]" href="#home" aria-label="Back to home">
        <span>R</span><span className="translate-y-1 scale-x-[0.8]">L</span>
      </a>
      <a className="justify-self-end text-xs font-semibold leading-none max-[800px]:text-[10px] max-[560px]:text-[8px]" href="#contact">
        contact me
      </a>
    </header>
  )
}

export default SiteHeader
