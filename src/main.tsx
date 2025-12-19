import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { PortafolioApp } from './PortafolioApp.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PortafolioApp />
  </StrictMode>,
)
