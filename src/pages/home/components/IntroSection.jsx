import { introCopy } from '../../../data/homePage.js'

import introEllipse from '../../../assets/eclipse.png'

function IntroSection() {
  return (
    <section className="relative isolate flex min-h-[220px] items-center justify-center overflow-hidden bg-[#091107] px-6 py-[45px] max-[800px]:min-h-[190px] max-[560px]:px-[22px] max-[560px]:py-8" aria-label="Introduction text">
      <img className="pointer-events-none absolute right-[-800px] top-1/2 z-0 h-[332px] w-[1600px] max-w-none -translate-y-1/2 rotate-[0.17deg] object-contain opacity-70 max-[560px]:right-[-600px] max-[560px]:h-[207px] max-[560px]:w-[1000px]" src={introEllipse} alt="" aria-hidden="true" />
      <p className="relative z-10 m-0 w-full max-w-[650px] font-apercu text-[18px] font-light leading-[100%] tracking-[0.04em] text-paper max-[800px]:text-[15px] max-[560px]:text-[13px]">
        {introCopy}
      </p>
    </section>
  )
}

export default IntroSection
