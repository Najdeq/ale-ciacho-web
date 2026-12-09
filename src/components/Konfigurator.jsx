import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import CakePreview from './CakePreview'
import {
  OKAZJE,
  PIETRA,
  PORCJE_MIN,
  PORCJE_MAX,
  SMAKI,
  SMAKI_NA_PIETRO,
  KOLORY,
  DODATKI,
  FIGURKI,
  wycena,
  pietraDla,
} from '../data/konfigurator'
import './Konfigurator.css'

const smakById = id => SMAKI.find(s => s.id === id)

// Nazwa piętra w zakładkach i w opisie zamówienia
function nazwaPietra(i, n) {
  if (i === 0) return 'Dolne'
  if (i === n - 1) return 'Górne'
  if (n === 3) return 'Środkowe'
  return i === 1 ? 'Drugie' : 'Trzecie'
}

// Kropka z dwoma kolorami kremu (do przycisków i plakietki)
const kropka = (a, b = a) => ({ background: `linear-gradient(135deg, ${a.cream} 50%, ${b.cream} 50%)` })

const plural = (n, one, few, many) => {
  if (n === 1) return one
  const d = n % 10
  const t = n % 100
  return d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many
}

export default function Konfigurator() {
  const [ref, inView] = useInView()
  const [okazja, setOkazja] = useState('urodziny')
  const [porcje, setPorcje] = useState(20)
  const [pietra, setPietra] = useState(2)
  // Para smaków dla każdego piętra (max 4 piętra). Gdy „rozne” = false, wszystkie piętra mają parę z indeksu 0.
  const [pary, setPary] = useState([
    ['kinder', 'pistacja'],
    ['ferrero', 'malina'],
    ['wanilia', 'truskawka'],
    ['czekolada', 'wisnia'],
  ])
  const [rozne, setRozne] = useState(false)
  const [zakladka, setZakladka] = useState(0)
  const [kolor, setKolor] = useState('roz')
  const [dodatki, setDodatki] = useState(OKAZJE[0].domyslne)
  const [napis, setNapis] = useState('')
  const [cyfra, setCyfra] = useState('')
  const [figurka, setFigurka] = useState('jednorozec')

  const okazjaObj = OKAZJE.find(o => o.id === okazja)
  const kolorObj = KOLORY.find(k => k.id === kolor)
  const wieleSmakow = rozne && pietra > 1
  const aktywna = wieleSmakow ? Math.min(zakladka, pietra - 1) : 0
  const paryPieter = Array.from({ length: pietra }, (_, i) => (wieleSmakow ? pary[i] : pary[0]))
  const wybrane = [...new Set(paryPieter.flat())]
  const kompletne = paryPieter.every(p => p.length === SMAKI_NA_PIETRO)
  // do rysunku: zawsze dwa obiekty smaku na piętro (przy niepełnym wyborze dublujemy)
  const paryObj = paryPieter.map(p => {
    const objs = p.map(smakById)
    if (objs.length === 0) return [smakById('wanilia'), smakById('wanilia')]
    return objs.length === 1 ? [objs[0], objs[0]] : objs
  })
  const opisSmakow = paryPieter.map(p => p.map(id => smakById(id).label).join(' + '))
  const cena = wycena({ porcje, pietra, smaki: wybrane, dodatki })
  const napisNaTorcie = napis.trim() || okazjaObj.topper || 'Twój napis'
  const cyfraNaTorcie = cyfra.trim() || (okazja === 'dziecko' ? '5' : '18')
  const figurkaObj = FIGURKI.find(f => f.id === figurka)
  const dostepneDodatki = okazjaObj.dekoracje.map(id => DODATKI.find(d => d.id === id))

  // Każda okazja ma własny zestaw dekoracji – po zmianie okazji tort „przebiera się”.
  const wybierzOkazje = id => {
    const o = OKAZJE.find(x => x.id === id)
    setOkazja(id)
    setDodatki(o.domyslne)
  }

  const zmienPorcje = value => {
    const v = Number(value)
    setPorcje(v)
    const tier = PIETRA.find(p => p.n === pietra)
    if (v > tier.max || v < tier.min) setPietra(pietraDla(v))
  }

  const zmienPietra = n => {
    const tier = PIETRA.find(p => p.n === n)
    setPietra(n)
    setPorcje(p => Math.min(Math.max(p, tier.min), tier.max))
  }

  const wybierzSmak = id => {
    const idx = aktywna
    setPary(prev => {
      const next = prev.map(p => [...p])
      const cur = next[idx]
      if (cur.includes(id)) next[idx] = cur.filter(x => x !== id)
      else next[idx] = cur.length >= SMAKI_NA_PIETRO ? [cur[cur.length - 1], id] : [...cur, id]
      return next
    })
  }

  const przelaczRozne = on => {
    // włączając różne smaki, każde piętro startuje z obecnej pary – nic się nagle nie zmienia
    if (on) setPary(prev => prev.map(() => [...prev[0]]))
    setRozne(on)
    setZakladka(0)
  }

  const toggle = id => setDodatki(d => (d.includes(id) ? d.filter(x => x !== id) : [...d, id]))

  const wyslij = () => {
    const extras = dostepneDodatki
      .filter(d => dodatki.includes(d.id))
      .map(d => {
        if (d.id === 'figurka') return `figurka cukrowa (${figurkaObj.label.toLowerCase()})`
        if (d.id === 'cyfra') return `cyfra „${cyfraNaTorcie}”`
        return d.label.toLowerCase()
      })
    const lines = [
      'Tort zaprojektowany w konfiguratorze na stronie:',
      `• Okazja: ${okazjaObj.label}`,
      `• Wielkość: ${porcje} porcji, ${pietra} ${plural(pietra, 'piętro', 'piętra', 'pięter')}`,
      ...(wieleSmakow
        ? opisSmakow.map((s, i) => `• Smaki – ${nazwaPietra(i, pietra).toLowerCase()} piętro: ${s}`)
        : [`• Smaki: ${opisSmakow[0]}`]),
      `• Kolor: ${kolorObj.label}`,
      `• Dekoracje: ${extras.length ? extras.join(', ') : 'bez dekoracji'}`,
      ...(dodatki.includes('napis') ? [`• Napis na topperze: ${napisNaTorcie}`] : []),
      `• Wycena orientacyjna: ${cena.od}–${cena.do} zł`,
      '',
      'Dodatkowe życzenia / inspiracje: ',
    ]
    window.dispatchEvent(
      new CustomEvent('ac:prefill-contact', {
        detail: { occasion: okazjaObj.formValue, guests: String(porcje), message: lines.join('\n') },
      }),
    )
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'configurator_submit', {
        occasion: okazjaObj.formValue,
        portions: porcje,
        tiers: pietra,
        flavor: wybrane.join(','),
        value: cena.od,
        currency: 'PLN',
      })
    }
    document.getElementById('kontakt')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="konfigurator" className="konf">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="konf-kicker">Konfigurator</p>
          <h2 className="section-title">Zaprojektuj swój tort</h2>
          <div className="divider" />
          <p className="section-subtitle">
            Wybierz okazję, wielkość, smak i dekoracje – zobacz, jak może wyglądać Twój tort i ile mniej więcej kosztuje
          </p>
        </motion.div>

        <div className="konf-grid">
          <div className="konf-preview">
            <div className="konf-stage">
              <span className="konf-sparkle s1">✦</span>
              <span className="konf-sparkle s2">✧</span>
              <span className="konf-sparkle s3">✦</span>
              <CakePreview
                pietra={pietra}
                kolor={kolorObj}
                pary={paryObj}
                dodatki={dodatki}
                napis={napisNaTorcie}
                cyfra={cyfraNaTorcie}
                figurka={figurkaObj.emoji}
              />
              <span className="konf-flavor-tag">
                <span className="konf-flavor-dot" style={kropka(...paryObj[0])} />
                {wieleSmakow ? `${wybrane.length} ${plural(wybrane.length, 'smak', 'smaki', 'smaków')} na ${pietra} piętrach` : opisSmakow[0]}
              </span>
            </div>

            <div className="konf-price">
              <div>
                <div className="konf-price-label">Wycena orientacyjna</div>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={`${cena.od}-${cena.do}`}
                    className="konf-price-value"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.25 }}
                  >
                    {cena.od}–{cena.do} zł
                  </motion.div>
                </AnimatePresence>
                <div className="konf-price-meta">
                  {porcje} porcji · {pietra} {plural(pietra, 'piętro', 'piętra', 'pięter')}
                </div>
              </div>
              <button
                type="button"
                className="btn-primary konf-cta"
                onClick={wyslij}
                disabled={!kompletne}
                title={kompletne ? undefined : 'Wybierz po 2 smaki na każde piętro'}
              >
                {kompletne ? 'Zapytaj o ten tort ✦' : 'Wybierz 2 smaki'}
              </button>
            </div>
            <p className="konf-note">
              To wstępna wycena. Dokładną cenę podam po rozmowie – zależy od projektu i dekoracji.
            </p>
          </div>

          <div className="konf-controls">
            <fieldset className="konf-group">
              <legend>1. Okazja</legend>
              <div className="konf-chips">
                {OKAZJE.map(o => (
                  <button
                    type="button"
                    key={o.id}
                    className={`konf-chip${okazja === o.id ? ' is-on' : ''}`}
                    aria-pressed={okazja === o.id}
                    onClick={() => wybierzOkazje(o.id)}
                  >
                    <span aria-hidden="true">{o.emoji}</span> {o.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="konf-group">
              <legend>2. Wielkość</legend>
              <div className="konf-range-row">
                <label htmlFor="konf-porcje" className="konf-range-label">
                  Liczba porcji
                </label>
                <span className="konf-range-value">{porcje}</span>
              </div>
              <input
                id="konf-porcje"
                type="range"
                min={PORCJE_MIN}
                max={PORCJE_MAX}
                step="1"
                value={porcje}
                onChange={e => zmienPorcje(e.target.value)}
                className="konf-range"
                style={{ '--fill': `${((porcje - PORCJE_MIN) / (PORCJE_MAX - PORCJE_MIN)) * 100}%` }}
              />
              <div className="konf-tiers" role="group" aria-label="Liczba pięter">
                {PIETRA.map(p => (
                  <button
                    type="button"
                    key={p.n}
                    className={`konf-tier${pietra === p.n ? ' is-on' : ''}`}
                    aria-pressed={pietra === p.n}
                    onClick={() => zmienPietra(p.n)}
                  >
                    <span className="konf-tier-icon" aria-hidden="true">
                      {Array.from({ length: p.n }, (_, i) => (
                        <i key={i} style={{ width: `${100 - i * 18}%` }} />
                      ))}
                    </span>
                    <span className="konf-tier-label">{p.label}</span>
                    <span className="konf-tier-sub">
                      {p.min}–{p.max} porcji
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="konf-group">
              <legend>3. Smaki</legend>
              <p className="konf-hint">
                Tort ma zawsze 2 smaki na piętro{pietra > 1 ? ' – każde piętro może mieć inną parę' : ''}.
              </p>

              {pietra > 1 && (
                <label className="konf-switch">
                  <input type="checkbox" checked={rozne} onChange={e => przelaczRozne(e.target.checked)} />
                  <span className="konf-switch-track" aria-hidden="true" />
                  Każde piętro w innym smaku
                </label>
              )}

              {wieleSmakow && (
                <div className="konf-tabs" role="tablist" aria-label="Piętro">
                  {paryPieter.map((p, i) => (
                    <button
                      type="button"
                      role="tab"
                      key={i}
                      aria-selected={aktywna === i}
                      className={`konf-tab${aktywna === i ? ' is-on' : ''}${p.length < SMAKI_NA_PIETRO ? ' is-missing' : ''}`}
                      onClick={() => setZakladka(i)}
                    >
                      {nazwaPietra(i, pietra)}
                      <span className="konf-flavor-dot" style={kropka(...paryObj[i])} aria-hidden="true" />
                    </button>
                  ))}
                </div>
              )}

              <div className="konf-pick-status" aria-live="polite">
                {wieleSmakow ? `${nazwaPietra(aktywna, pietra)} piętro: ` : ''}
                wybrane <strong>{paryPieter[aktywna].length}/{SMAKI_NA_PIETRO}</strong>
                {paryPieter[aktywna].length > 0 && <> – {opisSmakow[aktywna]}</>}
              </div>

              <div className="konf-chips">
                {SMAKI.map(s => {
                  const on = paryPieter[aktywna].includes(s.id)
                  return (
                    <button
                      type="button"
                      key={s.id}
                      className={`konf-chip${on ? ' is-on' : ''}`}
                      aria-pressed={on}
                      onClick={() => wybierzSmak(s.id)}
                    >
                      <span className="konf-flavor-dot" aria-hidden="true" style={kropka(s)} />
                      {s.label}
                      {s.extra > 0 && <small>premium</small>}
                    </button>
                  )
                })}
              </div>
            </fieldset>

            <fieldset className="konf-group">
              <legend>4. Kolor przewodni</legend>
              <div className="konf-swatches">
                {KOLORY.map(k => (
                  <button
                    type="button"
                    key={k.id}
                    className={`konf-swatch${kolor === k.id ? ' is-on' : ''}`}
                    aria-pressed={kolor === k.id}
                    aria-label={k.label}
                    title={k.label}
                    onClick={() => setKolor(k.id)}
                    style={{ background: `linear-gradient(135deg, ${k.hex}, ${k.shade})` }}
                  />
                ))}
                <span className="konf-swatch-name">{kolorObj.label}</span>
              </div>
            </fieldset>

            <fieldset className="konf-group">
              <legend>5. Dekoracje</legend>
              <p className="konf-hint">Propozycje dopasowane do okazji: {okazjaObj.label.toLowerCase()}.</p>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={okazja}
                  className="konf-chips"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {dostepneDodatki.map(d => (
                    <button
                      type="button"
                      key={d.id}
                      className={`konf-chip konf-chip--extra${dodatki.includes(d.id) ? ' is-on' : ''}`}
                      aria-pressed={dodatki.includes(d.id)}
                      onClick={() => toggle(d.id)}
                    >
                      <span aria-hidden="true">{d.id === 'figurka' ? figurkaObj.emoji : d.emoji}</span> {d.label}
                      <small>{d.price ? `+${d.price} zł` : 'gratis'}</small>
                    </button>
                  ))}
                </motion.div>
              </AnimatePresence>

              <AnimatePresence initial={false}>
                {dodatki.includes('figurka') && dostepneDodatki.some(d => d.id === 'figurka') && (
                  <motion.div
                    key="figurka"
                    className="konf-napis"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <span className="konf-sub-label">Jaka figurka?</span>
                    <div className="konf-figurki">
                      {FIGURKI.map(f => (
                        <button
                          type="button"
                          key={f.id}
                          className={`konf-figurka${figurka === f.id ? ' is-on' : ''}`}
                          aria-pressed={figurka === f.id}
                          aria-label={f.label}
                          title={f.label}
                          onClick={() => setFigurka(f.id)}
                        >
                          {f.emoji}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
                {dodatki.includes('cyfra') && dostepneDodatki.some(d => d.id === 'cyfra') && (
                  <motion.div
                    key="cyfra"
                    className="konf-napis"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label htmlFor="konf-cyfra">Która to rocznica?</label>
                    <input
                      id="konf-cyfra"
                      type="text"
                      inputMode="numeric"
                      maxLength={3}
                      placeholder={cyfraNaTorcie}
                      value={cyfra}
                      onChange={e => setCyfra(e.target.value.replace(/\D/g, ''))}
                    />
                  </motion.div>
                )}
                {dodatki.includes('napis') && (
                  <motion.div
                    key="napis"
                    className="konf-napis"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label htmlFor="konf-napis">
                      {okazja === 'wesele' ? 'Inicjały lub imiona na topperze' : 'Napis na topperze'}
                    </label>
                    <input
                      id="konf-napis"
                      type="text"
                      maxLength={20}
                      placeholder={okazjaObj.topper || 'np. Ania 18'}
                      value={napis}
                      onChange={e => setNapis(e.target.value)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </fieldset>
          </div>
        </div>
      </div>
    </section>
  )
}
