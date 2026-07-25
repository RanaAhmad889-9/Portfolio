'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionWrapper, { FadeUp, SectionHeading } from '@/components/ui/SectionWrapper'
import { HiMail, HiLocationMarker, HiPaperAirplane } from 'react-icons/hi'
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'

const socials = [
  { icon: FaGithub, label: 'GitHub', href: 'https://github.com', color: '#94a3b8', username: '@ranaahmad' },
  { icon: FaLinkedin, label: 'LinkedIn', href: 'https://linkedin.com', color: '#0077b5', username: 'Rana Ahmad' },
  { icon: HiMail, label: 'Email', href: 'mailto:ranaahmad@email.com', color: '#6366f1', username: 'ranaahmad@email.com' },
  { icon: FaTwitter, label: 'Twitter', href: 'https://twitter.com', color: '#1da1f2', username: '@ranaahmad' },
]

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <SectionWrapper id="contact" className="section-padding">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Get In Touch"
          title="Contact Me"
          subtitle="Have a project in mind? Let's talk and build something great."
        />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <FadeUp>
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-display font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
                  Let&apos;s work <span className="gradient-text">together</span>
                </h3>
                <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  I&apos;m currently open to junior/mid-level developer opportunities and freelance projects.
                  Whether you have a project idea or just want to say hi — my inbox is always open!
                </p>
              </div>

              {/* Contact cards */}
              <div className="space-y-3">
                <div
                  className="flex items-center gap-3 p-4 rounded-xl"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(99,102,241,0.12)', color: '#6366f1' }}>
                    <HiMail size={18} />
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Email</p>
                    <a href="mailto:ranaahmad@email.com" className="text-sm font-medium hover:text-indigo-400 transition-colors"
                      style={{ color: 'var(--text-primary)' }}>
                      ranaahmad@email.com
                    </a>
                  </div>
                </div>

                <div
                  className="flex items-center gap-3 p-4 rounded-xl"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'rgba(6,182,212,0.12)', color: '#06b6d4' }}>
                    <HiLocationMarker size={18} />
                  </div>
                  <div>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Location</p>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      Rawalpindi, Pakistan
                    </p>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div>
                <p className="text-xs uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                  Find me on
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {socials.map(({ icon: Icon, label, href, color, username }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-xl transition-all"
                      style={{
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border)',
                      }}
                      whileHover={{
                        y: -3,
                        borderColor: `${color}40`,
                        boxShadow: `0 8px 30px ${color}15`,
                      }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <Icon size={18} color={color} />
                      <div>
                        <p className="text-xs font-medium" style={{ color: 'var(--text-primary)' }}>{label}</p>
                        <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{username}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Right: Form */}
          <FadeUp delay={0.15}>
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-10 rounded-2xl"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  className="text-6xl mb-4"
                >
                  🎉
                </motion.div>
                <h3 className="text-xl font-display font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  Message Sent!
                </h3>
                <p style={{ color: 'var(--text-secondary)' }}>
                  Thanks for reaching out. I&apos;ll get back to you within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-8 rounded-2xl space-y-5"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', backdropFilter: 'blur(16px)' }}
              >
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    className="contact-input"
                    value={formState.name}
                    onChange={e => setFormState(s => ({ ...s, name: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    className="contact-input"
                    value={formState.email}
                    onChange={e => setFormState(s => ({ ...s, email: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="contact-input resize-none"
                    value={formState.message}
                    onChange={e => setFormState(s => ({ ...s, message: e.target.value }))}
                  />
                </div>
                <motion.button
                  type="submit"
                  className="btn-glow w-full flex items-center justify-center gap-2"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={loading}
                >
                  {loading ? (
                    <motion.div
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.7, repeat: Infinity, ease: 'linear' }}
                    />
                  ) : (
                    <>
                      <span>Send Message</span>
                      <HiPaperAirplane size={16} />
                    </>
                  )}
                </motion.button>
              </form>
            )}
          </FadeUp>
        </div>
      </div>
    </SectionWrapper>
  )
}
