import { motion } from 'framer-motion'

export function LoginIllustration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative w-full max-w-lg mx-auto"
      aria-hidden
    >
      <svg
        viewBox="0 0 480 360"
        className="w-full h-auto drop-shadow-2xl"
        role="img"
        aria-label="Emergency responders coordinating response"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="redGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="100%" stopColor="#DC2626" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="480" height="360" rx="24" fill="url(#skyGrad)" />
        <rect x="0" y="280" width="480" height="80" fill="#0B1220" opacity="0.6" />

        {/* City skyline */}
        {[40, 90, 140, 200, 260, 310, 380, 420].map((x, i) => (
          <rect
            key={x}
            x={x}
            y={200 - (i % 4) * 20}
            width={35 + (i % 3) * 10}
            height={80 + (i % 4) * 25}
            fill="#1E293B"
            opacity={0.7 + (i % 3) * 0.1}
            rx="2"
          />
        ))}

        {/* Dispatch tower */}
        <rect x="220" y="120" width="40" height="160" fill="#334155" rx="4" />
        <rect x="210" y="110" width="60" height="20" fill="#475569" rx="4" />
        <circle cx="240" cy="100" r="8" fill="#DC2626" filter="url(#glow)">
          <animate attributeName="opacity" values="1;0.4;1" dur="2s" repeatCount="indefinite" />
        </circle>

        {/* Radio waves */}
        {[1, 2, 3].map((i) => (
          <path
            key={i}
            d={`M ${240 - i * 20} 100 Q ${240} ${80 - i * 10} ${240 + i * 20} 100`}
            fill="none"
            stroke="#DC2626"
            strokeWidth="1.5"
            opacity={0.4 - i * 0.1}
          >
            <animate attributeName="opacity" values={`${0.4 - i * 0.1};0.1;${0.4 - i * 0.1}`} dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
          </path>
        ))}

        {/* Ambulance */}
        <g transform="translate(60, 250)">
          <rect x="0" y="10" width="90" height="35" rx="6" fill="#FFFFFF" />
          <rect x="70" y="5" width="30" height="40" rx="6" fill="#FFFFFF" />
          <rect x="5" y="15" width="60" height="20" rx="3" fill="#E2E8F0" />
          <rect x="75" y="12" width="20" height="15" rx="2" fill="#E2E8F0" />
          <rect x="30" y="18" width="8" height="14" fill="url(#redGrad)" rx="1" />
          <rect x="22" y="22" width="24" height="6" fill="url(#redGrad)" rx="1" />
          <circle cx="20" cy="48" r="10" fill="#1E293B" />
          <circle cx="20" cy="48" r="5" fill="#475569" />
          <circle cx="80" cy="48" r="10" fill="#1E293B" />
          <circle cx="80" cy="48" r="5" fill="#475569" />
          <rect x="0" y="0" width="100" height="8" fill="#DC2626" rx="2" opacity="0.9">
            <animate attributeName="opacity" values="0.9;0.3;0.9" dur="1s" repeatCount="indefinite" />
          </rect>
        </g>

        {/* Fire truck */}
        <g transform="translate(300, 245)">
          <rect x="0" y="15" width="100" height="35" rx="6" fill="#DC2626" />
          <rect x="75" y="8" width="35" height="42" rx="6" fill="#B91C1C" />
          <rect x="5" y="20" width="65" height="22" rx="3" fill="#991B1B" />
          <rect x="80" y="15" width="25" height="18" rx="2" fill="#7F1D1D" />
          <circle cx="22" cy="53" r="10" fill="#1E293B" />
          <circle cx="22" cy="53" r="5" fill="#475569" />
          <circle cx="88" cy="53" r="10" fill="#1E293B" />
          <circle cx="88" cy="53" r="5" fill="#475569" />
          <polygon points="90,5 95,15 85,15" fill="#FBBF24" />
        </g>

        {/* Police car */}
        <g transform="translate(175, 268)">
          <rect x="0" y="8" width="70" height="22" rx="5" fill="#1E40AF" />
          <rect x="50" y="4" width="25" height="26" rx="5" fill="#1E3A8A" />
          <rect x="5" y="12" width="42" height="12" rx="2" fill="#3B82F6" opacity="0.5" />
          <rect x="28" y="0" width="14" height="6" fill="#DC2626" rx="1">
            <animate attributeName="opacity" values="1;0.2;1" dur="0.8s" repeatCount="indefinite" />
          </rect>
          <circle cx="15" cy="33" r="7" fill="#1E293B" />
          <circle cx="58" cy="33" r="7" fill="#1E293B" />
        </g>

        {/* Responders */}
        <g transform="translate(155, 210)">
          <circle cx="15" cy="12" r="10" fill="#FCD34D" />
          <rect x="5" y="22" width="20" height="30" rx="4" fill="#DC2626" />
          <rect x="0" y="28" width="8" height="18" rx="3" fill="#DC2626" />
          <rect x="22" y="28" width="8" height="18" rx="3" fill="#DC2626" />
        </g>
        <g transform="translate(195, 215)">
          <circle cx="12" cy="10" r="9" fill="#FDE68A" />
          <rect x="3" y="19" width="18" height="26" rx="4" fill="#1E40AF" />
          <rect x="18" y="22" width="6" height="4" fill="#FBBF24" />
        </g>
        <g transform="translate(235, 208)">
          <circle cx="14" cy="11" r="10" fill="#FCD34D" />
          <rect x="4" y="21" width="20" height="32" rx="4" fill="#F59E0B" />
          <polygon points="14,21 22,35 6,35" fill="#FBBF24" />
        </g>

        {/* Communication panel */}
        <g transform="translate(340, 130)">
          <rect x="0" y="0" width="110" height="70" rx="8" fill="#1E293B" stroke="#334155" strokeWidth="2" />
          <rect x="8" y="8" width="94" height="40" rx="4" fill="#0F172A" />
          <line x1="15" y1="20" x2="60" y2="20" stroke="#22C55E" strokeWidth="2" opacity="0.8" />
          <line x1="15" y1="30" x2="80" y2="30" stroke="#3B82F6" strokeWidth="2" opacity="0.6" />
          <line x1="15" y1="40" x2="50" y2="40" stroke="#DC2626" strokeWidth="2" opacity="0.8" />
          <circle cx="20" cy="58" r="4" fill="#22C55E" />
          <circle cx="35" cy="58" r="4" fill="#22C55E" />
          <circle cx="50" cy="58" r="4" fill="#FBBF24" />
          <text x="65" y="62" fill="#94A3B8" fontSize="8" fontFamily="sans-serif">LIVE</text>
        </g>

        {/* Floating badges */}
        <g transform="translate(30, 140)">
          <rect x="0" y="0" width="80" height="28" rx="14" fill="rgba(220,38,38,0.2)" stroke="#DC2626" strokeWidth="1" />
          <circle cx="14" cy="14" r="4" fill="#DC2626">
            <animate attributeName="opacity" values="1;0.4;1" dur="1.5s" repeatCount="indefinite" />
          </circle>
          <text x="24" y="18" fill="#F8FAFC" fontSize="9" fontWeight="600" fontFamily="sans-serif">DISPATCH</text>
        </g>
      </svg>
    </motion.div>
  )
}
