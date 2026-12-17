// src/components/layout/Navbar.jsx

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { NAV_LINKS, SITE } from '../../data/constants'
import { useMode } from '../../hooks/useMode'
import ModeToggleSphere from './ModeToggleSphere'
import { playUiClickSound, getAudioMuted, setAudioMuted } from '../../utils/audioFx'

export default function Navbar({ onNavigate, activeCreativeSection }) {
  const [scrolled,      setScrolled]      = useState(false)
  const [menuOpen,      setMenuOpen]      = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [isMuted,       setIsMuted]       = useState(() => getAudioMuted())
  const shouldReduce = useReducedMotion()
  const { isCreative, toggleMode } = useMode()

  const toggleSound = () => {
    const next = !isMuted
    setIsMuted(next)
    setAudioMuted(next)
    if (!next) playUiClickSound()
  }

  const currentActive = isCreative ? activeCreativeSection : activeSection

  /* ── Scroll: background + active section ── */
  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 20)
        if (!isCreative) {
          const sectionIds = ['contact', 'projects', 'skills', 'about']
          for (let i = 0; i < sectionIds.length; i++) {
            const el = document.getElementById(sectionIds[i])
            if (el && window.scrollY >= el.offsetTop - 120) {
              setActiveSection(sectionIds[i])
              break
            }
          }
        }
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [isCreative])

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    playUiClickSound()
    setMenuOpen(false)
    const id = href.slice(1)
    if (isCreative && onNavigate) {
      onNavigate(id)
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  // Stagger for desktop nav links on mount
  const navContainer = {
    hidden:  {},
    visible: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
  }
  const navItem = {
    hidden:  { opacity: 0, y: shouldReduce ? 0 : -6 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
  }

  // Mobile menu slide
  const menuVariants = {
    hidden:  { opacity: 0, height: 0 },
    visible: { opacity: 1, height: 'auto', transition: { duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] } },
    exit:    { opacity: 0, height: 0,    transition: { duration: 0.2,  ease: 'easeIn' } },
  }

  return (
    <header
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        transition: 'background 0.3s, box-shadow 0.3s',
        background: scrolled ? 'rgba(10, 15, 30, 0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 var(--color-border)' : 'none',
      }}
    >
      <nav style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* ── Logo — fade in from left on mount ── */}
        <motion.a
          href="#"
          onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          initial={{ opacity: 0, x: shouldReduce ? 0 : -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          whileHover={shouldReduce ? {} : { scale: 1.04 }}
          style={{
            fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.1rem',
            color: 'var(--color-accent)', textDecoration: 'none', letterSpacing: '-0.02em',
          }}
        >
          {SITE.name.split(' ')[0]}
          <span style={{ color: 'var(--color-text)', opacity: 0.5 }}>.</span>
        </motion.a>

        {/* ── Desktop Links — stagger in on mount ── */}
        <motion.div
          variants={navContainer}
          initial="hidden"
          animate="visible"
          style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}
          className="nav-desktop"
        >
          {NAV_LINKS.map(link => {
            const id       = link.href.slice(1)
            const isActive = currentActive === id
            return (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={e => handleNavClick(e, link.href)}
                variants={navItem}
                whileHover={shouldReduce ? {} : { color: 'var(--color-text)' }}
                style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem',
                  fontWeight: isActive ? 500 : 400,
                  color: isActive ? 'var(--color-accent)' : 'var(--color-muted)',
                  textDecoration: 'none', position: 'relative', paddingBottom: '2px',
                }}
              >
                {link.label}
                {/* ── layoutId sliding underline ── */}
                {isActive && (
                  <motion.span
                    layoutId="nav-indicator"
                    style={{
                      position: 'absolute', bottom: '-2px', left: 0, right: 0,
                      height: '1px', background: 'var(--color-accent)', borderRadius: '1px',
                    }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.a>
            )
          })}

          {/* Resume button */}
          <motion.a
            href={SITE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playUiClickSound()}
            variants={navItem}
            whileHover={shouldReduce ? {} : { background: 'var(--color-accent)', color: '#0A0F1E', scale: 1.04 }}
            whileTap={shouldReduce ? {} : { scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{
              fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 500,
              color: 'var(--color-accent)', border: '1px solid var(--color-accent)',
              borderRadius: '6px', padding: '0.4rem 0.9rem', textDecoration: 'none',
              letterSpacing: '0.02em',
            }}
          >
            Resume ↗
          </motion.a>

          {/* Audio Sound Toggle */}
          <motion.button
            onClick={toggleSound}
            variants={navItem}
            whileHover={shouldReduce ? {} : { scale: 1.1 }}
            whileTap={shouldReduce ? {} : { scale: 0.9 }}
            title={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            aria-label={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '6px',
              color: isMuted ? 'var(--color-muted)' : 'var(--color-accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '50%',
              opacity: isMuted ? 0.45 : 0.9,
              transition: 'opacity 0.2s, color 0.2s',
            }}
          >
            {isMuted ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="1" y1="1" x2="23" y2="23" />
                <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6" />
                <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </motion.button>

          {/* ── Creative Mode Toggle ── */}
          <ModeToggleSphere />
        </motion.div>

        {/* ── Hamburger (mobile) ── */}
        <motion.button
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(v => !v)}
          whileTap={shouldReduce ? {} : { scale: 0.9 }}
          style={{
            display: 'none', background: 'none', border: 'none',
            cursor: 'pointer', padding: '0.5rem', color: 'var(--color-text)',
          }}
          className="nav-hamburger"
        >
          <HamburgerIcon open={menuOpen} />
        </motion.button>
      </nav>

      {/* ── Mobile Menu — AnimatePresence height collapse ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
              background: 'rgba(10, 15, 30, 0.97)',
              backdropFilter: 'blur(12px)',
              borderTop: '1px solid var(--color-border)',
              overflow: 'hidden',
            }}
          >
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={e => handleNavClick(e, link.href)}
                  initial={{ opacity: 0, x: shouldReduce ? 0 : -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.22, ease: 'easeOut' }}
                  style={{
                    fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: 500,
                    color: currentActive === link.href.slice(1) ? 'var(--color-accent)' : 'var(--color-text)',
                    textDecoration: 'none',
                  }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href={SITE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: shouldReduce ? 0 : -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.04, duration: 0.22, ease: 'easeOut' }}
                style={{
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500,
                  color: 'var(--color-accent)', border: '1px solid var(--color-accent)',
                  borderRadius: '6px', padding: '0.6rem 1rem', textDecoration: 'none', textAlign: 'center',
                }}
              >
                Resume ↗
              </motion.a>

              {/* Mobile: Creative Mode toggle */}
              <motion.button
                onClick={toggleMode}
                initial={{ opacity: 0, x: shouldReduce ? 0 : -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (NAV_LINKS.length + 1) * 0.04, duration: 0.22, ease: 'easeOut' }}
                style={{
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
                  fontFamily: 'var(--font-body)', fontSize: '0.875rem', fontWeight: 500,
                  color: isCreative ? '#a78bfa' : 'var(--color-muted)',
                  background: isCreative ? 'rgba(124,58,237,0.1)' : 'transparent',
                  border: `1px solid ${isCreative ? 'rgba(124,58,237,0.35)' : 'var(--color-border)'}`,
                  borderRadius: '6px', padding: '0.6rem 1rem',
                  cursor: 'pointer', width: '100%',
                }}
              >
                <span>{isCreative ? '📊' : '🎨'}</span>
                <span>{isCreative ? 'Switch to DA Mode' : 'Switch to Creative Mode'}</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

/* ── Hamburger SVG — animates between hamburger and X ── */
function HamburgerIcon({ open }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {open ? (
        <>
          <line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="18" y1="4" x2="4"  y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <line x1="3" y1="6"  x2="19" y2="6"  stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="3" y1="11" x2="19" y2="11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="3" y1="16" x2="19" y2="16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
