interface BrandLogoProps {
  variant: 'nav' | 'hero'
}

export function BrandLogo({ variant }: BrandLogoProps) {
  return (
    <span className={`brand-mark brand-mark--${variant}`} aria-hidden="true">
      <span className="brand-top">GYM</span>
      <span className="brand-bottom">BVN</span>
    </span>
  )
}
