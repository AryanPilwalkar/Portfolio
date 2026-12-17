// src/components/sections/Hero.jsx

import { motion, useReducedMotion } from 'framer-motion'
import { about } from '../../data/about'
import { SITE, SOCIAL } from '../../data/constants'
import { useMode } from '../../hooks/useMode'
import { useTypewriter } from '../../hooks/useTypewriter'

/* ── GitHub SVG ── */
const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577
      0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755
      -1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236
      1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466
      -1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176
      0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405
      2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23
      1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22
      0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295
      24 12c0-6.63-5.37-12-12-12z" />
  </svg>
)

/* ── LinkedIn SVG ── */
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853
      0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9
      1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337
      7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782
      13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0
      23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774
      23.2 0 22.222 0h.003z" />
  </svg>
)

/* ── Mail SVG ── */
const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

/* ── Arrow Down SVG ── */
const ArrowDown = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 5v14M5 12l7 7 7-7" />
  </svg>
)

// ── Stagger variants ──────────────────────────────────────────────────────────
const container = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const badgeVariant = {
  hidden:  { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.38, ease: [0.34, 1.56, 0.64, 1] } },
}

const headingVariant = {
  hidden:  { opacity: 0, y: 14 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

const itemVariant = {
  hidden:  { opacity: 0, y: 16, filter: 'blur(4px)' },
  visible: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.42, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

const reducedItem = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
}
const reducedContainer = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.05 } },
}

// ── Typed Name — only in DA mode, respects reduced-motion ─────────────────────
function TypedName({ name, isCreative, shouldReduce }) {
  const { displayed } = useTypewriter(name, {
    typeSpeed:       80,
    deleteSpeed:     45,
    pauseAfterType:  2000,
    pauseAfterDelete: 480,
    // Disable in Creative mode (3D scene is the hero) or when reduced motion is on
    enabled: !isCreative && !shouldReduce,
  })

  const text = (!isCreative && !shouldReduce) ? displayed : name

  return (
    <span
      style={{
        color: 'var(--color-accent)',
        display: 'inline',
        minHeight: '1.15em',
        wordBreak: 'normal',
        overflowWrap: 'break-word',
      }}
      aria-label={name}
    >
      {text}
      {/* Cursor: only show in DA mode when not reduced */}
      {!isCreative && !shouldReduce && (
        <span
          style={{
            display:       'inline-block',
            width:         '3px',
            height:        '0.85em',
            background:    'var(--color-accent)',
            marginLeft:    '4px',
            verticalAlign: 'baseline',
            borderRadius:  '1px',
            animation:     'cursorBlink 1.06s steps(2, start) infinite',
          }}
          aria-hidden="true"
        />
      )}
    </span>
  )
}

export default function Hero() {
  const shouldReduce = useReducedMotion()
  const { isCreative } = useMode()

  const c     = shouldReduce ? reducedContainer : container
  const item  = shouldReduce ? reducedItem     : itemVariant
  const head  = shouldReduce ? reducedItem     : headingVariant
  const badge = shouldReduce ? reducedItem     : badgeVariant

  const scrollToAbout = e => {
    e.preventDefault()
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      aria-label="Introduction"
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 1.5rem',
        paddingTop: '80px',
        paddingBottom: '2.5rem',
        maxWidth: '1100px',
        margin: '0 auto',
        width: '100%',
        position: 'relative',
        boxSizing: 'border-box',
      }}
    >
      {/* ── Content ── */}
      <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
      <motion.div
        variants={c}
        initial="hidden"
        animate="visible"
        style={{ display: 'flex', flexDirection: 'column' }}
      >
        {/* ── Available Badge ── */}
        {about.available && (
          <motion.div variants={badge} style={{ width: 'fit-content', marginBottom: '1.5rem' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(52, 211, 153, 0.10)',
                border: '1px solid rgba(52, 211, 153, 0.30)',
                borderRadius: '100px',
                padding: '0.4rem 0.9rem',
              }}
            >
              {/* Pulsing dot */}
              <span style={{ position: 'relative', display: 'inline-flex', width: '8px', height: '8px' }}>
                <span style={{
                  position: 'absolute', inset: 0,
                  borderRadius: '50%',
                  background: '#34D399',
                  animation: 'ping 1.4s cubic-bezier(0,0,0.2,1) infinite',
                  opacity: 0.7,
                }} />
                <span style={{
                  position: 'relative',
                  borderRadius: '50%',
                  width: '8px', height: '8px',
                  background: '#34D399',
                  display: 'inline-block',
                }} />
              </span>
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.8rem',
                fontWeight: 600,
                color: '#34D399',
                letterSpacing: '0.02em',
              }}>
                Open to internships
              </span>
            </div>
          </motion.div>
        )}

        {/* ── Main Heading ── */}
        <motion.h1
          variants={head}
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(1.75rem, 4.4vw, 3.25rem)',
            fontWeight: 700,
            lineHeight: 1.2,
            letterSpacing: '-0.02em',
            color: 'var(--color-text)',
            marginBottom: '1rem',
            maxWidth: '100%',
            overflowWrap: 'break-word',
          }}
        >
          <span style={{ display: 'block', fontSize: 'clamp(1.2rem, 3vw, 2.1rem)', color: 'var(--color-text)', opacity: 0.95, marginBottom: '0.25rem' }}>
            Hi, I'm
          </span>
          <TypedName name={about.name} isCreative={isCreative} shouldReduce={shouldReduce} />
          <span style={{ display: 'block', opacity: 0.9, fontSize: 'clamp(1.2rem, 2.8vw, 2.1rem)', marginTop: '0.5rem' }}>
            {about.role}
          </span>
        </motion.h1>

        {/* ── Tagline ── */}
        <motion.p
          variants={item}
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 'clamp(1rem, 2.5vw, 1.15rem)',
            color: 'var(--color-muted)',
            lineHeight: 1.7,
            maxWidth: '540px',
            marginBottom: '2.25rem',
          }}
        >
          {about.tagline}
        </motion.p>

        {/* ── CTA Row ── */}
        <motion.div
          variants={item}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.75rem',
            alignItems: 'center',
            marginBottom: '2.75rem',
          }}
        >
          {/* Primary CTA */}
          <motion.a
            href="#projects"
            onClick={e => {
              e.preventDefault()
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }}
            whileHover={shouldReduce ? {} : { scale: 1.03, opacity: 0.9 }}
            whileTap={shouldReduce ? {} : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
              fontSize: '0.925rem',
              color: '#0A0F1E',
              background: 'var(--color-accent)',
              borderRadius: '8px',
              padding: '0.75rem 1.5rem',
              textDecoration: 'none',
              border: '1px solid var(--color-accent)',
              letterSpacing: '0.01em',
            }}
          >
            View Projects
            <span style={{ opacity: 0.8 }}>→</span>
          </motion.a>

          {/* Secondary CTA */}
          <motion.a
            href={SITE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={shouldReduce ? {} : { scale: 1.03, borderColor: 'var(--color-accent)', color: 'var(--color-accent)' }}
            whileTap={shouldReduce ? {} : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: '0.925rem',
              color: 'var(--color-text)',
              background: 'transparent',
              borderRadius: '8px',
              padding: '0.75rem 1.5rem',
              textDecoration: 'none',
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            Download Resume ↗
          </motion.a>
        </motion.div>

        {/* ── Social Row ── */}
        <motion.div
          variants={item}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.5rem',
            marginBottom: '2rem',
            flexWrap: 'wrap',
          }}
        >
          {[
            { href: SOCIAL.github,   icon: <GithubIcon />,   label: 'GitHub'   },
            { href: SOCIAL.linkedin, icon: <LinkedInIcon />, label: 'LinkedIn' },
            { href: `mailto:${SOCIAL.email}`, icon: <MailIcon />, label: 'Email' },
          ].map(({ href, icon, label }) => (
            <motion.a
              key={label}
              href={href}
              target={label !== 'Email' ? '_blank' : undefined}
              rel={label !== 'Email' ? 'noopener noreferrer' : undefined}
              aria-label={label}
              whileHover={shouldReduce ? {} : { color: 'var(--color-accent)', y: -2 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                color: 'var(--color-text)',
                opacity: 0.7,
                textDecoration: 'none',
                fontSize: '0.85rem',
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
              }}
            >
              {icon}
              <span>{label}</span>
            </motion.a>
          ))}
        </motion.div>

        {/* ── Scroll Indicator ── */}
        <motion.a
          variants={item}
          href="#about"
          onClick={scrollToAbout}
          aria-label="Scroll to about section"
          whileHover={shouldReduce ? {} : { color: 'var(--color-accent)' }}
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--color-muted)',
            textDecoration: 'none',
            fontSize: '0.72rem',
            fontFamily: 'var(--font-mono)',
            letterSpacing: '0.08em',
            width: 'fit-content',
            animation: 'bounce 2s ease-in-out infinite',
          }}
        >
          scroll
          <ArrowDown />
        </motion.a>
      </motion.div>
      </div>
    </section>
  )
}
