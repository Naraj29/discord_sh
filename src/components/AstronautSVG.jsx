/**
 * AstronautSVG — Hand-crafted 2.5D cute astronaut built entirely in SVG.
 * Layered depth: shadow → suit → helmet → visor → details → glow.
 * Receives mouseX / mouseY offsets for parallax tilt layers.
 */
export default function AstronautSVG({ offsetX = 0, offsetY = 0 }) {
  return (
    <svg
      viewBox="0 0 320 380"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: '100%', height: '100%', overflow: 'visible' }}
      aria-label="Cute astronaut floating in space"
    >
      <defs>
        {/* Suit gradient */}
        <radialGradient id="suitGrad" cx="45%" cy="35%" r="60%">
          <stop offset="0%"   stopColor="#dce8ff" />
          <stop offset="60%"  stopColor="#b0c8f0" />
          <stop offset="100%" stopColor="#7a9fd4" />
        </radialGradient>

        {/* Helmet outer gradient */}
        <radialGradient id="helmGrad" cx="38%" cy="32%" r="58%">
          <stop offset="0%"   stopColor="#e8f0ff" />
          <stop offset="55%"  stopColor="#c2d5f8" />
          <stop offset="100%" stopColor="#8aaee8" />
        </radialGradient>

        {/* Visor gradient */}
        <radialGradient id="visorGrad" cx="38%" cy="28%" r="65%">
          <stop offset="0%"   stopColor="#6ca0ff" stopOpacity="0.9" />
          <stop offset="50%"  stopColor="#7c5cbf" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#0b1630" stopOpacity="0.95" />
        </radialGradient>

        {/* Visor reflection */}
        <linearGradient id="visorReflect" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="white" stopOpacity="0.55" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>

        {/* Glow filter */}
        <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="10" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Soft shadow */}
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="12" stdDeviation="16" floodColor="#1a0a3a" floodOpacity="0.5" />
        </filter>

        {/* Backpack gradient */}
        <linearGradient id="packGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor="#c2d5f8" />
          <stop offset="100%" stopColor="#8aaee8" />
        </linearGradient>

        {/* Star shape */}
        <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="#ffe08a" stopOpacity="1" />
          <stop offset="100%" stopColor="#ffaa00" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ── Ambient glow halo behind astronaut ── */}
      <ellipse
        cx="160" cy="320"
        rx="90" ry="20"
        fill="rgba(124,92,191,0.22)"
        filter="url(#glow)"
        style={{ transform: `translate(${offsetX * 0.3}px, ${offsetY * 0.1}px)` }}
      />

      {/* ── Body shadow (ground) ── */}
      <ellipse
        cx="160" cy="340"
        rx="70" ry="12"
        fill="rgba(10,15,40,0.45)"
        style={{ transform: `translate(${offsetX * 0.2}px, 0px)` }}
      />

      {/* ── Backpack / life support ── */}
      <g
        filter="url(#shadow)"
        style={{ transform: `translate(${offsetX * 0.55}px, ${offsetY * 0.55}px)` }}
      >
        <rect x="188" y="195" width="38" height="52" rx="10" fill="url(#packGrad)" />
        <rect x="192" y="201" width="10" height="8"  rx="3" fill="rgba(255,255,255,0.4)" />
        <rect x="205" y="201" width="10" height="8"  rx="3" fill="rgba(79,131,227,0.6)" />
        <rect x="192" y="213" width="30" height="4"  rx="2" fill="rgba(255,255,255,0.2)" />
        <rect x="192" y="220" width="30" height="4"  rx="2" fill="rgba(255,255,255,0.15)" />
        {/* Pack pipe */}
        <path d="M200 247 Q196 260 190 268" stroke="#8aaee8" strokeWidth="4" strokeLinecap="round" fill="none"/>
      </g>

      {/* ── Main suit body ── */}
      <g
        filter="url(#shadow)"
        style={{ transform: `translate(${offsetX * 0.6}px, ${offsetY * 0.6}px)` }}
      >
        {/* Torso */}
        <rect x="112" y="198" width="96" height="100" rx="32" fill="url(#suitGrad)" />

        {/* Chest panel */}
        <rect x="134" y="218" width="52" height="36" rx="10" fill="rgba(196,181,253,0.2)" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
        <circle cx="148" cy="232" r="5" fill="rgba(79,131,227,0.8)" />
        <circle cx="160" cy="232" r="5" fill="rgba(124,92,191,0.8)" />
        <circle cx="172" cy="232" r="5" fill="rgba(108,160,255,0.8)" />
        <rect x="140" y="242" width="40" height="3" rx="1.5" fill="rgba(255,255,255,0.25)" />
        <rect x="140" y="248" width="28" height="3" rx="1.5" fill="rgba(255,255,255,0.15)" />

        {/* Left arm */}
        <path d="M112 215 Q88 220 78 240 Q72 254 80 266 Q90 278 104 272 Q116 266 120 250" fill="url(#suitGrad)" />
        {/* Left glove */}
        <ellipse cx="80" cy="272" rx="14" ry="12" fill="#b0c8f0" />
        <ellipse cx="80" cy="272" rx="10" ry="8"  fill="#dce8ff" />
        {/* Left arm crease */}
        <path d="M88 238 Q84 246 82 255" stroke="rgba(100,140,200,0.5)" strokeWidth="2" fill="none"/>

        {/* Right arm */}
        <path d="M208 215 Q232 220 242 240 Q248 254 240 266 Q230 278 216 272 Q204 266 200 250" fill="url(#suitGrad)" />
        {/* Right glove */}
        <ellipse cx="240" cy="272" rx="14" ry="12" fill="#b0c8f0" />
        <ellipse cx="240" cy="272" rx="10" ry="8"  fill="#dce8ff" />
        {/* Right arm crease */}
        <path d="M232 238 Q236 246 238 255" stroke="rgba(100,140,200,0.5)" strokeWidth="2" fill="none"/>

        {/* Left leg */}
        <path d="M128 290 Q122 308 118 326 Q116 340 126 346 Q140 352 148 340 Q152 328 152 310 L152 290Z" fill="url(#suitGrad)" />
        {/* Left boot */}
        <ellipse cx="130" cy="348" rx="18" ry="10" fill="#8aaee8" />
        <ellipse cx="130" cy="345" rx="14" ry="8"  fill="#b0c8f0" />

        {/* Right leg */}
        <path d="M172 290 Q178 308 182 326 Q184 340 174 346 Q160 352 152 340 Q148 328 148 310 L148 290Z" fill="url(#suitGrad)" />
        {/* Right boot */}
        <ellipse cx="172" cy="348" rx="18" ry="10" fill="#8aaee8" />
        <ellipse cx="172" cy="345" rx="14" ry="8"  fill="#b0c8f0" />

        {/* Suit neck ring */}
        <ellipse cx="160" cy="198" rx="36" ry="12" fill="#c2d5f8" stroke="rgba(255,255,255,0.3)" strokeWidth="1.5"/>
      </g>

      {/* ── Helmet ── */}
      <g style={{ transform: `translate(${offsetX * 0.7}px, ${offsetY * 0.65}px)` }}>
        {/* Outer helmet */}
        <circle cx="160" cy="152" r="70" fill="url(#helmGrad)" filter="url(#shadow)" />

        {/* Visor */}
        <ellipse cx="160" cy="156" rx="48" ry="44" fill="url(#visorGrad)" />

        {/* Visor reflections */}
        <ellipse cx="142" cy="135" rx="14" ry="20"
          fill="url(#visorReflect)"
          style={{ transform: 'rotate(-20deg)', transformOrigin: '142px 135px' }}
        />
        <ellipse cx="176" cy="140" rx="5" ry="8"
          fill="rgba(255,255,255,0.25)"
          style={{ transform: 'rotate(-15deg)', transformOrigin: '176px 140px' }}
        />

        {/* Cute eyes inside visor */}
        <g style={{ transform: `translate(${offsetX * 0.15}px, ${offsetY * 0.15}px)` }}>
          {/* Left eye */}
          <ellipse cx="146" cy="152" rx="9" ry="10" fill="white" />
          <circle  cx="148" cy="153" r="6" fill="#2d1a6e" />
          <circle  cx="150" cy="151" r="2.5" fill="white" />
          <circle  cx="145" cy="157" r="1"   fill="white" />

          {/* Right eye */}
          <ellipse cx="174" cy="152" rx="9" ry="10" fill="white" />
          <circle  cx="172" cy="153" r="6"  fill="#2d1a6e" />
          <circle  cx="174" cy="151" r="2.5" fill="white" />
          <circle  cx="169" cy="157" r="1"   fill="white" />

          {/* Blush */}
          <ellipse cx="136" cy="164" rx="8" ry="5" fill="rgba(255,150,180,0.45)" />
          <ellipse cx="184" cy="164" rx="8" ry="5" fill="rgba(255,150,180,0.45)" />

          {/* Tiny smile */}
          <path d="M152 170 Q160 177 168 170" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
        </g>

        {/* Helmet side bolts */}
        <circle cx="96"  cy="148" r="7" fill="#c2d5f8" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>
        <circle cx="224" cy="148" r="7" fill="#c2d5f8" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5"/>

        {/* Helmet top highlight */}
        <ellipse cx="148" cy="98" rx="22" ry="12"
          fill="rgba(255,255,255,0.25)"
          style={{ transform: 'rotate(-25deg)', transformOrigin: '148px 98px' }}
        />

        {/* Antenna */}
        <line x1="160" y1="82" x2="160" y2="58" stroke="#c2d5f8" strokeWidth="3" strokeLinecap="round"/>
        <circle cx="160" cy="52" r="7" fill="#7c5cbf" filter="url(#glow)" />
        <circle cx="160" cy="52" r="4" fill="#c4b5fd" />
      </g>

      {/* ── Floating tiny star companions ── */}
      {/* Star 1 */}
      <g style={{
        transform: `translate(${56 + offsetX * 1.2}px, ${80 + offsetY * 0.9}px)`,
        animation: 'float 3.5s ease-in-out infinite',
        animationDelay: '0.4s',
      }}>
        <circle cx="0" cy="0" r="5" fill="url(#starGlow)" filter="url(#glow)" />
        <circle cx="0" cy="0" r="2.5" fill="#ffe08a" />
      </g>

      {/* Star 2 */}
      <g style={{
        transform: `translate(${262 + offsetX * 0.8}px, ${110 + offsetY * 1.1}px)`,
        animation: 'float 4.2s ease-in-out infinite',
        animationDelay: '1.2s',
      }}>
        <circle cx="0" cy="0" r="4" fill="url(#starGlow)" filter="url(#glow)" />
        <circle cx="0" cy="0" r="2" fill="#ffe08a" />
      </g>

      {/* Star 3 — tiny */}
      <g style={{
        transform: `translate(${290 + offsetX * 1.4}px, ${250 + offsetY * 0.7}px)`,
        animation: 'shimmer 2.8s ease-in-out infinite',
        animationDelay: '0.8s',
      }}>
        <circle cx="0" cy="0" r="3" fill="rgba(108,160,255,0.9)" filter="url(#glow)" />
      </g>

      {/* ── Orbiting sparkle ring ── */}
      <g style={{
        transformOrigin: '160px 152px',
        animation: 'spin-slow 12s linear infinite',
      }}>
        <circle cx="232" cy="104" r="4" fill="rgba(196,181,253,0.7)" filter="url(#glow)" />
        <circle cx="88"  cy="200" r="3" fill="rgba(108,160,255,0.6)" filter="url(#glow)" />
      </g>

      {/* ── Pulse ring ── */}
      <circle
        cx="160" cy="152" r="78"
        stroke="rgba(124,92,191,0.25)"
        strokeWidth="1.5"
        fill="none"
        style={{ animation: 'pulse-ring 3s ease-out infinite' }}
      />
    </svg>
  )
}
