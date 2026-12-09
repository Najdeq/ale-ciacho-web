// Aktualne opinie z wizytówki Google (Places API (New)).
// Klucz jest tylko po stronie serwera: zmienna GOOGLE_PLACES_API_KEY w Netlify.
// Odpowiedź jest trzymana w CDN Netlify przez kilka godzin, więc Google jest odpytywane rzadko.

// Wizytówka Ale Ciacho w Mapach Google: https://maps.google.com/?cid=4928068233167006849
const CID = '4928068233167006849'
const SEARCH_QUERY = 'Ale Ciacho Poznań torty'

let cachedPlaceId = process.env.GOOGLE_PLACE_ID || 'ChIJEyDlLF0nCAMRgWzOsvIDZEQ'

const json = (body, status, cacheSeconds) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': cacheSeconds ? 'public, max-age=900' : 'no-store',
      ...(cacheSeconds && {
        'Netlify-CDN-Cache-Control': `public, durable, s-maxage=${cacheSeconds}, stale-while-revalidate=86400`,
      }),
    },
  })

async function findPlaceId(key) {
  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': key,
      'X-Goog-FieldMask': 'places.id,places.googleMapsUri',
    },
    body: JSON.stringify({ textQuery: SEARCH_QUERY, languageCode: 'pl', regionCode: 'PL' }),
  })
  if (!res.ok) throw new Error(`searchText ${res.status}: ${await res.text()}`)
  const { places = [] } = await res.json()
  const match = places.find(p => (p.googleMapsUri || '').includes(CID))
  if (!match) throw new Error(`Nie znaleziono wizytówki (cid ${CID}) wśród ${places.length} wyników`)
  return match.id
}

export default async () => {
  const key = process.env.GOOGLE_PLACES_API_KEY
  if (!key) return json({ error: 'Brak GOOGLE_PLACES_API_KEY' }, 500)

  try {
    if (!cachedPlaceId) cachedPlaceId = await findPlaceId(key)

    const res = await fetch(`https://places.googleapis.com/v1/places/${cachedPlaceId}?languageCode=pl`, {
      headers: {
        'X-Goog-Api-Key': key,
        'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri,reviews',
      },
    })
    if (!res.ok) throw new Error(`places ${res.status}: ${await res.text()}`)
    const place = await res.json()

    const reviews = (place.reviews || [])
      .map(r => ({
        author: r.authorAttribution?.displayName || 'Klient Google',
        authorUri: r.authorAttribution?.uri || null,
        photo: r.authorAttribution?.photoUri || null,
        rating: r.rating || 5,
        text: (r.originalText?.text || r.text?.text || '').trim(),
        when: r.relativePublishTimeDescription || '',
        uri: r.googleMapsUri || place.googleMapsUri,
      }))
      .filter(r => r.text)

    return json(
      {
        placeId: cachedPlaceId,
        rating: place.rating ?? null,
        count: place.userRatingCount ?? null,
        mapsUri: place.googleMapsUri || null,
        reviews,
      },
      200,
      6 * 3600,
    )
  } catch (err) {
    console.error('google-reviews:', err.message)
    return json({ error: 'Nie udało się pobrać opinii' }, 502)
  }
}

export const config = { path: '/api/google-reviews' }
