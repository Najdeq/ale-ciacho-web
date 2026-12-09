import { useEffect, useState } from 'react'

// Jedno zapytanie na wizytę, współdzielone przez Hero i Testimonials.
let request = null

function load() {
  if (!request) {
    request = fetch('/api/google-reviews')
      .then(res => (res.ok ? res.json() : null))
      .catch(() => null)
  }
  return request
}

// Zwraca dane z Google ({ rating, count, mapsUri, reviews }) albo null,
// dopóki nie przyjdą lub gdy Google nie odpowie (wtedy zostają dane z config.js).
export function useGoogleReviews() {
  const [data, setData] = useState(null)

  useEffect(() => {
    let alive = true
    load().then(d => {
      if (alive && d && !d.error) setData(d)
    })
    return () => {
      alive = false
    }
  }, [])

  return data
}
