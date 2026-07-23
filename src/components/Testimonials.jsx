import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import './Testimonials.css'

const reviews = [
  {
    name: 'Karolina W.',
    occasion: 'Tort weselny',
    text: 'Tort był absolutnie piękny i jeszcze lepiej smakował! Magda od początku do końca była bardzo pomocna, cierpliwie odpowiadała na wszystkie pytania. Goście byli zachwyceni. Serdecznie polecam!',
    stars: 5,
  },
  {
    name: 'Anna K.',
    occasion: 'Tort urodzinowy',
    text: 'Zamawiałam tort urodzinowy dla córeczki — wymarzone jednorożce wyszły idealnie! Tort był dokładnie taki jak na zdjęciach inspiracyjnych, a smak przeszedł wszelkie oczekiwania. Na pewno wrócę!',
    stars: 5,
  },
  {
    name: 'Marta i Piotr',
    occasion: 'Tort weselny + słodki stół',
    text: 'Zamówiliśmy tort weselny i słodki stół. Wszystko dostarczone na czas, zapakowane perfekcyjnie. Tort był wielkim hitem wieczoru — wszyscy pytali gdzie zamawialiśmy. Dziękujemy Magdo!',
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
            <span className="rating-text">5.0 na podstawie 13 opinii Google</span>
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
            href="https://g.page/r/LINK_DO_OPINII_GOOGLE/review"
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            ★ Napisz opinię na Google
          </a>
        </motion.div>
      </div>
    </section>
  )
}
