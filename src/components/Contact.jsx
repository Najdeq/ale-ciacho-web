import { useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import './Contact.css'

export default function Contact() {
  const [ref, inView] = useInView()
  const [form, setForm] = useState({
    name: '', email: '', phone: '', date: '', occasion: '', message: ''
  })
  const [sent, setSent] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    const data = new FormData(e.target)
    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(data).toString(),
    })
    setSent(true)
  }

  return (
    <section id="kontakt" className="contact">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="contact-kicker">Zamów</p>
          <h2 className="section-title">Napisz do mnie</h2>
          <div className="divider" />
          <p className="section-subtitle">
            Opisz swój wymarzony tort, a przygotuję indywidualną wycenę
          </p>
        </motion.div>

        <div className="contact-grid">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3>Dane kontaktowe</h3>
            <div className="info-items">
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Lokalizacja</strong>
                  <p>Poznań i okolice</p>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <strong>Telefon / WhatsApp</strong>
                  <a href="tel:+48534888334">+48 534 888 334</a>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📸</span>
                <div>
                  <strong>Instagram</strong>
                  <a href="https://www.instagram.com/ale.ciacho.poznan/" target="_blank" rel="noreferrer">
                    @ale.ciacho.poznan
                  </a>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">👍</span>
                <div>
                  <strong>Facebook</strong>
                  <a href="https://www.facebook.com/p/Ale-Ciacho-61571762565732/" target="_blank" rel="noreferrer">
                    Ale Ciacho
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-note">
              <p>⏰ Czas realizacji tortu to minimum 2–3 tygodnie. Zamawiaj z wyprzedzeniem!</p>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-wrap"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {sent ? (
              <div className="form-success">
                <span>🎉</span>
                <h3>Dziękuję za wiadomość!</h3>
                <p>Odezwę się do Ciebie tak szybko jak to możliwe.</p>
                <button className="btn-primary" onClick={() => setSent(false)}>
                  Wyślij nowe zapytanie
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} name="contact" method="POST" data-netlify="true">
                <input type="hidden" name="form-name" value="contact" />
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Imię i nazwisko *</label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="np. Anna Kowalska"
                      value={form.name} onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">E-mail *</label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="twoj@email.pl"
                      value={form.email} onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="phone">Telefon</label>
                    <input
                      id="phone" name="phone" type="tel"
                      placeholder="600 000 000"
                      value={form.phone} onChange={handleChange}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="date">Data uroczystości *</label>
                    <input
                      id="date" name="date" type="date" required
                      value={form.date} onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="occasion">Okazja *</label>
                  <select id="occasion" name="occasion" required value={form.occasion} onChange={handleChange}>
                    <option value="">Wybierz okazję</option>
                    <option>Ślub / Wesele</option>
                    <option>Urodziny</option>
                    <option>Pierwsza Komunia</option>
                    <option>Chrzciny</option>
                    <option>Słodki stół</option>
                    <option>Inne</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Opis zamówienia *</label>
                  <textarea
                    id="message" name="message" required rows={4}
                    placeholder="Opisz swój wymarzony tort: smak, nadzienie, wygląd, ilość porcji, inspiracje..."
                    value={form.message} onChange={handleChange}
                  />
                </div>

                <button type="submit" className="btn-primary form-submit">
                  Wyślij zapytanie ✦
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
