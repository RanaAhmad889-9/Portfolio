'use client'

import { motion } from 'framer-motion'
import { HiArrowUp, HiHeart } from 'react-icons/hi'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer
      className="relative z-10 border-t py-10"
      style={{ borderColor: 'var(--border)', background: 'var(--bg-secondary)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <div className="font-display font-bold text-xl mb-1">
              <span className="gradient-text">RA</span>
              <span style={{ color: 'var(--text-muted)' }}>.</span>
            </div>
            <p className="text-sm flex items-center gap-1 justify-center md:justify-start" style={{ color: 'var(--text-muted)' }}>
              Built with <HiHeart size={12} className="text-pink-500" /> using Next.js & Framer Motion
            </p>
          </div>

          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Rana Ahmad. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <motion.a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
              whileHover={{ scale: 1.1, color: 'var(--text-primary)' }}
            ><FaGithub size={15} /></motion.a>
            <motion.a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
              whileHover={{ scale: 1.1, color: '#0077b5' }}
            ><FaLinkedin size={15} /></motion.a>
            <motion.button
              onClick={scrollTop}
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Back to top"
            ><HiArrowUp size={15} /></motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
