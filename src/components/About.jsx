import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import omnieFoto from '../assets/gallery/omnie1.jpeg'
import './About.css'

export default function About() {
  const [ref, inView] = useInView()
  const imgRef = useRef(null)
  const reduce = useReducedMotion()

  // Paralaksa: zdjęcie przesuwa się wolniej niż strona, plakietka w przeciwną stronę.
  const { scrollYProgress } = useScroll({ target: imgRef, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-36, 36])
  const badgeY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50])
  const badgeRotate = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-12, 12])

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
          <div className="about-image-wrap" ref={imgRef}>
            <div className="about-image-frame">
              <motion.img
                src={omnieFoto}
                alt="Ale Ciacho"
                className="about-image"
                style={{ y: imgY, scale: reduce ? 1 : 1.12 }}
              />
            </div>
            <motion.div className="about-badge" style={{ y: badgeY, rotate: badgeRotate }}>
              <span className="badge-num">100%</span>
              <span className="badge-label">z pasji</span>
            </motion.div>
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
