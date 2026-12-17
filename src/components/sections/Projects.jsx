// src/components/sections/Projects.jsx

import { useRef, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useMotionVariants, staggerContainer, VIEW_CONFIG } from '../../hooks/useReveal'
import { projects } from '../../data/projects'
import { useGyro } from '../../hooks/useGyro'

/* ── Tool badge ── */
function ToolBadge({ name }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-accent)',
      background: 'rgba(56, 189, 248, 0.08)', border: '1px solid rgba(56, 189, 248, 0.18)',
      borderRadius: '4px', padding: '0.2rem 0.5rem', whiteSpace: 'nowrap',
    }}>
      {name}
    </span>
  )
}

/* ── Icons ── */
const ExternalIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15,3 21,3 21,9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
)
const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

/* ── Shared link styles ── */
const ghostLinkStyle = {
  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
  fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 500,
  color: 'var(--color-text)', background: 'transparent',
  border: '1px solid var(--color-border)', borderRadius: '6px',
  padding: '0.45rem 0.9rem', textDecoration: 'none',
}
const primaryLinkStyle = {
  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
  fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 500,
  color: '#0A0F1E', background: 'var(--color-accent)',
  border: '1px solid var(--color-accent)', borderRadius: '6px',
  padding: '0.45rem 0.9rem', textDecoration: 'none',
}

/* ── Technical Architecture & Data Visualization Mockup ── */
function ProjectVisualMockup({ id }) {
  if (id === 'fnp-sales-analytics') {
    return (
      <div style={{
        background: 'linear-gradient(135deg, rgba(56, 189, 248, 0.07) 0%, rgba(15, 23, 42, 0.7) 100%)',
        border: '1px solid rgba(56, 189, 248, 0.2)',
        borderRadius: '10px',
        padding: '0.85rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-accent)', letterSpacing: '0.06em' }}>
            EXCEL ANALYTICS WORKBOOK
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-muted)' }}>
            KPI MODEL
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '6px', padding: '0.4rem 0.6rem' }}>
            <span style={{ fontSize: '0.62rem', color: 'var(--color-muted)', display: 'block' }}>REVENUE</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-text)', fontWeight: 600 }}>Trend Track</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '6px', padding: '0.4rem 0.6rem' }}>
            <span style={{ fontSize: '0.62rem', color: 'var(--color-muted)', display: 'block' }}>VOLUME</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-text)', fontWeight: 600 }}>Order Growth</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '6px', padding: '0.4rem 0.6rem' }}>
            <span style={{ fontSize: '0.62rem', color: 'var(--color-muted)', display: 'block' }}>SEGMENTS</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-text)', fontWeight: 600 }}>Cohort Matrix</span>
          </div>
        </div>
      </div>
    )
  }

  if (id === 'subscription-spending-analytics') {
    return (
      <div style={{
        background: 'linear-gradient(135deg, rgba(167, 139, 250, 0.07) 0%, rgba(15, 23, 42, 0.7) 100%)',
        border: '1px solid rgba(167, 139, 250, 0.2)',
        borderRadius: '10px',
        padding: '0.85rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#a78bfa', letterSpacing: '0.06em' }}>
            SQL RELATIONAL SCHEMA
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-muted)' }}>
            MULTI-TABLE JOIN
          </span>
        </div>
        <div style={{
          background: 'rgba(0,0,0,0.3)',
          borderRadius: '6px',
          padding: '0.5rem 0.65rem',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.68rem',
          color: '#cbd5e1',
          lineHeight: 1.5,
        }}>
          <span style={{ color: '#38bdf8' }}>SELECT</span> user_id, <span style={{ color: '#a78bfa' }}>SUM</span>(cost) / budget * 100 <span style={{ color: '#38bdf8' }}>AS</span> pct_budget<br />
          <span style={{ color: '#38bdf8' }}>FROM</span> subscriptions <span style={{ color: '#38bdf8' }}>JOIN</span> budgets <span style={{ color: '#38bdf8' }}>USING</span>(user_id)<br />
          <span style={{ color: '#38bdf8' }}>HAVING</span> pct_budget &gt; 100;
        </div>
      </div>
    )
  }

  if (id === 'movie-recommendation-system') {
    return (
      <div style={{
        background: 'linear-gradient(135deg, rgba(52, 211, 153, 0.07) 0%, rgba(15, 23, 42, 0.7) 100%)',
        border: '1px solid rgba(52, 211, 153, 0.2)',
        borderRadius: '10px',
        padding: '0.85rem 1rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: '#34d399', letterSpacing: '0.06em' }}>
            NLP COSINE SIMILARITY PIPELINE
          </span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.65rem', color: 'var(--color-muted)' }}>
            100K+ RATINGS
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '6px', padding: '0.4rem 0.6rem' }}>
            <span style={{ fontSize: '0.62rem', color: 'var(--color-muted)', display: 'block' }}>DATASET</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-text)', fontWeight: 600 }}>MovieLens</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '6px', padding: '0.4rem 0.6rem' }}>
            <span style={{ fontSize: '0.62rem', color: 'var(--color-muted)', display: 'block' }}>VECTORIZER</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-text)', fontWeight: 600 }}>TF-IDF</span>
          </div>
          <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '6px', padding: '0.4rem 0.6rem' }}>
            <span style={{ fontSize: '0.62rem', color: 'var(--color-muted)', display: 'block' }}>METRIC</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--color-text)', fontWeight: 600 }}>Cosine Sim</span>
          </div>
        </div>
      </div>
    )
  }

  return null
}

/* ── Tilt hook — subtle 3D tilt on mouse move inside card with cached rect & rAF ── */
function useTilt(cardRef, shouldReduce) {
  const rectRef = useRef(null)
  const rafRef  = useRef(null)

  const onMouseEnter = useCallback(() => {
    if (shouldReduce || !cardRef.current) return
    rectRef.current = cardRef.current.getBoundingClientRect()
  }, [cardRef, shouldReduce])

  const onMouseMove = useCallback(e => {
    if (shouldReduce || !cardRef.current) return
    if (!rectRef.current) {
      rectRef.current = cardRef.current.getBoundingClientRect()
    }
    const rect = rectRef.current
    const clientX = e.clientX
    const clientY = e.clientY

    if (rafRef.current) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null
      const el = cardRef.current
      if (!el || !rect) return
      const cx = rect.left + rect.width  / 2
      const cy = rect.top  + rect.height / 2
      const dx = (clientX - cx) / (rect.width  / 2)
      const dy = (clientY - cy) / (rect.height / 2)
      el.style.transform = `perspective(800px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg) translateY(-4px)`
    })
  }, [cardRef, shouldReduce])

  const onMouseLeave = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    rectRef.current = null
    const el = cardRef.current
    if (!el) return
    el.style.transform = ''
    el.style.transition = 'transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    setTimeout(() => {
      if (el) el.style.transition = ''
    }, 450)
  }, [cardRef])

  return { onMouseEnter, onMouseMove, onMouseLeave }
}

/* ── Featured card ── */
function FeaturedCard({ project, shouldReduce }) {
  const cardRef = useRef(null)
  const { onMouseEnter, onMouseMove, onMouseLeave } = useTilt(cardRef, shouldReduce)
  useGyro(cardRef, 4)

  return (
    <motion.article
      id={project.id}
      ref={cardRef}
      className="gyro-card"
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={shouldReduce ? {} : {
        boxShadow: '0 12px 40px rgba(56,189,248,0.13)',
        borderColor: 'rgba(56,189,248,0.4)',
      }}
      transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        background: 'var(--color-surface)',
        borderRadius: '14px', padding: '2rem',
        display: 'flex', flexDirection: 'column', gap: '1.25rem',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-accent)', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '0.3rem' }}>{project.category}</span>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.3rem', color: 'var(--color-text)', letterSpacing: '-0.01em' }}>{project.title}</h3>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: '#F59E0B', background: 'rgba(245, 158, 11, 0.1)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '4px', padding: '0.2rem 0.55rem', letterSpacing: '0.06em', flexShrink: 0, alignSelf: 'flex-start' }}>★ FEATURED</span>
      </div>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-muted)', fontStyle: 'italic' }}>{project.context}</p>
      <ProjectVisualMockup id={project.id} />
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.95rem', color: 'var(--color-text)', lineHeight: 1.65 }}>{project.tagline}</p>

      {/* Key insight — simple clean block without cursor-detection classes */}
      {project.finding && (
        <div style={{
          display: 'flex', gap: '0.65rem', padding: '0.75rem 0.9rem',
          borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)',
        }}>
          <span style={{ fontSize: '1rem', flexShrink: 0, lineHeight: 1.5 }}>🔍</span>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-accent)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Finding</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.86rem', color: 'var(--color-muted)', lineHeight: 1.65 }}>{project.finding}</p>
          </div>
        </div>
      )}
      {project.impact && (
        <div style={{
          display: 'flex', gap: '0.65rem', padding: '0.75rem 0.9rem',
          borderRadius: '8px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)',
        }}>
          <span style={{ fontSize: '1rem', flexShrink: 0, lineHeight: 1.5 }}>💼</span>
          <div>
            <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-accent)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.2rem' }}>Business Impact</p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.86rem', color: 'var(--color-text)', lineHeight: 1.65 }}>{project.impact}</p>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '0.25rem' }}>
        {project.tools.map(t => <ToolBadge key={t} name={t} />)}
      </div>
      <div style={{ display: 'flex', gap: '0.875rem', flexWrap: 'wrap', paddingTop: '0.25rem' }}>
        {project.githubUrl && (
          <motion.a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
            whileHover={shouldReduce ? {} : { borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}
            style={ghostLinkStyle}>
            <GithubIcon /> Code
          </motion.a>
        )}
        {project.liveUrl && (
          <motion.a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            whileHover={shouldReduce ? {} : { opacity: 0.85 }}
            style={primaryLinkStyle}>
            Live Demo <ExternalIcon />
          </motion.a>
        )}
      </div>
    </motion.article>
  )
}

/* ── Regular card ── */
function ProjectCard({ project, shouldReduce }) {
  const cardRef = useRef(null)
  const { onMouseEnter, onMouseMove, onMouseLeave } = useTilt(cardRef, shouldReduce)
  useGyro(cardRef, 4)

  return (
    <motion.article
      id={project.id}
      ref={cardRef}
      className="gyro-card"
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      whileHover={shouldReduce ? {} : {
        boxShadow: '0 8px 28px rgba(56,189,248,0.10)',
        borderColor: 'rgba(56,189,248,0.3)',
      }}
      transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        background: 'var(--color-surface)',
        borderRadius: '12px', padding: '1.5rem',
        display: 'flex', flexDirection: 'column', gap: '0.875rem',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
      }}
    >
      <div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--color-accent)', letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', marginBottom: '0.25rem' }}>{project.category}</span>
        <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.05rem', color: 'var(--color-text)' }}>{project.title}</h3>
      </div>
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--color-muted)', fontStyle: 'italic' }}>{project.context}</p>
      <ProjectVisualMockup id={project.id} />
      <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.875rem', color: 'var(--color-text)', lineHeight: 1.6 }}>{project.tagline}</p>

      {project.finding && (
        <div style={{ display: 'flex', gap: '0.5rem', padding: '0.6rem 0.75rem', borderRadius: '7px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}>
          <span style={{ fontSize: '0.9rem', flexShrink: 0 }}>🔍</span>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--color-muted)', lineHeight: 1.6 }}>{project.finding}</p>
        </div>
      )}
      {project.impact && (
        <div style={{ display: 'flex', gap: '0.5rem', padding: '0.6rem 0.75rem', borderRadius: '7px', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}>
          <span style={{ fontSize: '0.9rem', flexShrink: 0 }}>💼</span>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--color-text)', lineHeight: 1.6 }}>{project.impact}</p>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
        {project.tools.map(t => <ToolBadge key={t} name={t} />)}
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        {project.githubUrl && (
          <motion.a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
            whileHover={shouldReduce ? {} : { color: 'var(--color-accent)' }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500, color: 'var(--color-muted)', textDecoration: 'none' }}>
            <GithubIcon /> Code
          </motion.a>
        )}
        {project.liveUrl && (
          <motion.a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
            whileHover={shouldReduce ? {} : { color: 'var(--color-accent)' }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500, color: 'var(--color-muted)', textDecoration: 'none' }}>
            Live Demo <ExternalIcon />
          </motion.a>
        )}
      </div>
    </motion.article>
  )
}

/* ── Main Projects section ── */
export default function Projects() {
  const featured   = projects.filter(p => p.featured)
  const additional = projects.filter(p => !p.featured)
  const shouldReduce = useReducedMotion()
  const { fadeUp } = useMotionVariants()

  const featuredContainer  = shouldReduce ? { hidden: {}, visible: {} } : staggerContainer(0.12, 0.1)
  const additionalContainer = shouldReduce ? { hidden: {}, visible: {} } : staggerContainer(0.09, 0.05)

  return (
    <section id="projects" aria-labelledby="projects-heading"
      style={{ padding: '6rem 1rem', maxWidth: '1100px', margin: '0 auto', overflow: 'hidden', width: '100%' }}>

      {/* Section label */}
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>03 / Projects</span>
        <div style={{ flex: 1, height: '1px', background: 'var(--color-border)', maxWidth: '120px' }} />
      </motion.div>

      <motion.h2 id="projects-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
        style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--color-text)', marginBottom: '0.75rem' }}>
        Work That Tells a Story
      </motion.h2>

      <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
        style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-muted)', marginBottom: '3rem', maxWidth: '540px', lineHeight: 1.65 }}>
        Each project starts with a real question, digs into data, and ends with a
        finding that has business value. That's what analysis is for.
      </motion.p>

      {/* ── Featured Projects ── */}
      {featured.length > 0 && (
        <motion.div
          variants={featuredContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEW_CONFIG}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))',
            gap: '1.5rem',
            marginBottom: additional.length > 0 ? '2.5rem' : 0,
          }}
        >
          {featured.map(p => (
            <motion.div key={p.id} variants={fadeUp}>
              <FeaturedCard project={p} shouldReduce={shouldReduce} />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* ── Additional Projects ── */}
      {additional.length > 0 && (
        <>
          <motion.h3 variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
            style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1rem', color: 'var(--color-muted)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
            Other Projects
          </motion.h3>
          <motion.div
            variants={additionalContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEW_CONFIG}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', gap: '1.25rem' }}
          >
            {additional.map(p => (
              <motion.div key={p.id} variants={fadeUp}>
                <ProjectCard project={p} shouldReduce={shouldReduce} />
              </motion.div>
            ))}
          </motion.div>
        </>
      )}
    </section>
  )
}
