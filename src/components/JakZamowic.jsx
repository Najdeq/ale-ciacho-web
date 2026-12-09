import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from 'framer-motion'
import './JakZamowic.css'

const KROKI = [
  {
    ikona: '💬',
    tytul: 'Zapytanie',
    tekst: 'Napisz przez formularz, zadzwoń albo wyślij wiadomość na WhatsApp. Podaj datę, okazję i liczbę gości — najlepiej 2–3 tygodnie wcześniej.',
  },
  {
    ikona: '✏️',
    tytul: 'Projekt i smaki',
    tekst: 'Razem ustalamy wygląd tortu, smaki i liczbę porcji. Możesz podesłać inspiracje albo zaprojektować tort w konfiguratorze.',
    link: { href: '#konfigurator', label: 'Zaprojektuj tort' },
  },
  {
    ikona: '📅',
    tytul: 'Wycena i termin',
    tekst: 'Dostajesz wycenę i potwierdzenie terminu. Od tej chwili Twój tort ma swoje miejsce w kalendarzu.',
  },
  {
    ikona: '🎂',
    tytul: 'Odbiór tortu',
    tekst: 'Tort powstaje ze świeżych składników tuż przed Twoim wydarzeniem. Odbierasz go w umówionym terminie — szczegóły ustalamy indywidualnie.',
  },
]

export default function JakZamowic() {
  const listRef = useRef(null)
  const dotRefs = useRef([])
  const reduce = useReducedMotion()
  const [progi, setProgi] = useState([0.05, 0.35, 0.65, 0.95])
  const [aktywne, setAktywne] = useState(0)

  // Linia rysuje się, gdy lista przesuwa się przez środek ekranu.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start center', 'end center'] })
  const linia = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })

  // Gdzie na linii leży każda kropka (0–1) — od tego zależy, kiedy krok się „zapala”.
  useEffect(() => {
    const zmierz = () => {
      const list = listRef.current
      if (!list) return
      const box = list.getBoundingClientRect()
      const h = box.height || 1
      setProgi(dotRefs.current.map(d => {
        if (!d) return 1
        const r = d.getBoundingClientRect()
        return (r.top + r.height / 2 - box.top) / h
      }))
    }
    zmierz()
    window.addEventListener('resize', zmierz)
    return () => window.removeEventListener('resize', zmierz)
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', v => {
    if (reduce) return
    const n = progi.filter(p => v >= p - 0.02).length
    setAktywne(a => (a === n ? a : n))
  })

  return (
    <section id="jak-zamowic" className="jak">
      <div className="container">
        <p className="jak-kicker">Krok po kroku</p>
        <h2 className="section-title">Jak zamówić tort?</h2>
        <div className="divider" />
        <p className="section-subtitle">Od pierwszej wiadomości do pierwszego kawałka — tylko 4 kroki</p>

        <div className="jak-os" ref={listRef}>
          <div className="jak-linia" aria-hidden="true">
            <motion.div className="jak-linia-wypelnienie" style={{ scaleY: reduce ? 1 : linia }} />
          </div>

          <ol className="jak-lista">

          {KROKI.map((k, i) => {
            const on = reduce || i < aktywne
            return (
              <li key={k.tytul} className={`jak-krok ${i % 2 ? 'jak-krok--prawy' : 'jak-krok--lewy'} ${on ? 'is-on' : ''}`}>
                <div className="jak-kropka" ref={el => { dotRefs.current[i] = el }} aria-hidden="true">
                  <span>{i + 1}</span>
                </div>
                <div className="jak-karta">
                  <span className="jak-ikona" aria-hidden="true">{k.ikona}</span>
                  <h3>
                    <span className="jak-nr">Krok {i + 1}</span>
                    {k.tytul}
                  </h3>
                  <p>{k.tekst}</p>
                  {k.link && <a href={k.link.href} className="jak-link">{k.link.label} →</a>}
                </div>
              </li>
            )
          })}
          </ol>
        </div>

        <div className="jak-cta">
          <a href="#kontakt" className="btn-primary">Zacznij od kroku 1</a>
        </div>
      </div>
    </section>
  )
}
