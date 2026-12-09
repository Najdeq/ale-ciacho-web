import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
// Sekcja „Kursy & dyplomy” wyłączona do czasu uzupełnienia prawdziwych danych w Certificates.jsx
// import Certificates from './components/Certificates'
import Offer from './components/Offer'
import Gallery from './components/Gallery'
import Pricing from './components/Pricing'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Testimonials from './components/Testimonials'
import WhatsAppPopup from './components/WhatsAppPopup'
import CookieConsent from './components/CookieConsent'

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Offer />
      <Gallery />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
      <WhatsAppPopup />
      <CookieConsent />
    </>
  )
}
