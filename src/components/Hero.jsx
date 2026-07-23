import { motion } from 'framer-motion'
import heroImg from '../assets/gallery/tortweselny1.jpeg'
import './Hero.css'

export default function Hero() {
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
          <motion.p
            className="hero-tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            ✦ Poznań ✦ Na zamówienie
          </motion.p>

          <motion.h1
            className="hero-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
          >
            Słodkie chwile<br />
            <em>tworzone z pasją</em>
          </motion.h1>

          <motion.p
            className="hero-desc"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            Torty artystyczne, słodkie stoły i wypieki na każdą okazję.
            Każde zamówienie to wyjątkowe dzieło, stworzone specjalnie dla Ciebie.
          </motion.p>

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

        <motion.div
          className="hero-image-wrap"
          initial={{ opacity: 0, scale: 0.92, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.7, ease: 'easeOut' }}
        >
          <img
            src={heroImg}
            alt="Tort weselny na zamówienie Poznań – Ale Ciacho"
            className="hero-image"
            fetchpriority="high"
          />
          <div className="hero-image-badge">
            <span className="badge-stars">★★★★★</span>
            <span className="badge-text">5.0 · 13 opinii Google</span>
          </div>
        </motion.div>
      </div>

      <div className="hero-scroll">
        <span />
      </div>
    </section>
  )
}
