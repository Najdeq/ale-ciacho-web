import { useEffect, useState } from 'react'
import './CookieConsent.css'

const KEY = 'ac_consent'

function readChoice() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}

function applyChoice(value) {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    // brak dostępu do localStorage – zgoda obowiązuje do końca wizyty
  }
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      ad_storage: value,
      ad_user_data: value,
      ad_personalization: value,
      analytics_storage: value,
    })
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Baner pojawia się chwilę po załadowaniu, żeby nie spowalniać pierwszego wyświetlenia strony.
    const timer = setTimeout(() => {
      if (!readChoice()) setVisible(true)
    }, 600)
    const reopen = () => setVisible(true)
    window.addEventListener('ac:open-cookie-settings', reopen)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('ac:open-cookie-settings', reopen)
    }
  }, [])

  if (!visible) return null

  const choose = value => {
    applyChoice(value)
    setVisible(false)
  }

  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Zgoda na pliki cookie">
      <p>
        Używam plików cookie Google Analytics, żeby wiedzieć, jak klienci trafiają na stronę.
        Możesz się zgodzić albo odmówić – strona działa tak samo.{' '}
        <a href="/polityka-prywatnosci.html">Polityka prywatności</a>
      </p>
      <div className="cookie-actions">
        <button type="button" className="cookie-btn cookie-btn--ghost" onClick={() => choose('denied')}>
          Odrzucam
        </button>
        <button type="button" className="cookie-btn cookie-btn--primary" onClick={() => choose('granted')}>
          Akceptuję
        </button>
      </div>
    </div>
  )
}
