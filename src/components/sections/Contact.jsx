// src/components/sections/Contact.jsx

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { useMotionVariants, staggerContainer, VIEW_CONFIG } from '../../hooks/useReveal'
import { about } from '../../data/about'
import { SOCIAL } from '../../data/constants'

/* ── Contact detail card — spring hover ── */
function ContactCard({ icon, label, value, href, shouldReduce }) {
  const hoverProps = shouldReduce ? {} : {
    whileHover: { y: -2, borderColor: 'rgba(56,189,248,0.4)' },
    transition: { type: 'spring', stiffness: 350, damping: 20 },
  }

  return (
    <motion.a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      {...hoverProps}
      style={{
        display: 'flex', alignItems: 'center', gap: '1rem',
        padding: '1rem 1.25rem', background: 'var(--color-surface)',
        border: '1px solid var(--color-border)', borderRadius: '10px',
        textDecoration: 'none',
      }}
    >
      <span style={{
        fontSize: '1.2rem', flexShrink: 0, width: '2.25rem', height: '2.25rem',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'rgba(56, 189, 248, 0.08)', borderRadius: '8px',
      }}>
        {icon}
      </span>
      <div>
        <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--color-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.15rem' }}>{label}</p>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.9rem', fontWeight: 500, color: 'var(--color-text)' }}>{value}</p>
      </div>
    </motion.a>
  )
}

/* ── Contact form ── */
function ContactForm({ shouldReduce }) {
  const [form, setForm]     = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')
  const { fadeRight } = useMotionVariants()

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  const handleSubmit = e => {
    e.preventDefault()
    const trimmedName    = form.name.trim()
    const trimmedEmail   = form.email.trim()
    const trimmedMessage = form.message.trim()
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return

    const subject = encodeURIComponent(`Portfolio Contact from ${trimmedName}`)
    const body    = encodeURIComponent(`Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`)
    window.location.href = `mailto:${SOCIAL.email}?subject=${subject}&body=${body}`
    setStatus('sent')
  }

  const handleReset = () => {
    setForm({ name: '', email: '', message: '' })
    setStatus('idle')
  }

  const inputStyle = {
    width: '100%', fontFamily: 'var(--font-body)', fontSize: '0.9rem',
    color: 'var(--color-text)', background: 'var(--color-surface)',
    border: '1px solid var(--color-border)', borderRadius: '8px',
    padding: '0.75rem 1rem', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box',
  }
  const labelStyle = {
    display: 'block', fontFamily: 'var(--font-body)', fontSize: '0.82rem',
    fontWeight: 500, color: 'var(--color-muted)', marginBottom: '0.35rem',
  }

  const successVariants = {
    hidden:  { opacity: 0, scale: shouldReduce ? 1 : 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] } },
    exit:    { opacity: 0, transition: { duration: 0.15 } },
  }

  return (
    <AnimatePresence mode="wait">
      {status === 'sent' ? (
        <motion.div
          key="success"
          variants={successVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          style={{
            padding: '2rem', background: 'rgba(52, 211, 153, 0.07)',
            border: '1px solid rgba(52, 211, 153, 0.25)', borderRadius: '12px', textAlign: 'center',
          }}
        >
          <p style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>✅</p>
          <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 600, fontSize: '1rem', color: '#34D399', marginBottom: '0.4rem' }}>Opening your mail client…</p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--color-muted)', marginBottom: '1.25rem' }}>
            If it didn't open, email me directly at{' '}
            <strong style={{ color: 'var(--color-accent)' }}>{SOCIAL.email}</strong>
          </p>
          <button
            type="button"
            onClick={handleReset}
            style={{
              fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 500,
              color: 'var(--color-text)', background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--color-border)', borderRadius: '6px',
              padding: '0.45rem 1rem', cursor: 'pointer',
            }}
          >
            Send another message ↺
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={handleSubmit}
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={VIEW_CONFIG}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}
        >
          <div>
            <label htmlFor="contact-name" style={labelStyle}>Name</label>
            <input id="contact-name" type="text" name="name" required autoComplete="name" placeholder="Your name"
              value={form.name} onChange={handleChange} style={inputStyle}
              onFocus={e => (e.target.style.borderColor = 'var(--color-accent)')}
              onBlur={e  => (e.target.style.borderColor = 'var(--color-border)')} />
          </div>
          <div>
            <label htmlFor="contact-email" style={labelStyle}>Email</label>
            <input id="contact-email" type="email" name="email" required autoComplete="email" spellCheck={false} placeholder="you@company.com"
              value={form.email} onChange={handleChange} style={inputStyle}
              onFocus={e => (e.target.style.borderColor = 'var(--color-accent)')}
              onBlur={e  => (e.target.style.borderColor = 'var(--color-border)')} />
          </div>
          <div>
            <label htmlFor="contact-message" style={labelStyle}>Message</label>
            <textarea id="contact-message" name="message" required rows={5} placeholder="Tell me about the opportunity…"
              value={form.message} onChange={handleChange}
              style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
              onFocus={e => (e.target.style.borderColor = 'var(--color-accent)')}
              onBlur={e  => (e.target.style.borderColor = 'var(--color-border)')} />
          </div>
          <motion.button
            type="submit"
            whileHover={shouldReduce ? {} : { scale: 1.03, opacity: 0.9 }}
            whileTap={shouldReduce ? {} : { scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{
              fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '0.9rem',
              color: '#0A0F1E', background: 'var(--color-accent)', border: 'none',
              borderRadius: '8px', padding: '0.8rem 1.5rem', cursor: 'pointer',
              alignSelf: 'flex-start', letterSpacing: '0.01em',
            }}
          >
            Send Message →
          </motion.button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}

export default function Contact() {
  const shouldReduce = useReducedMotion()
  const { fadeUp, fadeLeft } = useMotionVariants()
  const cardContainer = shouldReduce ? { hidden: {}, visible: {} } : staggerContainer(0.08, 0.1)

  return (
    <section id="contact" aria-labelledby="contact-heading"
      style={{ padding: '6rem 1rem 5rem', background: 'var(--color-surface)', borderTop: '1px solid var(--color-border)', overflow: 'hidden', width: '100%' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        {/* Section label */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
          style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.6rem' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-accent)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>04 / Contact</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--color-border)', maxWidth: '120px' }} />
        </motion.div>

        <motion.h2 id="contact-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
          style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 700, letterSpacing: '-0.02em', color: 'var(--color-text)', marginBottom: '0.75rem' }}>
          Let's Work Together
        </motion.h2>

        <motion.p variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
          style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--color-muted)', lineHeight: 1.7, maxWidth: '520px', marginBottom: '3rem', whiteSpace: 'pre-line' }}>
          {about.contactNote}
        </motion.p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '3rem', alignItems: 'start' }}>

          {/* Left: staggered contact cards */}
          <motion.div
            variants={cardContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEW_CONFIG}
            style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
          >
            <motion.div variants={fadeLeft}>
              <ContactCard icon="📧" label="Email" value={SOCIAL.email} href={`mailto:${SOCIAL.email}`} shouldReduce={shouldReduce} />
            </motion.div>
            <motion.div variants={fadeLeft}>
              <ContactCard icon="💼" label="LinkedIn" value="Connect on LinkedIn" href={SOCIAL.linkedin} shouldReduce={shouldReduce} />
            </motion.div>
            <motion.div variants={fadeLeft}>
              <ContactCard icon="🐙" label="GitHub" value="See my code" href={SOCIAL.github} shouldReduce={shouldReduce} />
            </motion.div>

            <motion.div variants={fadeLeft}>
              <div style={{
                marginTop: '0.5rem', padding: '0.85rem 1.1rem',
                background: 'rgba(52, 211, 153, 0.05)', border: '1px solid rgba(52, 211, 153, 0.2)',
                borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '0.6rem',
              }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34D399', flexShrink: 0, boxShadow: '0 0 6px #34D399' }} />
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: '#34D399', fontWeight: 500 }}>
                  Available for internships — {about.location}
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right: form */}
          <ContactForm shouldReduce={shouldReduce} />
        </div>

        {/* ── Footer strip ── */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEW_CONFIG}
          style={{ marginTop: '4rem', paddingTop: '1.5rem', borderTop: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-muted)', opacity: 0.6 }}>
            © {new Date().getFullYear()} {about.name}. Built with React + Vite.
          </p>
          <motion.a
            href="#hero"
            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            whileHover={shouldReduce ? {} : { color: 'var(--color-accent)', y: -2 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-muted)', textDecoration: 'none' }}
          >
            Back to top ↑
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
