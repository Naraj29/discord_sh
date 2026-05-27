import { useEffect, useRef } from 'react'

/* Generates a deterministic-ish star field using canvas-free pure DOM stars */
export default function StarField() {
  const containerRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const COUNT = 180
    const fragment = document.createDocumentFragment()

    for (let i = 0; i < COUNT; i++) {
      const star = document.createElement('div')
      star.className = 'star'

      const size   = Math.random() * 2.4 + 0.4        // 0.4–2.8px
      const x      = Math.random() * 100
      const y      = Math.random() * 100
      const dur    = (Math.random() * 4 + 2).toFixed(2)  // 2–6s
      const delay  = (Math.random() * 6).toFixed(2)
      const minOp  = (Math.random() * 0.1 + 0.05).toFixed(2)
      const maxOp  = (Math.random() * 0.6 + 0.3).toFixed(2)

      Object.assign(star.style, {
        width:  `${size}px`,
        height: `${size}px`,
        left:   `${x}%`,
        top:    `${y}%`,
        '--dur':    `${dur}s`,
        '--delay':  `${delay}s`,
        '--min-op': minOp,
        '--max-op': maxOp,
        animationDelay: `${delay}s`,
      })
      fragment.appendChild(star)
    }
    el.appendChild(fragment)
    return () => { el.innerHTML = '' }
  }, [])

  return <div ref={containerRef} className="star-field" aria-hidden="true" />
}
