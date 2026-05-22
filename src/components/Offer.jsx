import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import './Offer.css'

const offers = [
  {
    icon: '🎂',
    title: 'Torty na zamówienie',
    desc: 'Każdy tort to unikalne dzieło — weselne, urodzinowe, komunijne. Projektuję i realizuję od podstaw według Twoich wskazówek.',
    tags: ['Ślubne', 'Urodzinowe', 'Dla dzieci', 'Komunijne'],
    accent: '#f8bbd0',
  },
  {
    icon: '🍰',
    title: 'Słodkie stoły',
    desc: 'Wyjątkowe aranżacje słodkich stołów na wesela, przyjęcia i eventy. Skomponuję dla Ciebie spójną, piękną całość.',
    tags: ['Wesela', 'Przyjęcia', 'Eventy', 'Chrzciny'],
    accent: '#e1bee7',
  },
  {
    icon: '🧁',
    title: 'Babeczki & inne',
    desc: 'Babeczki, cakepops, makaroniki i inne słodkości na każdą okazję. Idealne jako upominki lub uzupełnienie słodkiego stołu.',
    tags: ['Babeczki', 'Cakepops', 'Makaroniki', 'Muffinki'],
    accent: '#b2dfdb',
  },
]

export default function Offer() {
  const [ref, inView] = useInView()

  return (
    <section id="oferta" className="offer">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="offer-kicker">Co robię</p>
          <h2 className="section-title">Moja oferta</h2>
          <div className="divider" />
          <p className="section-subtitle">Każde zamówienie jest wyjątkowe — dopasowane do Twoich potrzeb i marzeń</p>
        </motion.div>

        <div className="offer-grid">
          {offers.map((o, i) => (
            <motion.div
              key={o.title}
              className="offer-card"
              style={{ '--accent': o.accent }}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className="offer-icon">{o.icon}</div>
              <h3>{o.title}</h3>
              <p>{o.desc}</p>
              <div className="offer-tags">
                {o.tags.map(t => <span key={t}>{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
