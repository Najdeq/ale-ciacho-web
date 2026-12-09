import { useRef, useState, useEffect } from 'react'

// Zwraca true, gdy element pojawi się na ekranie – albo gdy użytkownik przewinął już poniżej niego
// (np. szybkie przewinięcie lub skok do kotwicy), żeby sekcje nigdy nie zostały niewidoczne.
export function useInView(options = { threshold: 0.15 }) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let done = false
    let obs = null

    const reveal = () => {
      if (done) return
      done = true
      setInView(true)
      if (obs) obs.disconnect()
      window.removeEventListener('scroll', check)
    }

    function check() {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.9) reveal()
    }

    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) reveal()
      }, options)
      obs.observe(el)
    }
    window.addEventListener('scroll', check, { passive: true })
    check()

    return () => {
      if (obs) obs.disconnect()
      window.removeEventListener('scroll', check)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return [ref, inView]
}
