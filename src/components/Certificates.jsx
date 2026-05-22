import { motion } from 'framer-motion'
import { useInView } from '../hooks/useInView'
import './Certificates.css'

// Kiedy będziesz mieć zdjęcia dyplomów, dodaj importy tutaj:
// import dyplom1 from '../assets/dyplomy/dyplom1.jpg'
// import dyplom2 from '../assets/dyplomy/dyplom2.jpg'
// import dyplom3 from '../assets/dyplomy/dyplom3.jpg'

const certificates = [
  {
    id: 1,
    title: 'Nazwa kursu / dyplomu',
    issuer: 'Organizator kursu',
    year: '2024',
    icon: '🎓',
  },
  {
    id: 2,
    title: 'Nazwa kursu / dyplomu',
    issuer: 'Organizator kursu',
    year: '2024',
    icon: '🏆',
  },
  {
    id: 3,
    title: 'Nazwa kursu / dyplomu',
    issuer: 'Organizator kursu',
    year: '2023',
    icon: '🎖️',
  },
]

export default function Certificates() {
  const [ref, inView] = useInView()

  return (
    <section id="certyfikaty" className="certificates">
      <div className="container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <p className="cert-kicker">Doświadczenie</p>
          <h2 className="section-title">Kursy & dyplomy</h2>
          <div className="divider" />
          <p className="section-subtitle">
            Stale rozwijam swoje umiejętności, żeby tworzyć dla Ciebie coraz piękniejsze słodkości
          </p>
        </motion.div>

        <div className="cert-grid">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.id}
              className="cert-card"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className="cert-icon">{cert.icon}</div>
              <div className="cert-body">
                <h3>{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer}</p>
                <span className="cert-year">{cert.year}</span>
              </div>
              <div className="cert-ribbon" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
