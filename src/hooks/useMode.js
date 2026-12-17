// src/hooks/useMode.js

import { useContext } from 'react'
import { ModeContext } from '../context/modeContextInstance'

export function useMode() {
  const ctx = useContext(ModeContext)
  if (!ctx) throw new Error('useMode must be used inside ModeProvider')
  return ctx
}
