import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import { useGoogleReviews } from '../hooks/useGoogleReviews'
import {
  GOOGLE_PROFILE_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEWS_COUNT,
  formatRating,
  opinieWord,
  writeReviewUrl,
} from '../config'
import './Testimonials.css'

// Zapas: pokazywany, dopóki nie przyjdą aktualne opinie z Google (albo gdy Google nie odpowie).
// Cytaty z wizytówki Google, skrócone wielokropkiem.
const fallbackReviews = [
  {
    author: 'Emilia B.',
    when: 'Tort bento',
    text: 'Zamówiłam tort bento na 4 porcje, smak Ferrero Rocher z maliną - przepyszny, wszystko ładnie i porządnie zapakowane, a dekoracja dokładnie taka jaką chciałam. Polecam bardzo!',
    rating: 5,
  },
  {
    author: 'Dominika N.',
    when: 'Tort urodzinowy + cake popsy',
    text: 'Zamówiłam tort urodzinowy dla męża na urodziny w stylu lat ’80 i lepiej nie mogłam trafić! Tort był pięknie udekorowany mimo moich wymagań do kuli dyskotekowej. Wnętrze tortu było przepyszne! (…) Zamówiłam również cake popsy o smaku nutelli i tu również się nie zawiodłam!',
    rating: 5,
  },
]

const AUTOPLAY_MS = 6000
const LONG_TEXT = 320

function Avatar({ author, photo }) {
  const [broken, setBroken] = useState(false)
  if (photo && !broken) {
    return (
      <img
        className="t-avatar t-avatar--photo"
        src={photo}
        alt=""
        width="40"
        height="40"
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setBroken(true)}
      />
    )
  }
  return <div className="t-avatar">{author[0]}</div>
}

function cardStep(track) {
  const card = track?.firstElementChild
  if (!card) return 0
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0
  return card.offsetWidth + gap
}

function atEnd(track) {
  return track.scrollLeft >= track.scrollWidth - track.clientWidth - 4
}

export default function Testimonials() {
  const [ref, inView] = useInView()
  const google = useGoogleReviews()
  const trackRef = useRef(null)
  const pausedUntil = useRef(0)
  const [hovered, setHovered] = useState(false)
  const [active, setActive] = useState(0)
  const [canScroll, setCanScroll] = useState(false)

  const reviews = google?.reviews?.length ? google.reviews : fallbackReviews
  const rating = google?.rating ?? GOOGLE_RATING
  const count = google?.count ?? GOOGLE_REVIEWS_COUNT
  const profileUrl = google?.mapsUri || GOOGLE_PROFILE_URL

  const goTo = useCallback(index => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    track.scrollTo({ left: Math.min(index * cardStep(track), max), behavior: 'smooth' })
  }, [])

  const next = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    if (atEnd(track)) track.scrollTo({ left: 0, behavior: 'smooth' })
    else goTo(Math.round(track.scrollLeft / cardStep(track)) + 1)
  }, [goTo])

  // Czy jest co przewijać i która karta jest aktywna
  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    const update = () => {
      setCanScroll(track.scrollWidth > track.clientWidth + 2)
      const s = cardStep(track)
      if (s) setActive(atEnd(track) ? track.children.length - 1 : Math.round(track.scrollLeft / s))
    }
    update()
    track.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      track.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [reviews])

  // Samo się przewija, gdy sekcja jest na ekranie, nikt jej nie dotyka
  // i użytkownik nie wyłączył animacji w systemie.
  useEffect(() => {
    if (!inView || !canScroll || hovered) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (document.hidden || Date.now() < pausedUntil.current) return
      next()
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [inView, canScroll, hovered, next])

  const userAction = () => {
    pausedUntil.current = Date.now() + 12000
  }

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
            <span className="rating-text">
              {formatRating(rating)} na podstawie {count} {opinieWord(count)} Google
            </span>
          </div>
        </motion.div>

        <div
          className="t-carousel"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          {canScroll && (
            <button
              type="button"
              className="t-nav t-nav--prev"
              aria-label="Poprzednia opinia"
              onClick={() => {
                userAction()
                goTo(Math.max(active - 1, 0))
              }}
            >
              ‹
            </button>
          )}

          <div
            className="t-track"
            ref={trackRef}
            onPointerDown={userAction}
            onWheel={userAction}
            role="region"
            aria-roledescription="karuzela"
            aria-label="Opinie klientów z Google"
          >
            {reviews.map((r, i) => (
              <article className="testimonial-card" key={`${r.author}-${i}`}>
                <div className="t-stars" aria-label={`Ocena ${r.rating} na 5`}>
                  {'★'.repeat(Math.round(r.rating))}
                </div>
                <p className={`t-text${r.text.length > LONG_TEXT ? ' t-text--clamp' : ''}`}>„{r.text}”</p>
                {r.text.length > LONG_TEXT && r.uri && (
                  <a className="t-more" href={r.uri} target="_blank" rel="noreferrer">
                    Czytaj całość w Google
                  </a>
                )}
                <div className="t-author">
                  <Avatar author={r.author} photo={r.photo} />
                  <div>
                    <div className="t-name">
                      {r.authorUri ? (
                        <a href={r.authorUri} target="_blank" rel="noreferrer">{r.author}</a>
                      ) : (
                        r.author
                      )}
                    </div>
                    {r.when && <div className="t-occasion">{r.when}</div>}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {canScroll && (
            <button
              type="button"
              className="t-nav t-nav--next"
              aria-label="Następna opinia"
              onClick={() => {
                userAction()
                next()
              }}
            >
              ›
            </button>
          )}
        </div>

        {canScroll && (
          <div className="t-dots">
            {reviews.map((r, i) => (
              <button
                type="button"
                key={i}
                className={`t-dot${i === active ? ' is-active' : ''}`}
                aria-label={`Opinia ${i + 1}: ${r.author}`}
                onClick={() => {
                  userAction()
                  goTo(i)
                }}
              />
            ))}
          </div>
        )}

        <p className="t-source">Opinie z Google</p>

        <motion.div
          className="testimonials-cta"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a href={profileUrl} target="_blank" rel="noreferrer" className="btn-outline">
            Zobacz wszystkie opinie w Google
          </a>
          <a href={writeReviewUrl(google?.placeId)} target="_blank" rel="noreferrer" className="btn-outline">
            ★ Napisz opinię
          </a>
        </motion.div>
      </div>
    </section>
  )
}
