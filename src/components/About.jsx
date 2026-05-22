import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import omnieFoto from '../assets/gallery/omnie1.jpeg'
import './About.css'

export default function About() {
  const [ref, inView] = useInView()

  return (
    <section id="o-mnie" className="about">
      <div className="container">
        <motion.div
          className="about-grid"
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="about-image-wrap">
            <img
              src={omnieFoto}
              alt="Ale Ciacho"
              className="about-image"
            />
            <div className="about-badge">
              <span className="badge-num">100%</span>
              <span className="badge-label">z pasji</span>
            </div>
          </div>

          <div className="about-text">
            <p className="about-kicker">O mnie</p>
            <h2 className="section-title" style={{ textAlign: 'left' }}>
              Słodkości robione<br /><em>z miłością</em>
            </h2>
            <div className="divider" style={{ margin: '14px 0' }} />
            <p>
              Cześć! Jestem Magda — cukiernik z Poznania, który każdy tort traktuje
              jak małe dzieło sztuki. Moja przygoda ze słodkościami zaczęła się od
              rodzinnej kuchni, a rozwinęła w prawdziwą pasję.
            </p>
            <p>
              Tworzę torty na zamówienie dostosowane do Twoich marzeń — od eleganckich
              tortów weselnych, przez urodzinowe, aż po oryginalne projekty dla dzieci.
              Słodkie stoły i babeczki to moja kolejna miłość!
            </p>
            <ul className="about-list">
              <li>✦ Torty w 100% na zamówienie</li>
              <li>✦ Naturalne składniki premium</li>
              <li>✦ Realizacja na terenie Poznania i okolic</li>
              <li>✦ Indywidualne podejście do każdego klienta</li>
            </ul>
            <a href="#kontakt" className="btn-primary about-cta">Skontaktuj się</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
