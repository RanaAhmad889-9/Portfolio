'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import SectionWrapper, { FadeUp, SectionHeading } from '@/components/ui/SectionWrapper'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import { HiCode } from 'react-icons/hi'

const projects = [
  {
    id: 1,
    title: 'Smart Document Toolkit',
    description:
      'A comprehensive PDF tools platform that allows users to merge, split, compress, convert and annotate documents. Features drag-and-drop UI, real-time processing, and cloud storage integration.',
    tags: ['Next.js', 'Node.js', 'MongoDB', 'Express', 'React'],
    gradient: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #1e3a5f 100%)',
    accentColor: '#6366f1',
    emoji: '📄',
    github: 'https://github.com',
    demo: 'https://example.com',
    status: 'Completed',
  },
  {
    id: 2,
    title: 'Stock Transfer System',
    description:
      'An inventory management system for tracking stock transfers between warehouses. Features real-time AJAX updates, role-based access, audit logs, and detailed reporting dashboard.',
    tags: ['Laravel', 'Blade', 'AJAX', 'MySQL', 'Bootstrap'],
    gradient: 'linear-gradient(135deg, #064e3b 0%, #065f46 50%, #0a4b2e 100%)',
    accentColor: '#10b981',
    emoji: '📦',
    github: 'https://github.com',
    demo: 'https://example.com',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'Satellite Building Detection',
    description:
      'A machine learning project that detects and classifies buildings from satellite imagery using deep learning. Trained on geospatial datasets with high accuracy segmentation results.',
    tags: ['Python', 'TensorFlow', 'OpenCV', 'NumPy', 'ML'],
    gradient: 'linear-gradient(135deg, #0c1445 0%, #1a237e 40%, #0d2154 100%)',
    accentColor: '#06b6d4',
    emoji: '🛰️',
    github: 'https://github.com',
    demo: 'https://example.com',
    status: 'Research',
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false)

  return (
    <FadeUp delay={index * 0.12}>
      <motion.div
        className="relative overflow-hidden rounded-2xl cursor-default h-full"
        style={{
          background: 'var(--bg-card)',
          border: `1px solid var(--border)`,
          backdropFilter: 'blur(16px)',
        }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{
          y: -8,
          borderColor: `${project.accentColor}50`,
          boxShadow: `0 24px 60px ${project.accentColor}20`,
        }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Image area */}
        <div
          className="relative h-48 flex items-center justify-center overflow-hidden"
          style={{ background: project.gradient }}
        >
          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `linear-gradient(${project.accentColor}40 1px, transparent 1px), linear-gradient(90deg, ${project.accentColor}40 1px, transparent 1px)`,
              backgroundSize: '32px 32px',
            }}
          />

          {/* Glow orb */}
          <div
            className="absolute w-40 h-40 rounded-full blur-3xl opacity-30"
            style={{ background: project.accentColor }}
          />

          {/* Emoji icon */}
          <motion.div
            className="relative z-10 text-6xl"
            animate={hovered ? { scale: 1.15, rotate: [-3, 3, -3] } : { scale: 1, rotate: 0 }}
            transition={{ duration: 0.5, repeat: hovered ? Infinity : 0 }}
          >
            {project.emoji}
          </motion.div>

          {/* Status badge */}
          <div
            className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-medium"
            style={{
              background: `${project.accentColor}20`,
              border: `1px solid ${project.accentColor}40`,
              color: project.accentColor,
            }}
          >
            {project.status}
          </div>

          {/* Hover overlay with buttons */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center gap-3"
            style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white"
              style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)' }}
              whileHover={{ scale: 1.05, background: 'rgba(255,255,255,0.25)' }}
              whileTap={{ scale: 0.96 }}
            >
              <FaGithub size={14} /> Code
            </motion.a>
            <motion.a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
              style={{ background: project.accentColor, color: '#fff', border: 'none' }}
              whileHover={{ scale: 1.05, opacity: 0.9 }}
              whileTap={{ scale: 0.96 }}
            >
              <FaExternalLinkAlt size={12} /> Demo
            </motion.a>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-5">
          <div className="flex items-start justify-between mb-2">
            <h3
              className="text-lg font-display font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {project.title}
            </h3>
            <HiCode size={18} style={{ color: project.accentColor, flexShrink: 0, marginTop: 2 }} />
          </div>

          <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-xs font-medium"
                style={{
                  background: `${project.accentColor}10`,
                  color: project.accentColor,
                  border: `1px solid ${project.accentColor}20`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Bottom links */}
          <div className="flex items-center gap-4 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium transition-colors hover:opacity-70"
              style={{ color: 'var(--text-secondary)' }}
            >
              <FaGithub size={13} /> GitHub
            </a>
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium transition-colors"
              style={{ color: project.accentColor }}
            >
              <FaExternalLinkAlt size={11} /> Live Demo
            </a>
          </div>
        </div>
      </motion.div>
    </FadeUp>
  )
}

export default function Projects() {
  return (
    <SectionWrapper id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          label="My Work"
          title="Featured Projects"
          subtitle="Practice projects showcasing my technical skills and problem-solving ability"
        />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* View more CTA */}
        <FadeUp delay={0.3}>
          <div className="text-center mt-12">
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-custom inline-flex items-center gap-2"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
            >
              <FaGithub size={16} />
              View All on GitHub
            </motion.a>
          </div>
        </FadeUp>
      </div>
    </SectionWrapper>
  )
}
