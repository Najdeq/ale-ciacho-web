import { motion } from 'framer-motion'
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

      <div className="hero-content container">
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
          <br />Każde zamówienie to wyjątkowe dzieło, stworzone specjalnie dla Ciebie.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          <a href="#kontakt" className="btn-primary">Zamów teraz</a>
          <a href="#galeria" className="btn-outline">Zobacz galerię</a>
        </motion.div>
      </div>

      <div className="hero-scroll">
        <span />
      </div>
    </section>
  )
}
