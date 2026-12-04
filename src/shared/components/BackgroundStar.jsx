import starImage from '../../assets/star.png'

function BackgroundStar({ width, height, blur = 0, fillOpacity = 70, className = '' }) {
  return (
    <img
      src={starImage}
      alt=""
      draggable="false"
      className={`pointer-events-none absolute select-none ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
        filter: `blur(${blur}px)`,
        opacity: fillOpacity / 100,
      }}
      aria-hidden="true"
    />
  )
}

export default BackgroundStar
