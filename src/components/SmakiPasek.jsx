import { SMAKI } from '../data/konfigurator'
import './SmakiPasek.css'

// Przewijający się pasek ze smakami (dane wspólne z konfiguratorem tortu).
export default function SmakiPasek() {
  const items = SMAKI.map(s => (
    <span className="pasek-item" key={s.id}>
      <span className="pasek-kropka" style={{ background: s.cream }} />
      {s.label}
      <span className="pasek-gwiazdka" aria-hidden="true">✦</span>
    </span>
  ))

  return (
    <div className="pasek" aria-label={`Smaki: ${SMAKI.map(s => s.label).join(', ')}`} role="region">
      <div className="pasek-wstega">
        <div className="pasek-tor" aria-hidden="true">
          <div className="pasek-grupa">{items}</div>
          <div className="pasek-grupa">{items}</div>
        </div>
      </div>
    </div>
  )
}
