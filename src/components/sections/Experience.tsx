'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionWrapper, { FadeUp, SectionHeading } from '@/components/ui/SectionWrapper'
import { HiBriefcase, HiAcademicCap } from 'react-icons/hi'

const experiences = [
  {
    type: 'work',
    role: 'Junior Developer',
    company: 'Tech Company',
    period: '2024 — Present',
    description:
      'Working with MERN stack and Laravel to build internal tools and business applications. Collaborating with senior developers, learning best practices, writing clean and maintainable code.',
    tags: ['React', 'Node.js', 'Laravel', 'MongoDB', 'REST APIs'],
    color: '#6366f1',
    current: true,
  },
  {
    type: 'education',
    role: 'BS Computer Science',
    company: 'University',
    period: '2020 — 2024',
    description:
      'Completed Bachelor\'s degree in Computer Science. Studied data structures, algorithms, software engineering, databases, and machine learning. Built multiple projects including the Satellite Building Detection system.',
    tags: ['Python', 'Data Structures', 'Algorithms', 'ML', 'Databases'],
    color: '#06b6d4',
    current: false,
  },
  {
    type: 'work',
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    period: '2022 — 2023',
    description:
      'Built web projects independently to strengthen skills. Worked on Laravel-based systems, React SPAs, and API integrations. Focused on code quality and learning industry-standard patterns.',
    tags: ['Laravel', 'React', 'MySQL', 'REST APIs'],
    color: '#ec4899',
    current: false,
  },
]

function TimelineItem({ exp, index }: { exp: typeof experiences[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-12 md:pl-0"
    >
      {/* Mobile: left timeline dot */}
      <div
        className="absolute left-0 top-6 w-5 h-5 rounded-full border-2 md:hidden"
        style={{
          background: exp.color,
          borderColor: exp.color,
          boxShadow: `0 0 12px ${exp.color}60`,
        }}
      />

      {/* Desktop: centered dot */}
      <motion.div
        className="hidden md:block absolute top-6 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 z-10"
        style={{
          background: exp.color,
          borderColor: exp.color,
        }}
        initial={{ scale: 0 }}
        animate={inView ? { scale: 1 } : {}}
        transition={{ duration: 0.4, delay: 0.3 }}
      >
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{ background: exp.color }}
          animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
          transition={{ duration: 2.5, repeat: Infinity }}
        />
      </motion.div>

      <div
        className="p-6 rounded-2xl transition-all duration-300 group"
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div className="flex items-start justify-between mb-3 flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ background: `${exp.color}15`, color: exp.color }}
            >
              {exp.type === 'work' ? <HiBriefcase size={16} /> : <HiAcademicCap size={16} />}
            </div>
            <div>
              <h3 className="font-display font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                {exp.role}
              </h3>
              <p className="text-sm" style={{ color: exp.color }}>{exp.company}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="text-xs font-mono px-3 py-1 rounded-full"
              style={{
                background: `${exp.color}12`,
                color: exp.color,
                border: `1px solid ${exp.color}25`,
              }}
            >
              {exp.period}
            </span>
            {exp.current && (
              <span className="flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Now
              </span>
            )}
          </div>
        </div>

        <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
          {exp.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {exp.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-md text-xs"
              style={{
                background: `${exp.color}10`,
                color: exp.color,
                border: `1px solid ${exp.color}20`,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const lineRef = useRef<HTMLDivElement>(null)
  const inView = useInView(lineRef, { once: true })

  return (
    <SectionWrapper id="experience">
      <div
        className="py-24"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(6,182,212,0.03), transparent)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <SectionHeading
            label="Journey"
            title="Experience & Education"
            subtitle="My path as a developer"
          />

          <div className="relative">
            {/* Vertical timeline line (desktop) */}
            <div
              ref={lineRef}
              className="hidden md:block absolute left-1/2 -translate-x-0.5 top-0 bottom-0 w-px"
              style={{ background: 'var(--border)' }}
            >
              <motion.div
                className="w-full rounded-full"
                style={{
                  background: 'linear-gradient(180deg, #6366f1, #06b6d4, #ec4899)',
                  originY: 0,
                }}
                initial={{ scaleY: 0 }}
                animate={inView ? { scaleY: 1 } : {}}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              />
            </div>

            {/* Mobile: left line */}
            <div
              className="md:hidden absolute left-2 top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(180deg, #6366f1, #06b6d4, #ec4899)' }}
            />

            <div className="space-y-8 md:space-y-12">
              {experiences.map((exp, i) => (
                <div key={i} className={`md:grid md:grid-cols-2 md:gap-8 ${i % 2 === 1 ? '' : ''}`}>
                  {i % 2 === 0 ? (
                    <>
                      <TimelineItem exp={exp} index={i} />
                      <div className="hidden md:block" />
                    </>
                  ) : (
                    <>
                      <div className="hidden md:block" />
                      <TimelineItem exp={exp} index={i} />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
