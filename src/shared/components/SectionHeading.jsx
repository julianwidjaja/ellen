function SectionHeading({ title, script, className = '', titleClassName = '', scriptClassName = '' }) {
  return (
    <h2 className={`relative m-0 font-extrabold uppercase leading-[0.9] tracking-[-0.065em] ${className}`}>
      <span className={titleClassName}>{title}</span>
      {script && (
        <em className={`font-serif font-normal normal-case tracking-[-0.05em] ${scriptClassName}`}>
          {script}
        </em>
      )}
    </h2>
  )
}

export default SectionHeading
