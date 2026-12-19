// SPDX-FileCopyrightText: 2026 Antón Gómez López
//
// SPDX-License-Identifier: MIT

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import './i18n'
import App from './App.jsx'

const container = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Prerendered pages are English with the dark theme. Hydrate when the visitor
// will see exactly that; otherwise (another language, light theme, or the
// empty 404 shell) render from scratch to avoid hydration mismatches.
const prerendered = container.hasChildNodes()
const lang = localStorage.getItem('lang') || 'en'
const theme = localStorage.getItem('theme') || 'dark'

if (prerendered && lang === 'en' && theme === 'dark') {
  hydrateRoot(container, app)
} else {
  container.textContent = ''
  createRoot(container).render(app)
}
