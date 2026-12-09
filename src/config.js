// Dane wizytówki Google. Na żywej stronie ocena, liczba i treść opinii przychodzą same
// z Google (netlify/functions/google-reviews.mjs). Poniższe wartości to zapas na wypadek,
// gdyby Google nie odpowiedziało, i treść widoczna w HTML przed wczytaniem JavaScriptu.
export const GOOGLE_RATING = 5
export const GOOGLE_REVIEWS_COUNT = 16

// Wizytówka Ale Ciacho w Mapach Google (lista opinii, możliwość dodania opinii).
export const GOOGLE_PROFILE_URL = 'https://maps.google.com/?cid=4928068233167006849'

// Bezpośredni link „Napisz opinię” z profilu firmy w Google
// (Profil firmy → „Poproś o opinie” → skopiuj link, np. https://g.page/r/XXXX/review).
// Dopóki jest pusty, przycisk prowadzi do wizytówki.
export const GOOGLE_REVIEW_WRITE_URL = ''

export const PHONE_DISPLAY = '455 589 982'
export const PHONE_HREF = 'tel:+48455589982'

// 5 → "5,0"
export const formatRating = r => Number(r).toFixed(1).replace('.', ',')

// 1 opinia, 2–4 opinie (ale 12–14 opinii), reszta opinii
export const opinieWord = n => {
  if (n === 1) return 'opinia'
  const d = n % 10
  const t = n % 100
  return d >= 2 && d <= 4 && (t < 12 || t > 14) ? 'opinie' : 'opinii'
}

export const reviewsLabel = (rating = GOOGLE_RATING, count = GOOGLE_REVIEWS_COUNT) =>
  `${formatRating(rating)} · ${count} ${opinieWord(count)} Google`

// Link „Napisz opinię”: ręczny z GOOGLE_REVIEW_WRITE_URL albo zbudowany z Place ID.
export const writeReviewUrl = placeId =>
  GOOGLE_REVIEW_WRITE_URL ||
  (placeId ? `https://search.google.com/local/writereview?placeid=${placeId}` : GOOGLE_PROFILE_URL)
