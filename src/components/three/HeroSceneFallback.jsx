// src/components/three/HeroSceneFallback.jsx

export default function HeroSceneFallback() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        background: '#050510',
      }}
    >
      {/* Deep radial gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 70% 60% at 75% 50%, rgba(124,58,237,0.18) 0%, transparent 70%),' +
            'radial-gradient(ellipse 40% 40% at 20% 80%, rgba(56,189,248,0.08) 0%, transparent 60%)',
        }}
      />

      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(124,58,237,0.06) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(124,58,237,0.06) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage:
            'radial-gradient(ellipse 80% 80% at 75% 40%, black 30%, transparent 80%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 80% at 75% 40%, black 30%, transparent 80%)',
        }}
      />

      {/* Glow orb */}
      <div
        style={{
          position: 'absolute',
          right: '12%',
          top: '50%',
          transform: 'translateY(-50%)',
          width: 'min(420px, 45vw)',
          height: 'min(420px, 45vw)',
          borderRadius: '50%',
          background:
            'radial-gradient(circle, rgba(124,58,237,0.12) 0%, rgba(124,58,237,0.04) 50%, transparent 70%)',
          filter: 'blur(1px)',
        }}
      />
    </div>
  )
}