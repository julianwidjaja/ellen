function ArrowIcon({ diagonal = false, className = 'h-4 w-4' }) {
  return diagonal ? (
    <svg aria-hidden="true" className={className} viewBox="0 0 16 16" fill="none">
      <path d="M2 14 14 2M4.5 2H14v9.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ) : (
    <svg aria-hidden="true" className={className} viewBox="0 0 16 16" fill="none">
      <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

export default ArrowIcon
