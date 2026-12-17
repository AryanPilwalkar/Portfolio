// src/utils/audioFx.js
// Native Web Audio API synthesizer for futuristic sci-fi sound design
// Zero external audio files needed; 100% synthesized in real time.

let audioCtx = null
let isGlobalMuted = false

if (typeof window !== 'undefined') {
  isGlobalMuted = localStorage.getItem('portfolioAudioMuted') === 'true'
}

export function setAudioMuted(muted) {
  isGlobalMuted = muted
  if (typeof window !== 'undefined') {
    localStorage.setItem('portfolioAudioMuted', String(muted))
  }
}

export function getAudioMuted() {
  return isGlobalMuted
}

function getAudioContext() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (AudioContextClass) {
      audioCtx = new AudioContextClass()
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

// ── 1. Tactile UI Cyber-Click (Buttons, Links, Resume) ───────────────────────
export function playUiClickSound() {
  if (isGlobalMuted) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(1400, now)
    osc.frequency.exponentialRampToValueAtTime(700, now + 0.04)

    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(1200, now)

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.006)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05)

    osc.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.06)
  } catch {
    // Ignore
  }
}

// ── 2. Subtle Glass Ping on 3D Node Hover ───────────────────────────────────
export function playNodeHoverPing() {
  if (isGlobalMuted) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    // Pure crystal harmonic tone
    osc.frequency.setValueAtTime(1760, now) // A6 harmonic

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.01)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.13)
  } catch {
    // Ignore
  }
}

// ── 3. Holographic Card Expansion on Node Select ────────────────────────────
export function playCardSelectSound() {
  if (isGlobalMuted) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()

    osc.type = 'sine'
    // Ascending dual harmonic
    osc.frequency.setValueAtTime(520, now)
    osc.frequency.exponentialRampToValueAtTime(1040, now + 0.18)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(1800, now)

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.25)

    osc.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.28)
  } catch {
    // Ignore
  }
}

// ── 4. Gravitational Vortex Distortion Hum & Release ────────────────────────
export function playGravitationalVortexSound(isPulling = true) {
  if (isGlobalMuted) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()

    if (isPulling) {
      // Deep gravitational suction pull (180Hz down to 50Hz with resonance)
      osc.type = 'sine'
      osc.frequency.setValueAtTime(180, now)
      osc.frequency.exponentialRampToValueAtTime(50, now + 0.45)

      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(320, now)

      gain.gain.setValueAtTime(0.001, now)
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.08)
      gain.gain.exponentialRampToValueAtTime(0.03, now + 0.45)
    } else {
      // Gravitational bounce & release pulse (60Hz rising to 320Hz)
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(60, now)
      osc.frequency.exponentialRampToValueAtTime(320, now + 0.3)

      filter.type = 'bandpass'
      filter.frequency.setValueAtTime(450, now)

      gain.gain.setValueAtTime(0.001, now)
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.04)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38)
    }

    osc.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.46)
  } catch {
    // Ignore
  }
}

// ── 5. Section Scroll Milestone Warp Chime ──────────────────────────────────
export function playSectionMilestoneSound(sectionIndex = 0) {
  if (isGlobalMuted) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    // Scale notes: D4, F#4, A4, C#5, E5
    const freqs = [293.66, 369.99, 440.0, 554.37, 659.25]
    const baseFreq = freqs[sectionIndex % freqs.length]

    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'triangle'
    osc.frequency.setValueAtTime(baseFreq, now)
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.5, now + 0.2)

    gain.gain.setValueAtTime(0.001, now)
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45)

    osc.connect(gain)
    gain.connect(ctx.destination)

    osc.start(now)
    osc.stop(now + 0.5)
  } catch {
    // Ignore
  }
}

// ── 6. Synthesize rising sci-fi reactor boot hum ────────────────────────────
export function playReactorHum(progress = 0) {
  if (isGlobalMuted) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()

    osc.type = 'sine'
    const freq = 80 + progress * 1.6
    osc.frequency.setValueAtTime(freq, ctx.currentTime)

    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(250 + progress * 8, ctx.currentTime)

    gain.gain.setValueAtTime(0.001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.04, ctx.currentTime + 0.05)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2)

    osc.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + 0.22)
  } catch {
    // Ignore
  }
}

// ── 7. Synthesize system ready chime ────────────────────────────────────────
export function playSystemReadyChime() {
  if (isGlobalMuted) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime
    const notes = [440, 659.25, 880] // A4, E5, A5 harmonic triad

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()

      osc.type = 'triangle'
      osc.frequency.setValueAtTime(freq, now + idx * 0.08)

      gain.gain.setValueAtTime(0.001, now + idx * 0.08)
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.03)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.6)

      osc.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now + idx * 0.08)
      osc.stop(now + idx * 0.08 + 0.65)
    })
  } catch {
    // Ignore
  }
}

// ── 8. Synthesize Hyperspace Warp Boom & Whoosh ──────────────────────────────
export function playHyperspaceWarpSound(toCreative = true) {
  if (isGlobalMuted) return
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    const now = ctx.currentTime

    // 1. Sub-bass rumble boom
    const subOsc = ctx.createOscillator()
    const subGain = ctx.createGain()
    subOsc.type = 'sine'
    subOsc.frequency.setValueAtTime(toCreative ? 60 : 120, now)
    subOsc.frequency.exponentialRampToValueAtTime(toCreative ? 220 : 45, now + 0.6)

    subGain.gain.setValueAtTime(0.001, now)
    subGain.gain.exponentialRampToValueAtTime(0.12, now + 0.12)
    subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75)

    subOsc.connect(subGain)
    subGain.connect(ctx.destination)
    subOsc.start(now)
    subOsc.stop(now + 0.8)

    // 2. High-speed dimensional whoosh (filtered white noise)
    const bufferSize = ctx.sampleRate * 0.8
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const output = noiseBuffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1
    }

    const whiteNoise = ctx.createBufferSource()
    whiteNoise.buffer = noiseBuffer

    const noiseFilter = ctx.createBiquadFilter()
    noiseFilter.type = 'bandpass'
    noiseFilter.Q.value = 3.5

    if (toCreative) {
      noiseFilter.frequency.setValueAtTime(400, now)
      noiseFilter.frequency.exponentialRampToValueAtTime(3200, now + 0.45)
    } else {
      noiseFilter.frequency.setValueAtTime(2800, now)
      noiseFilter.frequency.exponentialRampToValueAtTime(300, now + 0.45)
    }

    const noiseGain = ctx.createGain()
    noiseGain.gain.setValueAtTime(0.001, now)
    noiseGain.gain.exponentialRampToValueAtTime(0.08, now + 0.18)
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.7)

    whiteNoise.connect(noiseFilter)
    noiseFilter.connect(noiseGain)
    noiseGain.connect(ctx.destination)

    whiteNoise.start(now)
    whiteNoise.stop(now + 0.75)
  } catch {
    // Ignore
  }
}

export function playModeSwitchSound(toCreative = true) {
  playHyperspaceWarpSound(toCreative)
}
