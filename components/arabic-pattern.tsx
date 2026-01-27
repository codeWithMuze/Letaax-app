"use client"

export function ArabicPattern({ className = "", opacity = 0.03 }: { className?: string; opacity?: number }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Islamic Geometric Pattern - Eight-pointed Star (Rub el Hizb) */}
      <svg
        className="absolute inset-0 w-full h-full"
        style={{ opacity }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="arabicPattern"
            x="0"
            y="0"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            {/* Eight-pointed star */}
            <g fill="none" stroke="currentColor" strokeWidth="1" className="text-primary">
              {/* Central octagram */}
              <polygon points="60,20 70,50 100,50 76,68 84,100 60,80 36,100 44,68 20,50 50,50" />
              {/* Inner detail */}
              <polygon points="60,35 66,50 80,50 70,60 74,75 60,66 46,75 50,60 40,50 54,50" />
              {/* Connecting lines */}
              <line x1="60" y1="0" x2="60" y2="20" />
              <line x1="60" y1="100" x2="60" y2="120" />
              <line x1="0" y1="60" x2="20" y2="60" />
              <line x1="100" y1="60" x2="120" y2="60" />
              {/* Corner details */}
              <path d="M0,0 L30,30 M120,0 L90,30 M0,120 L30,90 M120,120 L90,90" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#arabicPattern)" />
      </svg>
    </div>
  )
}

export function ArabicBorder({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full h-4 ${className}`}>
      <svg
        viewBox="0 0 400 16"
        className="w-full h-full"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="arabicBorder" x="0" y="0" width="40" height="16" patternUnits="userSpaceOnUse">
            <path
              d="M0,8 Q10,0 20,8 Q30,16 40,8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="text-primary/30"
            />
            <circle cx="20" cy="8" r="2" fill="currentColor" className="text-accent/50" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#arabicBorder)" />
      </svg>
    </div>
  )
}
