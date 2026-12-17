// src/components/sections/Skills.jsx

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useMotionVariants, staggerContainer, VIEW_CONFIG } from '../../hooks/useReveal'
import { skillCategories, proficiencyScale } from '../../data/skills'
import { useGyro } from '../../hooks/useGyro'
import { useRef } from 'react'

/* ── Animated skill bar — fills only when in view ── */
function SkillBar({ name, proficiency, level }) {
  const shouldReduce = useReducedMotion()
  const colorMap = {
    Beginner:     '#94A3B8',
    Intermediate: '#38BDF8',
    Proficient:   '#34D399',
    Advanced:     '#A78BFA',
  }
  const color = colorMap[proficiency] ?? '#94A3B8'

  return (
    <div style={{ marginBottom: '0.875rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.35rem' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-text)', fontWeight: 500 }}>{name}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color, letterSpacing: '0.03em' }}>{proficiency}</span>
      </div>
      <div style={{ width: '100%', height: '5px', background: 'rgba(255,255,255,0.06)', borderRadius: '100px', overflow: 'hidden' }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${level}%` }}
          transition={shouldReduce
            ? { duration: 0 }
            : { duration: 0.75, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }
          }
          style={{ height: '100%', borderRadius: '100px', background: color }}
        />
      </div>
    </div>
  )
}

function SkillCategoryPanel({ category, variants }) {
  const ref = useRef(null)
  useGyro(ref, 2)
  return (
    <motion.div
      ref={ref}
      className="gyro-card"
      id={`panel-${category.id}`}
      role="tabpanel"
      aria-labelledby={`tab-${category.id}`}
      variants={variants}
      initial="hidden"
      animate="visible"
      exit="exit"
      style={{
        background: 'var(--color-bg)',
        borderRadius: '12px',
        padding: '1.5rem',
        willChange: 'transform',
        transformStyle: 'preserve-3d',
      }}
    >
      <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text)', marginBottom: '1.25rem', letterSpacing: '0.01em' }}>
        {category.label}
      </h3>
      {category.skills.map(skill => (
        <SkillBar key={skill.name} {...skill} />
      ))}
    </motion.div>
  )
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id)
  const activeCategory = skillCategories.find(c => c.id === activeTab)
  const shouldReduce = useReducedMotion()
  const { fadeUp } = useMotionVariants()

  // Tab cross-fade: exit downward, enter upward
  const panelVariants = {
    hidden:  { opacity: 0, y: shouldReduce ? 0 : 10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.22, ease: 'easeOut' } },
    exit:    { opacity: 0, y: shouldReduce ? 0 : -8, transition: { duration: 0.15, ease: 'easeIn' } },
  }

  const tabContainer = shouldReduce ? { hidden: {}, visible: {} } : staggerContainer(0.05, 0.1)

  return (
    <section id="skills" aria-labelledby="skills-heading"
      style={{
        padding: '6rem 1rem', /* px-4 equivalent */
        background: 'var(--color-surface)',
        borderTop: '1px solid var(--color-border)',
        borderBottom: '1px solid var(--color-border)',
        overflow: 'hidden', /* ensure no x-overflow */
        width: '100%',
      }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* ── Section Label ── */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            02 / Skills
          </span>
          <div style={{ flex: 1, height: '1px', background: 'var(--color-border)', maxWidth: '120px' }} />
        </motion.div>

        <motion.h2 id="skills-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--color-text)', marginBottom: '2.5rem' }}>
          Technical Toolkit
        </motion.h2>

        {/* ── Tab Bar — staggered on first view ── */}
        <motion.div
          role="tablist"
          aria-label="Skill categories"
          variants={tabContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEW_CONFIG}
          style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2rem' }}
        >
          {skillCategories.map(cat => {
            const isActive = cat.id === activeTab
            return (
              <motion.button
                key={cat.id}
                id={`tab-${cat.id}`}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${cat.id}`}
                variants={fadeUp}
                onClick={() => setActiveTab(cat.id)}
                whileHover={shouldReduce ? {} : { scale: 1.04 }}
                whileTap={shouldReduce ? {} : { scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.82rem',
                  fontWeight: isActive ? 600 : 400,
                  color: isActive ? '#0A0F1E' : 'var(--color-muted)',
                  background: isActive ? 'var(--color-accent)' : 'transparent',
                  border: `1px solid ${isActive ? 'var(--color-accent)' : 'var(--color-border)'}`,
                  borderRadius: '6px',
                  padding: '0.4rem 0.9rem',
                  cursor: 'pointer',
                  transition: 'background 0.2s, color 0.2s, border-color 0.2s',
                  whiteSpace: 'nowrap',
                }}
              >
                {cat.label}
              </motion.button>
            )
          })}
        </motion.div>

        {/* ── Panel + Legend Grid ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2.5rem', alignItems: 'start' }}>

          {/* Skill bars panel — AnimatePresence for tab cross-fade */}
          <AnimatePresence mode="wait">
            {activeCategory && (
              <SkillCategoryPanel
                key={activeCategory.id}
                category={activeCategory}
                variants={panelVariants}
              />
            )}
          </AnimatePresence>

          {/* Proficiency legend */}
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '0.95rem', color: 'var(--color-text)', marginBottom: '1rem', letterSpacing: '0.01em' }}>
              Proficiency Scale
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {proficiencyScale.map(p => (
                <div key={p.label} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '50%', background: p.color, flexShrink: 0 }} />
                  <span style={{ fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: '0.85rem', color: 'var(--color-text)', minWidth: '90px' }}>{p.label}</span>
                  <span style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--color-muted)' }}>{p.description}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: '2rem', padding: '1rem 1.2rem', background: 'rgba(56, 189, 248, 0.05)', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--color-muted)', lineHeight: 1.7 }}>
                Levels are self-assessed based on real project use.
                I believe in being honest about what I know — every project below
                shows these skills in action.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
