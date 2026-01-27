"use client"

import Link from "next/link"

interface LogoProps {
  variant?: "light" | "dark"
  size?: "sm" | "md" | "lg"
  showTagline?: boolean
}

export function Logo({ variant = "light", size = "md", showTagline = true }: LogoProps) {
  const isDark = variant === "dark"
  
  const sizeClasses = {
    sm: { icon: "w-8 h-8", text: "text-lg", arabic: "text-[9px]" },
    md: { icon: "w-10 h-10", text: "text-xl", arabic: "text-[10px]" },
    lg: { icon: "w-12 h-12", text: "text-2xl", arabic: "text-xs" },
  }

  return (
    <Link href="/" className="inline-flex items-center gap-3 group">
      {/* Logo Mark - Stylized Arabic-inspired geometric shape */}
      <div className={`relative ${sizeClasses[size].icon}`}>
        {/* Outer hexagonal shape */}
        <svg
          viewBox="0 0 48 48"
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background shape - rounded rectangle rotated */}
          <rect
            x="8"
            y="8"
            width="32"
            height="32"
            rx="6"
            fill={isDark ? "#ffffff" : "#0F7C5C"}
            className="origin-center transition-transform duration-300 group-hover:scale-105"
            transform="rotate(45 24 24)"
          />
          {/* Inner decorative element */}
          <rect
            x="14"
            y="14"
            width="20"
            height="20"
            rx="3"
            fill={isDark ? "#0B5E46" : "#ffffff"}
            className="origin-center"
            transform="rotate(45 24 24)"
          />
          {/* Letter L with Arabic-inspired styling */}
          <text
            x="24"
            y="29"
            textAnchor="middle"
            fontSize="18"
            fontWeight="700"
            fill={isDark ? "#ffffff" : "#0F7C5C"}
            fontFamily="var(--font-dm-sans)"
          >
            L
          </text>
          {/* Small accent dot */}
          <circle
            cx="32"
            cy="18"
            r="3"
            fill="#C9A24D"
            className="origin-center transition-transform duration-300 group-hover:scale-110"
          />
        </svg>
      </div>
      
      {/* Logo Text */}
      <div className="flex flex-col leading-none">
        <span className={`${sizeClasses[size].text} font-semibold tracking-tight ${isDark ? "text-white" : "text-foreground"}`}>
          Letaa<span className="text-accent">X</span>
        </span>
        {showTagline && (
          <span 
            className={`${sizeClasses[size].arabic} ${isDark ? "text-white/60" : "text-muted-foreground"} tracking-wide mt-0.5`}
            style={{ fontFamily: "var(--font-amiri)" }}
          >
            لِطَاعَكْس
          </span>
        )}
      </div>
    </Link>
  )
}
