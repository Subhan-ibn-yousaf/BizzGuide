import { cn } from "@/lib/utils";

/** Decorative affiliate / referral funnel graphic for the steps section */
export function AffiliateVisual({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[240px] shrink-0 select-none",
        className
      )}
      aria-hidden
    >
      <svg
        viewBox="0 0 280 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full drop-shadow-[0_20px_40px_rgba(245,158,11,0.15)]"
      >
        <defs>
          <linearGradient id="aff-phone" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2a2a2a" />
            <stop offset="100%" stopColor="#141414" />
          </linearGradient>
          <linearGradient id="aff-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff9f00" stopOpacity="0" />
            <stop offset="50%" stopColor="#ff9f00" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#ff9f00" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="aff-btn" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#ea580c" />
          </linearGradient>
        </defs>

        <ellipse cx="140" cy="200" rx="100" ry="12" fill="#000" opacity="0.4" />

        <rect
          x="88"
          y="24"
          width="104"
          height="168"
          rx="16"
          fill="url(#aff-phone)"
          stroke="#ff9f00"
          strokeOpacity="0.35"
          strokeWidth="1.5"
        />
        <rect x="118" y="36" width="44" height="6" rx="3" fill="#3f3f3f" />

        <rect x="98" y="54" width="84" height="72" rx="10" fill="#171717" stroke="#333333" />
        <circle cx="118" cy="78" r="14" fill="#ff9f00" fillOpacity="0.2" stroke="#ff9f00" strokeWidth="1" />
        <path
          d="M114 78l3 3 6-7"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="138" y="68" width="32" height="4" rx="2" fill="#525252" />
        <rect x="138" y="78" width="24" height="4" rx="2" fill="#404040" />
        <rect x="106" y="96" width="68" height="22" rx="6" fill="url(#aff-btn)" />
        <text
          x="140"
          y="110"
          textAnchor="middle"
          fill="#0a0a0a"
          fontSize="8"
          fontWeight="700"
          fontFamily="system-ui,sans-serif"
        >
          Your link
        </text>

        <path
          d="M40 120 C70 100, 75 145, 88 130"
          stroke="url(#aff-glow)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M240 100 C210 85, 205 125, 192 115"
          stroke="url(#aff-glow)"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <g transform="translate(20, 95)">
          <rect width="48" height="48" rx="12" fill="#1a1a1a" stroke="#333333" />
          <circle cx="24" cy="24" r="10" stroke="#e879f9" strokeWidth="2" fill="none" />
          <circle cx="24" cy="24" r="4" fill="#e879f9" fillOpacity="0.5" />
        </g>
        <g transform="translate(212, 78)">
          <rect width="48" height="48" rx="12" fill="#1a1a1a" stroke="#333333" />
          <path
            d="M16 32V20l8-6 8 6v12H16z"
            stroke="#38bdf8"
            strokeWidth="1.5"
            fill="#38bdf8"
            fillOpacity="0.15"
          />
        </g>

        <rect x="98" y="136" width="84" height="44" rx="10" fill="#171717" stroke="#ff9f00" strokeOpacity="0.25" />
        <text x="140" y="154" textAnchor="middle" fill="#888888" fontSize="7" fontFamily="system-ui,sans-serif">
          Commission
        </text>
        <text
          x="140"
          y="172"
          textAnchor="middle"
          fill="#fbbf24"
          fontSize="14"
          fontWeight="700"
          fontFamily="system-ui,sans-serif"
        >
          + Profit
        </text>

        <circle cx="248" cy="40" r="18" fill="#ff9f00" fillOpacity="0.12" stroke="#ff9f00" strokeOpacity="0.4" />
        <path
          d="M248 34v12M242 46h12"
          stroke="#fbbf24"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}