import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import monoporcje1 from '../assets/gallery/monoporcje1.jpeg'
import tortweselny1 from '../assets/gallery/tortweselny1.jpeg'
import tortdzieciecy1 from '../assets/gallery/tortdzieciecy1.jpeg'
import tortdzieciecy2 from '../assets/gallery/tortdzieciecy2.jpeg'
import minibabeczki1 from '../assets/gallery/minibabeczki1.jpeg'
import torturodzinowy1 from '../assets/gallery/torturodzinowy1.jpeg'
import slodkistol1 from '../assets/gallery/slodkistol1.jpeg'
import babeczki1 from '../assets/gallery/babeczki1.jpeg'
import cakepops1 from '../assets/gallery/cakepops1.jpeg'
import './Gallery.css'

const items = [
  { id: 1, label: 'Tort weselny',       img: tortweselny1 },
  { id: 2, label: 'Babeczki',           img: babeczki1 },
  { id: 3, label: 'Tort urodzinowy',    img: torturodzinowy1 },
  { id: 4, label: 'Słodki stół',        img: slodkistol1 },
  { id: 5, label: 'Torcik dla dzieci',  img: tortdzieciecy1 },
  { id: 6, label: 'Cakepops',           img: cakepops1 },
  { id: 7, label: 'Monoporcje',         img: monoporcje1 },
  { id: 8, label: 'Mini babeczki',      img: minibabeczki1 },
  { id: 9, label: 'Tort na zamówienie', img: tortdzieciecy2 },
]

export default function Gallery() {
  const [ref, inView] = useInView()
  const [active, setActive] = useState(null)

  return (
    <section id="galeria" className="gallery">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="gallery-kicker">Portfolio</p>
          <h2 className="section-title">Galeria</h2>
          <div className="divider" />
          <p className="section-subtitle">
            Każdy tort to inna historia — tu znajdziesz próbkę moich prac
          </p>
        </motion.div>

        <div className="gallery-grid">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              className={`gallery-item ${item.img ? 'has-photo' : ''}`}
              style={item.img ? {} : { background: item.gradient }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              onClick={() => setActive(item)}
              whileHover={{ scale: 1.03 }}
            >
              {item.img
                ? <img src={item.img} alt={`${item.label} – Ale Ciacho Poznań`} className="gallery-photo" loading="lazy" decoding="async" />
                : null
              }
              <div className="gallery-overlay">
                {item.emoji && <span>{item.emoji}</span>}
                <p>{item.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="gallery-note">
          Więcej zdjęć na{' '}
          <a href="https://www.instagram.com/ale.ciacho.poznan/" target="_blank" rel="noreferrer">
            Instagramie
          </a>
        </p>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="gallery-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className={`gallery-modal-inner ${active.img ? 'has-photo' : ''}`}
              style={active.img ? {} : { background: active.gradient }}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={e => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setActive(null)}>✕</button>
              {active.img
                ? <img src={active.img} alt={`${active.label} – Ale Ciacho Poznań`} className="modal-photo" />
                : <span className="modal-emoji">{active.emoji}</span>
              }
              <p>{active.label}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
