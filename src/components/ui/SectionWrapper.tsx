'use client';

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface SectionWrapperProps {
    children: ReactNode,
    id: string,
    className?: string
}

export default function SectionWrapper({ children, id, className = '' }: SectionWrapperProps) {
    return (
        <motion.section
            id={id}
            className={`relative z-10 ${className}`}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
        >
            {children}
        </motion.section>
    )
}


export function FadeUp({ children, delay = 0, className = '' }: {
    children: ReactNode
    delay?: number
    className?: string
}) {
    return (
        <motion.div
            className={children}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
        >
            {children}
        </motion.div>
    )
}

export function SectionHeading({ label, title, subtitle }: {
    label: string,
    title: string,
    subtitle?: string
}) {
    return (
        <div className="text-center mb-16">
            <FadeUp>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-indigo-500 bg-indigo-500/10 border border-indigo-500/20 px-4 py-1.5 rounded-full">{label}</span>
            </FadeUp>

            <FadeUp delay={0.1}>
                <h2 className="mt-4 text-4xl md:text-5xl  font-display font-bold text-[var(--text-primary)]">
                    {title}
                </h2>
            </FadeUp>
            {subtitle && (
                <FadeUp delay={0.2}>
                    <p className="mt-3 text-[var(--text-secondary)] text-lg max-w-xl mx-auto">{subtitle}</p>
                </FadeUp>
            )}
        </div>
    )
}