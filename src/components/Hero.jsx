import { motion } from 'framer-motion'
import heroImg from '../assets/gallery/tortweselny1.jpeg'
import { reviewsLabel } from '../config'
import { useGoogleReviews } from '../hooks/useGoogleReviews'
import './Hero.css'

export default function Hero() {
  const google = useGoogleReviews()
  return (
    <section id="hero" className="hero">
      <div className="hero-bg">
        <div className="bubble b1" />
        <div className="bubble b2" />
        <div className="bubble b3" />
        <div className="bubble b4" />
      </div>

      <div className="hero-inner container">
        <div className="hero-content">
          {/* Nagłówek i opis bez animacji wejścia – widoczne od razu (szybsze LCP, lepsze SEO) */}
          <p className="hero-tagline">✦ Słodkie chwile tworzone z pasją ✦</p>

          <h1 className="hero-title">
            Torty na zamówienie<br />
            <em>w Poznaniu</em>
          </h1>

          <p className="hero-desc">
            Torty weselne, urodzinowe, komunijne i dla dzieci, słodkie stoły i babeczki.
            Każde zamówienie projektuję od podstaw, specjalnie dla Ciebie.
          </p>

          <motion.div
            className="hero-badges"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <span>🌿 Naturalne składniki</span>
            <span>🎨 Projekt na zamówienie</span>
            <span>🚗 Dostawa Poznań</span>
          </motion.div>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75 }}
          >
            <a href="#kontakt" className="btn-primary">Zamów teraz</a>
            <a href="#galeria" className="btn-outline">Zobacz galerię</a>
          </motion.div>
        </div>

        <div className="hero-image-wrap">
          <img
            src={heroImg}
            alt="Tort weselny na zamówienie Poznań – Ale Ciacho"
            className="hero-image"
            fetchPriority="high"
            width="1232"
            height="1600"
          />
          <div className="hero-image-badge">
            <span className="badge-stars">★★★★★</span>
            <span className="badge-text">{google ? reviewsLabel(google.rating, google.count) : reviewsLabel()}</span>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <span />
      </div>
    </section>
  )
}
