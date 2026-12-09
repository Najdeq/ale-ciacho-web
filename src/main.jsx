import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Śledzenie kliknięć w kontakt (telefon, WhatsApp, Instagram, Facebook) jako zdarzenia GA4.
document.addEventListener('click', e => {
  const link = e.target.closest && e.target.closest('a[href]')
  if (!link || typeof window.gtag !== 'function') return
  const href = link.getAttribute('href') || ''
  let name = null
  if (href.startsWith('tel:')) name = 'click_phone'
  else if (href.includes('wa.me')) name = 'click_whatsapp'
  else if (href.includes('instagram.com')) name = 'click_instagram'
  else if (href.includes('facebook.com')) name = 'click_facebook'
  if (name) window.gtag('event', name, { link_url: href })
})

// Strona jest wstępnie wyrenderowana do HTML przy budowaniu (scripts/prerender.mjs),
// więc Google widzi treść bez JavaScriptu. Tu React przejmuje ją i renderuje na nowo.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
