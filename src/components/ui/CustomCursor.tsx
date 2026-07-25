'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`
    }

    const animate = () => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`
      requestAnimationFrame(animate)
    }

    const onMouseEnterInteractive = () => {
      ring.style.width = '44px'
      ring.style.height = '44px'
      ring.style.borderColor = 'rgba(99,102,241,0.8)'
      ring.style.background = 'rgba(99,102,241,0.08)'
    }

    const onMouseLeaveInteractive = () => {
      ring.style.width = '28px'
      ring.style.height = '28px'
      ring.style.borderColor = 'rgba(99,102,241,0.4)'
      ring.style.background = 'transparent'
    }

    window.addEventListener('mousemove', onMouseMove)
    animate()

    const interactives = document.querySelectorAll('a, button, [data-interactive]')
    interactives.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnterInteractive)
      el.addEventListener('mouseleave', onMouseLeaveInteractive)
    })

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
    }
  }, [])

  return (
    <>
      {/* Core dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          width: '6px',
          height: '6px',
          background: '#6366f1',
          borderRadius: '50%',
          marginLeft: '-3px',
          marginTop: '-3px',
          willChange: 'transform',
          boxShadow: '0 0 8px rgba(99,102,241,0.8)',
        }}
      />
      {/* Lagging ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 z-[9998] pointer-events-none transition-all duration-150"
        style={{
          width: '28px',
          height: '28px',
          border: '1.5px solid rgba(99,102,241,0.4)',
          borderRadius: '50%',
          marginLeft: '-14px',
          marginTop: '-14px',
          willChange: 'transform',
          transition: 'width 0.2s ease, height 0.2s ease, border-color 0.2s ease, background 0.2s ease',
        }}
      />
    </>
  )
}
