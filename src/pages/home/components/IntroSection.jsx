import { introCopy } from '../../../data/homePage.js'

function IntroSection() {
  return (
    <section className="flex min-h-[220px] items-center justify-center bg-forest px-6 py-[45px] max-[800px]:min-h-[190px] max-[560px]:px-[22px] max-[560px]:py-8" aria-label="Introduction text">
      <p className="m-0 w-full max-w-[650px] text-[15px] leading-[1.42] text-white/80 max-[800px]:text-[13px] max-[560px]:text-xs">
        {introCopy}
      </p>
    </section>
  )
}

export default IntroSection
