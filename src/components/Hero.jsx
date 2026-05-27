import { useRef, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import AstronautSVG from './AstronautSVG'

/* ─── Floating Glass Stat Card ─────────────────────────────────────── */
function StatCard({ value, label, delay = 0, style = {} }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0,  scale: 1    }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4, boxShadow: '0 12px 48px rgba(124,92,191,0.3)' }}
      className="glass"
      style={{
        borderRadius: '18px',
        padding: '14px 22px',
        minWidth: '130px',
        ...style,
      }}
    >
      <div style={{
        fontFamily: 'Syne, sans-serif',
        fontWeight: 800,
        fontSize: '26px',
        lineHeight: 1.1,
        background: 'linear-gradient(135deg, #fff 0%, #c4b5fd 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>{value}</div>
      <div style={{
        fontSize: '11.5px',
        fontWeight: 500,
        color: 'rgba(168,184,216,0.75)',
        marginTop: '3px',
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
      }}>{label}</div>
    </motion.div>
  )
}

/* ─── Badge chip ────────────────────────────────────────────────────── */
function Badge({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1,  y: 0   }}
      transition={{ duration: 0.6, delay: 0.1 }}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '7px',
        background: 'rgba(124,92,191,0.15)',
        border: '1px solid rgba(196,181,253,0.3)',
        borderRadius: '100px',
        padding: '5px 14px 5px 10px',
        marginBottom: '24px',
        fontSize: '12.5px',
        fontWeight: 600,
        color: '#c4b5fd',
        letterSpacing: '0.03em',
      }}
    >
      <span style={{
        width: '7px', height: '7px', borderRadius: '50%',
        background: '#7c5cbf',
        boxShadow: '0 0 8px rgba(124,92,191,0.9)',
        animation: 'shimmer 2s ease-in-out infinite',
        flexShrink: 0,
      }} />
      {text}
    </motion.div>
  )
}

/* ─── CTA Button ────────────────────────────────────────────────────── */
function CTAPrimary({ children }) {
  return (
    <motion.a
      href="#"
      whileHover={{
        scale: 1.04,
        boxShadow: '0 0 48px rgba(124,92,191,0.65), 0 8px 32px rgba(0,0,0,0.3)',
      }}
      whileTap={{ scale: 0.97 }}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        background: 'linear-gradient(135deg, #7c5cbf 0%, #4f83e3 100%)',
        color: 'white',
        textDecoration: 'none',
        fontWeight: 700,
        fontSize: '15px',
        padding: '14px 30px',
        borderRadius: '14px',
        boxShadow: '0 0 28px rgba(124,92,191,0.45), 0 4px 20px rgba(0,0,0,0.25)',
        letterSpacing: '0.01em',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <span style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 60%)',
        borderRadius: 'inherit',
        pointerEvents: 'none',
      }} />
      {children}
    </motion.a>
  )
}

function CTASecondary({ children }) {
  return (
    <motion.a
      href="#features"
      whileHover={{
        background: 'rgba(255,255,255,0.09)',
        borderColor: 'rgba(196,181,253,0.5)',
      }}
      whileTap={{ scale: 0.97 }}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '8px',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.12)',
        color: 'rgba(240,244,255,0.88)',
        textDecoration: 'none',
        fontWeight: 600,
        fontSize: '15px',
        padding: '14px 28px',
        borderRadius: '14px',
        backdropFilter: 'blur(12px)',
        letterSpacing: '0.01em',
        transition: 'background 0.25s, border-color 0.25s',
      }}
    >
      {children}
    </motion.a>
  )
}

/* ─── Hero Section ──────────────────────────────────────────────────── */
export default function Hero() {
  const containerRef = useRef(null)

  /* Smooth cursor tracking */
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const springConfig = { stiffness: 60, damping: 18, mass: 0.8 }
  const smoothX = useSpring(rawX, springConfig)
  const smoothY = useSpring(rawY, springConfig)

  /* Map smooth values to pixel offsets for astronaut parallax */
  const astroX = useTransform(smoothX, [-1, 1], [-14, 14])
  const astroY = useTransform(smoothY, [-1, 1], [-10, 10])

  /* Tilt for the astronaut wrapper (subtle 3D feel) */
  const tiltX = useTransform(smoothY, [-1, 1], [6, -6])   // rotateX
  const tiltY = useTransform(smoothX, [-1, 1], [-6, 6])    // rotateY

  /* Background gradient shift */
  const bgShiftX = useTransform(smoothX, [-1, 1], [-30, 30])
  const bgShiftY = useTransform(smoothY, [-1, 1], [-20, 20])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width  / 2
      const cy = rect.top  + rect.height / 2
      rawX.set((e.clientX - cx) / (rect.width  / 2))
      rawY.set((e.clientY - cy) / (rect.height / 2))
    }
    const handleLeave = () => { rawX.set(0); rawY.set(0) }
    window.addEventListener('mousemove', handleMove)
    window.addEventListener('mouseleave', handleLeave)
    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  const stagger = (i) => ({ duration: 0.75, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] })

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        padding: '100px 24px 80px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dynamic cursor-reactive gradient blob */}
      <motion.div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: '700px',
          height: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,92,191,0.14) 0%, transparent 70%)',
          filter: 'blur(50px)',
          top: '50%',
          left: '55%',
          translateX: bgShiftX,
          translateY: bgShiftY,
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      {/* ── Content grid ── */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '48px',
        alignItems: 'center',
        position: 'relative',
        zIndex: 1,
      }} className="hero-grid">

        {/* ──────────────── LEFT SIDE ──────────────── */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>

          <Badge text="✦ NOW IN OPEN BETA" />

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0  }}
            transition={stagger(1)}
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(38px, 5.5vw, 68px)',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              marginBottom: '20px',
            }}
          >
            <span style={{ color: '#f0f4ff' }}>Where great</span>
            <br />
            <span className="gradient-text text-glow">teams launch</span>
            <br />
            <span style={{ color: '#f0f4ff' }}>to the stars</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0  }}
            transition={stagger(2)}
            style={{
              fontSize: 'clamp(15px, 1.8vw, 17.5px)',
              color: 'rgba(168,184,216,0.82)',
              lineHeight: 1.72,
              maxWidth: '440px',
              marginBottom: '36px',
              fontWeight: 400,
            }}
          >
            Stellar gives your team a unified mission control — ship faster,
            collaborate smoother, and scale beyond gravity. Zero friction.
            Infinite possibilities.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0  }}
            transition={stagger(3)}
            style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '52px' }}
          >
            <CTAPrimary>
              Launch for free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </CTAPrimary>
            <CTASecondary>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M6 5.5l5 2.5-5 2.5V5.5z" fill="currentColor"/>
              </svg>
              Watch demo
            </CTASecondary>
          </motion.div>

          {/* Stat Cards Row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}
          >
            <StatCard value="40K+"  label="Active missions"  delay={0.9} />
            <StatCard value="99.9%" label="Uptime guarantee" delay={1.0} />
            <StatCard value="< 1ms" label="Avg. latency"     delay={1.1} />
          </motion.div>
        </div>

        {/* ──────────────── RIGHT SIDE — Astronaut ──────────────── */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          minHeight: '520px',
        }}>

          {/* Outer radial glow */}
          <div style={{
            position: 'absolute',
            width: '480px',
            height: '480px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124,92,191,0.22) 0%, rgba(79,131,227,0.08) 50%, transparent 70%)',
            filter: 'blur(30px)',
            top: '50%', left: '50%',
            transform: 'translate(-50%, -50%)',
            pointerEvents: 'none',
          }} />

          {/* Dashed orbit ring */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: '400px',
              height: '400px',
              border: '1px dashed rgba(196,181,253,0.15)',
              borderRadius: '50%',
              top: '50%', left: '50%',
              translateX: '-50%',
              translateY: '-50%',
              pointerEvents: 'none',
            }}
          />

          {/* Second orbit ring */}
          <motion.div
            aria-hidden="true"
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              width: '310px',
              height: '310px',
              border: '1px dashed rgba(108,160,255,0.12)',
              borderRadius: '50%',
              top: '50%', left: '50%',
              translateX: '-50%',
              translateY: '-50%',
              pointerEvents: 'none',
            }}
          />

          {/* Planet / glow orb bottom right */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              bottom: '30px',
              right: '20px',
              width: '88px',
              height: '88px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #6ca0ff, #3a5fc8 60%, #1a2a5e)',
              boxShadow: '0 0 40px rgba(79,131,227,0.5), inset 0 0 30px rgba(0,0,50,0.5)',
            }}
          >
            {/* Planet ring */}
            <div style={{
              position: 'absolute',
              top: '50%', left: '50%',
              width: '130px',
              height: '28px',
              border: '2.5px solid rgba(108,160,255,0.5)',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%) rotateX(72deg)',
              pointerEvents: 'none',
            }} />
          </motion.div>

          {/* Small moon top-left */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 1.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'absolute',
              top: '48px',
              left: '24px',
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 38% 38%, #d0d8f0, #9aaaca 70%)',
              boxShadow: '0 0 20px rgba(180,200,255,0.3)',
            }}
          />

          {/* ── Astronaut wrapper with floating + 3D tilt ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1,  scale: 1,    y: 0  }}
            transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              position: 'relative',
              width: '340px',
              height: '420px',
              animation: 'float 5s ease-in-out infinite',
              rotateX: tiltX,
              rotateY: tiltY,
              transformStyle: 'preserve-3d',
              perspective: '800px',
              zIndex: 2,
              willChange: 'transform',
            }}
          >
            {/* Inner SVG with parallax-split layers via offsetX/Y */}
            <ParallaxAstronaut astroX={astroX} astroY={astroY} />
          </motion.div>

          {/* Floating glass tag — top right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0  }}
            transition={{ delay: 1.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="glass"
            style={{
              position: 'absolute',
              top: '88px',
              right: '-12px',
              borderRadius: '14px',
              padding: '10px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ fontSize: '22px' }}>🚀</span>
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#f0f4ff' }}>Mission live</div>
              <div style={{ fontSize: '10.5px', color: 'rgba(168,184,216,0.7)' }}>Alpha Centauri-1</div>
            </div>
            <div style={{
              width: '8px', height: '8px', borderRadius: '50%',
              background: '#4ade80',
              boxShadow: '0 0 10px rgba(74,222,128,0.8)',
              animation: 'shimmer 1.5s ease-in-out infinite',
            }} />
          </motion.div>

          {/* Floating glass tag — bottom left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0   }}
            transition={{ delay: 1.25, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="glass"
            style={{
              position: 'absolute',
              bottom: '110px',
              left: '-16px',
              borderRadius: '14px',
              padding: '10px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              whiteSpace: 'nowrap',
            }}
          >
            <div style={{
              width: '34px', height: '34px', borderRadius: '10px',
              background: 'linear-gradient(135deg, #7c5cbf, #4f83e3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '16px',
            }}>⭐</div>
            <div>
              <div style={{ fontSize: '12px', fontWeight: 700, color: '#f0f4ff' }}>4.98 / 5.0</div>
              <div style={{ fontSize: '10.5px', color: 'rgba(168,184,216,0.7)' }}>2.3k reviews</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          color: 'rgba(168,184,216,0.45)',
          fontSize: '11px',
          fontWeight: 500,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        }}
      >
        <span>Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '22px', height: '36px',
            border: '1.5px solid rgba(196,181,253,0.2)',
            borderRadius: '12px',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '6px',
          }}
        >
          <div style={{
            width: '4px', height: '8px',
            background: 'linear-gradient(to bottom, #c4b5fd, transparent)',
            borderRadius: '2px',
          }} />
        </motion.div>
      </motion.div>

      {/* Responsive breakpoint styles */}
      <style>{`
        @media (max-width: 860px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            align-items: center;
          }
          .hero-grid > div:first-child p {
            margin-left: auto !important;
            margin-right: auto !important;
          }
        }
        @media (max-width: 540px) {
          .hero-grid > div:last-child { min-height: 360px !important; }
        }
      `}</style>
    </section>
  )
}

/* Reads motion values and passes raw pixel offsets into SVG */
function ParallaxAstronaut({ astroX, astroY }) {
  return (
    <motion.div
      style={{
        width: '100%',
        height: '100%',
        x: astroX,
        y: astroY,
      }}
    >
      <AstronautSVG />
    </motion.div>
  )
}
