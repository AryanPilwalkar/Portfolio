// src/main.jsx
import { StrictMode }   from 'react'
import { createRoot }   from 'react-dom/client'
import { ModeProvider } from './context/ModeContext'
import App              from './App'
import InsightCursor    from './components/cursor/InsightCursor'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ModeProvider>
      {/*
        InsightCursor is here — above App — so it is never
        clipped by any layout container. Its position:fixed
        + zIndex:99999 guarantees visibility above Canvas.
      */}
      <InsightCursor />
      <App />
    </ModeProvider>
  </StrictMode>
)