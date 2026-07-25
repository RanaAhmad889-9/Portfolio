'use client'

import { motion } from 'framer-motion'
import SectionWrapper, { FadeUp, SectionHeading } from '@/components/ui/SectionWrapper'
import { HiCode, HiAcademicCap, HiLightBulb, HiSparkles } from 'react-icons/hi'

const stats = [
  { label: 'Years Learning', value: '3+', icon: HiAcademicCap, color: '#6366f1' },
  { label: 'Projects Built', value: '10+', icon: HiCode, color: '#06b6d4' },
  { label: 'Technologies', value: '9+', icon: HiSparkles, color: '#ec4899' },
  { label: 'Passion Level', value: '∞', icon: HiLightBulb, color: '#f59e0b' },
]

const interests = ['MERN Stack', 'Laravel', 'Data Science', 'Machine Learning', 'UI/UX Design', 'Open Source']

export default function About() {
  return (
    <SectionWrapper id="about" className="section-padding">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="Who I Am"
          title="About Me"
          subtitle="A passionate developer turning coffee into code"
        />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Image + floating badges */}
          <FadeUp>
            <div className="relative flex justify-center">
              {/* Glow bg */}
              <div
                className="absolute inset-0 rounded-3xl blur-3xl opacity-30"
                style={{ background: 'linear-gradient(135deg, #6366f1, #06b6d4)' }}
              />

              {/* Avatar placeholder */}
              <div
                className="relative w-72 h-72 md:w-80 md:h-80 rounded-3xl flex items-center justify-center overflow-hidden"
                style={{
                  background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(6,182,212,0.1))',
                  border: '1px solid var(--border)',
                  backdropFilter: 'blur(16px)',
                }}
              >
                {/* Code snippet decoration */}
                <div className="text-center">
                  <div
                    className="text-8xl mb-3"
                    style={{ filter: 'drop-shadow(0 0 20px rgba(99,102,241,0.5))' }}
                  >
                    👨‍💻
                  </div>
                  <div
                    className="font-mono text-xs px-4 py-2 rounded-lg"
                    style={{
                      background: 'rgba(99,102,241,0.1)',
                      border: '1px solid rgba(99,102,241,0.2)',
                      color: '#818cf8',
                    }}
                  >
                    {'<RanaAhmad />'}
                  </div>
                </div>

                {/* Floating badges */}
                {[
                  { label: 'React', x: '-60px', y: '20%', color: '#61dafb' },
                  { label: 'Node.js', x: 'calc(100% + 10px)', y: '30%', color: '#3c873a' },
                  { label: 'MongoDB', x: '-70px', y: '65%', color: '#47a248' },
                  { label: 'Laravel', x: 'calc(100% + 10px)', y: '65%', color: '#ff2d20' },
                ].map((badge) => (
                  <motion.div
                    key={badge.label}
                    className="absolute px-3 py-1.5 rounded-lg font-mono text-xs font-medium"
                    style={{
                      left: badge.x,
                      top: badge.y,
                      background: `${badge.color}18`,
                      border: `1px solid ${badge.color}40`,
                      color: badge.color,
                      whiteSpace: 'nowrap',
                    }}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: Math.random() * 2,
                    }}
                  >
                    {badge.label}
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeUp>

          {/* Right: Text */}
          <div className="space-y-6">
            <FadeUp delay={0.1}>
              <h3
                className="text-2xl font-display font-bold"
                style={{ color: 'var(--text-primary)' }}
              >
                Hi, I&apos;m{' '}
                <span className="gradient-text">Rana Ahmad</span>
              </h3>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                A <strong style={{ color: 'var(--text-primary)' }}>BS Computer Science</strong> graduate
                currently working as a Junior Developer. I specialize in building modern, scalable web
                applications using the MERN stack and Laravel framework.
              </p>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                I&apos;m passionate about learning new technologies, writing clean code, and solving
                complex problems. Currently working on internal tools and best practices while
                exploring Data Science and Machine Learning.
              </p>
            </FadeUp>

            {/* Interests */}
            <FadeUp delay={0.25}>
              <div>
                <p className="text-sm font-medium mb-3" style={{ color: 'var(--text-muted)' }}>
                  Interests & Focus Areas
                </p>
                <div className="flex flex-wrap gap-2">
                  {interests.map((interest) => (
                    <span key={interest} className="tech-tag">{interest}</span>
                  ))}
                </div>
              </div>
            </FadeUp>

            {/* Download CV */}
            <FadeUp delay={0.3}>
              <motion.a
                href="#"
                className="btn-glow inline-flex items-center gap-2 text-sm"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>Download CV</span>
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd"/>
                </svg>
              </motion.a>
            </FadeUp>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
          {stats.map((stat, i) => (
            <FadeUp key={stat.label} delay={0.1 * i}>
              <motion.div
                className="glass-card p-6 text-center group"
                whileHover={{ scale: 1.03 }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform"
                  style={{
                    background: `${stat.color}15`,
                    border: `1px solid ${stat.color}30`,
                    color: stat.color,
                  }}
                >
                  <stat.icon size={18} />
                </div>
                <div
                  className="text-3xl font-display font-bold mb-1"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                  {stat.label}
                </div>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
