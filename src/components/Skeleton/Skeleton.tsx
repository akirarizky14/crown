import type { CSSProperties } from 'react'

interface SkeletonProps {
  width?: CSSProperties['width']
  height?: CSSProperties['height']
  /** Defaults to 8px; pass '50%' for a circle or 999 for a pill. */
  radius?: CSSProperties['borderRadius']
  className?: string
}

/** A shimmering placeholder shown while content loads (styles in index.css). */
function Skeleton({ width = '100%', height = 12, radius, className = '' }: SkeletonProps) {
  return <span className={`skeleton ${className}`} style={{ width, height, borderRadius: radius }} aria-hidden="true" />
}

export default Skeleton
