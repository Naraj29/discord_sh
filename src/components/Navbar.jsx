import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const NAV_LINKS = [
  { label: 'Product',   href: '#features' },
  { label: 'Explore',   href: '#explore'  },
  { label: 'Pricing',   href: '#pricing'  },
  { label: 'About',     href: '#about'    },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0,   opacity: 1  }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        transition: 'all 0.4s ease',
        background: scrolled ? 'rgba(6,13,31,0.82)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
      }}
    >
      <nav style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        height: '68px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <div style={{
            width: '34px', height: '34px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #7c5cbf, #4f83e3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 20px rgba(124,92,191,0.5)',
          }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <circle cx="9" cy="9" r="3" fill="white"/>
              <path d="M9 2C9 2 14 5 14 9C14 13 9 16 9 16" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M9 2C9 2 4 5 4 9C4 13 9 16 9 16" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 700,
            fontSize: '18px',
            color: 'white',
            letterSpacing: '-0.02em',
          }}>Stellar</span>
        </a>

        {/* Desktop links */}
        <ul style={{
          display: 'flex', gap: '8px', listStyle: 'none',
          alignItems: 'center',
        }} className="nav-links-desktop">
          {NAV_LINKS.map(link => (
            <li key={link.label}>
              <a href={link.href} style={{
                color: 'rgba(168,184,216,0.85)',
                textDecoration: 'none',
                fontSize: '14px',
                fontWeight: 500,
                padding: '6px 14px',
                borderRadius: '8px',
                transition: 'color 0.2s, background 0.2s',
                display: 'block',
              }}
              onMouseEnter={e => {
                e.target.style.color = 'white'
                e.target.style.background = 'rgba(255,255,255,0.06)'
              }}
              onMouseLeave={e => {
                e.target.style.color = 'rgba(168,184,216,0.85)'
                e.target.style.background = 'transparent'
              }}
              >{link.label}</a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <a href="#" style={{
            color: 'rgba(168,184,216,0.85)',
            textDecoration: 'none',
            fontSize: '14px',
            fontWeight: 500,
            display: 'none',
          }} className="nav-signin">Sign in</a>

          <motion.a
            href="#"
            whileHover={{ scale: 1.04, boxShadow: '0 0 32px rgba(124,92,191,0.6)' }}
            whileTap={{ scale: 0.97 }}
            style={{
              background: 'linear-gradient(135deg, #7c5cbf 0%, #4f83e3 100%)',
              color: 'white',
              textDecoration: 'none',
              fontSize: '13.5px',
              fontWeight: 600,
              padding: '9px 20px',
              borderRadius: '10px',
              boxShadow: '0 0 20px rgba(124,92,191,0.35)',
              letterSpacing: '0.01em',
              whiteSpace: 'nowrap',
            }}
          >
            Get Started →
          </motion.a>

          {/* Hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(v => !v)}
            aria-label="Toggle menu"
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              display: 'none', flexDirection: 'column', gap: '5px',
              padding: '6px',
            }}
          >
            {[0,1,2].map(i => (
              <span key={i} style={{
                display: 'block', width: '22px', height: '2px',
                background: 'white', borderRadius: '2px',
                transition: 'all 0.3s',
                transform: menuOpen && i === 0 ? 'rotate(45deg) translate(5px,5px)'
                         : menuOpen && i === 2 ? 'rotate(-45deg) translate(5px,-5px)'
                         : menuOpen && i === 1 ? 'scaleX(0)' : 'none',
              }} />
            ))}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          style={{
            background: 'rgba(6,13,31,0.96)',
            backdropFilter: 'blur(24px)',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            padding: '16px 24px 24px',
          }}
        >
          {NAV_LINKS.map(link => (
            <a key={link.label} href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'block', color: 'rgba(168,184,216,0.9)',
                textDecoration: 'none', fontSize: '16px', fontWeight: 500,
                padding: '12px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >{link.label}</a>
          ))}
          <a href="#" style={{
            display: 'inline-block', marginTop: '20px',
            background: 'linear-gradient(135deg, #7c5cbf, #4f83e3)',
            color: 'white', textDecoration: 'none',
            fontSize: '15px', fontWeight: 600,
            padding: '12px 28px', borderRadius: '10px',
          }}>Get Started →</a>
        </motion.div>
      )}

      {/* Responsive style tag */}
      <style>{`
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .nav-hamburger { display: flex !important; }
        }
        @media (min-width: 900px) {
          .nav-signin { display: block !important; }
        }
      `}</style>
    </motion.header>
  )
}
