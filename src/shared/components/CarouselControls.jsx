import ArrowIcon from './ArrowIcon.jsx'

const buttonClassName =
  'inline-flex min-h-11 items-center gap-1 whitespace-nowrap rounded-sm text-base uppercase focus-visible:outline-2 focus-visible:outline-offset-4 disabled:cursor-default'

function CarouselControls({
  activeIndex,
  slideCount,
  onPrevious,
  onNext,
  color = 'currentColor',
  className = '',
}) {
  if (slideCount < 1) return null

  const segmentWidth = 100 / slideCount

  return (
    <div
      role="group"
      aria-label="Carousel controls"
      className={`flex items-center gap-3 sm:gap-5 ${className}`}
      style={{ color }}
    >
      <button
        type="button"
        className={buttonClassName}
        aria-label="Previous slide"
        disabled={activeIndex === 0}
        onClick={onPrevious}
      >
        <ArrowIcon className="size-8 shrink-0 rotate-180" />
        Prev
      </button>

      <div className="relative h-0.5 min-w-0 flex-1" aria-hidden="true">
        <div className="absolute inset-0 bg-current opacity-20" />
        <div
          className="absolute top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-current motion-safe:transition-transform"
          style={{
            width: `${segmentWidth}%`,
            transform: `translateX(${activeIndex * 100}%)`,
          }}
        />
      </div>
      <span className="sr-only" role="status">
        Slide {activeIndex + 1} of {slideCount}
      </span>

      <button
        type="button"
        className={buttonClassName}
        aria-label="Next slide"
        disabled={activeIndex === slideCount - 1}
        onClick={onNext}
      >
        Next
        <ArrowIcon className="size-8 shrink-0" />
      </button>
    </div>
  )
}

export default CarouselControls
