// src/components/three/HeroScene.jsx
import { Suspense, lazy } from 'react'
import HeroSceneFallback from './HeroSceneFallback'

const ScrollConstellation = lazy(() => import('./ScrollConstellation'))

export default function HeroScene() {
  return (
    <Suspense fallback={<HeroSceneFallback />}>
      <ScrollConstellation
        activeIndex={0}
        activeSection="hero"
        interactionEnabled={false}
      />
    </Suspense>
  )
}