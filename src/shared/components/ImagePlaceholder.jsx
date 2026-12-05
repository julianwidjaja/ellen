function ImagePlaceholder({ label, className = '', variant = 'default', src }) {
  return (
    <div
      className={`media-placeholder media-placeholder--${variant} relative isolate overflow-hidden ${className}`}
      role={src ? undefined : 'img'}
      aria-label={src ? undefined : `${label} image placeholder`}
    >
      {src ? (
        <img className="absolute inset-0 z-0 h-full w-full object-cover" src={src} alt={label} />
      ) : (
        <span className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-center text-[10px] font-semibold uppercase tracking-[0.14em] text-white/45 max-sm:text-[8px]">
          {label} image
        </span>
      )}
    </div>
  )
}

export default ImagePlaceholder
