import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const FEATURES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 3L25 8.5V19.5L14 25L3 19.5V8.5L14 3Z" stroke="url(#f1g)" strokeWidth="1.8" fill="rgba(124,92,191,0.12)"/>
        <circle cx="14" cy="14" r="4" fill="url(#f1g)" />
        <defs>
          <linearGradient id="f1g" x1="3" y1="3" x2="25" y2="25" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c4b5fd"/><stop offset="1" stopColor="#6ca0ff"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Mission Control',
    desc: 'A unified command center for your entire team. Real-time dashboards, live metrics, and zero blind spots.',
    accent: 'rgba(124,92,191,0.18)',
    glow: 'rgba(124,92,191,0.4)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 14C4 8.477 8.477 4 14 4s10 4.477 10 10-4.477 10-10 10S4 19.523 4 14z" stroke="url(#f2g)" strokeWidth="1.8" fill="rgba(79,131,227,0.12)"/>
        <path d="M9 14h10M14 9v10" stroke="url(#f2g)" strokeWidth="1.8" strokeLinecap="round"/>
        <defs>
          <linearGradient id="f2g" x1="4" y1="4" x2="24" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6ca0ff"/><stop offset="1" stopColor="#c4b5fd"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Warp-Speed Deploy',
    desc: 'Push to production in milliseconds. Atomic rollbacks, edge caching, and global distribution built-in.',
    accent: 'rgba(79,131,227,0.18)',
    glow: 'rgba(79,131,227,0.4)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M5 10l9-6 9 6v8l-9 6-9-6v-8z" stroke="url(#f3g)" strokeWidth="1.8" fill="rgba(196,181,253,0.1)"/>
        <path d="M14 4v20M5 10l9 6 9-6" stroke="url(#f3g)" strokeWidth="1.5" strokeLinecap="round"/>
        <defs>
          <linearGradient id="f3g" x1="5" y1="4" x2="23" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c4b5fd"/><stop offset="1" stopColor="#7c5cbf"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Orbital Scaling',
    desc: 'Auto-scale from one to one million users without touching a config. Stellar grows as your mission expands.',
    accent: 'rgba(196,181,253,0.14)',
    glow: 'rgba(196,181,253,0.35)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="8" width="20" height="14" rx="4" stroke="url(#f4g)" strokeWidth="1.8" fill="rgba(108,160,255,0.1)"/>
        <path d="M10 8V6a4 4 0 018 0v2" stroke="url(#f4g)" strokeWidth="1.8" strokeLinecap="round"/>
        <circle cx="14" cy="15" r="2.5" fill="url(#f4g)"/>
        <defs>
          <linearGradient id="f4g" x1="4" y1="6" x2="24" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6ca0ff"/><stop offset="1" stopColor="#c4b5fd"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Vault Security',
    desc: 'End-to-end encryption, zero-knowledge architecture, and SOC 2 compliance. Your data stays yours.',
    accent: 'rgba(108,160,255,0.14)',
    glow: 'rgba(108,160,255,0.4)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="9"  cy="9"  r="4" stroke="url(#f5g)" strokeWidth="1.8" fill="rgba(196,181,253,0.1)"/>
        <circle cx="19" cy="9"  r="4" stroke="url(#f5g)" strokeWidth="1.8" fill="rgba(196,181,253,0.1)"/>
        <circle cx="14" cy="20" r="4" stroke="url(#f5g)" strokeWidth="1.8" fill="rgba(196,181,253,0.1)"/>
        <path d="M12.5 12.5l3 5M15.5 12.5l-3 5M13 9h2" stroke="url(#f5g)" strokeWidth="1.5" strokeLinecap="round"/>
        <defs>
          <linearGradient id="f5g" x1="5" y1="5" x2="23" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#c4b5fd"/><stop offset="1" stopColor="#6ca0ff"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Crew Sync',
    desc: 'Real-time collaboration across time zones. Live cursors, shared contexts, and async-first workflows.',
    accent: 'rgba(124,92,191,0.14)',
    glow: 'rgba(124,92,191,0.35)',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4l2.6 5.3 5.8.8-4.2 4.1 1 5.8L14 17.3l-5.2 2.7 1-5.8L5.6 10l5.8-.8L14 4z" stroke="url(#f6g)" strokeWidth="1.8" fill="rgba(255,224,138,0.12)"/>
        <defs>
          <linearGradient id="f6g" x1="5" y1="4" x2="23" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffe08a"/><stop offset="1" stopColor="#c4b5fd"/>
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'AI Co-Pilot',
    desc: 'Your intelligent mission advisor. Predictive insights, smart alerts, and context-aware suggestions 24/7.',
    accent: 'rgba(255,224,138,0.10)',
    glow: 'rgba(255,224,138,0.35)',
  },
]

function FeatureCard({ feature, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        y: -6,
        boxShadow: `0 16px 56px ${feature.glow}22, 0 4px 20px rgba(0,0,0,0.3)`,
        borderColor: 'rgba(255,255,255,0.14)',
      }}
      className="glass"
      style={{
        borderRadius: '24px',
        padding: '30px 28px',
        cursor: 'default',
        transition: 'box-shadow 0.3s, border-color 0.3s, transform 0.3s',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle corner glow */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0,
        width: '120px', height: '120px',
        background: `radial-gradient(circle at top left, ${feature.accent}, transparent 70%)`,
        borderRadius: 'inherit',
        pointerEvents: 'none',
      }} />

      {/* Icon */}
      <div style={{
        width: '52px', height: '52px',
        borderRadius: '14px',
        background: feature.accent,
        border: `1px solid ${feature.glow}44`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '18px',
        boxShadow: `0 0 20px ${feature.glow}30`,
      }}>
        {feature.icon}
      </div>

      <h3 style={{
        fontFamily: 'Syne, sans-serif',
        fontWeight: 700,
        fontSize: '17px',
        color: '#f0f4ff',
        marginBottom: '10px',
        letterSpacing: '-0.01em',
      }}>{feature.title}</h3>

      <p style={{
        fontSize: '14px',
        color: 'rgba(168,184,216,0.72)',
        lineHeight: 1.68,
        fontWeight: 400,
      }}>{feature.desc}</p>

      {/* Bottom border accent */}
      <div style={{
        position: 'absolute',
        bottom: 0, left: '20%', right: '20%',
        height: '1px',
        background: `linear-gradient(to right, transparent, ${feature.glow}55, transparent)`,
      }} />
    </motion.div>
  )
}

export default function Features() {
  const titleRef = useRef(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section id="features" style={{
      padding: 'clamp(80px, 10vw, 140px) 24px',
      position: 'relative',
      zIndex: 1,
    }}>
      {/* Section divider */}
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto 80px',
        display: 'flex',
        alignItems: 'center',
        gap: '20px',
      }}>
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to right, transparent, rgba(196,181,253,0.2))' }} />
        <span style={{
          fontSize: '11px', fontWeight: 600,
          color: 'rgba(196,181,253,0.5)',
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}>Built for orbit</span>
        <div style={{ flex: 1, height: '1px', background: 'linear-gradient(to left, transparent, rgba(196,181,253,0.2))' }} />
      </div>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Section heading */}
        <div ref={titleRef} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(30px, 4vw, 50px)',
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '18px',
            }}
          >
            <span style={{ color: '#f0f4ff' }}>Everything your mission</span>
            <br />
            <span className="gradient-text">needs to succeed</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontSize: 'clamp(14px, 1.6vw, 16.5px)',
              color: 'rgba(168,184,216,0.75)',
              maxWidth: '500px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            From launch to orbit, Stellar powers every phase with tools
            your team will actually love using.
          </motion.p>
        </div>

        {/* Feature grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
          gap: '20px',
        }}>
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="glass"
          style={{
            marginTop: '60px',
            borderRadius: '24px',
            padding: 'clamp(32px, 5vw, 52px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '28px',
            flexWrap: 'wrap',
            background: 'linear-gradient(135deg, rgba(124,92,191,0.1) 0%, rgba(79,131,227,0.08) 100%)',
            border: '1px solid rgba(196,181,253,0.15)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Glow left */}
          <div style={{
            position: 'absolute',
            left: '-60px', top: '-60px',
            width: '280px', height: '280px',
            background: 'radial-gradient(circle, rgba(124,92,191,0.2) 0%, transparent 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }} />

          <div>
            <h3 style={{
              fontFamily: 'Syne, sans-serif',
              fontWeight: 800,
              fontSize: 'clamp(20px, 2.8vw, 28px)',
              color: '#f0f4ff',
              marginBottom: '8px',
              letterSpacing: '-0.02em',
            }}>Ready to launch?</h3>
            <p style={{
              fontSize: '14.5px',
              color: 'rgba(168,184,216,0.72)',
              maxWidth: '360px',
              lineHeight: 1.6,
            }}>
              Join 40,000+ teams already building with Stellar. Free forever, no credit card required.
            </p>
          </div>
          <motion.a
            href="#"
            whileHover={{ scale: 1.05, boxShadow: '0 0 48px rgba(124,92,191,0.65)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              flexShrink: 0,
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'linear-gradient(135deg, #7c5cbf 0%, #4f83e3 100%)',
              color: 'white',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '15px',
              padding: '14px 32px',
              borderRadius: '14px',
              boxShadow: '0 0 28px rgba(124,92,191,0.4)',
              letterSpacing: '0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            Start for free →
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
