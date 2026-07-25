'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionWrapper, { FadeUp, SectionHeading } from '@/components/ui/SectionWrapper'
import {
  SiJavascript, SiReact, SiNodedotjs, SiExpress, SiMongodb,
  SiLaravel, SiMysql, SiGit, SiTypescript, SiPython
} from 'react-icons/si'
import { HiGlobeAlt } from 'react-icons/hi'

const skillCategories = [
  {
    category: 'Frontend',
    color: '#6366f1',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, level: 85, color: '#f7df1e' },
      { name: 'React.js', icon: SiReact, level: 80, color: '#61dafb' },
      { name: 'TypeScript', icon: SiTypescript, level: 60, color: '#3178c6' },
    ],
  },
  {
    category: 'Backend',
    color: '#06b6d4',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 75, color: '#3c873a' },
      { name: 'Express.js', icon: SiExpress, level: 78, color: '#94a3b8' },
      { name: 'Laravel', icon: SiLaravel, level: 72, color: '#ff2d20' },
    ],
  },
  {
    category: 'Database & Tools',
    color: '#ec4899',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, level: 74, color: '#47a248' },
      { name: 'MySQL', icon: SiMysql, level: 70, color: '#4479a1' },
      { name: 'Git', icon: SiGit, level: 82, color: '#f1502f' },
    ],
  },
  {
    category: 'Other',
    color: '#f59e0b',
    skills: [
      { name: 'REST APIs', icon: HiGlobeAlt, level: 80, color: '#818cf8' },
      { name: 'Python', icon: SiPython, level: 55, color: '#3776ab' },
    ],
  },
]

function SkillBar({ name, icon: Icon, level, color }: { name: string; icon: any; level: number; color: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110"
            style={{ background: `${color}18`, color }}
          >
            <Icon size={14} />
          </div>
          <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{name}</span>
        </div>
        <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{level}%</span>
      </div>
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: 'var(--bg-secondary)' }}
      >
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <div
        className="py-24"
        style={{ background: 'linear-gradient(180deg, transparent, rgba(99,102,241,0.03), transparent)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeading
            label="My Toolkit"
            title="Skills & Technologies"
            subtitle="Technologies I work with to bring ideas to life"
          />

          {/* Icon cloud row */}
          <FadeUp>
            <div className="flex flex-wrap justify-center gap-4 mb-16">
              {skillCategories.flatMap(cat => cat.skills).map(({ name, icon: Icon, color }) => (
                <motion.div
                  key={name}
                  className="flex flex-col items-center gap-2 p-4 rounded-2xl cursor-default"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    backdropFilter: 'blur(12px)',
                    minWidth: '80px',
                  }}
                  whileHover={{
                    scale: 1.12,
                    y: -6,
                    borderColor: `${color}60`,
                    boxShadow: `0 12px 40px ${color}25`,
                  }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <Icon size={28} color={color} />
                  <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                    {name}
                  </span>
                </motion.div>
              ))}
            </div>
          </FadeUp>

          {/* Category skill bars */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((cat, catIdx) => (
              <FadeUp key={cat.category} delay={catIdx * 0.1}>
                <div
                  className="p-6 rounded-2xl"
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-5">
                    <div
                      className="w-2 h-5 rounded-full"
                      style={{ background: cat.color }}
                    />
                    <h3
                      className="font-display font-semibold text-lg"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {cat.category}
                    </h3>
                  </div>
                  <div className="space-y-4">
                    {cat.skills.map((skill) => (
                      <SkillBar key={skill.name} {...skill} />
                    ))}
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
