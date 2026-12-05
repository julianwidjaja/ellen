import ArrowIcon from '../../../shared/components/ArrowIcon.jsx'
import ImagePlaceholder from '../../../shared/components/ImagePlaceholder.jsx'
import { introCopy } from '../../../data/homePage.js'

function AboutSection() {
  return (
    <section className="grid min-h-[820px] grid-cols-2 items-center bg-paper px-[6vw] py-[120px] text-ink max-[800px]:min-h-[650px] max-[800px]:px-[6vw] max-[800px]:py-[90px] max-[560px]:min-h-0 max-[560px]:grid-cols-1 max-[560px]:gap-12 max-[560px]:px-6 max-[560px]:py-[72px] max-[560px]:pb-20" id="about">
      <div className="max-w-[570px]">
        <h2 className="mb-[22px] mt-0 text-[clamp(46px,5vw,64px)] font-bold leading-[0.95] tracking-[-0.06em] max-[800px]:text-5xl max-[560px]:mb-[18px] max-[560px]:text-[42px]">
          About Me
        </h2>
        <p className="m-0 max-w-[520px] text-sm leading-[1.45] max-[800px]:text-[13px] max-[560px]:text-xs">
          {introCopy}
        </p>
        <a className="ml-auto mt-12 flex w-fit items-center gap-2 text-base font-bold max-[560px]:mx-auto max-[560px]:mt-8 max-[560px]:text-sm" href="#contact">
          View Resume <ArrowIcon className="h-[15px] w-[15px]" />
        </a>
      </div>
      <ImagePlaceholder label="Portrait" variant="portrait" className="aspect-square w-[min(520px,36vw)] justify-self-end rounded-full max-[800px]:w-[min(360px,38vw)] max-[560px]:mx-auto max-[560px]:w-[min(300px,72vw)]" />
    </section>
  )
}

export default AboutSection
