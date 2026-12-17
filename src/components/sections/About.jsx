// src/components/sections/About.jsx

import { motion, useReducedMotion } from 'framer-motion'
import { useMotionVariants, staggerContainer, VIEW_CONFIG } from '../../hooks/useReveal'
import { about } from '../../data/about'
import { useGyro } from '../../hooks/useGyro'
import { useRef } from 'react'

function SectionLabel({ label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.75rem',
        color: 'var(--color-accent)', letterSpacing: '0.1em', textTransform: 'uppercase',
      }}>
        {label}
      </span>
      <div style={{ flex: 1, height: '1px', background: 'var(--color-border)', maxWidth: '120px' }} />
    </div>
  )
}

function HighlightCard({ item, variants }) {
  const ref = useRef(null)
  useGyro(ref, 3)
  return (
    <motion.div
      variants={variants}
      ref={ref}
      className="gyro-card"
      style={{
        display: 'flex', gap: '1rem', background: 'var(--color-surface)',
        borderRadius: '10px', padding: '1rem 1.25rem',
        willChange: 'transform', transformStyle: 'preserve-3d',
      }}
    >
      <span style={{ fontSize: '1.3rem', flexShrink: 0, lineHeight: 1.4 }}>{item.icon}</span>
      <div>
        <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text)', marginBottom: '0.2rem' }}>{item.title}</p>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>{item.description}</p>
      </div>
    </motion.div>
  )
}

export default function About() {
  const shouldReduce = useReducedMotion()
  const { fadeUp, fadeLeft, fadeRight } = useMotionVariants()
  const cardContainer = shouldReduce ? { hidden: {}, visible: {} } : staggerContainer(0.07, 0.15)

  return (
    <section id="about" aria-labelledby="about-heading"
      style={{ padding: '6rem 1rem', maxWidth: '1100px', margin: '0 auto', overflow: 'hidden', width: '100%' }}>

      <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}>
        <SectionLabel label="01 / About" />
      </motion.div>

      <motion.h2 id="about-heading" variants={fadeLeft} initial="hidden"
        whileInView="visible" viewport={VIEW_CONFIG}
        style={{
          fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
          fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--color-text)', marginBottom: '3rem',
        }}>
        Who I Am
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '3rem', alignItems: 'start' }}>

        {/* Left column — slides from left */}
        <motion.div variants={fadeLeft} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-muted)',
            lineHeight: 1.8, marginBottom: '2rem', whiteSpace: 'pre-line',
          }}>
            {about.bio}
          </p>

          <motion.div variants={cardContainer} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
            {about.highlights.map(h => (
              <HighlightCard key={h.id} item={h} variants={fadeUp} />
            ))}
          </motion.div>
        </motion.div>

        {/* Right column — slides from right (opposite direction = split reveal) */}
        <motion.div variants={fadeRight} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
          style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          {about.education.length > 0 && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1rem', color: 'var(--color-accent)', marginBottom: '0.875rem', letterSpacing: '0.02em' }}>Education</h3>
              {about.education.map(edu => (
                <div key={edu.id} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '1.25rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text)' }}>{edu.degree}</p>
                    {edu.grade && (
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#34D399', background: 'rgba(52, 211, 153, 0.1)', border: '1px solid rgba(52, 211, 153, 0.25)', borderRadius: '4px', padding: '0.15rem 0.5rem' }}>
                        {edu.grade}
                      </span>
                    )}
                  </div>
                  <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-muted)', marginBottom: '0.15rem' }}>{edu.institution} · {edu.location}</p>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--color-muted)', marginBottom: '0.75rem', opacity: 0.7 }}>{edu.period}</p>
                  {edu.relevant.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                      {edu.relevant.map(course => (
                        <span key={course} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--color-accent)', background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.18)', borderRadius: '4px', padding: '0.2rem 0.55rem' }}>{course}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {about.experience.length > 0 && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1rem', color: 'var(--color-accent)', marginBottom: '0.875rem', letterSpacing: '0.02em' }}>Experience</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                {about.experience.map(exp => (
                  <div key={exp.id} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '10px', padding: '1.25rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.25rem', marginBottom: '0.25rem' }}>
                      <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text)' }}>{exp.role}</p>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent)', background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.2)', borderRadius: '4px', padding: '0.15rem 0.5rem' }}>
                        {exp.period}
                      </span>
                    </div>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-muted)', marginBottom: '0.75rem' }}>{exp.company} · {exp.location}</p>
                    <ul style={{ listStyle: 'none', paddingLeft: 0, display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                      {exp.points.map((point, i) => (
                        <li key={i} style={{ display: 'flex', gap: '0.55rem', fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>
                          <span style={{ color: 'var(--color-accent)', flexShrink: 0 }}>▹</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {about.currentlyLearning.length > 0 && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1rem', color: 'var(--color-accent)', marginBottom: '0.75rem', letterSpacing: '0.02em' }}>Currently Learning</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {about.currentlyLearning.map(item => (
                  <span key={item} style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--color-text)', background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: '6px', padding: '0.35rem 0.75rem' }}>{item}</span>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
