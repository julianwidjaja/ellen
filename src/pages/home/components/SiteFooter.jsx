function FooterColumn({ title, links }) {
  return (
    <div className="flex flex-col items-start gap-[9px] max-[560px]:gap-[7px]">
      <h2 className="mb-1 mt-0 text-lg font-semibold max-[560px]:text-sm">{title}</h2>
      {links.map(({ label, href }) => (
        <a key={label} className="text-[10px] leading-[1.2] text-white/40 max-[560px]:text-[8px]" href={href}>
          {label}
        </a>
      ))}
    </div>
  )
}

function SiteFooter() {
  return (
    <footer className="relative min-h-[430px] overflow-hidden bg-gradient-to-b from-[#152411] to-forest px-[6vw] pt-20 max-[560px]:min-h-[350px] max-[560px]:px-6 max-[560px]:pt-[55px]" id="contact">
      <div className="grid grid-cols-[190px_190px_1fr] gap-[10px] max-[560px]:grid-cols-3">
        <FooterColumn title="Home" links={[
          { label: 'FEATURED STILLS', href: '#featured' },
          { label: 'MY WORKS', href: '#works' },
          { label: 'ABOUT ME', href: '#about' },
        ]} />
        <FooterColumn title="Socials" links={[
          { label: 'LINKED IN', href: '#contact' },
          { label: 'YOUTUBE', href: '#contact' },
          { label: 'INSTAGRAM', href: '#contact' },
        ]} />
        <FooterColumn title="Contact" links={[
          { label: 'NAME@EMAIL.COM', href: 'mailto:name@email.com' },
        ]} />
      </div>
      <p className="absolute bottom-[112px] left-1/2 m-0 w-max -translate-x-1/2 text-[11px] text-white/70 max-[560px]:bottom-[78px] max-[560px]:text-[9px]">
        © 2026 GABRIELA E. LIE. All rights reserved.
      </p>
      <p className="absolute -bottom-[0.18em] left-1/2 m-0 w-max -translate-x-1/2 whitespace-nowrap text-[clamp(76px,12.2vw,184px)] font-extrabold leading-[0.85] tracking-[-0.085em] text-white max-[560px]:bottom-[-0.12em] max-[560px]:text-[13.5vw]" aria-label="Gabriela E. Lie">
        GABRIELA E. LIE
      </p>
    </footer>
  )
}

export default SiteFooter
