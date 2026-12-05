import ArrowIcon from './ArrowIcon.jsx'

function TextLink({ href, children, className = '' }) {
  return (
    <a href={href} className={`inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-paper ${className}`}>
      {children}
      <ArrowIcon className="h-[15px] w-[15px]" />
    </a>
  )
}

export default TextLink
