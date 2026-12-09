import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { GOOGLE_PROFILE_URL, GOOGLE_REVIEW_WRITE_URL, GOOGLE_RATING, GOOGLE_REVIEWS_COUNT } from '../config'
import './Testimonials.css'

// Prawdziwe opinie z wizytówki Google (cytaty dosłowne, skrócone wielokropkiem).
// Dodając kolejne, kopiuj treść 1:1 z Google i podpisuj imieniem + inicjałem.
const reviews = [
  {
    name: 'Emilia B.',
    occasion: 'Tort bento',
    text: 'Zamówiłam tort bento na 4 porcje, smak Ferrero Rocher z maliną - przepyszny, wszystko ładnie i porządnie zapakowane, a dekoracja dokładnie taka jaką chciałam. Polecam bardzo!',
    stars: 5,
  },
  {
    name: 'Dominika N.',
    occasion: 'Tort urodzinowy + cake popsy',
    text: 'Zamówiłam tort urodzinowy dla męża na urodziny w stylu lat ’80 i lepiej nie mogłam trafić! Tort był pięknie udekorowany mimo moich wymagań do kuli dyskotekowej. Wnętrze tortu było przepyszne! (…) Zamówiłam również cake popsy o smaku nutelli i tu również się nie zawiodłam!',
    stars: 5,
  },
]

export default function Testimonials() {
  const [ref, inView] = useInView()

  return (
    <section className="testimonials">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="testimonials-kicker">Opinie</p>
          <h2 className="section-title">Co mówią klientki</h2>
          <div className="divider" />
          <div className="testimonials-rating">
            <span className="rating-stars">★★★★★</span>
            <span className="rating-text">{GOOGLE_RATING} na podstawie {GOOGLE_REVIEWS_COUNT} opinii Google</span>
          </div>
        </motion.div>

        <div className="testimonials-grid">
          {reviews.map(({ name, occasion, text, stars }, i) => (
            <motion.div
              key={name}
              className="testimonial-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className="t-stars">{'★'.repeat(stars)}</div>
              <p className="t-text">„{text}"</p>
              <div className="t-author">
                <div className="t-avatar">{name[0]}</div>
                <div>
                  <div className="t-name">{name}</div>
                  <div className="t-occasion">{occasion}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="testimonials-cta"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <a
            href={GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            Zobacz wszystkie opinie w Google
          </a>
          <a
            href={GOOGLE_REVIEW_WRITE_URL || GOOGLE_PROFILE_URL}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            ★ Napisz opinię
          </a>
        </motion.div>
      </div>
    </section>
  )
}
