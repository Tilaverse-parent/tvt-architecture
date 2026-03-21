'use client'

interface TVTSymbolProps {
  size?: number
  className?: string
  variant?: 'hero' | 'section' | 'nav' | 'footer' | 'watermark'
}

export default function TVTSymbol({ size = 40, className = '', variant = 'section' }: TVTSymbolProps) {
  const id = `tvt-grad-${variant}-${Math.random().toString(36).slice(2, 7)}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="TVT Symbol"
    >
      <defs>
        <linearGradient id={`${id}-main`} x1="35" y1="18" x2="165" y2="182" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0A0" />
          <stop offset="20%" stopColor="#FFD96A" />
          <stop offset="50%" stopColor="#D4A843" />
          <stop offset="78%" stopColor="#A07020" />
          <stop offset="100%" stopColor="#6B4810" />
        </linearGradient>
        <linearGradient id={`${id}-shine`} x1="55" y1="18" x2="145" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FFE090" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-shadow`} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="3" stdDeviation="4.5" floodColor="#7A5010" floodOpacity="0.6" />
          <feDropShadow dx="0" dy="-1" stdDeviation="1.5" floodColor="#FFE090" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Main symbol shapes */}
      <g filter={`url(#${id}-shadow)`}>
        {/* Top horizontal bar */}
        <rect x="22" y="22" width="156" height="29" rx="9" fill={`url(#${id}-main)`} />
        {/* Left vertical stem */}
        <rect x="22" y="22" width="30" height="132" rx="9" fill={`url(#${id}-main)`} />
        {/* Right vertical stem (shorter) */}
        <rect x="148" y="22" width="30" height="82" rx="9" fill={`url(#${id}-main)`} />
        {/* Middle horizontal crossbar */}
        <rect x="22" y="80" width="122" height="25" rx="7" fill={`url(#${id}-main)`} />
        {/* Lower-right crescent curl */}
        <path
          d="M108 110 Q148 120 158 150 Q163 168 148 177 Q133 185 116 176 Q100 165 106 150"
          stroke={`url(#${id}-main)`}
          strokeWidth="27"
          strokeLinecap="round"
          fill="none"
        />
      </g>

      {/* Shine highlight overlay */}
      <g opacity="0.5">
        <rect x="22" y="22" width="156" height="13" rx="6.5" fill={`url(#${id}-shine)`} />
        <rect x="22" y="22" width="13" height="132" rx="6.5" fill={`url(#${id}-shine)`} />
      </g>
    </svg>
  )
}
