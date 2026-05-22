import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import './Pricing.css'

const plans = [
  {
    name: 'Podstawowy',
    subtitle: 'Klasyczny tort',
    price: 'od 150 zł',
    features: [
      'Tort 1-piętrowy',
      'Do 10 porcji',
      'Prosta dekoracja',
      'Wybór smaku i nadzienia',
      '2 tygodnie realizacji',
    ],
    accent: '#f8bbd0',
    cta: 'Zamów',
  },
  {
    name: 'Artystyczny',
    subtitle: 'Najpopularniejszy',
    price: 'od 280 zł',
    features: [
      'Tort 2-piętrowy',
      'Do 30 porcji',
      'Ręczne dekoracje',
      'Projekt na zamówienie',
      'Konsultacja online',
      '3 tygodnie realizacji',
    ],
    accent: '#ce93d8',
    popular: true,
    cta: 'Zamów',
  },
  {
    name: 'Premium',
    subtitle: 'Na wyjątkowe okazje',
    price: 'od 500 zł',
    features: [
      'Tort wielopiętrowy',
      'Powyżej 50 porcji',
      'Figurki cukrowe',
      'Indywidualny projekt',
      'Konsultacja + wizja',
      'Dostawa na terenie Poznania',
    ],
    accent: '#80cbc4',
    cta: 'Zapytaj o wycenę',
  },
]

export default function Pricing() {
  const [ref, inView] = useInView()

  return (
    <section id="cennik" className="pricing">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="pricing-kicker">Cennik</p>
          <h2 className="section-title">Ile to kosztuje?</h2>
          <div className="divider" />
          <p className="section-subtitle">
            Ceny są orientacyjne — ostateczna wycena zależy od projektu i wielkości
          </p>
        </motion.div>

        <div className="pricing-grid">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              className={`pricing-card ${p.popular ? 'popular' : ''}`}
              style={{ '--accent': p.accent }}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              {p.popular && <div className="popular-badge">Najpopularniejszy</div>}
              <div className="pricing-top">
                <h3>{p.name}</h3>
                <p className="pricing-sub">{p.subtitle}</p>
                <div className="pricing-price">{p.price}</div>
              </div>
              <ul className="pricing-features">
                {p.features.map(f => (
                  <li key={f}>
                    <span className="check">✓</span> {f}
                  </li>
                ))}
              </ul>
              <a href="#kontakt" className="pricing-btn">{p.cta}</a>
            </motion.div>
          ))}
        </div>

        <p className="pricing-note">
          Każde zamówienie wyceniam indywidualnie. Napisz do mnie, a przygotuję ofertę dopasowaną do Twoich potrzeb.
        </p>
      </div>
    </section>
  )
}
